#!/usr/bin/env node
/**
 * Static HTML pre-renderer for the LayaAir API Reference.
 * Reads a resolved version manifest and its shared API symbols, and generates:
 *   - public/docs/api/index.html
 *   - public/docs/api/<slug>.html (all symbols)
 *   - public/docs/api/api-nav.json (compact shared directory manifest)
 *   - public/docs/api/api.css
 *   - public/docs/api/api-ui.js
 *   - public/docs/api-index.json (for global docs search)
 *
 * Invoked by the documentation build.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { editionRoot } from '../lib/published-routes.mjs';
import { renderDocumentToolbar } from '../../src/utils/document-toolbar.mjs';
import { showDocumentLoading } from '../../src/utils/document-navigation.mjs';

// Canonical category order matching the documentation directory rail
const KIND_ORDER = ['类', '接口', '枚举', '函数', '类型别名', '变量'];
const KIND_CODE = Object.fromEntries(KIND_ORDER.map((k, i) => [k, i]));

const SECTION_ORDER = {
  构造函数: 0,
  枚举值: 1,
  属性: 2,
  方法: 3,
};

const ESC_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}

function formatNumber(n) {
  return Number(n).toLocaleString('en-US');
}

const TS_KEYWORDS = new Set([
  'abstract', 'any', 'as', 'asserts', 'async', 'await', 'bigint', 'boolean',
  'break', 'case', 'catch', 'class', 'const', 'constructor', 'continue',
  'debugger', 'declare', 'default', 'delete', 'do', 'else', 'enum', 'export',
  'extends', 'false', 'finally', 'for', 'from', 'function', 'get', 'if',
  'implements', 'import', 'in', 'infer', 'instanceof', 'interface', 'is',
  'keyof', 'let', 'module', 'namespace', 'never', 'new', 'null', 'number',
  'object', 'of', 'out', 'override', 'package', 'private', 'protected',
  'public', 'readonly', 'require', 'return', 'satisfies', 'set', 'static',
  'string', 'super', 'switch', 'symbol', 'this', 'throw', 'true', 'try',
  'type', 'typeof', 'undefined', 'unique', 'unknown', 'var', 'void', 'while',
  'with', 'yield',
]);

const DECL_KEYWORDS = new Set([
  'class', 'interface', 'enum', 'type', 'function', 'var', 'let', 'const',
  'namespace', 'module', 'get', 'set',
]);

const MEMBER_MODIFIERS = new Set([
  'public', 'protected', 'private', 'static', 'readonly', 'abstract',
  'declare', 'override', 'async', 'export', 'default',
]);

function buildSymbolMap(index) {
  const map = new Map();
  // First pass: map full qualified names (e.g. "Laya.Sprite")
  for (const item of index) {
    map.set(item.name, { slug: item.slug, name: item.name });
  }
  // Second pass: map short names (e.g. "Sprite"), preferring Laya.* on collision
  for (const item of index) {
    const existing = map.get(item.shortName);
    if (!existing || (!existing.name.startsWith('Laya.') && item.name.startsWith('Laya.'))) {
      map.set(item.shortName, { slug: item.slug, name: item.name });
    }
  }
  return map;
}

const SIG_TOKEN_RE =
  /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|Laya\.[A-Za-z_$][\w$]*|[A-Za-z_$][\w$]*|=>|\.\.\.|./g;

function tokenizeSignature(sig) {
  const tokens = [];
  for (const match of sig.matchAll(SIG_TOKEN_RE)) {
    const text = match[0];
    let type = 'punct';
    if (/^\s/.test(text)) type = 'ws';
    else if (text.startsWith('//') || text.startsWith('/*')) type = 'comment';
    else if (text[0] === '"' || text[0] === "'" || text[0] === '`') type = 'str';
    else if (text.startsWith('Laya.')) type = 'qident';
    else if (/^[A-Za-z_$]/.test(text)) type = 'ident';
    tokens.push({ type, text });
  }
  return tokens;
}

function linkSignature(sig, symbolMap, { isEnumMember = false } = {}) {
  if (!sig) return '';
  if (isEnumMember) return esc(sig);

  const tokens = tokenizeSignature(sig);
  const sigIndices = [];
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== 'ws' && tokens[i].type !== 'comment') {
      sigIndices.push(i);
    }
  }

  // Map token index -> position in sigIndices for O(1) prev/next non-ws lookup
  const posByIdx = new Map();
  for (let p = 0; p < sigIndices.length; p++) {
    posByIdx.set(sigIndices[p], p);
  }

  let out = '';
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.type !== 'ident' && tok.type !== 'qident') {
      out += esc(tok.text);
      continue;
    }

    if (TS_KEYWORDS.has(tok.text)) {
      out += esc(tok.text);
      continue;
    }

    const sym = symbolMap.get(tok.text);
    if (!sym) {
      out += esc(tok.text);
      continue;
    }

    const pos = posByIdx.get(i);
    const prev = pos > 0 ? tokens[sigIndices[pos - 1]].text : null;
    const next = pos + 1 < sigIndices.length ? tokens[sigIndices[pos + 1]].text : null;
    const next2 = pos + 2 < sigIndices.length ? tokens[sigIndices[pos + 2]].text : null;

    let skip = false;
    // Property/enum access on another identifier (e.g. BlendMode.ADD -> skip ADD)
    if (prev === '.') skip = true;
    // Declaration name (class Foo, interface Foo, get foo, set foo, function foo, etc.)
    else if (prev && DECL_KEYWORDS.has(prev)) skip = true;
    // Method / function call name: foo(...) or foo?(...)
    else if (next === '(' || (next === '?' && next2 === '(')) skip = true;
    // Parameter / property / object-key name: name: Type or name?: Type (excluding conditional ? A : B)
    else if (next === ':' && prev !== '?') skip = true;
    else if (next === '?' && next2 === ':') skip = true;
    // Type predicate parameter name: param is Type
    else if (next === 'is') skip = true;
    // Generic method / member declaration name: foo<T>(...) or static foo<T>(...)
    else if (
      next === '<' &&
      (prev === null || MEMBER_MODIFIERS.has(prev) || prev === ';' || prev === '{' || prev === '}')
    ) {
      skip = true;
    }
    // Bare member declaration without type annotation
    else if (next === ';' && (prev === null || MEMBER_MODIFIERS.has(prev))) {
      skip = true;
    }

    if (skip) {
      out += esc(tok.text);
    } else {
      out += `<a class="api-type-link" href="${esc(sym.slug)}.html" title="${esc(sym.name)}">${esc(tok.text)}</a>`;
    }
  }

  return out;
}

const l = (language, zh, en) => language === 'en' ? en : zh;
const labels = {'类':'Class','接口':'Interface','枚举':'Enum','函数':'Function','类型别名':'Type alias','变量':'Variable','构造函数':'Constructors','属性':'Properties','方法':'Methods','枚举值':'Enum members','返回值':'Returns','已弃用':'Deprecated','示例':'Example','默认值':'Default','索引签名':'Index signature','调用签名':'Call signature','成员':'Member'};
const label = (lang, key) => lang === 'en' ? labels[key] || key.replace(/^事件 /,'Event ') : key;
function commentHtml(text, language) {
  if(language==='en' && /[\u3400-\u9fff]/.test(text)) return '<span class="api-source-fallback"><small>Chinese source</small> <span lang="zh-CN">'+esc(text)+'</span></span>';
  return esc(text);
}
function renderShell({ title, version, body, description, language = 'zh', slug = 'index' }) {
  const release = version;
  const other=language==='en'?'zh':'en';
  const toolbar=renderDocumentToolbar({language,version:release,mode:'api',alternate:editionRoot(other,release)+'/api/'+slug+'.html',githubHref:'https://github.com/layabox/LayaAir-Doc/blob/main/src/api/versions/'+release+'.json'});
  const descTag = description ? `<meta name="description" content="${esc(description)}">` : '';
  return (
    `<!doctype html><html lang="${language==='en'?'en':'zh-CN'}" data-theme="light"><head><meta charset="utf-8">` +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    `<title>${esc(title)} · LayaAir ${l(language,'API 参考','API Reference')}</title>${descTag}` +
    '<link rel="stylesheet" href="/docs/api-base.css">' +
    '<link rel="stylesheet" href="api.css">' +
    '<link rel="stylesheet" href="/docs/document-tabs.css"><link rel="stylesheet" href="/docs/document-toolbar.css">' +
    '<script defer src="api-nav.js"></script><script defer src="api-ui.js"></script><script defer src="/docs/document-tools.js"></script>' +
    '<script>if (/^https?:$/.test(location.protocol) && !document.documentElement.hasAttribute("data-file-preview")) import("/assets/docs-site-shell.js").catch(()=>{});</script>' +
    '</head><body class="reference">' +
    '<header class="api-header">'+toolbar+'</header>' +
    body + '<footer class="api-foot">' +
    `<a href="index.html">${l(language,'API 目录','API directory')}</a><a href="../index.html">${l(language,'教程','Tutorials')}</a>` +
    '</footer></body></html>\n'
  );
}

/**
 * Render the sticky left directory sidebar (.api-navigation), matching .guide-navigation.
 * - On index.html (fullList = true), pre-renders all symbol links grouped by category.
 * - On <slug>.html (fullList = false), pre-renders the 6 category shells + the active symbol
 *   link (aria-current="page") and lets api-ui.js hydrate the full lists from api-nav.json.
 */
