#!/usr/bin/env node
/* Build the reference from the public declarations emitted by scripts/buildEngine.mjs. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const [declarationArg, outputArg, version, locale = 'zh'] = process.argv.slice(2);
if (!declarationArg || !outputArg || !/^3\.[0-4]$/.test(version)) throw Error('Usage: node parse-declarations.cjs DECLARATION OUT_DIR VERSION [LANGUAGE]');
const declaration = path.resolve(declarationArg);
const output = path.resolve(outputArg);
const api = path.join(output, 'api');
const historical = version !== '3.4';
const ts = require('api-typescript');
const input = fs.readFileSync(declaration, 'utf8');
const file = ts.createSourceFile(declaration, input, ts.ScriptTarget.Latest, true);
if (file.parseDiagnostics.length) throw Error(ts.flattenDiagnosticMessageText(file.parseDiagnostics[0].messageText, '\n'));

const entities = new Map();
const printer = ts.createPrinter({removeComments: true});
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const format = node => printer.printNode(ts.EmitHint.Unspecified, node, file).trim();
const tagText = comment => {
    const text = typeof comment === 'string' ? comment : (comment || []).map(part => part.getText(file)).join('');
    return historical ? text.replace(/<\/?(?:p|br)\b[^>]*>/gi, '\n').replace(/<\/?(?:code|strong|b|em|i)\b[^>]*>/gi, '').trim() : text;
};

function hidden(node) {
    const flags = ts.getCombinedModifierFlags(node);
    return Boolean(flags & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected))
        || ts.getJSDocTags(node).some(tag => /^(internal|ignore|private|protected|hidden)$/i.test(tag.tagName.text))
        || /^[_#]/.test(node.name?.getText(file) || '');
}

function documentation(node) {
    const tags = ts.getJSDocTags(node);
    const preferred = locale === 'en' ? 'en' : tags.some(t => t.tagName.text === 'zh') ? 'zh' : 'en';
    const tag = tags.find(t => t.tagName.text === preferred);
    const eventTag = doc => doc.tags?.find(t => t.tagName.text === 'eventType');
    const comments = historical ? node.jsDoc?.filter(doc => !eventTag(doc)) : node.jsDoc;
    const summary = tagText(tag?.comment) || tagText(comments?.at(-1)?.comment) || (locale === 'en' ? tagText(tags.find(t=>t.tagName.text==='zh')?.comment) : '');
    let lang = '';
    const details = new Map();
    if (historical) {
        for (const doc of node.jsDoc || []) {
            const event = eventTag(doc);
            if (event) details.set('事件 ' + tagText(event.comment), tagText(doc.comment));
        }
    }
    for (const t of tags) {
        const name = t.tagName.text;
        if (name === 'en' || name === 'zh') lang = name;
        if (!['param','returns','return','deprecated','example'].includes(name)) continue;
        const key = name === 'param' ? t.name?.getText(file) : ({returns:'返回值',return:'返回值',deprecated:'已弃用',example:'示例'})[name];
        if (!key || (lang && lang !== preferred && details.has(key))) continue;
        const value = tagText(t.comment) || (name === 'deprecated' ? (locale === 'en' ? 'This API is deprecated.' : '此接口已标记为弃用。') : '');
        if (value) details.set(key, value);
    }
    return {summary,details};
}

function classify(node) {
    if (ts.isClassDeclaration(node)) return '类';
    if (ts.isInterfaceDeclaration(node)) return '接口';
    if (ts.isTypeAliasDeclaration(node)) return '类型别名';
    if (ts.isEnumDeclaration(node)) return '枚举';
    if (ts.isFunctionDeclaration(node)) return '函数';
    if (ts.isVariableDeclaration(node)) return '变量';
    throw Error('Unsupported public declaration: ' + ts.SyntaxKind[node.kind]);
}

function collect(nodes, prefix = '') {
    for (const node of nodes) {
        if (hidden(node)) continue;
        if (ts.isModuleDeclaration(node)) {
            if (ts.isModuleBlock(node.body)) collect(node.body.statements, prefix + node.name.text + '.');
            continue;
        }
        const declarations = ts.isVariableStatement(node) ? node.declarationList.declarations : [node];
        for (const d of declarations) {
            if (hidden(d)) continue;
            const name = d.name.getText(file);
            const title = prefix + name;
            const group = entities.get(title) || {name, title, kind:classify(d), nodes:[]};
            group.nodes.push(d);
            entities.set(title, group);
        }
    }
}

collect(file.statements);
for (const key of ['Laya','Laya.Sprite','Laya.Scene3D']) {
    if (!entities.has(key)) throw Error('Missing public symbol ' + key);
}
const sorted = [...entities.values()].sort((a,b) => a.name.localeCompare(b.name, 'en') || a.title.localeCompare(b.title, 'en'));
const usedNames = new Set(['index']);
for (const entity of sorted) {
    let id = entity.name;
    if (!/^[A-Za-z_$][\w$]*$/.test(id)) throw Error('Unexpected entity name: ' + id);
    if (usedNames.has(id.toLowerCase())) id += '-' + crypto.createHash('sha256').update(entity.title).digest('hex').slice(0,8);
    usedNames.add(id.toLowerCase());
    entity.url = id + '.html';
}

function desc(node) {
    const {summary,details} = documentation(node);
    const dl = [...details].map(([key,value]) => '<dt>' + escape(key) + '</dt><dd>' + escape(value) + '</dd>').join('');
    return (summary ? '<p class="explanation">' + escape(summary) + '</p>' : '') + (dl ? '<dl>' + dl + '</dl>' : '');
}

function kindOfMember(member) {
    if (ts.isConstructorDeclaration(member) || ts.isConstructSignatureDeclaration(member)) return '构造函数';
    if (ts.isEnumMember(member)) return '枚举值';
    if (ts.isMethodDeclaration(member) || ts.isMethodSignature(member) || ts.isCallSignatureDeclaration(member)) return '方法';
    return '属性';
}

function head(node) {
    if (ts.isVariableDeclaration(node)) return format(node.parent);
    if (!node.members) return format(node);
    const text = input.slice(node.getStart(file), node.members.pos).trimEnd();
    return text.replace(/\s*\{$/, '');
}

function nav(isIndex) {
    return '<header class="api-header"><nav aria-label="面包屑"><a href="../index.html">LayaAir API 参考</a><span>/</span>' +
        (isIndex ? 'API 参考' : '<a href="index.html">API 参考</a>') + '</nav><span data-version-kind="api" title="引擎 ' + escape(version) + '">引擎 ' + escape(version) + '</span></header>';
}

function layout(title, body, isIndex = false) {
    return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
        escape(title) + ' · LayaAir API 参考</title><link rel="stylesheet" href="../docs.css"><link rel="stylesheet" href="api.css"><link rel="stylesheet" href="../version-switch.css"><script defer src="../version-switch.js"></script></head><body class="reference">' +
        nav(isIndex) + body + '<footer class="api-foot"><a href="index.html">API 目录</a><a href="../index.html">教程</a></footer></body></html>';
}

fs.mkdirSync(api, {recursive:true});
const index = [];
let membersCount = 0;
for (const entity of sorted) {
    const sections = new Map();
    const memberNames = new Set();
    const parents = new Set();
    let overview = '';
    for (const node of entity.nodes) {
        overview += '<pre><code>' + escape(head(node)) + '</code></pre>' + desc(node);
        for (const clause of node.heritageClauses || []) {
            for (const t of clause.types) {
                const name = t.expression.getText(file);
                const parent = entities.get(name) || entities.get('Laya.' + name);
                if (parent) parents.add(parent);
            }
        }
        for (const m of node.members || []) {
            if (hidden(m)) continue;
            const section = kindOfMember(m);
            const label = m.name?.getText(file) || (section === '构造函数' ? 'constructor' : section === '方法' ? '调用签名' : '索引签名');
            memberNames.add(label);
            const rows = sections.get(section) || [];
            rows.push('<div class="api-member"><pre><code>' + escape(format(m)) + '</code></pre>' + desc(m) + '</div>');
            sections.set(section, rows);
            membersCount++;
        }
    }
    const parentLinks = [...parents].map(p => '<a href="' + escape(p.url) + '">' + escape(p.title) + '</a>').join('、');
    const parts = [...sections].map(([title,rows],i) => ({
        anchor:'part-' + (i+1), title, html:rows.join('')
    }));
    const contents = parts.map(p => '<a href="#' + p.anchor + '">' + p.title + '</a>').join('');
    const body = '<main class="api-shell"><aside class="api-aside"><a href="index.html">← API 目录</a>' + contents +
        '</aside><article class="api-article"><p class="api-kind">' + entity.kind + '</p><h1>' + escape(entity.title) + '</h1>' +
        overview + (parentLinks ? '<p>继承或实现　' + parentLinks + '</p>' : '') +
        parts.map(p => '<section id="' + p.anchor + '"><h2>' + p.title + '</h2>' + p.html + '</section>').join('') + '</article></main>';
    fs.writeFileSync(path.join(api,entity.url),layout(entity.title,body));
    index.push({title:entity.title,url:'api/' + entity.url,summary:documentation(entity.nodes[0]).summary.replace(/\s+/g,' ').slice(0,160),group:'API',keywords:[...memberNames].join(' ')});
}

const letters = new Map();
for (const entity of sorted) {
    const key = entity.name[0].toUpperCase();
    const links = letters.get(key) || [];
    links.push('<li><a href="' + escape(entity.url) + '">' + escape(entity.title) + '</a><small>' + entity.kind + '</small></li>');
    letters.set(key,links);
}
const jump = [...letters.keys()].map(key => '<a href="#letter-' + escape(key) + '">' + escape(key) + '</a>').join(' ');
const groups = [...letters].map(([key,items]) => '<section id="letter-' + escape(key) + '"><h2>' + escape(key) + '</h2><ul>' + items.join('') + '</ul></section>').join('');
fs.writeFileSync(path.join(api,'index.html'),layout('API 参考', '<main class="api-catalog"><h1>API 参考</h1><p>' + sorted.length + ' 个公开符号，按名称排列。</p><nav aria-label="首字母索引">' + jump + '</nav>' + groups + '</main>', true));
const writeJson = (name, value) => fs.writeFileSync(path.join(output,name),JSON.stringify(value) + '\n');
writeJson('api-index.json', index);
writeJson('api-stats.json', {symbols:index.length, memberCount:membersCount});
console.log('Generated ' + index.length + ' API entries and ' + membersCount + ' directly declared member signatures.');
