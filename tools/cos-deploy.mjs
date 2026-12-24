// COS and CDN release primitives adapted from layaair-official/scripts/cos-deploy.mjs.
import { createHash, randomUUID } from 'node:crypto';
import { readFile, readdir, lstat, mkdir, writeFile, rename } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const digest = (body, algorithm, encoding = 'hex') =>
  createHash(algorithm).update(body).digest(encoding);
const cleanEtag = (etag) =>
  String(etag ?? '')
    .replaceAll('"', '')
    .toLowerCase();
const headers = (data) =>
  Object.fromEntries(
    Object.entries(data?.headers ?? {}).map(([k, v]) => [k.toLowerCase(), String(v)]),
  );

export function deploymentTarget(config) {
  if (
    config.bucket !== 'client-1251285021' ||
    config.region !== 'ap-shanghai' ||
    config.prefix !== 'layaair-docs'
  ) {
    throw new Error('COS 发布配置无效，目标必须是 client-1251285021/layaair-docs');
  }
  const base = new URL(config.publicBaseUrl);
  if (base.href !== 'https://www.layaair.com/') {
    throw new Error('发布访问地址与官网配置不匹配');
  }
  return {
    bucket: config.bucket,
    region: config.region,
    environment: 'prod',
    prefix: config.prefix,
    cdn: true,
    publicBaseUrl: base.href.replace(/\/$/, ''),
    cdnBaseUrls: [base.origin, 'https://layaair.com'],
  };
}

export function objectKey(prefix, relative) {
  if (typeof relative !== 'string' || !relative.startsWith('docs/')) {
    throw new Error('发布文件路径必须位于 docs/ 下');
  }
  // The CDN exposes the docs/ URL prefix and strips it on requests to COS.
  const name = relative.slice('docs/'.length);
  if (
    name.includes('\\') ||
    name.split('/').some((part) => !part || part === '.' || part === '..') ||
    name === '.deploy-backups' || name.startsWith('.deploy-backups/')
  )
    throw new Error('发布文件路径无效');
  return `${prefix}/${name}`;
}

