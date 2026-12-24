import fs from 'node:fs';
import path from 'node:path';
import { parseEditionPath } from './published-routes.mjs';

const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.bmp': 'image/bmp', '.ico': 'image/x-icon', '.avif': 'image/avif',
  '.tif': 'image/tiff', '.tiff': 'image/tiff', '.image': 'application/octet-stream',
};
const ED = /^\/(?:zh|en)\/(?:[12]\.x|3\.[0-4])\//;

/** 版本资源 URL 对应 public 中的直接路径。 */
export function editionImagePath(url) {
  const published = parseEditionPath(url);
  if (published) url = `/${published.language}/${published.version}/${published.relative}`;
  if (!ED.test(url)) return null;
  let pathname;
  try { pathname = decodeURIComponent(url.split(/[?#]/, 1)[0]); } catch { return null; }
  if (pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').some(s => s === '..' || s === '.')) return null;
  return MIME[path.extname(pathname).toLowerCase()] ? pathname.slice(1) : null;
}

export function serveEditionImages(publicRoot) {
  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    // Vite may strip the current edition's base from req.url before invoking middleware.
    const relative = editionImagePath(req.originalUrl || req.url || '');
    if (!relative) return next();
    const file = path.join(publicRoot, relative);
    let stat;
    try { stat = fs.statSync(file); } catch { return next(); }
    if (!stat.isFile()) return next();
    res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()]);
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Cache-Control', 'no-cache');
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  };
}

/** 计算一篇教程对同一图片的引用次数，支持显式版本路径及发布路径。 */
export function countImageReferences(docsRoot, file, text, imageUrl) {
  const expected = editionImagePath(imageUrl);
  if (!expected) return 0;
  const name = path.posix.basename(expected);
  const relative = path.relative(docsRoot, file).split(path.sep).join('/');
  const [lang, version, ...segments] = relative.split('/');
  const dir = segments.slice(0, -1).join('/').toLowerCase();
  const edition = lang + '/' + version;
  let matches = 0;
  for (const match of text.matchAll(/(?:\]\(\s*<?|\]:\s*<?|["'])([^"'<>\s)]+)(?=[)"'\s>]|$)/g)) {
    let url;
    try { url = decodeURIComponent(match[1].split(/[?#]/, 1)[0]); } catch { continue; }
    if (!url.endsWith('/' + name) && url !== name) continue;
    if (/^(?:[a-z]+:|\/\/)/i.test(url)) continue;
    const resolved = editionImagePath(url) ||
      edition + '/' + (url.startsWith('/') ? url.slice(1) : path.posix.normalize([dir, url].filter(Boolean).join('/')));
    if (resolved.toLowerCase() === expected.toLowerCase()) matches++;
  }
  return matches;
}

// 换图和会话回收都不能影响其他引用同一图片的文档。
export function imageUsedElsewhere(docsRoot, currentFile, imageUrl, currentContent) {
  if (!editionImagePath(imageUrl)) return false;
  const count = (file, text) => countImageReferences(docsRoot, file, text, imageUrl);
  if (count(currentFile, currentContent) > 1) return true;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory() && !['img', 'images', 'gif'].includes(entry.name)) {
        if (walk(file)) return true;
      } else if (entry.isFile() && file !== currentFile && /\.mdx?$/i.test(file)) {
        if (count(file, fs.readFileSync(file, 'utf8'))) return true;
      }
    }
    return false;
  }
  return walk(docsRoot);
}
