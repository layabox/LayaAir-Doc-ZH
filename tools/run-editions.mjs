import fs from 'node:fs';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { ROOT, LANGUAGES, VERSIONS } from './target.mjs';

const [command, lang, version, ...rest] = process.argv.slice(2);
const website = command === 'build-website';
const building = command === 'build' || website;
if (!building && !['dev', 'audit'].includes(command)) throw new Error('Use build, build-website, dev or audit');
if ((lang && !LANGUAGES.includes(lang)) || (version && !VERSIONS.includes(version))) throw new Error('Use zh or en and one of: ' + VERSIONS.join(', '));
if (website && lang) throw new Error('The website build always includes all documentation editions');
const targets = command === 'dev' ? [[lang || 'zh', version || '3.4']] :
  (lang ? [lang] : LANGUAGES).flatMap(l => (version ? [version] : VERSIONS).map(v => [l,v]));
const astro = path.join(ROOT, 'node_modules/astro/astro.js');
function run(args, env, executable = process.execPath) {
  const result = spawnSync(executable, args, {cwd: ROOT, env, stdio: 'inherit'});
  if (result.status !== 0) throw new Error(`Command failed: ${args.join(' ')}`);
}

function runEditions(env) {
  for (const [l, v] of targets) {
    const editionEnv = {...env, DOC_LANG: l, DOC_VERSION: v, DOC_GUIDE_STAGE: building ? '1' : '0'};
    console.log(`\n=== ${command} ${l}/${v} ===`);
    if (command === 'audit') { run(['tools/audit-build.mjs'], editionEnv); continue; }
    if (command === 'dev') { run([astro, 'dev', ...rest], editionEnv); continue; }
    fs.rmSync(path.join(ROOT, '.astro'), {recursive: true, force: true});
    fs.rmSync(path.join(ROOT, '_book', '.guide-build', l, v), {recursive: true, force: true});
    run([astro, 'build'], editionEnv);
    for (const name of ['normalize-build-routes','add-lazy','canonicalize-build-routes','share-guide-sidebar','version-pagefind','copy-cross-images','publish-edition','audit-build','install-guide-edition']) {
      run([`tools/${name}.mjs`], editionEnv);
    }
  }
  if (building) run(['tools/build-api.mjs', ...new Set(targets.map(([, v]) => v))], env);
  if ((building || command === 'audit') && !lang && !version) run(['tools/audit-editions.mjs'], env);
}

function buildWebsite(root, env) {
  const staging = fs.mkdtempSync(path.join(root, '.website-'));
  const output = path.join(staging, 'output');
  const backup = path.join(staging, 'previous');
  const destination = path.join(root, 'website');
  let preserveBackup = false;
  try {
    const websiteEnv = {...env, DOC_BOOK_DIR: output};
    runEditions(websiteEnv);
    run(['tools/prepare-website.py', output, ...VERSIONS], websiteEnv, 'python3');
    run(['tools/audit-editions.mjs'], websiteEnv);
    fs.writeFileSync(path.join(output, '.website-build.json'), JSON.stringify({format: 'docs-website-v1', commit: env.DOC_COMMIT}) + '\n');
    if (fs.existsSync(destination)) fs.renameSync(destination, backup);
    try {
      fs.renameSync(output, destination);
    } catch (error) {
      if (fs.existsSync(backup)) {
        preserveBackup = true;
        fs.renameSync(backup, destination);
        preserveBackup = false;
      }
      throw error;
    }
  } finally {
    if (!preserveBackup) fs.rmSync(staging, {recursive: true, force: true});
  }
}

if (!building) {
  runEditions(process.env);
} else {
  const root = path.join(ROOT, '_book');
  fs.mkdirSync(root, {recursive: true});
  const lock = path.join(root, '.build.lock');
  const handle = fs.openSync(lock, 'wx');
  try {
    fs.writeFileSync(handle, `${process.pid}\n`);
    const commit = execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).trim();
    const env = {...process.env, DOC_BOOK_DIR: root, DOC_COMMIT: commit};
    if (website) {
      buildWebsite(root, env);
    } else {
      runEditions(env);
      if (process.env.DOC_FILE_PREVIEW !== '0') run(['tools/build-file-preview.mjs'], env);
      else fs.writeFileSync(path.join(root, 'index.html'), '<!doctype html><meta http-equiv="refresh" content="0; url=./docs/"><a href="./docs/">LayaAir Tutorials</a>');
    }
  } finally {
    fs.closeSync(handle);
    fs.unlinkSync(lock);
  }
}
