/**
 * Remark 插件：把文档里的相对图片路径转成站内绝对路径，
 * 避免 Astro 把相对图走资源管线，并保证 slug 大小写与 public 一致。
 */
import { pageDirFromFilePath, toSiteAbsolute } from './lib/doc-images.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ROOT, publicDir as PUBLIC_DIR } from './target.mjs';
import { publishReference } from './lib/published-routes.mjs';
const imageSizeCache = new Map();

// Markdown 图片走 public，不经过 Astro 图片管线。读取 PNG 的 IHDR 尺寸并写入
// width/height，可在懒加载前预留正确高度，避免页内锚点被后续图片加载推离目标。
function pngDimensions(url) {
	const clean = String(url || '').split(/[?#]/, 1)[0];
	if (!/\.png$/i.test(clean)) return null;
	let pathname;
	try {
		pathname = decodeURIComponent(clean).replace(/^\/+/, '');
	} catch {
		return null;
	}
	const dir = /^(?:zh|en)\/(?:[12]\.x|3\.[0-4])\//.test(pathname) ? path.join(ROOT, 'public') : PUBLIC_DIR;
	const file = path.resolve(dir, pathname);
	if (!file.startsWith(path.resolve(dir) + path.sep)) return null;
	if (imageSizeCache.has(file)) return imageSizeCache.get(file);
	let dimensions = null;
	try {
		const fd = fs.openSync(file, 'r');
		const header = Buffer.alloc(24);
		const read = fs.readSync(fd, header, 0, header.length, 0);
		fs.closeSync(fd);
		const isPng =
			read === 24 &&
			header.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) &&
			header.toString('ascii', 12, 16) === 'IHDR';
		if (isPng) {
			const width = header.readUInt32BE(16);
			const height = header.readUInt32BE(20);
			if (width > 0 && height > 0) dimensions = { width, height };
		}
	} catch {
		// 图片缺失由构建审计统一报告；此处只跳过尺寸注入。
	}
	imageSizeCache.set(file, dimensions);
	return dimensions;
}

function withBase(url, base) {
  return publishReference(url, base);
}

function rewriteHtmlUrls(html, pageDir, base) {
	return html.replace(/(\b(?:href|src|poster)\s*=\s*["'])([^"']+)(["'])/gi, (_, a, url, c) => {
		const isImage = /\.(png|jpe?g|gif|webp|svg|bmp)(\?|#|$)/i.test(url);
		const resolved = isImage ? toSiteAbsolute(url, pageDir) : url;
		return a + withBase(resolved, base) + c;
	});
}

export function remarkDocImages({ base = '' } = {}) {
	base = ('/' + base).replace(/\/{2,}/g, '/').replace(/\/$/, '');
	if (base === '/') base = '';
	return (tree, file) => {
		const filePath = file.path || file.history?.[0] || '';
		const sourcePageDir = pageDirFromFilePath(filePath);
		// 部署到 Linux/Tengine 时路径区分大小写。公开资源目录统一为小写，
		// 文件名仍保留原始大小写。
		const pageDir = sourcePageDir == null ? null : sourcePageDir.toLowerCase();
		if (pageDir == null) return;

		const walk = (node) => {
			if (!node || typeof node !== 'object') return;
			if (node.type === 'image' && typeof node.url === 'string') {
				const publicUrl = toSiteAbsolute(node.url, pageDir);
				node.url = withBase(publicUrl, base);
				const dimensions = pngDimensions(publicUrl);
				if (dimensions) {
					node.data ||= {};
					node.data.hProperties = {
						...(node.data.hProperties || {}),
						width: dimensions.width,
						height: dimensions.height,
					};
				}
			} else if (
				(node.type === 'link' || node.type === 'definition') &&
				typeof node.url === 'string'
			) {
				node.url = withBase(node.url, base);
			} else if (node.type === 'html' && typeof node.value === 'string') {
				node.value = rewriteHtmlUrls(node.value, pageDir, base);
			} else if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
				if (Array.isArray(node.attributes)) {
					for (const attr of node.attributes) {
						if (
							attr?.type === 'mdxJsxAttribute' &&
							['href', 'src', 'poster', 'before', 'after'].includes(attr.name) &&
							typeof attr.value === 'string'
						) {
							const isImageAttr =
								attr.name !== 'href' &&
								/\.(png|jpe?g|gif|webp|svg|bmp)(\?|#|$)/i.test(attr.value);
							const resolved = isImageAttr ? toSiteAbsolute(attr.value, pageDir) : attr.value;
							attr.value = withBase(resolved, base);
						}
					}
				}
			}
			if (Array.isArray(node.children)) node.children.forEach(walk);
		};
		walk(tree);
	};
}