function renderDirectorySidebar({ meta, byKind, fullList, activeSymbol }) {
  const language=meta.language||'zh';
  const totalCount = meta.symbolCount;
  const currentSlug = activeSymbol ? activeSymbol.slug : '';

  const groupsHtml = KIND_ORDER.map((kind, code) => {
    const items = byKind.get(kind) || [];
    if (items.length === 0) return '';

    const isOpen = fullList ? code === 0 : activeSymbol?.kind === kind;
    const openAttr = isOpen ? ' open' : '';

    let linksHtml = '';
    if (fullList) {
      linksHtml = items
        .map(
          (item) =>
            `<a class="api-nav-item" href="${esc(item.slug)}.html" title="${esc(item.name)}" data-nav-search="${esc((item.name + ' ' + item.shortName).toLowerCase())}">${esc(item.shortName)}</a>`,
        )
        .join('');
    } else if (activeSymbol && activeSymbol.kind === kind) {
      linksHtml = `<a class="api-nav-item" href="${esc(activeSymbol.slug)}.html" aria-current="page" title="${esc(activeSymbol.name)}" data-nav-search="${esc((activeSymbol.name + ' ' + activeSymbol.shortName).toLowerCase())}">${esc(activeSymbol.shortName)}</a>`;
    }

    return (
      `<details class="api-nav-group" data-kind-code="${code}" data-kind="${esc(kind)}"${openAttr}>` +
      `<summary><span class="api-nav-cat-name">${esc(label(language,kind))}</span><span class="api-nav-cat-count">${items.length}</span></summary>` +
      `<div class="api-nav-list" data-kind-list="${code}">${linksHtml}</div>` +
      '</details>'
    );
  }).join('');

  const hydrateAttrs = fullList
    ? ' data-nav-hydrated="true"'
    : ` data-nav-src="api-nav.json" data-current-slug="${esc(currentSlug)}"`;

  const indexLinkCls = fullList ? ' aria-current="page"' : '';

  return (
    '<details class="api-navigation" open>' +
    `<summary>${l(language,'API 目录','API directory')}</summary>` +
    `<nav aria-label="${l(language,'API 符号目录','API symbol directory')}"${hydrateAttrs}>` +
    `<div class="api-rail-title"><a href="index.html"${indexLinkCls}>${l(language,'API 目录','API directory')}</a><small>${formatNumber(totalCount)}</small></div>` +
    '<div class="api-rail-search">' +
    `<input type="search" id="api-nav-filter" placeholder="${l(language,'搜索类名 / 接口 / 枚举…','Search classes, interfaces, enums…')}" autocomplete="off" aria-label="${l(language,'搜索 API 目录','Search API directory')}">` +
    '<span class="api-rail-filter-status" id="api-nav-status" hidden></span>' +
    '</div>' +
    `<div class="api-nav-groups">${groupsHtml}</div>` +
    `<div class="api-rail-empty" id="api-nav-empty" hidden>${l(language,'未找到匹配符号','No matching symbols')}</div>` +
    '</nav>' +
    '</details>'
  );
}

function renderMetaTable(meta, language) {
  if (!meta || meta.length === 0) return '';
  const rows = meta
    .map((entry) => {
      const isSpecial =
        entry.label === '返回值' ||
        entry.label === '已弃用' ||
        entry.label === '示例' ||
        entry.label === '默认值';
      const keyClass =
        entry.label === '已弃用'
          ? 'api-meta-key is-deprecated'
          : isSpecial
            ? 'api-meta-key is-tag'
            : 'api-meta-key is-param';
      const valHtml =
        entry.label === '示例'
          ? `<pre class="api-example-code"><code>${esc(entry.value)}</code></pre>`
          : `<div class="api-meta-val">${commentHtml(entry.value,language)}</div>`;
      return `<tr><th scope="row"><span class="${keyClass}">${esc(label(language,entry.label))}</span></th><td>${valHtml}</td></tr>`;
    })
    .join('');
  return `<table class="api-meta-table"><tbody>${rows}</tbody></table>`;
}

function renderCatalog(meta, index, byKind) {
  const version = meta.version;
  const totalCount = index.length;

  const sidebar = renderDirectorySidebar({ meta, byKind, fullList: true, activeSymbol: null });

  // Group entries by letter for the center catalog
  const byLetter = new Map();
  for (const item of index) {
    const list = byLetter.get(item.letter) || [];
    list.push(item);
    byLetter.set(item.letter, list);
  }

  // Filter pills in exact category order
  const filterPills = [
    `<button type="button" class="api-filter-pill is-active" data-filter-kind="all" aria-pressed="true">全部 <span class="api-pill-count">${totalCount}</span></button>`,
    ...KIND_ORDER.filter((k) => (meta.kindCounts[k] || 0) > 0).map(
      (k) =>
        `<button type="button" class="api-filter-pill" data-filter-kind="${esc(k)}" aria-pressed="false">${esc(k)} <span class="api-pill-count">${meta.kindCounts[k]}</span></button>`,
    ),
  ].join('');

  // A-Z jump bar
  const alphaLinks = [...byLetter.keys()]
    .map((letter) => `<a class="api-alpha-link" href="#letter-${esc(letter)}" data-alpha="${esc(letter)}">${esc(letter)}</a>`)
    .join('');

  // Letter sections with 3-column symbol cards
  const sectionsHtml = [...byLetter.entries()]
    .map(([letter, items]) => {
      const cards = items
        .map((item) => {
          const searchText = [item.name, item.shortName, item.summary, item.keywords].filter(Boolean).join(' ').toLowerCase();
          const summaryText = item.summary
            ? esc(item.summary)
            : item.memberCount > 0
              ? `${item.memberCount} 个公开成员`
              : `${item.kind}声明`;
          const summaryClass = item.summary ? 'api-card-summary' : 'api-card-summary is-placeholder';
          const depBadge = item.deprecated ? '<span class="api-badge api-badge-deprecated">弃用</span>' : '';
          return (
            `<a class="api-card" href="${esc(item.slug)}.html" data-kind="${esc(item.kind)}" data-search="${esc(searchText)}">` +
            `<div class="api-card-top"><span class="api-card-title">${esc(item.name)}</span>` +
            `<span class="api-card-badges">${depBadge}<span class="api-badge" data-kind="${esc(item.kind)}">${esc(item.kind)}</span></span></div>` +
            `<p class="${summaryClass}">${summaryText}</p>` +
            '</a>'
          );
        })
        .join('');
      return (
        `<section class="api-letter-group" id="letter-${esc(letter)}" data-letter="${esc(letter)}">` +
        `<div class="api-letter-head"><h2>${esc(letter)}</h2><span class="api-letter-count">${items.length}</span></div>` +
        `<div class="api-card-grid">${cards}</div>` +
        '</section>'
      );
    })
    .join('');

  const mainContent =
    '<main class="api-catalog">' +
    '<section class="api-catalog-hero">' +
    '<div class="api-catalog-title-row">' +
    '<h1>API 参考</h1>' +
    `<span class="api-version-pill">v${esc(version)}</span>` +
    `<span class="api-total-pill">${formatNumber(totalCount)} 个公开符号</span>` +
    '</div>' +
    `<p class="api-catalog-lead">LayaAir ${esc(version)} 引擎 TypeScript 公开 API 参考手册，覆盖 ${formatNumber(meta.memberCount)} 个成员签名。</p>` +
    '</section>' +
    '<section class="api-toolbar" aria-label="筛选与检索">' +
    '<div class="api-search-row">' +
    '<label class="api-search-box" for="api-search">' +
    '<svg class="api-search-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L17.5 17.5" stroke-linecap="round"/></svg>' +
    '<input type="search" id="api-search" placeholder="搜索类名、接口、枚举或成员名…（如 Sprite、Camera、Vector3）" autocomplete="off">' +
    '<button type="button" id="api-search-clear" class="api-search-clear" hidden aria-label="清除搜索">清除</button>' +
    '</label>' +
    `<span class="api-result-count" id="api-result-count" aria-live="polite">共 ${formatNumber(totalCount)} 项</span>` +
    '</div>' +
    `<div class="api-filter-row" role="group" aria-label="按类型筛选">${filterPills}</div>` +
    `<nav class="api-alpha-bar" aria-label="首字母快速跳转">${alphaLinks}</nav>` +
    '</section>' +
    '<div id="api-empty" class="api-empty" hidden>未找到匹配的 API 符号，请尝试更换关键词或切换类型筛选。</div>' +
    `<div class="api-catalog-groups">${sectionsHtml}</div>` +
    '</main>';

  const body = `<div class="api-frame">${sidebar}${mainContent}</div>`;

  return renderShell({
    title: 'API 参考',
    version,
    isIndex: true,
    body,
    description: `LayaAir ${version} 引擎 API 参考手册，包含 ${totalCount} 个公开类、接口、枚举与函数声明。`,
  });
}

