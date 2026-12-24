import { createHash } from 'node:crypto';
import { mkdir, open, readFile, readdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import config from '../config/deploy.json' with { type: 'json' };
import { ROOT } from './target.mjs';
import {
  cdnUrls, collectFiles, createCdnClient, createCosStore, deploymentTarget,
  loadCosCredentials, objectKey, planDeployment, planIncrementalDeployment,
  publishFiles, refreshCdn, saveReceipt,
} from './cos-deploy.mjs';

const book = path.join(ROOT, '_book');
const output = path.join(book, 'website');
const releases = path.join(ROOT, 'releases', 'docs');
const baselineFile = path.join(releases, 'baseline.json');
const receiptName = /^deploy-.*\.json$/;
const pendingStates = new Set(['uploaded', 'cdn_refreshing', 'uploaded_cdn_incomplete']);
const interruptedStates = new Set(['uploading', 'upload_failed']);

export function options(argv) {
  const modes = ['--local-plan', '--dry-run', '--cos-only', '--refresh-only'];
  const selected = argv.filter(option => modes.includes(option));
  if (
    new Set(argv).size !== argv.length || selected.length > 1 ||
    argv.some(option => ![...modes, '--full-check', '--refresh-directory'].includes(option)) ||
    (argv.includes('--refresh-directory') && (argv.includes('--local-plan') || argv.includes('--cos-only'))) ||
    (argv.includes('--full-check') && (argv.includes('--local-plan') || argv.includes('--refresh-only')))
  ) throw new Error('用法：npm run deploy [-- --local-plan | --dry-run | --cos-only | --refresh-only] [--full-check] [--refresh-directory]');
  return {
    mode: selected[0] || 'deploy',
    fullCheck: argv.includes('--full-check'),
    directory: argv.includes('--refresh-directory'),
  };
}

export async function websiteFiles(directory, target) {
  const marker = path.join(directory, '.website-build.json');
  const manifest = JSON.parse(await readFile(marker, 'utf8').catch(error => {
    if (error.code === 'ENOENT') throw new Error('缺少完整官网构建，请先运行 npm run build:website');
    throw error;
  }));
  if (manifest.format !== 'docs-website-v1' || !/^[a-f0-9]{40}$/.test(manifest.commit)) {
    throw new Error('官网文档构建标记无效');
  }
  const origin = JSON.parse(await readFile(path.join(directory, 'docs/deployment-origin.json'), 'utf8'));
  if (origin.bucket !== target.bucket || origin.prefix !== target.prefix) {
    throw new Error('官网文档产物的 COS 目标已变化，请重新运行 npm run build:website');
  }
  const files = await collectFiles(directory, target.prefix);
  const digest = createHash('sha256');
  for (const {relative, sha256} of [...files].sort((a, b) => a.relative.localeCompare(b.relative))) {
    digest.update(`${relative}\0${sha256}\n`);
  }
  return {files, commit: manifest.commit, artifactSha256: digest.digest('hex')};
}

function isDocsUrl(raw, target) {
  const url = new URL(raw);
  return target.cdnBaseUrls.includes(url.origin) && !url.search && !url.hash &&
    (url.pathname === '/docs' || url.pathname.startsWith('/docs/'));
}

function matchesTarget(data, target) {
  return data.bucket === target.bucket && data.prefix === target.prefix &&
    data.publicBaseUrl === target.publicBaseUrl;
}

async function readReceipts(directory, target) {
  const receipts = [];
  for (const name of (await readdir(directory)).sort()) {
    if (!receiptName.test(name)) continue;
    const receiptFile = path.join(directory, name);
    const receipt = JSON.parse(await readFile(receiptFile, 'utf8'));
    const directoryUrls = target.cdnBaseUrls.map(base => new URL('/docs/', base).href);
    const receiptDirectories = [
      ...(receipt.cdnDirectoryUrls ?? []), receipt.cdnDirectoryUrl, receipt.cdnActiveTask?.directory,
    ].filter(Boolean);
    if (!matchesTarget(receipt, target) ||
        receipt.cdnPendingUrls.some(url => !isDocsUrl(url, target)) ||
        receiptDirectories.some(url => !directoryUrls.includes(url))) {
      throw new Error(`回执发布目标无效：${name}`);
    }
    receipts.push({receipt, receiptFile});
  }
  return receipts;
}

export async function docsOriginReady(target, request = fetch) {
  try {
    const response = await request(new URL('/docs/deployment-origin.json', target.publicBaseUrl), {
      redirect: 'error',
      headers: {'Cache-Control': 'no-cache'},
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return false;
    const marker = await response.json();
    return marker.bucket === target.bucket && marker.prefix === target.prefix;
  } catch {
    return false;
  }
}

async function planRelease(files, store, target, fullCheck) {
  let listed;
  if (!fullCheck) {
    try {
      const baseline = JSON.parse(await readFile(baselineFile, 'utf8'));
      if (!matchesTarget(baseline, target) || !Array.isArray(baseline.files)) throw new Error('无可用的增量基准');
      listed = await store.list();
      const result = await planIncrementalDeployment(files, store, {
        baselineFiles: baseline.files,
        listed,
        verifiedSince: baseline.verifiedSince,
      });
      if (result.entries) {
        console.log(`增量校验：逐项检查 ${result.headChecks} / ${files.length} 个对象`);
        return result.entries;
      }
      console.log(`改用全量校验：${result.reason}`);
    } catch (error) {
      if (error.code !== 'ENOENT') console.log(`改用全量校验：${error.message}`);
    }
  }
  return planDeployment(files, store, {listed});
}

async function recoveredUrls(interrupted, target, store) {
  const affected = [];
  for (const {receipt} of interrupted) {
    const restored = new Set((receipt.rollback || []).filter(row => row.status === 'restored').map(row => row.key));
    for (const file of receipt.files.filter(file => file.attempted)) {
      if (!file.relative.startsWith('docs/') || objectKey(target.prefix, file.relative) !== file.key) {
        throw new Error('历史发布回执包含无效对象路径');
      }
      if (restored.has(file.key) || (await store.head(file.key))?.release === receipt.releaseId) {
        affected.push({...file, changed: true});
      }
    }
  }
  return cdnUrls(target, affected);
}

async function refreshPending(client, pending, target, directory) {
  const quota = await client.DescribePurgeQuota({});
  const batches = (quota.UrlPurge || []).map(row => row.Batch).filter(size => Number.isInteger(size) && size > 0);
  const batchSize = Math.min(1000, ...batches);
  const count = new Set(pending.flatMap(item => item.receipt.cdnPendingUrls)).size;
  const remaining = (quota.UrlPurge || []).filter(row => Number.isInteger(row.Available));
  console.log(`待刷新 ${count} 个 URL${remaining.length ? `，URL 剩余额度：${remaining.map(row => `${row.Area}: ${row.Available}`).join('，')}` : ''}`);

  if (directory) {
    const latest = pending.at(-1);
    if (!latest.receipt.cdnDirectoryUrls) {
      latest.receipt.cdnDirectoryUrls = target.cdnBaseUrls.map(base => new URL('/docs/', base).href);
      for (const base of target.cdnBaseUrls) {
        const bare = new URL('/docs', base).href;
        if (!latest.receipt.cdnPendingUrls.includes(bare)) latest.receipt.cdnPendingUrls.push(bare);
      }
    }
    await saveReceipt(latest.receiptFile, latest.receipt);
    await refreshCdn({client, ...latest, batchSize});
    for (const {receipt, receiptFile} of pending.slice(0, -1)) {
      receipt.cdnPendingUrls = [];
      delete receipt.cdnActiveTask;
      delete receipt.cdnDirectoryUrl;
      delete receipt.cdnDirectoryUrls;
      delete receipt.cdnError;
      receipt.status = 'deployed';
      receipt.cdnCoveredBy = latest.receipt.releaseId;
      receipt.completedAt = new Date().toISOString();
      await saveReceipt(receiptFile, receipt);
    }
    return;
  }
  for (const item of pending) await refreshCdn({client, ...item, batchSize});
}

async function withLock(file, operation) {
  const handle = await open(file, 'wx');
  try {
    await handle.writeFile(`${process.pid}\n`);
    return await operation();
  } finally {
    await handle.close();
    await unlink(file);
  }
}

export async function deploy(argv = process.argv.slice(2)) {
  const {mode, directory, fullCheck} = options(argv);
  const target = deploymentTarget(config);
  if (mode === '--local-plan') {
    const {files, artifactSha256} = await websiteFiles(output, target);
    console.log(`本地计划：${files.length} 个文件 → cos://${target.bucket}/${target.prefix}/\n构建 SHA-256：${artifactSha256}`);
    return;
  }

  await mkdir(releases, {recursive: true});
  await withLock(path.join(releases, '.deploy.lock'), async () => {
    const receipts = await readReceipts(releases, target);
    const pending = receipts.filter(({receipt}) => pendingStates.has(receipt.status));
    if (mode !== '--refresh-only') {
      await mkdir(book, {recursive: true});
      await withLock(path.join(book, '.build.lock'), async () => {
        const build = await websiteFiles(output, target);
        const credentials = await loadCosCredentials();
        const store = await createCosStore(target, credentials);
        await store.check();
        const interrupted = receipts.filter(({receipt}) => interruptedStates.has(receipt.status) && !receipt.cdnRecoveredBy);
        const verifiedSince = new Date().toISOString();
        const entries = await planRelease(build.files, store, target, fullCheck || interrupted.length > 0);
        const recoveryUrls = await recoveredUrls(interrupted, target, store);
        const changed = entries.filter(file => file.changed);
        const urls = new Set([...cdnUrls(target, changed), ...recoveryUrls, ...pending.flatMap(item => item.receipt.cdnPendingUrls)]);
        console.log(`共 ${entries.length} 个文件，需上传 ${changed.length} 个，待刷新 ${urls.size} 个 URL`);
        if (mode === '--dry-run') {
          const quota = await (await createCdnClient(credentials)).DescribePurgeQuota({});
          console.log('CDN 今日 URL 刷新剩余额度：' + (quota.UrlPurge || []).map(row => `${row.Area}: ${row.Available}`).join('，'));
          return;
        }

        const receiptFile = path.join(releases, `deploy-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
        const receipt = await publishFiles({target, entries, store, receiptFile, recoveryUrls});
        receipt.commit = build.commit;
        receipt.artifactSha256 = build.artifactSha256;
        await saveReceipt(receiptFile, receipt);
        for (const item of interrupted) {
          item.receipt.cdnRecoveredBy = receipt.releaseId;
          await saveReceipt(item.receiptFile, item.receipt);
        }
        await saveReceipt(baselineFile, {
          ...target, verifiedSince,
          files: build.files.map(({filename, md5Base64, ...file}) => file),
        });
        pending.push({receipt, receiptFile});
        console.log(`COS 回执：${receiptFile}`);
      });
    }
    if (mode === '--dry-run' || mode === '--cos-only') return;
    if (!pending.length && !directory) {
      console.log('没有待刷新的文档缓存');
      return;
    }
    const originChecks = await Promise.all(target.cdnBaseUrls.map(async publicBaseUrl => ({
      publicBaseUrl, ready: await docsOriginReady({...target, publicBaseUrl}),
    })));
    const unavailable = originChecks.filter(check => !check.ready);
    if (unavailable.length) {
      throw new Error(`尚未验证为文档 COS 源站，已保留待刷新回执：${unavailable.map(check => check.publicBaseUrl).join('，')}`);
    }
    if (!pending.length) {
      const receiptFile = path.join(releases, `deploy-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
      const receipt = { ...target, releaseId: path.basename(receiptFile, '.json'),
        status: 'uploaded', cdnPendingUrls: [], cdnTaskIds: [] };
      await saveReceipt(receiptFile, receipt);
      pending.push({receipt, receiptFile});
    }
    if (directory || pending.some(({receipt}) =>
      receipt.cdnPendingUrls.length || receipt.cdnDirectoryUrl || receipt.cdnDirectoryUrls?.length)) {
      const client = await createCdnClient(await loadCosCredentials());
      await refreshPending(client, pending, target, directory);
    } else {
      for (const {receipt, receiptFile} of pending) {
        receipt.status = 'deployed';
        receipt.completedAt = new Date().toISOString();
        await saveReceipt(receiptFile, receipt);
      }
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await deploy();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