export function parseCosConfig(source) {
  let section = '';
  const values = {};
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /^[#;]/.test(line)) continue;
    const heading = line.match(/^\[([^\]]+)\]$/);
    if (heading) {
      section = heading[1];
      continue;
    }
    const index = line.indexOf('=');
    if (section === 'common' && index > 0) {
      values[line.slice(0, index).trim()] = line
        .slice(index + 1)
        .trim()
        .replace(/^(['"])(.*)\1$/, '$2');
    }
  }
  // The old default bucket is intentionally ignored. Targets only come from deploy.json.
  return { SecretId: values.secret_id, SecretKey: values.secret_key, SecurityToken: values.token };
}

export async function loadCosCredentials({ env = process.env, userHome = homedir() } = {}) {
  if (env.TENCENTCLOUD_SECRET_ID || env.TENCENTCLOUD_SECRET_KEY) {
    if (!env.TENCENTCLOUD_SECRET_ID || !env.TENCENTCLOUD_SECRET_KEY)
      throw new Error('请同时配置 TENCENTCLOUD_SECRET_ID 和 TENCENTCLOUD_SECRET_KEY');
    return {
      SecretId: env.TENCENTCLOUD_SECRET_ID,
      SecretKey: env.TENCENTCLOUD_SECRET_KEY,
      SecurityToken: env.TENCENTCLOUD_TOKEN,
    };
  }
  let source;
  try {
    source = await readFile(env.DOC_COS_CONFIG || path.join(userHome, '.cos.conf'), 'utf8');
  } catch {
    throw new Error('未找到 COS 凭证，请配置腾讯云环境变量或现有 ~/.cos.conf');
  }
  const credentials = parseCosConfig(source);
  if (!credentials.SecretId || !credentials.SecretKey) throw new Error('COS 配置缺少凭证');
  return credentials;
}

export function immutableAsset(relative) {
  return (
    /\/_astro\/[^/]+\.[A-Za-z0-9_-]{8}\.(?:js|css|mjs)$/.test(relative) ||
    /\/guide-nav\.[a-f0-9]{12}\.js$/.test(relative)
  );
}

export function filePolicy(relative, body) {
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.wasm': 'application/wasm',
    '.pdf': 'application/pdf',
    '.zip': 'application/zip',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mp3': 'audio/mpeg',
    '.ogg': 'audio/ogg',
    '.webmanifest': 'application/manifest+json',
    '.xml': 'application/xml; charset=utf-8',
    '.md': 'text/plain; charset=utf-8',
    '.avif': 'image/avif',
  };
  const immutable = immutableAsset(relative);
  const html = relative.endsWith('.html');
  const extension = path.extname(relative).toLowerCase();
  // One legacy documentation image has a generic .image suffix but contains PNG bytes.
  const legacyPng =
    extension === '.image' && body?.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
  return {
    contentType: legacyPng ? 'image/png' : types[extension] || 'application/octet-stream',
    cacheControl: relative === 'docs/deployment-origin.json'
      ? 'no-store'
      : immutable ? 'public, max-age=31536000, immutable' : 'no-cache, max-age=0, must-revalidate',
    phase: immutable ? 0 : relative === 'docs/index.html' ? 5 : html ? 4 : 1,
  };
}

export async function collectFiles(
  root,
  prefix,
  required = ['docs/index.html', 'docs/404.html', 'docs/sitemap-api.xml', 'docs/deployment-origin.json'],
) {
  const files = [];
  async function walk(directory, relative = '') {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (['.DS_Store', '.gitkeep', '.htaccess'].includes(entry.name)) continue;
      const name = relative ? `${relative}/${entry.name}` : entry.name;
      const filename = path.join(directory, entry.name);
      const stat = await lstat(filename);
      if (stat.isSymbolicLink()) throw new Error(`发布产物不能包含符号链接：${name}`);
      if (entry.name.startsWith('.')) throw new Error(`不支持的发布文件：${name}`);
      if (stat.isDirectory()) {
        await walk(filename, name);
        continue;
      }
      if (!stat.isFile() || stat.size > 512 * 1024 * 1024)
        throw new Error(`不支持的发布文件：${name}`);
      const body = await readFile(filename);
      files.push({
        relative: name,
        filename,
        key: objectKey(prefix, name),
        size: body.length,
        md5: digest(body, 'md5'),
        md5Base64: digest(body, 'md5', 'base64'),
        sha256: digest(body, 'sha256'),
        ...filePolicy(name, body),
      });
    }
  }
  const docs = path.join(root, 'docs');
  if (!(await lstat(docs)).isDirectory()) throw new Error('发布产物的 docs 必须是实际目录');
  await walk(docs, 'docs');
  if (required.some((name) => !files.some((file) => file.relative === name))) {
    throw new Error('发布产物缺少 ' + required.join(' 或 '));
  }
  return files.sort((a, b) => a.phase - b.phase || a.relative.localeCompare(b.relative));
}

// Stop scheduling after a failure and await every in-flight operation before rollback.
export async function parallel(items, operation, concurrency = 6) {
  let next = 0,
    failure;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (!failure && next < items.length) {
        const item = items[next++];
        try {
          await operation(item);
        } catch (error) {
          failure ??= error;
        }
      }
    }),
  );
  if (failure) throw failure;
}

export function sameFile(file, remote) {
  return (
    remote &&
    cleanEtag(remote.etag) === file.md5 &&
    Number(remote.size) === file.size &&
    remote.contentType === file.contentType &&
    remote.cacheControl === file.cacheControl &&
    !remote.contentDisposition &&
    (remote.contentEncoding || '') === (file.contentEncoding || '')
  );
}

export function cloudError(error, operation) {
  const code = String(error?.code || error?.name || 'NetworkError');
  const safeCode = /^[A-Za-z0-9_.-]{1,100}$/.test(code) ? code : 'CloudError';
  return new Error(
    `${operation}失败（${safeCode}${Number.isInteger(error?.statusCode) ? ` / HTTP ${error.statusCode}` : ''}）`,
  );
}

