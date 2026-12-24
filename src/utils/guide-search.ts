type SearchEntry = {title: string; summary: string; group: string; keywords?: string; url: string};
class DocSearch extends HTMLElement {
  private controller?: AbortController;
  connectedCallback() {
    if (this.controller) return;
    const controller = this.controller = new AbortController();
    const options = {signal: controller.signal};
    const offline = document.documentElement.hasAttribute('data-file-preview');
    const root = new URL(this.dataset.root!, offline ? document.baseURI : location.origin);
    const en = this.dataset.lang === 'en';
    const dialog = this.querySelector('dialog')!;
    const trigger = this.querySelector<HTMLButtonElement>('.guide-search-trigger')!;
    const input = this.querySelector<HTMLInputElement>('input')!;
    const results = this.querySelector<HTMLElement>('.guide-search-results')!;
    const list = this.querySelector<HTMLElement>('.guide-result-list')!;
    const status = results.querySelector('p')!;
    const more = this.querySelector<HTMLButtonElement>('[data-more]')!;
    let items: Promise<SearchEntry[]> | undefined;
    let pagefind: Promise<any> | undefined;
    let matches: SearchEntry[] = [], shown = 0, request = 0;
    const open = () => { dialog.showModal(); input.focus(); };
    trigger.addEventListener('click', open, options);
    this.querySelector('[data-close]')!.addEventListener('click', () => dialog.close(), options);
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }, options);
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !dialog.open && !e.metaKey && !e.ctrlKey && !e.altKey &&
          !(e.target as Element)?.closest('input,textarea,[contenteditable]')) { e.preventDefault(); open(); }
    }, options);
    function renderBatch() {
      for (const item of matches.slice(shown, shown + 40)) {
        const link = document.createElement('a');
        link.href = new URL(item.url, root).href;
        for (const [tag, value] of [['em',item.group],['strong',item.title],['small',item.summary]]) {
          const node = document.createElement(tag); node.textContent = value || ''; link.append(node);
        }
        list.append(link);
      }
      shown += 40;
      more.hidden = shown >= matches.length;
    }
    more.addEventListener('click', renderBatch, options);
    input.addEventListener('input', async () => {
      const current = ++request, value = input.value.trim().toLowerCase();
      results.hidden = !value;
      if (!value) return;
      items ??= offline ? Promise.resolve((window as Window & { __layaOfflineGuides?: SearchEntry[] }).__layaOfflineGuides || []) : Promise.allSettled(['guides-index.json','api-index.json'].map(async name => {
        const response = await fetch(new URL(name, root));
        if (!response.ok) throw Error(name);
        return await response.json() as SearchEntry[];
      })).then(parts => parts.flatMap(part => part.status === 'fulfilled' ? part.value : []));
      const data = await items;
      if (current !== request) return;
      const terms = value.split(/\s+/);
      matches = data.map(item => {
        const title = item.title.toLowerCase(), text = [title,item.group,item.summary,item.keywords].join(' ').toLowerCase();
        return terms.every(term => text.includes(term)) ? {item,rank: title === value || title === 'laya.'+value ? 0 : title.includes(value) ? 1 : 2} : null;
      }).filter(hit => hit !== null).sort((a,b) => a.rank-b.rank).map(hit => hit.item);
      if (!matches.length && !offline && !import.meta.env.DEV) {
        try {
          const bundle = new URL('pagefind/pagefind.js', root).href;
          pagefind ??= import(/* @vite-ignore */ bundle);
          const engine = await pagefind;
          await engine.options({baseUrl: root.pathname});
          const found = await engine.search(value);
          const pages = await Promise.all(found.results.slice(0,40).map((entry: any) => entry.data()));
          if (current !== request) return;
          matches = pages.map((page: any) => ({title:page.meta.title || page.url, summary:page.excerpt.replace(/<[^>]+>/g,''), group:en?'Full-text match':'正文匹配',url:page.url}));
        } catch {}
      }
      list.replaceChildren(); shown = 0;
      status.textContent = matches.length ? (en ? 'Found '+matches.length+' results' : '找到 '+matches.length+' 项') : (en ? 'No results found.' : '没有找到结果。');
      renderBatch();
    }, options);
  }
  disconnectedCallback() { this.controller?.abort(); this.controller = undefined; }
}
if (!customElements.get('laya-doc-search')) customElements.define('laya-doc-search', DocSearch);