function renderSymbolPage(symbol, meta, byKind, symbolMap) {
  const language=meta.language||'zh';
  const version = meta.version;
  const orderedSections = [...(symbol.sections || [])].sort(
    (a, b) => (SECTION_ORDER[a.title] ?? 99) - (SECTION_ORDER[b.title] ?? 99),
  );
  const totalMembers = orderedSections.reduce((acc, s) => acc + s.members.length, 0);

  // Left directory rail (hydrated from api-nav.json)
  const sidebar = renderDirectorySidebar({ meta, byKind, fullList: false, activeSymbol: symbol });

  // Center article
  const depBadge = symbol.deprecated ? `<span class="api-badge api-badge-deprecated">${l(language,'已弃用','Deprecated')}</span>` : '';
  const memberPill = totalMembers > 0 ? `<span class="api-meta-pill">${totalMembers} ${l(language,'个成员','members')}</span>` : '';

  const declBlock = symbol.signature
    ? `<pre class="api-decl"><code>${linkSignature(symbol.signature, symbolMap)}</code></pre>`
    : '';
  const summaryBlock = symbol.summary ? `<div class="api-summary">${commentHtml(symbol.summary,language)}</div>` : '';
  const overviewMeta = renderMetaTable(symbol.meta,language);

  // Heritage pills
  const heritageParts = [];
  if (symbol.extends && symbol.extends.length > 0) {
    const pills = symbol.extends
      .map((ref) => `<a class="api-heritage-pill" href="${esc(ref.slug)}.html">${esc(ref.name)}</a>`)
      .join('');
    heritageParts.push(`<div class="api-heritage-row"><span class="api-heritage-label">${l(language,'继承自','Extends')}</span><div class="api-heritage-pills">${pills}</div></div>`);
  }
  if (symbol.implements && symbol.implements.length > 0) {
    const pills = symbol.implements
      .map((ref) => `<a class="api-heritage-pill" href="${esc(ref.slug)}.html">${esc(ref.name)}</a>`)
      .join('');
    heritageParts.push(`<div class="api-heritage-row"><span class="api-heritage-label">${l(language,'实现','Implements')}</span><div class="api-heritage-pills">${pills}</div></div>`);
  }
  const heritageBlock = heritageParts.length > 0 ? `<div class="api-heritage">${heritageParts.join('')}</div>` : '';

  const sectionsHtml = orderedSections
    .map((sec) => {
      const cards = sec.members
        .map((m) => {
          const mDepBadge = m.deprecated ? `<span class="api-badge api-badge-deprecated">${l(language,'已弃用','Deprecated')}</span>` : '';
          const mCardCls = m.deprecated ? 'api-member-card is-deprecated' : 'api-member-card';
          const searchKey = `${m.name} ${m.signature} ${m.summary}`.toLowerCase();
          const mSummary = m.summary ? `<div class="api-member-summary">${commentHtml(m.summary,language)}</div>` : '';
          const mMeta = renderMetaTable(m.meta,language);
          return (
            `<article class="${mCardCls}" id="${esc(m.id)}" data-member-search="${esc(searchKey)}">` +
            '<div class="api-member-head">' +
            `<h3 class="api-member-name"><a href="#${esc(m.id)}">${esc(label(language,m.name))}</a></h3>` +
            `<div class="api-member-tags">${mDepBadge}<a class="api-permalink" href="#${esc(m.id)}" aria-label="${l(language,'复制此成员链接','Member permalink')}">#</a></div>` +
            '</div>' +
            `<pre class="api-member-sig"><code>${linkSignature(m.signature, symbolMap, { isEnumMember: sec.id === 'enum-members' })}</code></pre>` +
            mSummary +
            mMeta +
            '</article>'
          );
        })
        .join('');
      return (
        `<section class="api-section" id="sec-${esc(sec.id)}" data-section="${esc(sec.id)}">` +
        `<div class="api-section-head"><h2>${esc(label(language,sec.title))}</h2><span class="api-section-count">${sec.members.length}</span></div>` +
        `<div class="api-member-list">${cards}</div>` +
        '</section>'
      );
    })
    .join('');

  const memberEmpty =
    totalMembers > 0
      ? `<div id="api-member-empty" class="api-empty" hidden>${l(language,'当前页面没有匹配的成员。','No matching members.')}</div>`
      : '';

  const article =
    '<article class="api-article">' +
    '<header class="api-hero">' +
    `<div class="api-breadcrumb"><a href="index.html">${l(language,'API 参考','API Reference')}</a><span>/</span><span>${esc(label(language,symbol.kind))}</span></div>` +
    `<div class="api-hero-badges"><span class="api-badge" data-kind="${esc(symbol.kind)}">${esc(label(language,symbol.kind))}</span>${depBadge}${memberPill}</div>` +
    `<h1>${esc(symbol.name)}</h1>` +
    declBlock +
    summaryBlock +
    overviewMeta +
    heritageBlock +
    '</header>' +
    memberEmpty +
    sectionsHtml +
    '</article>';

  // Right sticky page TOC (.api-toc), styled like .guide-toc
  const tocGroups = orderedSections
    .map((sec) => {
      const links = sec.members
        .map((m) => {
          const depCls = m.deprecated ? ' is-deprecated' : '';
          const searchKey = `${m.name} ${m.signature}`.toLowerCase();
          return `<a class="api-toc-link${depCls}" href="#${esc(m.id)}" data-member-search="${esc(searchKey)}" title="${esc(m.name)}">${esc(label(language,m.name))}</a>`;
        })
        .join('');
      return (
        `<div class="api-toc-group" data-toc-section="${esc(sec.id)}">` +
        `<a class="api-toc-heading" href="#sec-${esc(sec.id)}"><span>${esc(label(language,sec.title))}</span><span class="api-toc-count">${sec.members.length}</span></a>` +
        `<div class="api-toc-members">${links}</div>` +
        '</div>'
      );
    })
    .join('');

  const toc =
    totalMembers > 0
      ? `<aside class="api-toc" aria-label="${l(language,'本页成员目录','Member navigation')}"><div class="api-toc-inner">` +
        `<div class="api-toc-title">${l(language,'本页成员','On this page')}</div>` +
        '<div class="api-toc-search">' +
        `<input type="search" id="api-member-filter" placeholder="${l(language,'筛选本页成员…','Filter members…')}" autocomplete="off" aria-label="${l(language,'筛选本页成员','Filter members')}">` +
        '<span class="api-toc-filter-count" id="api-member-count" hidden></span>' +
        '</div>' +
        `<nav class="api-toc-nav" aria-label="${l(language,'成员列表','Members')}">${tocGroups}</nav>` +
        '</div></aside>'
      : '';

  const layoutClass = totalMembers > 0 ? 'api-layout' : 'api-layout is-single';
  const body = `<div class="api-frame">${sidebar}<main class="${layoutClass}">${article}${toc}</main></div>`;
  const metaDesc = (symbol.summary || `${symbol.name} (${label(language,symbol.kind)}) - LayaAir ${version} ${l(language,'API 参考','API Reference')}`)
    .replace(/\s+/g, ' ')
    .slice(0, 160);

  return renderShell({
    title: symbol.name,
    version, language, slug:symbol.slug,
    isIndex: false,
    body,
    description: metaDesc,
  });
}