export async function createCosStore(target, credentials, { client: injectedClient } = {}) {
  let client = injectedClient;
  if (!client) {
    const { default: COS } = await import('cos-nodejs-sdk-v5');
    client = new COS({ ...credentials, Protocol: 'https:', Timeout: 60000 });
  }
  const common = { Bucket: target.bucket, Region: target.region };
  const call = async (method, params, operation) => {
    try {
      return await client[method]({ ...common, ...params });
    } catch (error) {
      if (method === 'headObject' && error.statusCode === 404) return null;
      throw cloudError(error, operation);
    }
  };
  const requireScopedKey = (key) => {
    if (
      typeof key !== 'string' ||
      !key.startsWith(`${target.prefix}/`) ||
      key.includes('\\') ||
      key
        .slice(target.prefix.length + 1)
        .split('/')
        .some((part) => !part || part === '.' || part === '..')
    ) {
      throw new Error('COS 操作超出了当前环境的发布目录');
    }
  };
  const source = (key) =>
    `${target.bucket}.cos.${target.region}.myqcloud.com/${key.split('/').map(encodeURIComponent).join('/')}`;
  return {
    async check() {
      const data = await call('getBucketLocation', {}, '查询桶地域');
      if (data.LocationConstraint !== target.region)
        throw new Error('桶实际地域与 config/deploy.json 不一致');
    },
    async isEmpty() {
      // The first documentation release has tens of thousands of files. A scoped list
      // can avoid an individual HEAD for each missing object in the initial plan.
      try {
        const data = await call(
          'getBucket',
          { Prefix: `${target.prefix}/`, MaxKeys: 1 },
          '查询发布目录',
        );
        return (
          Array.isArray(data.Contents) &&
          data.Contents.length === 0 &&
          String(data.IsTruncated) === 'false'
        );
      } catch {
        // Listing permission is optional; individual HEAD requests remain sufficient.
        return false;
      }
    },
    async list() {
      const objects = new Map();
      let marker = '';
      while (true) {
        const data = await call('getBucket', {
          Prefix: `${target.prefix}/`, MaxKeys: 1000, Marker: marker,
        }, '列出 COS 发布目录');
        for (const item of data.Contents || []) {
          objects.set(item.Key, {
            etag: item.ETag,
            size: Number(item.Size),
            lastModified: item.LastModified,
          });
        }
        if (String(data.IsTruncated) !== 'true') return objects;
        const next = data.NextMarker || data.Contents?.at(-1)?.Key;
        if (!next || next === marker) throw new Error('COS 对象列表分页异常');
        marker = next;
      }
    },
    async head(key) {
      requireScopedKey(key);
      const data = await call('headObject', { Key: key }, '查询 COS 文件');
      if (!data) return null;
      const h = headers(data);
      return {
        etag: h.etag || data.ETag,
        size: Number(h['content-length']),
        contentType: h['content-type'] || '',
        cacheControl: h['cache-control'] || '',
        contentDisposition: h['content-disposition'] || '',
        contentEncoding: h['content-encoding'] || '',
        sha256: h['x-cos-meta-docs-sha256'] || '',
        release: h['x-cos-meta-docs-release'] || '',
      };
    },
    async copy(destination, original, etag) {
      requireScopedKey(destination);
      requireScopedKey(original);
      if (!etag) throw new Error('缺少源文件 ETag，不能执行覆盖前备份或恢复');
      await call(
        'putObjectCopy',
        {
          Key: destination,
          CopySource: source(original),
          MetadataDirective: 'Copy',
          CopySourceIfMatch: etag,
        },
        '备份或恢复 COS 文件',
      );
    },
    async put(file, release) {
      requireScopedKey(file.key);
      const body = await readFile(file.filename);
      if (digest(body, 'sha256') !== file.sha256)
        throw new Error(`上传前本地文件已变化：${file.relative}`);
      await call(
        'putObject',
        {
          Key: file.key,
          Body: body,
          ContentLength: body.length,
          ContentType: file.contentType,
          CacheControl: file.cacheControl,
          ContentMD5: file.md5Base64,
          'x-cos-meta-docs-sha256': file.sha256,
          'x-cos-meta-docs-release': release,
        },
        '上传 COS 文件',
      );
    },
  };
}

