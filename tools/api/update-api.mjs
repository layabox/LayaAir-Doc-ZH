/** Refresh one API edition from a declaration file. Normal builds read the JSON store. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT } from '../target.mjs';
import { API_UPDATE_VERSIONS } from '../lib/published-routes.mjs';
import { withUpdateLock, publishVersion, pruneStore } from './store.mjs';

const [version, declarationArg, ...extra] = process.argv.slice(2);
if (version === '1.x' || version === '2.x') throw Error('LayaAir ' + version + ' API is archived. api:update supports 3.x only.');
if (!API_UPDATE_VERSIONS.includes(version) || !declarationArg || extra.length) {
  throw Error('Usage: npm run api:update -- 3.4 /path/to/LayaAir.d.ts');
}
const declaration = path.resolve(declarationArg);
const root = path.join(ROOT, 'src', 'api');

withUpdateLock(root, () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'laya-api-update-'));
  try {
    // Both languages parse the same local snapshot, even if the engine rebuilds.
    const input = path.join(temp, 'LayaAir.d.ts');
    fs.copyFileSync(declaration,input);
    const parsed = path.join(temp, 'parsed');
    const data = path.join(temp, 'data');
    const parsedEnglish = path.join(temp,'parsed-en');
    const englishData = path.join(temp,'data-en');
    const run = (script, ...args) => execFileSync(process.execPath, [path.join(ROOT, 'tools/api', script), ...args], { stdio: 'inherit' });
    run('parse-declarations.cjs', input, parsed, version);
    run('extract-api-data.mjs', parsed, data);
    run('parse-declarations.cjs', input, parsedEnglish, version, 'en');
    run('extract-api-data.mjs', parsedEnglish, englishData);
    const manifest = publishVersion(root, version, data, englishData);
    const stats = pruneStore(root);
    console.log(`API ${version}: ${Object.keys(manifest).length} entries. Shared pool: ${stats.unique} JSON files for ${stats.references} references (${stats.references - stats.unique} reused).`);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