function buildCss() {
  return `/* LayaAir API Reference — Matched to Guides 3-Column Documentation Reader */
:root {
  --api-paper: #ffffff;
  --api-surface: #f8fafc;
  --api-surface-2: #eef2f7;
  --api-ink: #111419;
  --api-ink-2: #334155;
  --api-muted: #526072;
  --api-subtle: #64748b;
  --api-border: #e6eaf0;
  --api-border-strong: #d5dde8;
  --api-accent: #1d4ed8;
  --api-accent-soft: #eff6ff;
  --api-accent-border: #bfdbfe;
  --api-code-bg: #f4f6f9;
  --api-code-ink: #1e293b;
  --api-code-border: #e2e8f0;
  --api-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --sl-color-bg:var(--api-paper); --sl-color-bg-sidebar:var(--api-surface); --sl-color-bg-nav:var(--api-paper);
  --sl-color-hairline:var(--api-border); --sl-color-text:var(--api-ink); --sl-color-gray-1:var(--api-ink); --sl-color-gray-2:var(--api-muted); --sl-color-gray-3:var(--api-subtle);
  --sl-color-accent:var(--api-accent); --sl-color-text-accent:var(--api-accent); --sl-color-accent-low:var(--api-accent-soft);
  --sl-font:var(--api-sans); --sl-z-index-navbar:50;
  --api-sans: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}

.reference {
  margin: 0;
  background: var(--api-paper);
  color: var(--api-ink);
  font: 15px/1.75 var(--api-sans);
  -webkit-font-smoothing: antialiased;
}

/* Keep filtered results hidden even when their layout rules set display. */
.reference [hidden] {
  display: none !important;
}

.reference a {
  color: var(--api-accent);
  text-decoration: none;
}

.reference a:focus-visible,
.reference button:focus-visible,
.reference input:focus-visible,
.reference summary:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}

/* Sticky Sub-header — matched to .guide-header */
.api-header { position:sticky; top:0; z-index:10; background:var(--api-paper); }
.api-header .guide-toolbar { width:100%; }

.api-foot {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: 1.1rem clamp(18px, 4vw, 48px);
  border-top: 1px solid var(--api-border);
  background: var(--api-surface);
  font-size: 13.5px;
}

.api-foot a {
  color: var(--api-muted);
  font-weight: 500;
  transition: color 0.15s ease;
}

.api-foot a:hover {
  color: var(--api-accent);
}

/* ========================
   FRAME & LEFT DIRECTORY RAIL (matched to .guide-frame / .guide-navigation)
   ======================== */
.api-frame {
  display: grid;
  grid-template-columns: clamp(240px, 20vw, 286px) minmax(0, 1fr);
  align-items: start;
}

.api-navigation {
  position: sticky;
  top: var(--document-toolbar-height);
  background: var(--api-surface);
  color: #475569;
  height: calc(100dvh - var(--document-toolbar-height));
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
  border-right: 1px solid var(--api-border);
}

.api-navigation > summary {
  display: none;
}

.api-navigation nav {
  padding: 18px 14px 36px;
}

.api-rail-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #64748b;
  letter-spacing: 0.04em;
  margin: 0 6px 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--api-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.api-rail-title a {
  color: #475569;
  font-weight: 600;
}

.api-rail-title a:hover,
.api-rail-title a[aria-current="page"] {
  color: var(--api-accent);
}

.api-rail-title small {
  font: 12px var(--api-mono);
  color: #64748b;
}

.api-rail-search {
  margin: 0 4px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.api-rail-search input {
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--api-border-strong);
  background: var(--api-paper);
  color: var(--api-ink);
  font: 13px/1.3 var(--api-sans);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.api-rail-search input::placeholder {
  color: #94a3b8;
}

.api-rail-search input:focus {
  border-color: var(--api-accent);
  box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.1);
  outline: none;
}

.api-rail-filter-status {
  font-size: 11.5px;
  color: var(--api-subtle);
  padding-left: 2px;
}

.api-rail-empty {
  padding: 14px 10px;
  font-size: 13px;
  color: var(--api-subtle);
  text-align: center;
}

.api-nav-group {
  margin-bottom: 2px;
}

.api-nav-group > summary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 7px;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  cursor: pointer;
  list-style: none;
  transition: background 0.14s ease, color 0.14s ease;
}

.api-nav-group > summary::-webkit-details-marker {
  display: none;
}

.api-nav-group > summary::after {
  content: "";
  width: 5px;
  height: 5px;
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(-45deg);
  margin-right: 2px;
  flex: none;
  opacity: 0.6;
}

.api-nav-group[open] > summary::after {
  transform: rotate(45deg);
}

.api-nav-group > summary:hover {
  background: var(--api-surface-2);
  color: #0f172a;
}

.api-nav-cat-name {
  flex: 1;
}

.api-nav-cat-count {
  font: 500 11.5px/1.4 var(--api-mono);
  color: #64748b;
  background: #ffffff;
  border: 1px solid var(--api-border);
  border-radius: 999px;
  padding: 0 7px;
  margin-right: 4px;
}

.api-nav-list {
  margin: 2px 0 6px 10px;
  padding-left: 9px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.api-nav-item {
  display: block;
  padding: 5px 9px;
  border-radius: 6px;
  font: 400 13px/1.4 var(--api-mono);
  color: #475569;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background 0.12s ease, color 0.12s ease;
}

.api-nav-item:hover {
  background: var(--api-surface-2);
  color: #0f172a;
}

.api-nav-item[aria-current="page"] {
  background: var(--api-accent-soft);
  color: var(--api-accent);
  font-weight: 600;
}

/* Kind & status badges */
.api-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.45;
  white-space: nowrap;
  border: 1px solid transparent;
}

.api-badge[data-kind="类"] {
  background: #eff6ff;
  color: #1d4ed8;
  border-color: #bfdbfe;
}

.api-badge[data-kind="接口"] {
  background: #f0fdfa;
  color: #0f766e;
  border-color: #99f6e4;
}

.api-badge[data-kind="枚举"] {
  background: #fffbeb;
  color: #b45309;
  border-color: #fde68a;
}

.api-badge[data-kind="函数"] {
  background: #faf5ff;
  color: #7e22ce;
  border-color: #e9d5ff;
}

.api-badge[data-kind="变量"] {
  background: #f1f5f9;
  color: #475569;
  border-color: #cbd5e1;
}

.api-badge[data-kind="类型别名"] {
  background: #eef2ff;
  color: #4338ca;
  border-color: #c7d2fe;
}

.api-badge-deprecated {
  background: #fef2f2;
  color: #b91c1c;
  border-color: #fecaca;
}

/* ========================
   CATALOG CENTER (index.html)
   ======================== */
.api-catalog {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px clamp(20px, 3.5vw, 48px) 72px;
  min-width: 0;
}

.api-catalog-hero {
  margin-bottom: 1.5rem;
}

.api-catalog-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-bottom: 0.45rem;
}

.api-catalog h1 {
  margin: 0;
  font-size: clamp(1.7rem, 2.6vw, 2.15rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: var(--api-ink);
}

.api-version-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font: 600 12.5px/1.4 var(--api-mono);
  background: var(--api-accent-soft);
  color: var(--api-accent);
  border: 1px solid var(--api-accent-border);
}

.api-total-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 500;
  background: var(--api-surface);
  color: var(--api-muted);
  border: 1px solid var(--api-border);
}

.api-catalog-lead {
  margin: 0;
  color: var(--api-muted);
  font-size: 15px;
}

.api-toolbar {
  background: var(--api-surface);
  border: 1px solid var(--api-border);
  border-radius: 14px;
  padding: 1rem 1.1rem;
  margin-bottom: 1.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.api-search-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.api-search-box {
  flex: 1 1 300px;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  background: var(--api-paper);
  border: 1px solid var(--api-border-strong);
  border-radius: 10px;
  padding: 0 0.75rem;
  height: 40px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.api-search-box:focus-within {
  border-color: var(--api-accent);
  box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.12);
}

.api-search-icon {
  width: 17px;
  height: 17px;
  color: var(--api-subtle);
  flex: none;
}

.api-search-box input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--api-ink);
  font: 14px/1.4 var(--api-sans);
  outline: none;
}

.api-search-box input::placeholder {
  color: #94a3b8;
}

.api-search-clear {
  appearance: none;
  border: 1px solid var(--api-border);
  background: var(--api-surface);
  color: var(--api-muted);
  border-radius: 6px;
  padding: 2px 8px;
  font: 500 12px/1.4 var(--api-sans);
  cursor: pointer;
}

.api-search-clear:hover {
  color: var(--api-ink);
  border-color: var(--api-border-strong);
}

.api-result-count {
  font-size: 13px;
  font-weight: 500;
  color: var(--api-muted);
  white-space: nowrap;
}

.api-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.api-filter-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--api-border);
  background: var(--api-paper);
  color: var(--api-ink-2);
  font: 500 13px/1.35 var(--api-sans);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.api-filter-pill:hover {
  border-color: var(--api-accent-border);
  color: var(--api-accent);
  background: var(--api-accent-soft);
}

.api-filter-pill.is-active {
  background: var(--api-ink);
  color: #ffffff;
  border-color: var(--api-ink);
}

.api-pill-count {
  font-size: 11.5px;
  opacity: 0.72;
  font-variant-numeric: tabular-nums;
}

.api-alpha-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--api-border);
}

.api-alpha-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 27px;
  padding: 0 6px;
  border-radius: 6px;
  font: 600 12.5px/1 var(--api-mono);
  color: var(--api-ink-2);
  background: var(--api-paper);
  border: 1px solid transparent;
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}

.api-alpha-link:hover {
  background: var(--api-accent-soft);
  color: var(--api-accent);
  border-color: var(--api-accent-border);
}

.api-alpha-link.is-disabled {
  opacity: 0.32;
  pointer-events: none;
}

.api-letter-group {
  margin-bottom: 2.1rem;
  scroll-margin-top: 72px;
}

.api-letter-head {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  padding-bottom: 0.5rem;
  margin-bottom: 0.85rem;
  border-bottom: 1px solid var(--api-border);
}

.api-letter-head h2 {
  margin: 0;
  font: 700 1.2rem/1.2 var(--api-mono);
  color: var(--api-ink);
}

.api-letter-count {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--api-subtle);
  font-variant-numeric: tabular-nums;
}

.api-card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.7rem;
}

.api-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.8rem 0.95rem;
  background: var(--api-paper);
  border: 1px solid var(--api-border);
  border-radius: 10px;
  color: var(--api-ink);
  min-width: 0;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.api-card:hover {
  border-color: var(--api-accent-border);
  background: #fbfdff;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.api-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  min-width: 0;
}

.api-card-title {
  font: 600 13.5px/1.35 var(--api-mono);
  color: var(--api-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.api-card:hover .api-card-title {
  color: var(--api-accent);
}

.api-card-badges {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex: none;
}

.api-card-summary {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--api-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.api-card-summary.is-placeholder {
  color: #94a3b8;
}

.api-empty {
  padding: 2.25rem 1.5rem;
  text-align: center;
  background: var(--api-surface);
  border: 1px dashed var(--api-border-strong);
  border-radius: 12px;
  color: var(--api-muted);
  font-size: 14.5px;
  margin-bottom: 1.5rem;
}

/* ========================
   DETAIL LAYOUT: CENTER ARTICLE + RIGHT TOC (matched to .guide-layout / .guide-toc)
   ======================== */
.api-layout {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px clamp(20px, 3.5vw, 48px) 80px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 210px;
  gap: clamp(24px, 4vw, 56px);
  align-items: start;
}

.api-layout.is-single {
  grid-template-columns: minmax(0, 1fr);
}

.api-article {
  min-width: 0;
  overflow-wrap: anywhere;
}

.api-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--api-muted);
  margin-bottom: 12px;
}

.api-breadcrumb a {
  color: var(--api-muted);
}

.api-breadcrumb a:hover {
  color: var(--api-accent);
}

.api-hero {
  padding-bottom: 1.65rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--api-border);
}

.api-hero-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.6rem;
}

.api-meta-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  color: var(--api-muted);
  background: var(--api-surface);
  border: 1px solid var(--api-border);
}

.api-article h1 {
  margin: 0 0 1rem;
  font: 700 clamp(1.5rem, 2.6vw, 2.1rem)/1.25 var(--api-mono);
  color: var(--api-ink);
  letter-spacing: -0.02em;
}

/* Clean Light Declaration Block */
.api-decl {
  margin: 0 0 1.1rem;
  padding: 0.95rem 1.15rem;
  background: var(--api-code-bg);
  color: var(--api-code-ink);
  border: 1px solid var(--api-code-border);
  border-radius: 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 500 13.5px/1.6 var(--api-mono);
}

.api-decl code,
.api-member-sig code,
.api-example-code code {
  font: inherit;
  color: inherit;
}

/* Clickable type references inside signatures */
.api-type-link {
  text-decoration: none;
  border-radius: 3px;
  transition: color 0.12s ease, background 0.12s ease, text-decoration-color 0.12s ease;
}

.api-decl .api-type-link,
.api-member-sig .api-type-link {
  color: var(--api-accent);
  text-decoration: underline;
  text-decoration-color: rgba(29, 78, 216, 0.28);
  text-underline-offset: 2px;
}

.api-decl .api-type-link:hover,
.api-member-sig .api-type-link:hover {
  color: #1e40af;
  text-decoration-color: #1e40af;
  background: var(--api-accent-soft);
}

.api-summary {
  margin: 0 0 1.1rem;
  color: var(--api-ink-2);
  font-size: 15px;
  line-height: 1.75;
  white-space: pre-line;
}

/* Heritage Pills */
.api-heritage {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: var(--api-surface);
  border: 1px solid var(--api-border);
  border-radius: 10px;
}

.api-heritage-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem 0.7rem;
}

.api-heritage-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--api-subtle);
  min-width: 48px;
}

.api-heritage-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.api-heritage-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--api-paper);
  border: 1px solid var(--api-accent-border);
  color: var(--api-accent);
  font: 500 13px/1.35 var(--api-mono);
  transition: background 0.15s ease, border-color 0.15s ease;
}

.api-heritage-pill:hover {
  background: var(--api-accent-soft);
  border-color: var(--api-accent);
}

/* Sections & Member Cards */
.api-section {
  margin-bottom: 2.35rem;
  scroll-margin-top: 72px;
}

.api-section-head {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 0.95rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--api-border);
}

.api-section-head h2 {
  margin: 0;
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--api-ink);
}

.api-section-count {
  font-size: 12px;
  font-weight: 600;
  color: var(--api-subtle);
  background: var(--api-surface);
  border: 1px solid var(--api-border);
  border-radius: 999px;
  padding: 1px 8px;
  font-variant-numeric: tabular-nums;
}

.api-member-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.api-member-card {
  background: var(--api-paper);
  border: 1px solid var(--api-border);
  border-radius: 12px;
  padding: 1rem 1.15rem;
  scroll-margin-top: 72px;
  transition: border-color 0.15s ease;
}

.api-member-card:target {
  border-color: var(--api-accent);
  box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.12);
}

.api-member-card.is-deprecated {
  background: #fffdfd;
  border-color: #f3d5d5;
}

.api-member-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;
  margin-bottom: 0.6rem;
}

.api-member-name {
  margin: 0;
  font: 600 15px/1.35 var(--api-mono);
  color: var(--api-ink);
}

.api-member-name a {
  color: var(--api-ink);
}

.api-member-name a:hover {
  color: var(--api-accent);
}

.api-member-tags {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex: none;
}

.api-permalink {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  font: 600 13px/1 var(--api-mono);
  color: #94a3b8;
  transition: background 0.12s ease, color 0.12s ease;
}

.api-permalink:hover {
  background: var(--api-accent-soft);
  color: var(--api-accent);
}

.api-member-sig {
  margin: 0 0 0.65rem;
  padding: 0.68rem 0.9rem;
  background: var(--api-surface);
  color: #0f172a;
  border: 1px solid var(--api-border);
  border-left: 3px solid var(--api-accent);
  border-radius: 8px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 500 13px/1.55 var(--api-mono);
}

.api-member-sig:last-child {
  margin-bottom: 0;
}

.api-member-summary {
  margin: 0 0 0.7rem;
  color: var(--api-ink-2);
  font-size: 14.5px;
  line-height: 1.7;
  white-space: pre-line;
}

.api-member-summary:last-child {
  margin-bottom: 0;
}

/* Metadata Parameter / Return Table */
.api-meta-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 0.5rem;
  font-size: 13.5px;
  border: 1px solid var(--api-border);
  border-radius: 8px;
  overflow: hidden;
}

.api-meta-table tr + tr {
  border-top: 1px solid var(--api-border);
}

.api-meta-table th {
  width: 144px;
  vertical-align: top;
  text-align: left;
  padding: 0.52rem 0.72rem;
  background: var(--api-surface);
  border-right: 1px solid var(--api-border);
  font-weight: 600;
}

.api-meta-table td {
  padding: 0.52rem 0.8rem;
  color: var(--api-ink-2);
  vertical-align: top;
}

.api-meta-val {
  white-space: pre-line;
  line-height: 1.6;
}

.api-meta-key {
  display: inline-block;
  font-size: 12.5px;
  line-height: 1.4;
}

.api-meta-key.is-param {
  font-family: var(--api-mono);
  color: var(--api-ink);
}

.api-meta-key.is-tag {
  color: var(--api-accent);
}

.api-meta-key.is-deprecated {
  color: #b91c1c;
}

.api-example-code {
  margin: 0;
  padding: 0.65rem 0.8rem;
  background: var(--api-code-bg);
  color: var(--api-code-ink);
  border-radius: 6px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 12.5px/1.5 var(--api-mono);
}

/* Right Sticky Page TOC — matched to .guide-toc */
.api-toc {
  min-width: 0;
}

.api-toc-inner {
  position: sticky;
  top: 76px;
  max-height: calc(100dvh - 96px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
  border-left: 1px solid var(--api-border);
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.api-toc-title {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.api-toc-search {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.api-toc-search input {
  width: 100%;
  height: 30px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--api-border-strong);
  background: var(--api-surface);
  color: var(--api-ink);
  font: 12.5px/1.3 var(--api-sans);
}

.api-toc-search input:focus {
  background: var(--api-paper);
  border-color: var(--api-accent);
  box-shadow: 0 0 0 2px rgba(29, 78, 216, 0.1);
  outline: none;
}

.api-toc-filter-count {
  font-size: 11.5px;
  color: var(--api-subtle);
}

.api-toc-nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.api-toc-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--api-ink);
  padding: 2px 0;
}

.api-toc-heading:hover {
  color: var(--api-accent);
}

.api-toc-count {
  font: 500 11px/1.4 var(--api-mono);
  color: var(--api-subtle);
}

.api-toc-members {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin-top: 3px;
}

.api-toc-link {
  display: block;
  padding: 3px 0;
  font: 400 12.5px/1.45 var(--api-mono);
  color: var(--api-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.12s ease;
}

.api-toc-link:hover {
  color: var(--api-accent);
}

.api-toc-link.is-deprecated {
  text-decoration: line-through;
  opacity: 0.72;
}

/* ========================
   RESPONSIVE BREAKPOINTS (matched to guides.css)
   ======================== */
@media (max-width: 1200px) {
  .api-card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 821px) and (max-width: 1150px) {
  .api-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .api-toc {
    grid-row: 2;
  }
  .api-toc-inner {
    position: static;
    max-height: 15rem;
    border-left: 0;
    border-top: 1px solid var(--api-border);
    padding-left: 0;
    padding-top: 16px;
  }
}

@media (max-width: 820px) {
  .api-frame {
    display: block;
  }
  .api-navigation {
    position: sticky;
    top: var(--document-toolbar-height);
    z-index: 5;
    height: auto;
    max-height: calc(80dvh - var(--document-toolbar-height));
    border-right: 0;
    border-bottom: 1px solid var(--api-border);
  }
  .api-navigation > summary {
    display: list-item;
    position: sticky;
    top: 0;
    background: var(--api-surface);
    z-index: 1;
    cursor: pointer;
    padding: 9px 16px;
    font-weight: 600;
    font-size: 13.5px;
    color: var(--api-ink);
    border-bottom: 1px solid var(--api-border);
  }
  .api-navigation nav {
    padding-top: 8px;
  }
  .api-catalog {
    padding: 24px 16px 56px;
  }
  .api-layout {
    display: flex;
    flex-direction: column;
    padding: 24px 16px 56px;
    gap: 0;
  }
  .api-toc {
    order: -1;
    width: 100%;
  }
  .api-toc-inner {
    position: static;
    max-height: 13rem;
    overflow: auto;
    border-left: 0;
    border: 1px solid var(--api-border);
    border-radius: 10px;
    background: var(--api-surface);
    padding: 12px 14px;
    margin-bottom: 20px;
  }
  .api-section,
  .api-member-card,
  .api-letter-group {
    scroll-margin-top: 104px;
  }
}

@media (max-width: 640px) {
  .api-card-grid {
    grid-template-columns: 1fr;
  }
  .api-meta-table,
  .api-meta-table tbody,
  .api-meta-table tr,
  .api-meta-table th,
  .api-meta-table td {
    display: block;
    width: 100%;
  }
  .api-meta-table th {
    border-right: 0;
    border-bottom: 1px solid var(--api-border);
    padding: 0.4rem 0.7rem;
  }
  .api-meta-table td {
    padding: 0.5rem 0.7rem;
  }
}

:root[data-theme="dark"] {
  color-scheme:dark; --api-paper:#15191f; --api-surface:#1c222b; --api-surface-2:#252d38;
  --api-ink:#e5eaf1; --api-ink-2:#d1dae7; --api-muted:#a7b4c6; --api-subtle:#93a1b3;
  --api-border:#313b49; --api-border-strong:#455364; --api-accent:#8ab4ff; --api-accent-soft:#253954;
  --api-accent-border:#42668b; --api-code-bg:#202936; --api-code-ink:#d4dfec; --api-code-border:#354255;
}
:root.laya-sepia {
  --api-paper:#f4ecd8; --api-surface:#eee4cc; --api-surface-2:#e9dfc7; --api-ink:#493f30;
  --api-ink-2:#544735; --api-muted:#70634f; --api-border:#ddd0b5; --api-code-bg:#eee3c8;
}
:root[data-theme="dark"] .api-navigation,
:root[data-theme="dark"] .api-navigation a,
:root[data-theme="dark"] .api-nav-group summary,
:root[data-theme="dark"] .api-nav-cat-name,
:root[data-theme="dark"] .api-article,
:root[data-theme="dark"] .api-toc a {color:var(--api-ink-2);}
:root[data-theme="dark"] .api-nav-item:hover,
:root[data-theme="dark"] .api-nav-item[aria-current="page"] {background:var(--api-accent-soft);color:var(--api-accent);}
:root[data-theme="dark"] .docs-mode-tabs {background:var(--api-surface-2);border-color:var(--api-border);}
:root[data-theme="dark"] .docs-mode-tabs a {color:var(--api-ink-2);}
:root[data-theme="dark"] .docs-mode-tabs a.is-active {background:var(--api-paper);color:var(--api-accent);}
:root[data-theme="dark"] .api-member-card {background:var(--api-surface);}
:root[data-theme="dark"] .api-member-sig,:root[data-theme="dark"] .api-decl {color:var(--api-code-ink);}
.api-source-fallback small {font-size:0.75em;color:var(--api-muted);font-weight:600;margin-inline-end:.35em;}
.api-article {font-size:calc(15px * var(--laya-font-scale,1));}
.api-article .api-summary,.api-article .api-member-summary,.api-article .api-meta-val {font-size:calc(15px * var(--laya-font-scale,1));}
:root.laya-serif .api-article {font-family:Georgia,"Times New Roman",serif;}
@media(min-width:821px){:root.laya-sb-collapsed .api-frame{grid-template-columns:minmax(0,1fr)}:root.laya-sb-collapsed .api-navigation{display:none}}
`;
}

