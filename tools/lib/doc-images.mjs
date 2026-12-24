/** 文档图片路径转换及扁平资源目录约定。 */
import path from 'node:path';

export const DOCS_PREFIX = 'src/content/docs/';

/** 从任意 filePath 得到 docs 下页面目录（posix，无首尾斜杠），如 `2D/dom`；根页为 `''` */
export function pageDirFromFilePath(filePath) {
	if (!filePath) return null;
	const normalized = String(filePath).replace(/\\/g, '/');
	const idx = normalized.indexOf(DOCS_PREFIX);
	let rel = idx >= 0
		? normalized.slice(idx + DOCS_PREFIX.length)
		: normalized.replace(/^\.?\//, '');
	rel = rel.replace(/^(?:zh|en)\/(?:[12]\.x|3\.[0-4])\//, '');
	if (!rel || rel.includes('..')) return null;
	const slash = rel.lastIndexOf('/');
	if (slash < 0) return ''; // 根下的 index.mdx / services.md
	return rel.slice(0, slash);
}

/** 相对路径 → 站内绝对路径（以 / 开头）；已是绝对/外链则原样返回 */
export function toSiteAbsolute(url, pageDir) {
	if (url == null || typeof url !== 'string') return url;
	const u = url.trim();
	if (!u || /^(https?:|data:|\/\/|#)/i.test(u)) return u;
	if (u.startsWith('/')) return u;
	if (pageDir == null) return u;

	const base = pageDir ? pageDir.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '') + '/' : '';
	const joined = path.posix.normalize(base + u.replace(/^\.\//, ''));
	if (!joined || joined.startsWith('..')) return u;
	return '/' + joined.replace(/^\/+/, '');
}

/** 新图使用教程的一级分类和文件名前缀，版本下只保留一层资源目录。 */
export function flatImageLocation(relativeDoc) {
	const parts = relativeDoc.replace(/\\/g, '/').toLowerCase().split('/');
	const stem = parts.pop().replace(/\.mdx?$/, '');
	const sanitize = value => value.replace(/[^a-z0-9_.-]+/g, '-').replace(/^-+|-+$/g, '');
	const category = sanitize(parts.shift() || 'img') || 'img';
	if (stem !== 'index' || parts.length === 0) parts.push(stem);
	const prefix = sanitize(parts.join('-')).slice(0, 160) || 'image';
	return { category, prefix: prefix + '-' };
}
