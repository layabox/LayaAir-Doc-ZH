/** 单版本构建也包含其实际引用的其他版本图片，保留原始发布 URL。 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, bookDir, outputDir, target } from './target.mjs';
import { editionImagePath } from './lib/edition-images.mjs';
import { editionRoot } from './lib/published-routes.mjs';

const referenced = new Set();
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.isFile() && file.endsWith('.html')) {
      const html = fs.readFileSync(file, 'utf8');
      for (const match of html.matchAll(/\b(?:href|src|poster|data-src|srcset)=["']([^"']+)["']/gi)) {
        for (const url of match[1].split(/,\s*/).map(value => value.trim().split(/\s+/)[0])) {
          const relative = editionImagePath(url);
          if (relative && !relative.startsWith(target + '/')) referenced.add(relative);
        }
      }
    }
  }
}
walk(outputDir);
for (const relative of referenced) {
  const source = path.join(ROOT, 'public', relative);
  const [language, version, ...parts] = relative.split('/');
  const destination = path.join(bookDir, editionRoot(language, version), ...parts);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) throw new Error('Missing shared image: ' + relative);
  // 完整构建中其他版本可能已经输出了这张图片。
  if (fs.existsSync(destination) && fs.statSync(destination).size === fs.statSync(source).size &&
      fs.readFileSync(source).equals(fs.readFileSync(destination))) continue;
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}
console.log(`跨版本图片引用: ${referenced.size}`);
