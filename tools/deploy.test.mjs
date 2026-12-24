import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import config from '../config/deploy.json' with { type: 'json' };
import { cdnUrls, createCosStore, deploymentTarget, objectKey, planDeployment, publishFiles, refreshCdn } from './cos-deploy.mjs';
import { docsOriginReady, options, websiteFiles } from './deploy.mjs';

const target = deploymentTarget(config);

test('website collection only packages docs under the dedicated COS prefix', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'laya-docs-release-'));
  t.after(() => rm(root, {recursive: true, force: true}));
  await assert.rejects(websiteFiles(root, target), /build:website/);
  await mkdir(path.join(root, 'docs/_astro'), {recursive: true});
  await writeFile(path.join(root, '.website-build.json'), JSON.stringify({format: 'docs-website-v1', commit: '1'.repeat(40)}));
  const probe = path.join(root, 'docs/deployment-origin.json');
  await writeFile(probe, JSON.stringify({...config, prefix: 'layaair-doc'}));
  await assert.rejects(websiteFiles(root, target), /目标已变化/);
  await writeFile(probe, JSON.stringify(config));
  for (const name of ['index.html', '404.html', 'sitemap-api.xml', '_astro/reader.Abc123xy.js']) {
    await writeFile(path.join(root, 'docs', name), name);
  }
  await writeFile(path.join(root, 'index.html'), 'outside docs');
  const {files} = await websiteFiles(root, target);
  assert.equal(files.length, 5);
  assert.ok(files.every(file => file.key === 'layaair-docs/' + file.relative.slice('docs/'.length)));
  assert.equal(files.at(-1).key, 'layaair-docs/index.html');
  assert.equal(objectKey(target.prefix, 'docs/en/3.4/api/Sprite.html'), 'layaair-docs/en/3.4/api/Sprite.html');
  assert.throws(() => objectKey(target.prefix, 'docs/../index.html'), /路径无效/);
  assert.throws(() => objectKey(target.prefix, 'index.html'), /docs\//);
  assert.equal(files.at(-1).relative, 'docs/index.html');
  assert.equal(files[0].cacheControl, 'public, max-age=31536000, immutable');
  assert.equal(files.find(file => file.relative.endsWith('deployment-origin.json')).cacheControl, 'no-store');
  assert.throws(() => deploymentTarget({...config, prefix: 'layaair-official'}), /目标/);
  const store = await createCosStore(target, {}, {client: {
    headObject() { throw new Error('Out-of-scope requests must stop before calling the SDK'); },
  }});
  await assert.rejects(store.head('layaair-official/docs/index.html'), /超出/);

  const objects = new Map();
  const mockStore = {
    isEmpty: async () => objects.size === 0,
    head: async key => objects.get(key) ?? null,
    put: async (file, release) => objects.set(file.key, {...file, etag: file.md5, release}),
  };
  const first = await planDeployment(files, mockStore);
  const receiptPath = path.join(root, 'receipt.json');
  await publishFiles({target, entries: first, store: mockStore, receiptFile: receiptPath, log() {}});
  const receipt = JSON.parse(await readFile(receiptPath, 'utf8'));
  assert.equal(receipt.uploaded, 5);
  assert.ok(receipt.cdnPendingUrls.includes('https://www.layaair.com/docs/'));
  assert.ok(receipt.cdnPendingUrls.includes('https://www.layaair.com/docs'));
  assert.ok(receipt.cdnPendingUrls.includes('https://layaair.com/docs/'));
  assert.ok(receipt.cdnPendingUrls.includes('https://layaair.com/docs'));
  assert.ok(receipt.cdnPendingUrls.includes('https://layaair.com/docs/index.html'));
  assert.ok(!receipt.cdnPendingUrls.some(url => url.includes('/_astro/')));
  const second = await planDeployment(files, mockStore);
  assert.ok(second.every(file => !file.changed));
  assert.deepEqual(cdnUrls(target, second), []);

  const original = objects.get('layaair-docs/404.html');
  await writeFile(path.join(root, 'docs/404.html'), 'new error page');
  await writeFile(path.join(root, 'docs/index.html'), 'new homepage');
  const changedBuild = await websiteFiles(root, target);
  const entries = await planDeployment(changedBuild.files, mockStore);
  const put = mockStore.put;
  mockStore.copy = async (destination, source, etag) => {
    const object = objects.get(source);
    assert.equal(object.etag, etag);
    objects.set(destination, object);
  };
  mockStore.put = async (file, release) => {
    if (file.relative === 'docs/index.html') throw new Error('simulated write failure');
    await put(file, release);
  };
  await assert.rejects(publishFiles({target, entries, store: mockStore, receiptFile: receiptPath, log() {}}), /simulated write failure/);
  assert.equal(objects.get('layaair-docs/404.html').sha256, original.sha256);
  assert.equal(JSON.parse(await readFile(receiptPath, 'utf8')).rollback[0].status, 'restored');
});

