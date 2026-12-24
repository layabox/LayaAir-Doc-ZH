/** Make a server-free preview from Astro's complete static pages. Website output under _book/docs is untouched. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parse, serialize } from 'parse5';
import { build } from 'esbuild';
import { ROOT } from './target.mjs';
import { editionRoot, parseEditionPath } from './lib/published-routes.mjs';

const book = path.join(ROOT, '_book');
const preview = path.join(book, 'offline');
const site = path.join(book, 'docs');
const website = 'https://www.layaair.com';
const virtualOrigin = 'https://preview.invalid';
const files = new Set();
const pages = new Set();
const scripts = new Map();
let staging;
function previewFile(name) { return path.join(staging, name.replace(/^offline\//,'')); }

function walk(dir, visit) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file, visit);
    else if (entry.isFile()) visit(file);
  }
}

function rel(file) {
  return path.relative(book,file).split(path.sep).join('/');
}

walk(site, file => {
  const name = rel(file);
  files.add(name);
  if (!file.endsWith('.html')) return;
  const html = fs.readFileSync(file,'utf8');
  if (html.includes('document-header') || html.includes('class="api-header"') || /http-equiv=["']refresh["']/i.test(html)) pages.add(name);
});
const entries = [...files].filter(file => file.endsWith('/guide-build.json')).map(file => path.posix.dirname(file)+'/index.html').filter(file => pages.has(file));
const landing = pages.has('docs/index.html') ? 'docs/index.html' : entries[0];
if (!landing) throw new Error('Run npm run build first to generate the documentation.');

function relativeUrl(from, to) {
  const result = path.posix.relative(path.posix.dirname(from),to);
  return result.split('/').map(encodeURIComponent).join('/') || './';
}

function filePathFor(url) {
  let candidate;
  try { candidate = decodeURIComponent(url.pathname).replace(/^\/+/, ''); }
  catch { return null; }
  if (candidate.split('/').includes('..')) return null;
  if (files.has(candidate)) return candidate;
  const index = candidate.replace(/\/+$/,'') + '/index.html';
  return files.has(index) ? index : null;
}

function rewriteUrl(raw, source, output) {
  if (!raw || raw.startsWith('#') || /^(?:data:|javascript:|mailto:|tel:|blob:)/i.test(raw)) return raw;
  let url;
  try { url = new URL(raw, virtualOrigin + '/' + source); }
  catch { return raw; }
  if (url.origin !== virtualOrigin) return raw;
  const candidate = filePathFor(url);
  if (!candidate) {
    // Site-only links and editions absent from a partial build resolve on the website.
    return website + url.pathname + url.search + url.hash;
  }
  const to = pages.has(candidate) ? 'offline/' + candidate : candidate;
  return relativeUrl(output, to) + url.search + url.hash;
}

function setAttr(node,name,value) {
  const existing = node.attrs?.find(attr=>attr.name===name);
  if (existing) existing.value=value;
  else node.attrs.push({name,value});
}
function attr(node,name) { return node.attrs?.find(item=>item.name===name)?.value; }
function element(tagName, attrs = [], children = []) {
  const node = {nodeName:tagName,tagName,attrs:attrs.map(([name,value])=>({name,value})),
    namespaceURI:'http://www.w3.org/1999/xhtml',childNodes:children,parentNode:null};
  for (const child of children) child.parentNode=node;
  return node;
}
function append(parent,node) {
  node.parentNode=parent;
  parent.childNodes.push(node);
}
function scriptCode(node) {
  return (node.childNodes || []).map(child => child.value || '').join('');
}
function editionFor(source) {
  const edition = parseEditionPath('/' + source);
  return edition ? editionRoot(edition.language, edition.version).slice(1) : null;
}

function moduleFor(node, source) {
  const src = attr(node,'src');
  if (src) {
    const url = new URL(src,virtualOrigin+'/'+source);
    if (url.origin !== virtualOrigin) return null;
    const file = filePathFor(url);
    if (!file) throw Error('Missing module: '+src+' from '+source);
    const basename = path.basename(file);
    // The file preview navigates with regular page loads, not fetch-based ClientRouter or prefetch.
    if (/^ClientRouter\.|^page\./.test(basename)) return null;
    const contents = fs.readFileSync(path.join(book,file),'utf8');
    if (contents.includes('laya-doc-search') && contents.includes('customElements.define')) {
      return {file:path.join(ROOT,'src/utils/document-tools.ts')};
    }
    // Navigation group links still work: replace only the router import of the sidebar enhancement.
    if (/^VersionSidebar\./.test(basename)) {
      const patched = contents.replace(/import\s*\{\s*\w+\s+as\s+(\w+)\s*\}\s*from\s*["'][^"']*router\.[^"']+["'];?/, 'const $1=(url)=>location.assign(url);');
      if (patched===contents) return null; // Native sidebar and active page links remain available.
      return {contents:patched,dir:path.dirname(path.join(book,file))};
    }
    return {file:path.join(book,file)};
  }
  const contents=scriptCode(node);
  if (!contents.trim()) return null;
  if (contents.includes('laya-doc-search') && contents.includes('customElements.define')) {
    return {file:path.join(ROOT,'src/utils/document-tools.ts')};
  }
  return {contents,dir:path.dirname(path.join(book,source))};
}

async function classicBundle(modules) {
  if (!modules.length) return null;
  const signature=modules.map(item=>item.file || item.contents + (/\b(?:import|export)\b[^;\n]*["']\.\.?\//.test(item.contents) ? '\0'+item.dir : '')).join('\0');
  const key=createHash('sha256').update(signature).digest('hex').slice(0,20);
  if (scripts.has(key)) return scripts.get(key);
  const result=await build({
    stdin:{contents:modules.map((item,i)=>item.file ? 'import '+JSON.stringify(item.file)+';' : 'import "offline-inline:'+i+'";').join('\n'),resolveDir:ROOT},
    bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true,write:false,
    define:{'import.meta.env.DEV':'false'},logLevel:'silent',
    plugins:[{name:'offline-inline-modules',setup(builder){
      builder.onResolve({filter:/^offline-inline:/},args=>({path:args.path,namespace:'offline-inline'}));
      builder.onLoad({filter:/.*/,namespace:'offline-inline'},args=>{
        const item=modules[Number(args.path.split(':')[1])];
        return {contents:item.contents,loader:'js',resolveDir:item.dir};
      });
    }}],
  });
  const name='offline/_scripts/'+key+'.js';
  fs.writeFileSync(previewFile(name),result.outputFiles[0].contents);
  scripts.set(key,name);
  return name;
}

