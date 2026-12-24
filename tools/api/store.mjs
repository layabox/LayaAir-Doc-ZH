/** Version manifests and immutable, content-addressed API data. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { VERSIONS } from '../lib/published-routes.mjs';

export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const symbolHash = bytes => digest(bytes).slice(0, 12);
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const jsonBytes = value => JSON.stringify(value, null, 2) + '\n';
const manifestFile = (root, version) => path.join(root, 'versions', version + '.json');
const symbolFilename = (slug, hash) => slug + '-' + hash + '.json';

function atomicWrite(file, bytes) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temp = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temp, bytes);
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

function writeShared(file, bytes) {
  if (fs.existsSync(file)) {
    if (!fs.readFileSync(file).equals(Buffer.from(bytes))) throw Error('Conflicting shared API file: ' + file);
    return;
  }
  atomicWrite(file, bytes);
}

export function readManifest(root, version) {
  const manifest = readJson(manifestFile(root, version));
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest) ||
      Object.keys(manifest).length === 0) {
    throw Error('Invalid API manifest: ' + version);
  }
  for (const [slug, hash] of Object.entries(manifest)) {
    if (!/^[\w$-]+$/.test(slug) || typeof hash !== 'string' || !/^[a-f0-9]{12}$/.test(hash)) {
      throw Error('Invalid API symbol reference: ' + slug);
    }
  }
  return manifest;
}

export function loadVersion(root, version) {
  // A concurrent update may replace a manifest while an earlier build reads it.
  // Retry that read if its old, unreferenced data was collected.
  for (let attempt = 0; attempt < 3; attempt++) {
    const manifest = readManifest(root, version);
    try {
      const symbols = [];
      const index = [];
      for (const [slug, hash] of Object.entries(manifest)) {
        const bytes = fs.readFileSync(path.join(root, 'symbols', symbolFilename(slug, hash)));
        if (hash !== symbolHash(bytes)) throw Error('Invalid API symbol hash: ' + slug);
        const { search, ...symbol } = JSON.parse(bytes);
        if (symbol.slug !== slug) throw Error('API symbol and manifest disagree: ' + slug);
        const memberCount = symbol.sections.reduce((n, section) => n + section.members.length, 0);
        const { name, shortName, kind, deprecated } = symbol;
        index.push({ slug, name, shortName, kind, ...englishField("summary",search.summary,search["summary-en"]), letter: search.letter, memberCount, deprecated, keywords: search.keywords });
        symbols.push(symbol);
      }
      const kindCounts = {};
      for (const item of index) kindCounts[item.kind] = (kindCounts[item.kind] || 0) + 1;
      const memberCount = index.reduce((n, item) => n + item.memberCount, 0);
      const meta = { version, symbolCount: index.length, memberCount, kindCounts };
      return { manifest, meta, index, symbols };
    } catch (error) {
      if (error.code !== 'ENOENT' ||
          JSON.stringify(readManifest(root, version)) === JSON.stringify(manifest)) throw error;
    }
  }
  throw Error('API manifest changed repeatedly during build: ' + version);
}

export function withUpdateLock(root, run) {
  const lock = path.join(root, '.update-lock');
  fs.mkdirSync(root, { recursive: true });
  try {
    fs.mkdirSync(lock);
  } catch (error) {
    if (error.code === 'EEXIST') throw Error('Another API update is in progress: ' + lock);
    throw error;
  }
  try {
    return run();
  } finally {
    fs.rmdirSync(lock);
  }
}

export function publishVersion(root, version, data, englishData) {
  const index = readJson(path.join(data, 'index.json'));
  const meta = readJson(path.join(data, 'meta.json'));
  const memberCount=index.reduce((total,item)=>total+item.memberCount,0);
  if(!index.length || new Set(index.map(item=>item.slug)).size!==index.length ||
     index.length!==meta.symbolCount || memberCount!==meta.memberCount) {
    throw Error('Parsed API index is incomplete: '+version);
  }
  if(englishData){
    const englishIndex=readJson(path.join(englishData,'index.json'));
    const englishMeta=readJson(path.join(englishData,'meta.json'));
    if(englishIndex.length!==index.length || englishMeta.memberCount!==memberCount ||
       englishIndex.some((item,i)=>item.slug!==index[i].slug || item.memberCount!==index[i].memberCount)){
      throw Error('English API index does not match the original: '+version);
    }
  }
  const translations = englishData ? translationMemory(root,version) : new Map();
  const symbols = Object.fromEntries(index.map(item => {
    const value = readJson(path.join(data, 'symbols', item.slug + '.json'));
    const { summary, letter, keywords } = item;
    const english = englishData ? readJson(path.join(englishData,'symbols',item.slug+'.json')) : value;
    const bytes = jsonBytes(combineLocalizedSymbol(value,english,{summary,letter,keywords},translations));
    const hash = symbolHash(bytes);
    writeShared(path.join(root, 'symbols', symbolFilename(item.slug, hash)), bytes);
    return [item.slug, hash];
  }));
  atomicWrite(manifestFile(root, version), jsonBytes(symbols));
  return symbols;
}

/** Remove data no longer referenced by any edition, preserving shared objects. */
export function pruneStore(root) {
  const refs = new Set();
  let total = 0;
  for (const file of fs.readdirSync(path.join(root, 'versions')).filter(name => name.endsWith('.json') && VERSIONS.includes(name.slice(0, -5)))) {
    const manifest = readManifest(root, file.slice(0, -5));
    for (const [slug, hash] of Object.entries(manifest)) refs.add(symbolFilename(slug, hash));
    total += Object.keys(manifest).length;
  }
  const directory = path.join(root, 'symbols');
  for (const file of fs.readdirSync(directory)) {
    if (!refs.has(file) && /-[a-f0-9]{12}\.json$/.test(file)) fs.unlinkSync(path.join(directory, file));
  }
  return { references: total, unique: refs.size };
}

