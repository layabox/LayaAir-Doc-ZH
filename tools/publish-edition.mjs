/** 构建文档入口和统一搜索索引。正文 HTML 直接来自 Astro。 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, outputDir, docsDir, language, target } from './target.mjs';
const edition = outputDir;
const commit = execFileSync('git',['-C',ROOT,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
const plain = value => value.replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&#39;/g,"'").trim();
const groupLabels = language === 'en' ? {roadmap:'Getting started','first-2d-game':'Getting started',basics:'Engine fundamentals', '2d':'2D development','3d':'3D development',ide:'Editor',released:'Publishing and platforms'} : {roadmap:'入门指南','first-2d-game':'入门指南',basics:'引擎基础','2d':'2D开发','3d':'3D开发',ide:'IDE',released:'构建发布'};
const legacyGroupLabels = language === 'en'
  ? {'layaair-ts':'TypeScript','layaair-js':'JavaScript','layaair-as3':'ActionScript','layanative':'LayaNative','minigame':'Mini games','log':'Release notes','faq':'FAQ','newbie':'Getting started','layabox-intro':'Engine introduction','practice':'Practical projects'}
  : {'layaair-ts':'TypeScript','layaair-js':'JavaScript','layaair-as3':'ActionScript','layanative':'LayaNative','minigame':'小游戏','log':'版本更新日志','faq':'常见问题','newbie':'快速上手','layabox-intro':'引擎介绍','practice':'实战项目'};
const rows = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    const file = path.join(dir,entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.isFile() && /\.mdx?$/.test(file)) {
      const text = fs.readFileSync(file,'utf8'), fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
      if (/^(?:draft:\s*true|pagefind:\s*false)/m.test(fm)) continue;
      const slug = fm.match(/^slug:\s*"([^"]*)"/m)?.[1] ?? path.relative(docsDir,path.dirname(file)).split(path.sep).join('/').toLowerCase();
      if (slug === 'docs') continue;
      const html = fs.readFileSync(path.join(outputDir,slug,'index.html'),'utf8');
      const title = plain(html.match(/<title>(.*?) \| .*?<\/title>/s)?.[1] || slug);
      const summary = plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
      const keywords = Array.from(html.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gs),m=>plain(m[1])).join(' ').slice(0,650);
      rows.push({title,summary,group:groupLabels[slug.split('/')[0]] || legacyGroupLabels[slug.split('/')[0]] || (language === 'en'?'More tutorials':'更多指南'),url:(slug?slug+'/':'')+'index.html',keywords});
    }
  }
}
walk(docsDir);
if (!fs.existsSync(path.join(outputDir,'index.html'))) throw new Error(`Missing tutorial home: ${target}`);
fs.writeFileSync(path.join(edition,'guides-index.json'),JSON.stringify(rows));
fs.writeFileSync(path.join(edition,'guide-build.json'),JSON.stringify({commit,target}));
fs.copyFileSync(path.join(ROOT,'LICENSE'),path.join(edition,'LICENSE-guides.txt'));
console.log('Published',target,rows.length,'guide index entries');
