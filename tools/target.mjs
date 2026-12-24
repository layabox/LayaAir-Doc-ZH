import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { editionRoot, VERSIONS } from './lib/published-routes.mjs';

export const ROOT = fileURLToPath(new URL('../', import.meta.url));
export const bookDir = process.env.DOC_BOOK_DIR || path.join(ROOT, '_book');
export const LANGUAGES = ['zh', 'en'];
export { VERSIONS };
export const language = process.env.DOC_LANG || 'zh';
export const version = process.env.DOC_VERSION || '3.4';
if (!LANGUAGES.includes(language) || !VERSIONS.includes(version)) {
  throw new Error(`Invalid documentation target: ${language}/${version}`);
}
export const target = `${language}/${version}`;
export const base = editionRoot(language, version);
export const siteRoot = editionRoot(language, version);
export const docsDir = path.join(ROOT, 'src/content/docs', target);
export const publicDir = path.join(ROOT, 'public', target);
export const sidebarFile = path.join(ROOT, 'src/navigation', language, `${version}.json`);
export const publishedDir = path.join(bookDir, base);
export const stagedBuild = process.env.DOC_GUIDE_STAGE === '1';
export const guideStagingDir = path.join(ROOT, '_book', '.guide-build', target);
export const outputDir = stagedBuild ? guideStagingDir : publishedDir;
export const locale = language === 'zh' ? 'zh-CN' : 'en';
