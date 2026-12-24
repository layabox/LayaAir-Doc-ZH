/** Render the versioned API references from the shared JSON store. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, bookDir, VERSIONS } from './target.mjs';
import { editionRoot } from './lib/published-routes.mjs';
import { build } from 'esbuild';
import { loadVersion, localizedSnapshot } from './api/store.mjs';
import { renderApi } from './api/render-api.mjs';

const requested = process.argv.slice(2);
const versions = requested.length ? [...new Set(requested)] : VERSIONS;
if (versions.some(version => !VERSIONS.includes(version))) throw Error('Expected an API edition from: ' + VERSIONS.join(', '));
const commit = execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const docs = path.join(bookDir, 'docs');
fs.mkdirSync(docs, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'tools/api/base.css'), path.join(docs, 'api-base.css'));
fs.copyFileSync(path.join(ROOT, 'src/styles/document-tabs.css'), path.join(docs, 'document-tabs.css'));
fs.copyFileSync(path.join(ROOT, 'src/styles/document-toolbar.css'), path.join(docs, 'document-toolbar.css'));
await build({entryPoints:[path.join(ROOT,'src/utils/document-tools.ts')],bundle:true,format:'iife',platform:'browser',target:'es2022',outfile:path.join(docs,'document-tools.js'),define:{'import.meta.env.DEV':'false'},logLevel:'silent'});

function writeJson(file, value) {
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
}

for (const version of versions) {
  const snapshot = loadVersion(path.join(ROOT, 'src', 'api'), version);
  const symbols = snapshot.meta.symbolCount;
  for (const language of ['zh','en']) {
    const edition = path.join(bookDir, editionRoot(language, version));
    fs.mkdirSync(edition,{recursive:true});
    const other = language==='en'?'zh':'en';
    const counterpart=path.join(bookDir, editionRoot(other, version), 'index.html');
    const guide=path.join(edition,'index.html');
    if(!fs.existsSync(guide)&&fs.existsSync(counterpart)){
      const target=editionRoot(other,version)+'/index.html';
      fs.writeFileSync(guide,'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url='+target+'"><a href="'+target+'">LayaAir Tutorials</a>');
    }
    const temp = fs.mkdtempSync(path.join(os.tmpdir(),'laya-api-build-'));
    try {
      renderApi(localizedSnapshot(snapshot,language),temp);
      const rows=JSON.parse(fs.readFileSync(path.join(temp,'api-index.json'),'utf8'));
      if(rows.length!==symbols || !rows.every(row=>fs.existsSync(path.join(temp,row.url)))) throw Error('Incomplete API output: '+language+'/'+version);
      const api=path.join(edition,'api'), replacement=path.join(edition,'.api-next-'+process.pid), previous=path.join(edition,'.api-prev-'+process.pid);
      fs.cpSync(path.join(temp,'api'),replacement,{recursive:true});
      if(fs.existsSync(api))fs.renameSync(api,previous);
      try{fs.renameSync(replacement,api);}catch(error){if(fs.existsSync(previous))fs.renameSync(previous,api);throw error;}
      fs.rmSync(previous,{recursive:true,force:true});
      writeJson(path.join(edition,'sources.json'),{guides:commit});
      writeJson(path.join(edition,'api-build.json'),{commit,version,symbols});
      fs.copyFileSync(path.join(temp,'api-index.json'),path.join(edition,'api-index.json'));
      console.log(`API ${language}/${version}: ${symbols} symbols, rendered from JSON`);
    } finally {fs.rmSync(temp,{recursive:true,force:true});}
  }
}