async function convert(source) {
  const output='offline/'+source;
  const dom=parse(fs.readFileSync(path.join(book,source),'utf8'));
  const modules=[];
  let head,htmlElement,search=false;
  function rewriteTree(parent) {
    if (!parent.childNodes) return;
    const next=[];
    for (const node of parent.childNodes) {
      if (node.tagName==='html') htmlElement=node;
      if (node.tagName==='head') head=node;
      if (node.tagName==='script' && attr(node,'type')==='module') {
        const module=moduleFor(node,source);
        if (module) modules.push(module);
        continue;
      }
      if (node.tagName==='link' && attr(node,'rel')==='modulepreload') continue;
      if (node.tagName==='meta' && attr(node,'name')?.startsWith('astro-view-transitions')) continue;
      if (node.tagName==='laya-doc-search') {
        search=true;
        const edition=editionFor(source);
        const destination='offline/'+edition+'/';
        setAttr(node,'data-root',relativeUrl(output,destination).replace(/\/?$/,'/'));
        // A path relative to a directory must retain its final slash (including the same directory).
        if (path.posix.dirname(output)===destination.replace(/\/$/,'')) setAttr(node,'data-root','./');
      }
      if (attr(node,'data-guide-nav-root') !== undefined) {
        const destination='offline/'+editionFor(source)+'/';
        setAttr(node,'data-guide-nav-root',relativeUrl(output,destination).replace(/\/?$/,'/'));
      }
      for (const a of node.attrs || []) {
        if (['href','src','poster','data-src','data-group-href'].includes(a.name) ||
            (node.tagName==='option' && a.name==='value' && a.value.startsWith('/'))) {
          a.value=rewriteUrl(a.value,source,output);
        } else if (a.name==='srcset' && !a.value.includes('data:')) {
          a.value=a.value.split(',').map(item=>{
            const parts=item.trim().split(/\s+/);
            parts[0]=rewriteUrl(parts[0],source,output);return parts.join(' ');
          }).join(', ');
        } else if (a.name==='style') {
          a.value=a.value.replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g,(_,quote,url)=>'url('+quote+rewriteUrl(url,source,output)+quote+')');
        } else if (node.tagName==='meta' && a.name==='content' && attr(node,'http-equiv')?.toLowerCase()==='refresh') {
          a.value=a.value.replace(/(url\s*=\s*)(.+)$/i,(_,prefix,url)=>prefix+rewriteUrl(url.trim().replace(/^['"]|['"]$/g,''),source,output));
        }
      }
      rewriteTree(node);
      if (node.content) rewriteTree(node.content);
      next.push(node);
    }
    parent.childNodes=next;
  }
  rewriteTree(dom);
  if (htmlElement) setAttr(htmlElement,'data-file-preview','');
  if (head && search) {
    const edition=editionFor(source);
    append(head,element('script',[['defer',''],['src',relativeUrl(output,'offline/'+edition+'/guide-index.js')]]));
  }
  const bundle=await classicBundle(modules);
  if (head && bundle) append(head,element('script',[['defer',''],['src',relativeUrl(output,bundle)]]));
  const file=previewFile(output);
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,serialize(dom));
}

// Generate in a temporary directory so an interrupted build leaves the previous preview usable.
staging=fs.mkdtempSync(path.join(book,'.offline-'));
try {
  fs.mkdirSync(path.join(staging,'_scripts'),{recursive:true});
  for (const source of files) {
    if (!source.endsWith('/guides-index.json')) continue;
    const destination=previewFile('offline/'+path.posix.dirname(source)+'/guide-index.js');
    fs.mkdirSync(path.dirname(destination),{recursive:true});
    const guideRows=JSON.parse(fs.readFileSync(path.join(book,source),'utf8'));
    const edition=path.posix.dirname(source);
    const apiFile=path.join(book,edition,'api-index.json');
    const apiRows=fs.existsSync(apiFile) ? JSON.parse(fs.readFileSync(apiFile,'utf8')) : [];
    const from=edition+'/index.html';
    const rows=[...guideRows,...apiRows].map(row=>({...row,url:rewriteUrl(row.url,from,'offline/'+from)}));
    fs.writeFileSync(destination,'window.__layaOfflineGuides='+JSON.stringify(rows)+';');
  }
  let count=0;
  for (const source of pages) {
    await convert(source);
    count++;
  }
  // The backup is another generated directory on the same volume; publishing is a rename.
  const backup=path.join(book,'.offline-previous-'+process.pid);
  if (fs.existsSync(preview)) fs.renameSync(preview,backup);
  try { fs.renameSync(staging,preview); }
  catch (error) {
    if (fs.existsSync(backup)) fs.renameSync(backup,preview);
    throw error;
  }
  fs.rmSync(backup,{recursive:true,force:true});
  const entry=path.join(book,'.index-'+process.pid+'.html');
  fs.writeFileSync(entry,`<!doctype html><meta charset="utf-8"><title>LayaAir Tutorials</title>
<script>location.replace(location.protocol==='file:' || !/^\\/(?:index\\.html)?$/.test(location.pathname) ? './offline/${landing}' : './${landing}');</script>
<a href="./offline/${landing}">打开离线教程 / Open offline tutorials</a> · <a href="./${landing}">HTTP preview</a>`);
  fs.renameSync(entry,path.join(book,'index.html'));
  console.log(`File preview: ${count} pages and ${scripts.size} shared script bundles; original assets reused.`);
} finally {
  fs.rmSync(staging,{recursive:true,force:true});
}