// Store English text next to the corresponding original text. An absent
// suffix means the original value is also used on the English page.
const cjk = /[\u3400-\u9fff]/;
const meaningful = text => text && !cjk.test(text);
const translationKey = (symbol, member, field, text) => JSON.stringify([symbol.name,member?.signature || symbol.signature,field,text]);

function englishField(key, value, english) {
  return { [key]:value, ...(english !== undefined && english !== value ? { [key+'-en']:english } : {}) };
}

function translationMemory(root, version) {
  const memory = new Map();
  const versionsDir=path.join(root,'versions');
  if(!fs.existsSync(versionsDir))return memory;
  const files=new Set();
  for(const file of fs.readdirSync(versionsDir).filter(f=>/^3\.[0-4]\.json$/.test(f)&&f.slice(0,-5)>version).sort().reverse()){
    const manifest=readManifest(root,file.slice(0,-5));
    for(const [slug,hash] of Object.entries(manifest))files.add(symbolFilename(slug,hash));
  }
  for(const file of files){
    const symbol=readJson(path.join(root,'symbols',file));
    const add=(member)=>{
      const record=member || symbol;
      const pairs=[['summary',record.summary,record['summary-en']],...(record.meta||[]).map(item=>['meta:'+item.label,item.value,item['value-en']])];
      for(const [field,original,english] of pairs){
        if(cjk.test(original||'') && meaningful(english)) memory.set(translationKey(symbol,member,field,original),english);
      }
    };
    add(null);
    for(const section of symbol.sections)for(const member of section.members)add(member);
  }
  return memory;
}

export function combineLocalizedSymbol(symbol, english, search, memory = new Map()) {
  if(symbol.slug!==english.slug || symbol.signature!==english.signature)throw Error('English API declaration mismatch: '+symbol.slug);
  const enMembers=new Map(english.sections.flatMap(section=>section.members.map(member=>[member.id,member])));
  function combine(record, translated, member) {
    const out={};
    const recover=(field,value,next)=>{
      if(meaningful(next))return next;
      return memory.get(translationKey(symbol,member,field,value)) || next || value;
    };
    const meta=(record.meta||[]).map(item=>({
      label:item.label,
      ...englishField('value',item.value,recover('meta:'+item.label,item.value,translated?.meta?.find(other=>other.label===item.label)?.value))
    }));
    for(const [key,value] of Object.entries(record)){
      if(key==='summary')Object.assign(out,englishField(key,value,recover(key,value,translated?.summary)));
      else if(key==='meta')out.meta=meta;
      else if(key==='deprecatedReason') {
        const deprecated=meta.find(item=>item.label==='已弃用');
        Object.assign(out,englishField(key,value,deprecated?.['value-en'] ?? translated?.deprecatedReason ?? value));
      }
      else if(key==='sections')out.sections=value.map(section=>({...section,members:section.members.map(item=>combine(item,enMembers.get(item.id),item))}));
      else out[key]=value;
    }
    return out;
  }
  const result=combine(symbol,english,null);
  const enSummary=(result['summary-en']??result.summary??'').replace(/\s+/g,' ').trim().slice(0,160);
  result.search={...englishField('summary',search.summary,enSummary),letter:search.letter,keywords:search.keywords};
  return result;
}

function localizeFields(record,language) {
  const out={};
  for(const [key,value] of Object.entries(record)) {
    if(key.endsWith('-en'))continue;
    if(key==='meta' || key==='members' || key==='sections')out[key]=value.map(item=>localizeFields(item,language));
    else out[key]=language==='en' ? record[key+'-en']??value : value;
  }
  return out;
}

export function localizedSnapshot(snapshot,language) {
  const symbols=snapshot.symbols.map(symbol=>localizeFields(symbol,language));
  const index=snapshot.index.map(item=>localizeFields(item,language));
  return {...snapshot,meta:{...snapshot.meta,language},index,symbols};
}