test('refresh waits for the dedicated docs origin and scopes directory and URL tasks', async () => {
  assert.equal(await docsOriginReady(target, async () => Response.json({bucket: target.bucket, prefix: 'layaair-official'})), false);
  assert.equal(await docsOriginReady(target, async url => {
    assert.equal(url.href, 'https://www.layaair.com/docs/deployment-origin.json');
    return Response.json({bucket: target.bucket, prefix: target.prefix});
  }), true);
  assert.throws(() => options(['--cos-only', '--refresh-only']));
  const calls = [];
  const receipt = {
    cdnDirectoryUrls: ['https://www.layaair.com/docs/', 'https://layaair.com/docs/'],
    cdnPendingUrls: [
      'https://www.layaair.com/docs/api/Sprite.html', 'https://www.layaair.com/docs',
      'https://layaair.com/docs/api/Sprite.html', 'https://layaair.com/docs',
    ],
    cdnTaskIds: [],
  };
  await refreshCdn({
    receipt,
    client: {
      async PurgePathCache(input) {
        calls.push(input);
        return {TaskId: 'directory'};
      },
      async PurgeUrlsCache(input) {
        calls.push(input);
        return {TaskId: 'bare'};
      },
      async DescribePurgeTasks({TaskId}) {
        const count = TaskId === 'bare' ? 2 : 1;
        return {TotalCount: count, PurgeLogs: Array.from({length: count}, () => ({Status: 'done'}))};
      },
    },
  });
  assert.deepEqual(calls, [
    {Paths: ['https://www.layaair.com/docs/'], FlushType: 'delete', UrlEncode: false},
    {Paths: ['https://layaair.com/docs/'], FlushType: 'delete', UrlEncode: false},
    {Urls: ['https://www.layaair.com/docs', 'https://layaair.com/docs'], UrlEncode: false},
  ]);
  assert.deepEqual(receipt.cdnDirectoryUrls, []);
  assert.deepEqual(receipt.cdnPendingUrls, []);
  assert.equal(receipt.status, 'deployed');
});

test('a failed CDN poll preserves the active task and resumes without submitting it twice', async () => {
  const receipt = {
    cdnPendingUrls: ['https://www.layaair.com/docs/'],
    cdnTaskIds: [],
  };
  const client = {
    async PurgeUrlsCache() { return {TaskId: 'existing'}; },
    async DescribePurgeTasks() { throw new Error('Temporary outage'); },
  };
  await assert.rejects(refreshCdn({client, receipt}), /CDN 刷新未完成/);
  assert.equal(receipt.status, 'uploaded_cdn_incomplete');
  assert.equal(receipt.cdnActiveTask.id, 'existing');
  await refreshCdn({
    receipt,
    client: {
      async PurgeUrlsCache() { assert.fail('Resubmitted an active CDN task'); },
      async DescribePurgeTasks({TaskId}) {
        assert.equal(TaskId, 'existing');
        return {TotalCount: 1, PurgeLogs: [{Status: 'done'}]};
      },
    },
  });
  assert.equal(receipt.status, 'deployed');
});
