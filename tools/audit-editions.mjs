import fs from 'node:fs';
import path from 'node:path';
import { bookDir, LANGUAGES, VERSIONS } from './target.mjs';
import { editionRoot } from './lib/published-routes.mjs';

const dist = bookDir;
let count = 0;
const failures = [];
function check(file) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src|poster|value)=["'](\/docs(?:\/[^"'?#]*)?)(?:[?#][^"']*)?["']/g)) {
    const target = path.join(dist, decodeURIComponent(match[1]));
    const exists = fs.existsSync(target) && fs.statSync(target).isFile() || fs.existsSync(path.join(target,'index.html'));
    count++;
    if (!exists) failures.push(`${path.relative(dist,file)} → ${match[1]}`);
  }
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith('.html')) check(file);
  }
}
for (const language of LANGUAGES) for (const version of VERSIONS) {
  const root = path.join(dist,editionRoot(language,version));
  if (!fs.existsSync(path.join(root,'index.html'))) failures.push(`Missing ${language}/${version}/index.html`);
  if (!fs.existsSync(path.join(root,'api/index.html'))) failures.push(`Missing API ${language}/${version}/index.html`);
}
walk(path.join(dist,'docs'));
console.log(`跨语言和版本链接: ${count} | 失败: ${failures.length}`);
for (const error of failures.slice(0,100)) console.error(error);
if (failures.length) process.exitCode = 1;
