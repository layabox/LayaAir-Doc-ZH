/** Share the Starlight-rendered navigation tree across all pages of an edition. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parseFragment } from 'parse5';
import { base, outputDir } from './target.mjs';

const homeFile = path.join(outputDir, 'index.html');
const home = fs.readFileSync(homeFile, 'utf8');

function sidebarRange(html) {
  const start = html.indexOf('<sl-sidebar-state-persist ');
  if (start === -1) return null;
  const end = html.indexOf('</sl-sidebar-state-persist>', start);
  const from = html.indexOf('<ul class="top-level', start);
  const to = html.lastIndexOf('</ul>', end) + '</ul>'.length;
  if (end === -1 || from < start || from >= to || to > end) throw Error('Unable to locate Starlight sidebar tree');
  return { from, to, markup: html.slice(from, to) };
}

// The home page has no expanded active ancestors. Its tree retains native Starlight
// scope classes, disclosure defaults, badges and restore points.
const tree = sidebarRange(home);
if (!tree) throw Error('Tutorial home has no sidebar: ' + homeFile);
const markup = tree.markup.replace(/aria-current="page"/g, 'aria-current="false"');
const links = [];
function inspect(node) {
  if (node.tagName === 'a') links.push(node.attrs.find(attr => attr.name === 'href')?.value);
  for (const child of node.childNodes || []) inspect(child);
}
inspect(parseFragment(markup));
for (const href of links) {
  if (!href?.startsWith(base + '/') || !href.endsWith('/')) throw Error('Unexpected tutorial sidebar link: ' + href);
  const target = path.join(outputDir, decodeURIComponent(href.slice(base.length + 1)), 'index.html');
  if (!fs.existsSync(target)) throw Error('Missing tutorial sidebar target: ' + href);
}

// Use a classic script, so the very same shared tree also loads under file://.
function mountSidebar(markup, base) {
  const placeholder = document.querySelector('[data-guide-nav-root]');
  if (!placeholder) return;
  const root = new URL(placeholder.dataset.guideNavRoot, document.baseURI);
  const template = document.createElement('template');
  template.innerHTML = markup;
  const tree = template.content.firstElementChild;
  const normalize = value => new URL(value, document.baseURI).pathname.replace(/\/index\.html$/i, '/').replace(/\/+$/, '/').toLowerCase();
  const currentPath = normalize(location.href);
  let current;
  for (const link of tree.querySelectorAll('a[href]')) {
    const relative = link.getAttribute('href').slice(base.length + 1);
    if (document.documentElement.hasAttribute('data-file-preview') || root.protocol === 'file:') link.href = new URL(relative + 'index.html', root).href;
    if (normalize(link.href) === currentPath) {
      link.setAttribute('aria-current', 'page');
      current = link;
    }
  }
  placeholder.replaceWith(tree);
  // Disclosure restore callbacks run on insertion; the active branch must be open.
  let parent = current?.parentElement;
  while (parent && parent !== tree) {
    if (parent instanceof HTMLDetailsElement) parent.open = true;
    parent = parent.parentElement;
  }
}

const script = `(${mountSidebar.toString()})(${JSON.stringify(markup)},${JSON.stringify(base)});\n`;
const name = `guide-nav.${createHash('sha256').update(script).digest('hex').slice(0, 12)}.js`;
fs.writeFileSync(path.join(outputDir, name), script);
const homeLink = markup.match(/<a\b[^>]*href="[^"]+"[^>]*>[\s\S]*?<\/a>/)?.[0];
if (!homeLink) throw Error('Tutorial sidebar has no home link');
let pages = 0;
let saved = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(file); continue; }
    if (!entry.isFile() || !entry.name.endsWith('.html') || file === homeFile) continue;
    const html = fs.readFileSync(file, 'utf8');
    const range = sidebarRange(html);
    if (!range) continue;
    const active = range.markup.match(/<a\b[^>]*aria-current="page"[^>]*>[\s\S]*?<\/a>/)?.[0];
    const opening = range.markup.slice(0, range.markup.indexOf('>'));
    // Keep a navigable, crawlable home link and active entry if scripts are disabled.
    const fallback = `${opening} data-guide-nav-root="${base}/"><li>${homeLink}</li>${active ? `<li>${active}</li>` : ''}</ul>`;
    // Insert before Starlight's existing scroll restoration script, so its restore
    // points and the existing VersionSidebar enhancement see the complete tree.
    const replacement = `${fallback}<script src="${base}/${name}"></script>`;
    fs.writeFileSync(file, html.slice(0, range.from) + replacement + html.slice(range.to));
    pages++;
    saved += Buffer.byteLength(range.markup) - Buffer.byteLength(replacement);
  }
}
walk(outputDir);
console.log(`Shared tutorial sidebar: ${links.length} links, ${pages} pages, ${((saved - Buffer.byteLength(script)) / 1024 / 1024).toFixed(2)} MiB saved.`);