function buildUiJs(language) {
  return `(() => {
const englishApi = ${language==='en'};
${showDocumentLoading.toString()}
// Progressive enhancement for LayaAir API Reference:
// 1. Left directory rail hydration (from api-nav.json) + real-time filtering + mobile drawer
// 2. Catalog page search & kind filter pills
// 3. Detail page right-TOC member quick filter

const directoryFilterKey = 'laya-api-directory-filter:' + new URL('.', location.href).pathname;
const directoryFilterHash = 'api-filter';
const filterFromLink = new URLSearchParams(location.hash.slice(1)).get(directoryFilterHash);
let directoryFilterValue = filterFromLink ?? '';
let carryFilterInLinks = filterFromLink !== null;
if (!carryFilterInLinks) {
  try {
    directoryFilterValue = sessionStorage.getItem(directoryFilterKey) ?? '';
  } catch {
    // File previews and browsers without storage can carry the filter in result links.
    carryFilterInLinks = true;
  }
}

function directoryFilterFragment(value) {
  return value.trim() ? '#' + new URLSearchParams({ [directoryFilterHash]: value }) : '';
}

function initApiDirectoryRail(signal) {
  const rail = document.querySelector('.api-navigation');
  const nav = rail?.querySelector('nav');
  if (!rail || !nav) return;

  const filterInput = document.getElementById('api-nav-filter');
  const statusEl = document.getElementById('api-nav-status');
  const emptyEl = document.getElementById('api-nav-empty');
  const groups = Array.from(nav.querySelectorAll('.api-nav-group'));
  const narrowMedia = matchMedia('(max-width: 820px)');
  const isDirectoryPage = ['', 'api', 'index.html'].includes(location.pathname.split('/').pop());

  const initialOpen = new Map(groups.map((g) => [g, g.open]));

  function revealActiveItem() {
    // The API entry displays a default symbol, but the directory starts at the top.
    if (isDirectoryPage) return;
    const active = nav.querySelector('.api-nav-item[aria-current="page"]');
    if (!rail.open || !active || active.hidden) return;
    const railRect = rail.getBoundingClientRect();
    const itemRect = active.getBoundingClientRect();
    if (itemRect.height && (itemRect.top < railRect.top + 80 || itemRect.bottom > railRect.bottom - 24)) {
      rail.scrollTop += itemRect.top - railRect.top - (railRect.height - itemRect.height) / 2;
    }
  }

  function adaptDrawer() {
    rail.open = !narrowMedia.matches;
    revealActiveItem();
  }
  adaptDrawer();
  narrowMedia.addEventListener('change', adaptDrawer, { signal });
  rail.addEventListener('toggle', revealActiveItem, { signal });

  function applyRailFilter() {
    if (!filterInput) return;
    const raw = filterInput.value.trim().toLowerCase();
    const terms = raw ? raw.split(/\\s+/) : [];
    const linkHash = carryFilterInLinks ? directoryFilterFragment(filterInput.value) : '';

    let totalVisible = 0;
    for (const grp of groups) {
      const items = grp.querySelectorAll('.api-nav-item');
      const countEl = grp.querySelector('.api-nav-cat-count');
      let grpVisible = 0;
      for (const item of items) {
        const key = item.dataset.navSearch || item.textContent.toLowerCase();
        const show = terms.length === 0 || terms.every((t) => key.includes(t));
        item.hidden = !show;
        const hash = show ? linkHash : '';
        if (carryFilterInLinks && item.hash !== hash) item.hash = hash;
        if (show) grpVisible++;
      }
      if (terms.length > 0) {
        grp.hidden = grpVisible === 0;
        if (grpVisible > 0) grp.open = true;
      } else {
        grp.hidden = false;
        grp.open = Boolean(initialOpen.get(grp));
      }
      if (countEl) countEl.textContent = String(grpVisible);
      totalVisible += grpVisible;
    }

    if (statusEl) {
      statusEl.hidden = !raw;
      statusEl.textContent = englishApi ? totalVisible + ' matches' : '匹配 ' + totalVisible + ' 项';
    }
    if (emptyEl) emptyEl.hidden = totalVisible > 0 || !raw;
  }

  if (filterInput) {
    function updateFilter() {
      directoryFilterValue = filterInput.value;
      if (!carryFilterInLinks) {
        try {
          if (directoryFilterValue.trim()) sessionStorage.setItem(directoryFilterKey, directoryFilterValue);
          else sessionStorage.removeItem(directoryFilterKey);
        } catch {
          carryFilterInLinks = true;
        }
      }
      if (carryFilterInLinks && location.hash.startsWith('#' + directoryFilterHash + '=')) {
        const url = new URL(location.href);
        url.hash = directoryFilterFragment(directoryFilterValue);
        history.replaceState(history.state, '', url);
      }
      applyRailFilter();
    }

    filterInput.value = directoryFilterValue;
    if (directoryFilterValue.trim()) applyRailFilter();
    filterInput.addEventListener('input', () => {
      const wasFiltering = Boolean(directoryFilterValue.trim());
      updateFilter();
      if (wasFiltering && !directoryFilterValue.trim()) revealActiveItem();
    }, { signal });

    for (const link of document.querySelectorAll('.api-rail-title a, .api-foot a[href="index.html"]')) {
      link.addEventListener('click', (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (filterInput.value && isDirectoryPage) event.preventDefault();
        filterInput.value = '';
        updateFilter();
      }, { signal });
    }
  }

  // Hydrate full category lists on detail pages from shared api-nav.json
  const navSrc = nav.dataset.navSrc;
  const currentSlug = nav.dataset.currentSlug || '';
  if (navSrc && !nav.dataset.navHydrated) {
    (window.__layaApiNav ? Promise.resolve(window.__layaApiNav) : fetch(navSrc, { signal }).then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status)))))
      .then((entries) => {
        if (signal.aborted) return;
        const buckets = new Map();
        for (const [slug, name, kindCode] of entries) {
          let list = buckets.get(kindCode);
          if (!list) {
            list = document.createDocumentFragment();
            buckets.set(kindCode, list);
          }
          const shortName = name.includes('.') ? name.slice(name.lastIndexOf('.') + 1) : name;
          const a = document.createElement('a');
          a.className = 'api-nav-item';
          a.href = slug + '.html';
          a.title = name;
          a.textContent = shortName;
          a.dataset.navSearch = (name + ' ' + shortName).toLowerCase();
          if (slug === currentSlug) {
            a.setAttribute('aria-current', 'page');
          }
          list.appendChild(a);
        }

        for (const grp of groups) {
          const code = Number(grp.dataset.kindCode);
          const listEl = grp.querySelector('[data-kind-list]');
          const frag = buckets.get(code);
          if (listEl && frag) {
            listEl.replaceChildren(frag);
          }
        }
        nav.dataset.navHydrated = 'true';
        if (filterInput && filterInput.value.trim()) {
          applyRailFilter();
        }
        revealActiveItem();
      })
      .catch(() => {
        // Progressive fallback: active symbol link remains functional.
      });
  }
}

function initApiCatalogFilter(signal) {
  const searchInput = document.getElementById('api-search');
  if (!searchInput) return;

  const clearBtn = document.getElementById('api-search-clear');
  const countEl = document.getElementById('api-result-count');
  const emptyEl = document.getElementById('api-empty');
  const pills = Array.from(document.querySelectorAll('.api-filter-pill'));
  const groups = Array.from(document.querySelectorAll('.api-letter-group'));
  const alphaLinks = new Map(
    Array.from(document.querySelectorAll('.api-alpha-link')).map((el) => [el.dataset.alpha, el]),
  );

  const buckets = [];
  let totalCount = 0;
  for (const group of groups) {
    const items = Array.from(group.querySelectorAll('.api-card')).map((el) => ({
      el,
      kind: el.dataset.kind || '',
      search: el.dataset.search || '',
    }));
    totalCount += items.length;
    buckets.push({
      group,
      letter: group.dataset.letter || '',
      countBadge: group.querySelector('.api-letter-count'),
      items,
    });
  }

  let activeKind = 'all';

  function applyFilter() {
    const raw = searchInput.value.trim().toLowerCase();
    const terms = raw ? raw.split(/\\s+/) : [];
    if (clearBtn) clearBtn.hidden = !raw;

    let visibleTotal = 0;
    for (const bucket of buckets) {
      let groupVisible = 0;
      for (const item of bucket.items) {
        const kindOk = activeKind === 'all' || item.kind === activeKind;
        const textOk = terms.length === 0 || terms.every((t) => item.search.includes(t));
        const show = kindOk && textOk;
        item.el.hidden = !show;
        if (show) groupVisible++;
      }
      bucket.group.hidden = groupVisible === 0;
      if (bucket.countBadge) bucket.countBadge.textContent = String(groupVisible);
      const alpha = alphaLinks.get(bucket.letter);
      if (alpha) alpha.classList.toggle('is-disabled', groupVisible === 0);
      visibleTotal += groupVisible;
    }

    if (countEl) {
      countEl.textContent =
        visibleTotal === totalCount
          ? '共 ' + totalCount.toLocaleString('en-US') + ' 项'
          : '显示 ' + visibleTotal.toLocaleString('en-US') + ' / ' + totalCount.toLocaleString('en-US') + ' 项';
    }
    if (emptyEl) emptyEl.hidden = visibleTotal > 0;
  }

  searchInput.addEventListener('input', applyFilter);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      applyFilter();
      searchInput.focus();
    });
  }

  for (const pill of pills) {
    pill.addEventListener('click', () => {
      activeKind = pill.dataset.filterKind || 'all';
      for (const p of pills) {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      }
      applyFilter();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (
      e.key === '/' &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA' &&
      document.activeElement?.tagName !== 'SELECT'
    ) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput && searchInput.value) {
      searchInput.value = '';
      applyFilter();
    }
  }, { signal });
}

function initApiMemberFilter() {
  const filterInput = document.getElementById('api-member-filter');
  if (!filterInput) return;

  const countEl = document.getElementById('api-member-count');
  const emptyEl = document.getElementById('api-member-empty');
  const sections = Array.from(document.querySelectorAll('.api-section')).map((el) => ({
    el,
    countBadge: el.querySelector('.api-section-count'),
    cards: Array.from(el.querySelectorAll('.api-member-card')).map((card) => ({
      el: card,
      search: card.dataset.memberSearch || '',
    })),
  }));
  const tocGroups = Array.from(document.querySelectorAll('.api-toc-group')).map((el) => ({
    el,
    countBadge: el.querySelector('.api-toc-count'),
    links: Array.from(el.querySelectorAll('.api-toc-link')).map((link) => ({
      el: link,
      search: link.dataset.memberSearch || '',
    })),
  }));

  const totalMembers = sections.reduce((sum, s) => sum + s.cards.length, 0);

  function applyMemberFilter() {
    const raw = filterInput.value.trim().toLowerCase();
    const terms = raw ? raw.split(/\\s+/) : [];

    let visibleTotal = 0;
    for (const sec of sections) {
      let secVisible = 0;
      for (const card of sec.cards) {
        const show = terms.length === 0 || terms.every((t) => card.search.includes(t));
        card.el.hidden = !show;
        if (show) secVisible++;
      }
      sec.el.hidden = secVisible === 0;
      if (sec.countBadge) sec.countBadge.textContent = String(secVisible);
      visibleTotal += secVisible;
    }

    for (const grp of tocGroups) {
      let grpVisible = 0;
      for (const link of grp.links) {
        const show = terms.length === 0 || terms.every((t) => link.search.includes(t));
        link.el.hidden = !show;
        if (show) grpVisible++;
      }
      grp.el.hidden = grpVisible === 0;
      if (grp.countBadge) grp.countBadge.textContent = String(grpVisible);
    }

    if (countEl) {
      countEl.hidden = !raw;
      countEl.textContent = englishApi ? visibleTotal + ' / ' + totalMembers + ' members' : '匹配 ' + visibleTotal + ' / ' + totalMembers + ' 个成员';
    }
    if (emptyEl) emptyEl.hidden = visibleTotal > 0;
  }

  filterInput.addEventListener('input', applyMemberFilter);
}

let pageListeners;
function initApiPage() {
  pageListeners?.abort();
  pageListeners = new AbortController();
  initApiDirectoryRail(pageListeners.signal);
  initApiCatalogFilter(pageListeners.signal);
  initApiMemberFilter();
}

function initApiNavigation() {
  if (!/^https?:$/.test(location.protocol) || !window.navigation ||
      document.documentElement.hasAttribute('data-file-preview')) return;

  const directory = new URL('.', location.href);
  let renderedUrl = new URL(location.href);
  const metadata = 'meta[name="description"], meta[property="og:url"], link[rel="canonical"], link[rel="alternate"][hreflang]';
  const languageOptions = '.api-header .guide-tools select[data-edition-switch] option';

  window.navigation.addEventListener('navigate', (event) => {
    const target = new URL(event.destination.url);
    const symbol = target.pathname.slice(directory.pathname.length);
    if (!event.canIntercept || event.navigationType === 'reload' || event.downloadRequest !== null ||
        event.formData || target.origin !== directory.origin || !target.pathname.startsWith(directory.pathname) ||
        (symbol && !/^[^/]+\\.html$/.test(symbol))) return;
    if (target.pathname === renderedUrl.pathname && target.search === renderedUrl.search) return;

    // Keep the existing header and toolbar while the next API page loads.
    event.intercept({ focusReset: 'manual', async handler() {
      const clicked = event.sourceElement?.closest('.api-navigation a[href]');
      const link = clicked || Array.from(document.querySelectorAll('.api-navigation a[href]'))
        .find(link => link.pathname === target.pathname);
      const finishLoading = showDocumentLoading(event.signal, link);
      try {
        const response = await fetch(target, { signal: event.signal });
        if (!response.ok || response.redirected) throw new Error('API page unavailable');
        const nextPage = new DOMParser().parseFromString(await response.text(), 'text/html');
        const frame = nextPage.querySelector('.api-frame');
        const currentFrame = document.querySelector('.api-frame');
        if (!frame || !currentFrame || !nextPage.querySelector('.api-header')) {
          throw new Error('Missing API page content');
        }
        if (event.signal.aborted) return;

        currentFrame.replaceWith(frame);
        document.title = nextPage.title;
        document.head.querySelectorAll(metadata).forEach(node => node.remove());
        document.head.append(...nextPage.head.querySelectorAll(metadata));
        renderedUrl = target;

        const nextOptions = nextPage.querySelectorAll(languageOptions);
        document.querySelectorAll(languageOptions).forEach((option, index) => {
          if (nextOptions[index]) option.value = nextOptions[index].value;
        });
        document.querySelector('.api-header dialog[open]')?.close();
        const account = document.querySelector('.docs-site-nav .account-link');
        if (account) {
          const login = new URL(account.href);
          if (login.searchParams.has('return_to')) {
            login.searchParams.set('return_to', target.pathname + target.search + target.hash);
            account.href = login.href;
          }
        }

        initApiPage();
        // The shared footer builds its language switch from the current toolbar.
        document.querySelector('.docs-site-footer')?.remove();
        document.dispatchEvent(new Event('astro:page-load'));
        const heading = frame.querySelector('h1');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      } catch {
        if (!event.signal.aborted) location.reload();
      } finally {
        finishLoading();
      }
    } });
  });
}

initApiPage();
initApiNavigation();
})();
`;
}