export async function planDeployment(files, store, { listed } = {}) {
  if (!listed && store.isEmpty && (await store.isEmpty())) {
    return files.map((file) => ({ ...file, previous: null, changed: true }));
  }
  // Listing is enough to identify missing objects. Existing objects still need
  // their individual metadata, and writes recheck the remote ETag before PUT.
  if (!listed && store.list) {
    try { listed = await store.list(); } catch { /* Listing permission is optional. */ }
  }
  const entries = files.map((file) => ({ ...file }));
  await parallel(
    entries,
    async (file) => {
      file.previous = listed && !listed.has(file.key) ? null : await store.head(file.key);
      file.changed = !sameFile(file, file.previous);
    },
    32,
  );
  return entries;
}

// The previous successful release verified metadata for its complete artifact.
// Recheck content changes, runtime configuration and objects modified since then.
export async function planIncrementalDeployment(
  files,
  store,
  { baselineFiles, listed, verifiedSince, alwaysCheck = [] },
) {
  const baseline = new Map(baselineFiles.map((file) => [file.key, file]));
  const explicit = new Set(alwaysCheck);
  const cutoff = Math.floor(Date.parse(verifiedSince) / 1000) * 1000;
  const candidates = [];
  for (const file of files) {
    const previous = baseline.get(file.key);
    const sameBuild = previous && previous.sha256 === file.sha256 &&
      sameFile(file, { ...previous, etag: previous.md5 });
    if (explicit.has(file.relative) || !sameBuild) {
      candidates.push(file);
      continue;
    }
    const remote = listed.get(file.key);
    if (cleanEtag(remote?.etag) !== file.md5 || remote?.size !== file.size) {
      return { reason: `未变更文件的 COS 内容与发布基准不一致：${file.relative}` };
    }
    const modified = Date.parse(remote.lastModified);
    if (!Number.isFinite(modified) || !Number.isFinite(cutoff) || modified >= cutoff) {
      candidates.push(file);
    }
  }

  // Always HEAD candidates, including new paths; the regular upload preflight
  // then backs up and conditionally overwrites only actual remote differences.
  const checked = await planDeployment(candidates, { head: (key) => store.head(key) });
  for (const entry of checked) {
    if (!entry.changed || explicit.has(entry.relative)) continue;
    const previous = baseline.get(entry.key);
    if (previous ? !sameFile(previous, entry.previous) : entry.previous !== null) {
      return { reason: `候选文件的 COS 元数据与发布基准不一致：${entry.relative}` };
    }
  }
  const byKey = new Map(checked.map((entry) => [entry.key, entry]));
  return {
    entries: files.map((file) => byKey.get(file.key) || {
      ...file,
      previous: listed.get(file.key),
      changed: false,
    }),
    headChecks: checked.length,
  };
}

export async function saveReceipt(filename, receipt) {
  if (!filename) return;
  await mkdir(path.dirname(filename), { recursive: true });
  const pending = `${filename}.tmp`;
  await writeFile(pending, JSON.stringify(receipt, null, 2) + '\n', { mode: 0o600 });
  await rename(pending, filename);
}

