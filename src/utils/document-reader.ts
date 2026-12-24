const root = document.documentElement;
const storage = {
  get(key: string) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key: string, value: string) { try { localStorage.setItem(key, value); } catch {} },
};
const scales = [0.875, 1, 1.125, 1.25];

function applyReaderPrefs(target = root) {
  const theme = storage.get('laya-reader-theme') || (storage.get('starlight-theme') === 'dark' ? 'night' : 'white');
  target.dataset.theme = theme === 'night' ? 'dark' : 'light';
  target.classList.toggle('laya-sepia', theme === 'sepia');
  target.classList.toggle('laya-serif', storage.get('laya-font-family') === 'serif');
  target.classList.toggle('laya-sb-collapsed', storage.get('laya-sb-collapsed') === '1');
  target.style.setProperty('--laya-font-scale', storage.get('laya-font-scale') || '1');
}

function selectTheme(theme: string) {
  storage.set('laya-reader-theme', theme);
  storage.set('starlight-theme', theme === 'night' ? 'dark' : 'light');
  applyReaderPrefs();
}

function closePanels() {
  document.querySelectorAll<HTMLElement>('.laya-font-panel').forEach(panel => {
    panel.hidden = true;
    panel.previousElementSibling?.setAttribute('aria-expanded','false');
  });
}
function syncPanels() {
  const theme = root.classList.contains('laya-sepia') ? 'sepia' : root.dataset.theme === 'dark' ? 'night' : 'white';
  document.querySelectorAll<HTMLElement>('[data-reader-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.readerTheme===theme)));
  const family = root.classList.contains('laya-serif') ? 'serif' : 'sans';
  document.querySelectorAll<HTMLElement>('[data-font-family]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fontFamily===family)));
}

document.addEventListener('click', e => {
  const el = (e.target as Element | null)?.closest?.('button');
  if (!el) { if (!(e.target as Element)?.closest('.laya-font-panel')) closePanels(); return; }
  if (el.matches('[data-theme-toggle]')) selectTheme(root.dataset.theme==='dark'?'white':'night');
  else if (el.matches('[data-sidebar-toggle]')) {
    if (matchMedia('(max-width: 820px)').matches) {
      const rail = document.querySelector<HTMLDetailsElement>('.api-navigation');
      if (rail) rail.open = !rail.open;
      else document.querySelector<HTMLElement>('starlight-menu-button button')?.click();
    } else storage.set('laya-sb-collapsed',root.classList.toggle('laya-sb-collapsed')?'1':'0');
  } else if (el.matches('[data-font-toggle]')) {
    const panel=el.nextElementSibling as HTMLElement;
    const open=panel.hidden;
    closePanels(); panel.hidden=!open; el.setAttribute('aria-expanded',String(open));
    syncPanels(); return;
  } else if (el.matches('[data-font-dec],[data-font-inc]')) {
    const current=Number(storage.get('laya-font-scale')||1);
    const i=scales.indexOf(current);
    const next=Math.max(0,Math.min(scales.length-1,(i<0?1:i)+(el.matches('[data-font-inc]')?1:-1)));
    storage.set('laya-font-scale',String(scales[next])); applyReaderPrefs();
  } else if (el.dataset.fontFamily) {
    storage.set('laya-font-family',el.dataset.fontFamily); applyReaderPrefs();
  } else if (el.dataset.readerTheme) selectTheme(el.dataset.readerTheme);
  if (el.closest('.laya-font-panel')) syncPanels(); else closePanels();
});
document.addEventListener('keydown', e=>{if(e.key==='Escape')closePanels();});
document.addEventListener('change', e=>{
  const select=e.target as HTMLSelectElement;
  if(select.matches('select[data-edition-switch]')) location.assign(select.value);
});
applyReaderPrefs();
// 在 Astro 替换 <html> 属性前设置阅读偏好，避免默认深色样式触发控件过渡。
document.addEventListener('astro:before-swap', (event) => {
  applyReaderPrefs(event.newDocument.documentElement);
});
document.addEventListener('astro:page-load', () => applyReaderPrefs());