export function renderApi({ meta, index, symbols }, docsDir) {
  const start = performance.now();
  const apiDir = join(docsDir, 'api');

  mkdirSync(apiDir, { recursive: true });

  // Group index by kind in canonical order
  const byKind = new Map(KIND_ORDER.map((k) => [k, []]));
  const compactNav = [];
  for (const item of index) {
    const list = byKind.get(item.kind);
    if (list) list.push(item);
    compactNav.push([item.slug, item.name, KIND_CODE[item.kind] ?? 0]);
  }

  const symbolMap = buildSymbolMap(index);

  // 1. Write stylesheet, UI script, and shared compact directory manifest
  writeFileSync(join(apiDir, 'api.css'), buildCss());
  writeFileSync(join(apiDir, 'api-ui.js'), buildUiJs(meta.language));
  writeFileSync(join(apiDir, 'api-nav.json'), JSON.stringify(compactNav));
  writeFileSync(join(apiDir, 'api-nav.js'), 'window.__layaApiNav='+JSON.stringify(compactNav)+';');

  // 2. Pre-render all symbol detail pages and rebuild global search index
  //    (index.html directly renders the primary entry class Laya.Sprite, matching Guides behavior)
  const defaultSlug = index.some((i) => i.slug === 'Sprite')
    ? 'Sprite'
    : (byKind.get('类')?.[0]?.slug || index[0].slug);
  let defaultHtml = '';
  const globalSearchIndex = [];
  for (const [position, item] of index.entries()) {
    const symbol = symbols[position];
    const html = renderSymbolPage(symbol, meta, byKind, symbolMap);
    writeFileSync(join(apiDir, `${symbol.slug}.html`), html);
    if (item.slug === defaultSlug) defaultHtml = html;

    globalSearchIndex.push({
      title: item.name,
      url: `api/${item.slug}.html`,
      summary: item.summary,
      group: 'API',
      keywords: item.keywords,
    });
  }

  writeFileSync(join(apiDir, 'index.html'), defaultHtml);

  // 4. Regenerate public/docs/api-index.json in exact format expected by search.js
  writeFileSync(join(docsDir, 'api-index.json'), JSON.stringify(globalSearchIndex) + '\n');

  const elapsed = ((performance.now() - start) / 1000).toFixed(2);
  console.log(
    `Pre-rendered ${index.length} API pages + index.html + api-nav.json + api-nav.js + api.css + api-ui.js + api-index.json in ${elapsed}s.`,
  );
}