export async function publishFiles({
  target,
  entries,
  store,
  receiptFile,
  recoveryUrls = [],
  log = console.log,
  releaseId = new Date().toISOString().replace(/[:.]/g, '-') + '-' + randomUUID().slice(0, 8),
}) {
  const changed = entries.filter((f) => f.changed);
  const receipt = {
    releaseId,
    environment: target.environment,
    bucket: target.bucket,
    prefix: target.prefix,
    publicBaseUrl: target.publicBaseUrl,
    startedAt: new Date().toISOString(),
    status: 'preparing',
    files: changed.map(({ filename, ...file }) => ({
      ...file,
      backupKey: file.previous
        ? `${target.prefix}/.deploy-backups/${releaseId}/${file.key.slice(target.prefix.length + 1)}`
        : null,
      attempted: false,
    })),
    uploaded: 0,
    unchanged: entries.length - changed.length,
    cdnTaskIds: [],
    cdnPendingUrls: [...new Set([...recoveryUrls, ...cdnUrls(target, entries)])],
  };
  const byKey = new Map(receipt.files.map((f) => [f.key, f]));
  await saveReceipt(receiptFile, receipt);
  try {
    // Every replaced object has a server-side backup before the first site write.
    await parallel(
      changed.filter((f) => f.previous),
      async (file) => {
        await store.copy(byKey.get(file.key).backupKey, file.key, file.previous.etag);
      },
      12,
    );
    receipt.status = 'uploading';
    await saveReceipt(receiptFile, receipt);
    let nextReport = 1000;
    for (const phase of [0, 1, 4, 5]) {
      const group = changed.filter((f) => f.phase === phase);
      if (!group.length) continue;
      for (const file of group) byKey.get(file.key).attempted = true;
      await saveReceipt(receiptFile, receipt);
      await parallel(
        group,
        async (file) => {
          const current = await store.head(file.key);
          if ((current?.etag ?? null) !== (file.previous?.etag ?? null))
            throw new Error(`远端文件在发布期间发生变化：${file.relative}`);
          await store.put(file, releaseId);
          const remote = await store.head(file.key);
          if (!sameFile(file, remote) || remote.sha256 !== file.sha256)
            throw new Error(`上传校验失败：${file.relative}`);
          receipt.uploaded++;
          if (receipt.uploaded >= nextReport) {
            log(`[${target.environment}] 已上传并校验 ${receipt.uploaded} / ${changed.length} 个文件`);
            nextReport += 1000;
          }
        },
        64,
      );
      await saveReceipt(receiptFile, receipt);
      log(`已完成发布阶段 ${phase + 1}：${group.length} 个文件`);
    }
    receipt.status = 'uploaded';
    receipt.uploadedAt = new Date().toISOString();
    await saveReceipt(receiptFile, receipt);
    return receipt;
  } catch (error) {
    receipt.status = 'upload_failed';
    receipt.error = error.message;
    receipt.rollback = [];
    for (const file of receipt.files.filter((f) => f.attempted).reverse()) {
      try {
        const current = await store.head(file.key);
        if (current?.release !== releaseId) continue;
        if (!file.previous) {
          receipt.rollback.push({ key: file.key, status: 'new_file_retained' });
          continue;
        }
        const backup = await store.head(file.backupKey);
        if (!backup) throw new Error('备份不存在');
        await store.copy(file.key, file.backupKey, backup.etag);
        receipt.rollback.push({ key: file.key, status: 'restored' });
      } catch {
        receipt.rollback.push({ key: file.key, status: 'restore_failed' });
      }
    }
    await saveReceipt(receiptFile, receipt);
    throw new Error(`${error.message}；发布未完成，请查看回执 ${receiptFile || releaseId}`);
  }
}

export function cdnUrls(target, files) {
  if (!target.cdn) return [];
  const paths = new Set();
  for (const file of files) {
    if (!file.relative.startsWith('docs/')) throw new Error('CDN URL outside /docs/');
    if (!file.changed || (immutableAsset(file.relative) && !file.previous)) continue;
    const encoded = file.relative.split('/').map(encodeURIComponent).join('/');
    paths.add(`/${encoded}`);
    // Both the directory URL and explicit index.html can cache the same page.
    if (encoded === 'index.html' || encoded.endsWith('/index.html')) {
      const directory = encoded.slice(0, -'index.html'.length);
      paths.add(`/${directory}`);
      if (directory) paths.add(`/${directory.slice(0, -1)}`);
    }
  }
  const bases = target.cdnBaseUrls ?? [target.publicBaseUrl];
  return bases.flatMap(base => [...paths].map(pathname => new URL(pathname, base).href));
}

export async function createCdnClient(credentials) {
  const { default: sdk } = await import('tencentcloud-sdk-nodejs-cdn');
  return new sdk.cdn.v20180606.Client({
    credential: {
      secretId: credentials.SecretId,
      secretKey: credentials.SecretKey,
      token: credentials.SecurityToken,
    },
    region: '',
    profile: { httpProfile: { endpoint: 'cdn.tencentcloudapi.com', reqTimeout: 30 } },
  });
}

