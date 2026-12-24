/** Install one audited guide build alongside its API and other editions. */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, outputDir, publishedDir, stagedBuild, VERSIONS } from './target.mjs';

if (!stagedBuild) throw new Error('Guide installation requires a staged build');
const manifestName = 'guide-artifacts.json';
const manifestPath = path.join(publishedDir, manifestName);
const reserved = new Set(['api', 'api-index.json', 'api-build.json', 'sources.json', 'api-base.css', 'document-tabs.css', 'document-toolbar.css', 'document-tools.js', 'en', ...VERSIONS]);
const entries = fs.readdirSync(outputDir);
const previous = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : [];
const replacing = new Set([...previous, ...entries, manifestName]);
for (const name of replacing) {
  if (typeof name !== 'string' || path.basename(name) !== name || name === '.' || name === '..' || reserved.has(name)) {
    throw new Error('Guide output collides with a reserved edition artifact: ' + name);
  }
}
fs.writeFileSync(path.join(outputDir, manifestName), JSON.stringify(entries, null, 2) + '\n');
fs.mkdirSync(publishedDir, { recursive: true });
const backup = fs.mkdtempSync(path.join(ROOT, '_book', '.guide-backup-'));
const moved = [];
const installed = [];
try {
  for (const name of replacing) {
    const file = path.join(publishedDir, name);
    if (!fs.existsSync(file)) continue;
    fs.renameSync(file, path.join(backup, name));
    moved.push(name);
  }
  for (const name of [...entries, manifestName]) {
    fs.renameSync(path.join(outputDir, name), path.join(publishedDir, name));
    installed.push(name);
  }
} catch (error) {
  try {
    for (const name of installed.reverse()) fs.renameSync(path.join(publishedDir, name), path.join(outputDir, name));
    for (const name of moved.reverse()) fs.renameSync(path.join(backup, name), path.join(publishedDir, name));
  } catch (rollbackError) {
    throw new Error(`Guide rollback failed; previous output is preserved in ${backup}`, { cause: rollbackError });
  }
  fs.rmSync(backup, { recursive: true, force: true });
  throw error;
}
fs.rmSync(backup, { recursive: true, force: true });
fs.rmdirSync(outputDir);
console.log('Installed flat guide edition:', path.relative(ROOT, publishedDir));
