#!/usr/bin/env node
/**
 * Converts the temporary declaration-parser output into structured API JSON.
 * Used only by api:update.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [parsed, destination] = process.argv.slice(2);
if (!parsed || !destination) throw Error('Usage: node extract-api-data.mjs PARSED_DIR DATA_DIR');
const DOCS_DIR = resolve(parsed);
const API_HTML_DIR = join(DOCS_DIR, 'api');
const DATA_DIR = resolve(destination);
const SYMBOLS_DIR = join(DATA_DIR, 'symbols');

const SECTION_ID_MAP = {
  构造函数: 'constructors',
  属性: 'properties',
  方法: 'methods',
  枚举值: 'enum-members',
};

function decodeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function parseDlMeta(html) {
  const meta = [];
  for (const dlMatch of html.matchAll(/<dl>([\s\S]*?)<\/dl>/g)) {
    const dlBody = dlMatch[1];
    for (const pair of dlBody.matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)) {
      const label = decodeHtml(pair[1]).trim();
      const value = decodeHtml(pair[2]).trim();
      if (label || value) meta.push({ label, value });
    }
  }
  return meta;
}

function extractMemberName(signature, sectionTitle) {
  const firstLine = signature.trim().split('\n')[0].trim();

  if (sectionTitle === '构造函数') {
    if (/^new\s*[<(]/.test(firstLine)) return 'new';
    return 'constructor';
  }

  // Strip leading TypeScript modifiers
  let rest = firstLine.replace(/^(?:(?:public|protected|private|static|readonly|abstract|declare|override|async)\s+)+/, '');

  // Index signature: [key: string]: ...
  if (/^\[[^\]]+:\s*[^\]]+\]/.test(rest)) {
    return '索引签名';
  }

  // Call signature: (...): ... or <T>(...): ...
  if (/^(?:<[^>]+>)?\s*\(/.test(rest)) {
    return '调用签名';
  }

  // Getter / Setter
  const accessorMatch = rest.match(/^(get|set)\s+([A-Za-z0-9_$]+|\[[^\]]+\]|"[^"]+"|'[^']+')/);
  if (accessorMatch) {
    return `${accessorMatch[1]} ${accessorMatch[2]}`;
  }

  // Computed property name: [Symbol.iterator](...)
  const computedMatch = rest.match(/^(\[[^\]]+\])/);
  if (computedMatch) {
    return computedMatch[1];
  }

  // Quoted property name
  const quotedMatch = rest.match(/^("[^"]+"|'[^']+')/);
  if (quotedMatch) {
    return quotedMatch[1];
  }

  // Standard identifier (property, method, enum member)
  const identMatch = rest.match(/^([A-Za-z0-9_$]+)/);
  if (identMatch) {
    return identMatch[1];
  }

  return sectionTitle === '方法' ? '调用签名' : '成员';
}

function makeUniqueAnchorId(name, usedIds) {
  const base =
    'm-' +
    name
      .replace(/^get\s+/, 'get-')
      .replace(/^set\s+/, 'set-')
      .replace(/[^A-Za-z0-9_$-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'm-member';

  if (!usedIds.has(base)) {
    usedIds.add(base);
    return base;
  }
  let n = 2;
  while (usedIds.has(`${base}-${n}`)) n++;
  const unique = `${base}-${n}`;
  usedIds.add(unique);
  return unique;
}

function classifyHeritage(parents, signatures) {
  const extendsList = [];
  const implementsList = [];

  // Gather all implements clauses from declaration signatures
  const implTokens = new Set();
  for (const sig of signatures) {
    for (const line of sig.split('\n')) {
      const implMatch = line.match(/\bimplements\s+([^{;]+)/);
      if (implMatch) {
        const cleaned = implMatch[1].replace(/<[^>]*>/g, '');
        for (const token of cleaned.split(',')) {
          const id = token.trim().split('.').pop();
          if (id) implTokens.add(id);
        }
      }
    }
  }

  for (const parent of parents) {
    const short = parent.name.split('.').pop();
    if (implTokens.has(short) || implTokens.has(parent.name)) {
      implementsList.push(parent);
    } else {
      extendsList.push(parent);
    }
  }

  return { extendsList, implementsList };
}

function parseCatalogIndex(indexHtml) {
  const entries = [];
  for (const secMatch of indexHtml.matchAll(/<section id="letter-([^"]+)"><h2>([^<]+)<\/h2><ul>([\s\S]*?)<\/ul><\/section>/g)) {
    const letter = decodeHtml(secMatch[2]).trim();
    const listHtml = secMatch[3];
    for (const liMatch of listHtml.matchAll(/<li><a href="([^"]+)\.html">([^<]+)<\/a><small>([^<]+)<\/small><\/li>/g)) {
      entries.push({
        slug: decodeHtml(liMatch[1]),
        name: decodeHtml(liMatch[2]),
        kind: decodeHtml(liMatch[3]),
        letter,
      });
    }
  }
  return entries;
}

function parseSymbolPage(slug, html, fallbackEntry) {
  const articleMatch = html.match(/<article class="api-article">([\s\S]*?)<\/article>/);
  if (!articleMatch) {
    throw new Error(`Could not find <article class="api-article"> in ${slug}.html`);
  }
  const article = articleMatch[1];

  const kindMatch = article.match(/<p class="api-kind">([^<]+)<\/p>/);
  const nameMatch = article.match(/<h1>([\s\S]*?)<\/h1>/);
  const kind = kindMatch ? decodeHtml(kindMatch[1]).trim() : fallbackEntry.kind;
  const name = nameMatch ? decodeHtml(nameMatch[1]).trim() : fallbackEntry.name;
  const shortName = name.includes('.') ? name.slice(name.lastIndexOf('.') + 1) : name;

  const firstSectionIdx = article.indexOf('<section ');
  const overviewHtml = firstSectionIdx === -1 ? article : article.slice(0, firstSectionIdx);
  const sectionsHtml = firstSectionIdx === -1 ? '' : article.slice(firstSectionIdx);

  // Overview signatures (deduplicated while preserving order)
  const signatures = [];
  for (const preMatch of overviewHtml.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)) {
    const sig = decodeHtml(preMatch[1]).trim();
    if (sig && !signatures.includes(sig)) {
      signatures.push(sig);
    }
  }
  const signature = signatures.join('\n');

  // Overview summary paragraphs (deduplicated)
  const summaryParts = [];
  for (const pMatch of overviewHtml.matchAll(/<p class="explanation">([\s\S]*?)<\/p>/g)) {
    const text = decodeHtml(pMatch[1]).trim();
    if (text && !summaryParts.includes(text)) {
      summaryParts.push(text);
    }
  }
  const summary = summaryParts.join('\n\n');

  // Overview metadata (<dl>)
  const meta = parseDlMeta(overviewHtml);
  const depMeta = meta.find((m) => m.label === '已弃用');
  const deprecated = Boolean(depMeta);
  const deprecatedReason = depMeta ? depMeta.value : '';

  // Inheritance / implements links
  const parents = [];
  const heritageMatch = overviewHtml.match(/<p>继承或实现[\s\u3000]+([\s\S]*?)<\/p>/);
  if (heritageMatch) {
    for (const linkMatch of heritageMatch[1].matchAll(/<a href="([^"]+)\.html">([^<]+)<\/a>/g)) {
      parents.push({
        name: decodeHtml(linkMatch[2]).trim(),
        slug: decodeHtml(linkMatch[1]).trim(),
      });
    }
  }
  const { extendsList, implementsList } = classifyHeritage(parents, signatures);

  // Member sections
  const sections = [];
  const usedIds = new Set();
  let totalMembers = 0;

  let sectionIdx = 0;
  for (const secMatch of sectionsHtml.matchAll(/<section id="[^"]+"><h2>([^<]+)<\/h2>([\s\S]*?)<\/section>/g)) {
    sectionIdx++;
    const title = decodeHtml(secMatch[1]).trim();
    const secId = SECTION_ID_MAP[title] || `section-${sectionIdx}`;
    const secBody = secMatch[2];
    const members = [];

    for (const memMatch of secBody.matchAll(/<div class="api-member">([\s\S]*?)<\/div>/g)) {
      const memHtml = memMatch[1];
      const sigMatch = memHtml.match(/<pre><code>([\s\S]*?)<\/code><\/pre>/);
      const memSig = sigMatch ? decodeHtml(sigMatch[1]).trim() : '';
      const sumMatch = memHtml.match(/<p class="explanation">([\s\S]*?)<\/p>/);
      const memSummary = sumMatch ? decodeHtml(sumMatch[1]).trim() : '';
      const memMeta = parseDlMeta(memHtml);
      const memDep = memMeta.find((m) => m.label === '已弃用');

      const memName = extractMemberName(memSig, title);
      const memId = makeUniqueAnchorId(memName, usedIds);

      members.push({
        id: memId,
        name: memName,
        signature: memSig,
        summary: memSummary,
        meta: memMeta,
        deprecated: Boolean(memDep),
        deprecatedReason: memDep ? memDep.value : '',
      });
      totalMembers++;
    }

    sections.push({
      id: secId,
      title,
      members,
    });
  }

  return {
    symbol: {
      slug,
      name,
      shortName,
      kind,
      signature,
      signatures,
      summary,
      meta,
      deprecated,
      deprecatedReason,
      extends: extendsList,
      implements: implementsList,
      sections,
    },
    memberCount: totalMembers,
  };
}

function main() {
  const start = performance.now();

  const stats = JSON.parse(readFileSync(join(DOCS_DIR, 'api-stats.json'), 'utf8'));
  const apiIndexRaw = JSON.parse(readFileSync(join(DOCS_DIR, 'api-index.json'), 'utf8'));
  const indexHtml = readFileSync(join(API_HTML_DIR, 'index.html'), 'utf8');

  // Map slug -> existing search index entry (for keywords & summary consistency)
  const searchBySlug = new Map();
  for (const item of apiIndexRaw) {
    const slug = item.url.replace(/^api\//, '').replace(/\.html$/, '');
    searchBySlug.set(slug, item);
  }

  const catalogEntries = parseCatalogIndex(indexHtml);
  if (catalogEntries.length === 0) {
    throw new Error('No catalog entries parsed from public/docs/api/index.html. Is it already transformed?');
  }

  // Prepare clean data/api/symbols directory
  rmSync(SYMBOLS_DIR, { recursive: true, force: true });
  mkdirSync(SYMBOLS_DIR, { recursive: true });

  const indexData = [];
  const kindCounts = {};
  let totalMembers = 0;

  for (const entry of catalogEntries) {
    const htmlPath = join(API_HTML_DIR, `${entry.slug}.html`);
    const html = readFileSync(htmlPath, 'utf8');
    const { symbol, memberCount } = parseSymbolPage(entry.slug, html, entry);

    writeFileSync(join(SYMBOLS_DIR, `${entry.slug}.json`), JSON.stringify(symbol, null, 2) + '\n');

    const searchEntry = searchBySlug.get(entry.slug);
    const compactSummary = (symbol.summary || searchEntry?.summary || '').replace(/\s+/g, ' ').trim().slice(0, 160);

    // Build keywords from member names (fallback to existing searchEntry.keywords)
    let keywords = searchEntry?.keywords || '';
    if (!keywords) {
      const names = new Set();
      for (const sec of symbol.sections) {
        for (const m of sec.members) {
          names.add(m.name.replace(/^(?:get|set)\s+/, ''));
        }
      }
      keywords = [...names].join(' ');
    }

    indexData.push({
      slug: symbol.slug,
      name: symbol.name,
      shortName: symbol.shortName,
      kind: symbol.kind,
      summary: compactSummary,
      letter: entry.letter,
      memberCount,
      deprecated: symbol.deprecated,
      keywords,
    });

    kindCounts[symbol.kind] = (kindCounts[symbol.kind] || 0) + 1;
    totalMembers += memberCount;
  }

  if(indexData.length!==stats.symbols || totalMembers!==stats.memberCount) {
    throw Error('Extracted API counts differ from parsed declarations');
  }
  const meta = { symbolCount:indexData.length, memberCount:totalMembers };

  writeFileSync(join(DATA_DIR, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');
  writeFileSync(join(DATA_DIR, 'index.json'), JSON.stringify(indexData, null, 2) + '\n');

  const elapsed = ((performance.now() - start) / 1000).toFixed(2);
  console.log(
    `Extracted ${indexData.length} symbols and ${totalMembers} members into structured JSON in ${elapsed}s.`,
  );
  console.log('Kind counts:', kindCounts);
}

main();