export async function refreshCdn({
  client,
  receipt,
  receiptFile,
  batchSize = 1000,
  timeoutMs = 300000,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  now = Date.now,
}) {
  try {
    if (
      !Number.isInteger(batchSize) ||
      batchSize < 1 ||
      batchSize > 1000 ||
      (receipt.cdnActiveTask &&
        (!Number.isInteger(receipt.cdnActiveTask.count) ||
          receipt.cdnActiveTask.count < 1 ||
          (!receipt.cdnActiveTask.directory && receipt.cdnActiveTask.count > receipt.cdnPendingUrls.length)))
    )
      throw new Error('CDN 刷新回执或批次大小无效');
    receipt.status = 'cdn_refreshing';
    await saveReceipt(receiptFile, receipt);
    while (receipt.cdnPendingUrls.length || receipt.cdnDirectoryUrl || receipt.cdnDirectoryUrls?.length) {
      if (!receipt.cdnActiveTask) {
        const directory = receipt.cdnDirectoryUrl ?? receipt.cdnDirectoryUrls?.[0];
        const urls = receipt.cdnPendingUrls.slice(0, batchSize);
        const result = directory
          ? await client.PurgePathCache({ Paths: [directory], FlushType: 'delete', UrlEncode: false })
          : await client.PurgeUrlsCache({ Urls: urls, UrlEncode: false });
        if (!result.TaskId) throw new Error('CDN 刷新未返回任务编号');
        receipt.cdnActiveTask = { id: result.TaskId, count: directory ? 1 : urls.length, directory };
        receipt.cdnTaskIds.push(result.TaskId);
        await saveReceipt(receiptFile, receipt);
      }
      const task = receipt.cdnActiveTask;
      const deadline = now() + timeoutMs;
      let complete = false;
      let sawRecords = false;
      while (now() < deadline && !complete) {
        const rows = [];
        let total = 1;
        for (let offset = 0; offset < total; offset += 100) {
          const result = await client.DescribePurgeTasks({
            TaskId: task.id,
            Limit: 100,
            Offset: offset,
          });
          rows.push(...(result.PurgeLogs ?? []));
          total = result.TotalCount ?? rows.length;
          if (!result.PurgeLogs?.length) break;
        }
        if (rows.some((row) => row.Status === 'fail')) {
          delete receipt.cdnActiveTask;
          throw new Error('CDN 刷新任务失败');
        }
        sawRecords ||= rows.length > 0;
        complete =
          total >= task.count && rows.length >= total && rows.every((row) => row.Status === 'done');
        if (!complete) await sleep(2000);
      }
      if (!complete) {
        // A task may no longer be queryable after a long interruption. Its URLs remain pending.
        if (!sawRecords) delete receipt.cdnActiveTask;
        throw new Error('CDN 刷新仍在处理中');
      }
      if (task.directory) {
        receipt.cdnPendingUrls = receipt.cdnPendingUrls.filter(url => !url.startsWith(task.directory));
        if (receipt.cdnDirectoryUrl === task.directory) delete receipt.cdnDirectoryUrl;
        if (receipt.cdnDirectoryUrls) {
          receipt.cdnDirectoryUrls = receipt.cdnDirectoryUrls.filter(url => url !== task.directory);
        }
      } else {
        receipt.cdnPendingUrls.splice(0, task.count);
      }
      delete receipt.cdnActiveTask;
      await saveReceipt(receiptFile, receipt);
    }
    receipt.status = 'deployed';
    receipt.completedAt = new Date().toISOString();
    delete receipt.cdnError;
    await saveReceipt(receiptFile, receipt);
  } catch (error) {
    receipt.status = 'uploaded_cdn_incomplete';
    receipt.cdnError = cloudError(error, 'CDN 刷新').message;
    await saveReceipt(receiptFile, receipt);
    throw new Error(`COS 上传已完成，CDN 刷新未完成；可重新执行发布命令重试。回执：${receiptFile}`);
  }
}
