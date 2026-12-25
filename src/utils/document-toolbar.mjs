import { editionRoot, VERSIONS } from '../../tools/lib/published-routes.mjs';

const modePaths = { guide: '/', videos: '/videos/', api: '/api/index.html' };

const escape = text => String(text).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const githubIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57 0-.28-.01-1.2-.02-2.18-3.34.72-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.09-.73.09-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.29.99.11-.85.42-1.45.76-1.78-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.14-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.69 1.64.29 2.86.15 3.16.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.93.43.36.81 1.09.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.69.82.57A12 12 0 0 0 12 .3Z"/></svg>';
const searchIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';
const sun = '<svg class="laya-icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>';
const moon = '<svg class="laya-icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 0 1 11.2 3a9 9 0 1 0 9.8 9.8Z"/></svg>';

export function renderDocumentToolbar({ language, version, mode, alternate, githubHref }) {
  const en = language === 'en';
  const l = (zh, english) => en ? english : zh;
  const root = editionRoot(language, version);
  const api = mode === 'api';
  const catalog = mode === 'videos';
  const current = modePaths[mode];
  const searchLabel = l('搜索教程/API','Search tutorials/API');
  const option = (value, label, selected) => '<option value="'+escape(value)+'"'+(selected?' selected':'')+'>'+escape(label)+'</option>';
  const active = ' class="is-active" aria-current="page"';
  const tab = (destination, label) => `<a href="${root}${modePaths[destination]}"${mode === destination ? active : ''} data-astro-reload>${label}</a>`;
  return `<div class="guide-toolbar">
    <div class="guide-brand-line">
      <nav class="docs-mode-tabs" aria-label="${l('内容类型','Content type')}">
        ${tab('guide', l('文字教程','Text Tutorials'))}
        ${tab('videos', l('视频教程','Video Tutorials'))}
        ${tab('api', l('API 参考','API Reference'))}
      </nav>
      <select ${api?'data-api-version ':''}data-edition-switch aria-label="${l('切换版本','Switch version')}">${[...VERSIONS].reverse().map(v=>option(editionRoot(language,v)+current,'v'+v,v===version)).join('')}</select>
    </div>
    <div class="guide-tools">
      <laya-doc-search data-root="${root}/" data-lang="${language}">
        <button type="button" class="guide-search-trigger" aria-label="${searchLabel}">${searchIcon}<span>${searchLabel}</span><kbd>/</kbd></button>
        <dialog class="guide-search-dialog" aria-label="${l('搜索教程与 API','Search tutorials and API')}">
          <div class="guide-search-controls"><input autofocus type="search" placeholder="${l('搜索教程、类名或成员名','Search tutorials, classes, or members')}" aria-label="${searchLabel}"/><button data-close type="button">${l('关闭','Close')}</button></div>
          <div class="guide-search-results" hidden><p aria-live="polite"></p><div class="guide-result-list"></div><button data-more type="button" hidden>${l('更多结果','More results')}</button></div>
        </dialog>
      </laya-doc-search>
      <select data-edition-switch aria-label="${l('语言','Language')}">${['zh','en'].map(lang=>option(lang===language?root+current:alternate,lang==='zh'?'简体中文':'English',lang===language)).join('')}</select>
      <div class="guide-utility">
        <a class="guide-source-link" href="${escape(githubHref)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${githubIcon}</a>
        <button class="laya-tool-btn laya-theme-toggle" data-theme-toggle type="button" aria-label="${l('切换浅色/深色模式','Toggle light / dark mode')}" title="${l('切换浅色/深色模式','Toggle light / dark mode')}">${sun}${moon}</button>
        <div class="laya-reader-tools">
          ${catalog ? '' : `<button class="laya-tool-btn" data-sidebar-toggle type="button" aria-label="${l('折叠/展开侧栏','Toggle sidebar')}" title="${l('折叠/展开侧栏','Toggle sidebar')}">☰</button>`}
          <div class="laya-fontsettings">
            <button class="laya-tool-btn" data-font-toggle type="button" aria-label="${l('阅读设置','Reading settings')}" aria-expanded="false">A</button>
            <div class="laya-font-panel" hidden>
              <div class="laya-row"><span class="laya-row-label">${l('字号','Size')}</span><div class="laya-row-btns laya-sizes"><button type="button" data-font-dec aria-label="${l('缩小字号','Decrease font size')}">A−</button><button type="button" data-font-inc aria-label="${l('放大字号','Increase font size')}">A+</button></div></div>
              <div class="laya-row"><span class="laya-row-label">${l('字体','Font')}</span><div class="laya-row-btns"><button type="button" class="laya-serif-btn" data-font-family="serif">Serif</button><button type="button" data-font-family="sans">Sans</button></div></div>
              <div class="laya-row"><span class="laya-row-label">${l('背景','Theme')}</span><div class="laya-row-btns"><button type="button" data-reader-theme="white">White</button><button type="button" data-reader-theme="sepia">Sepia</button><button type="button" data-reader-theme="night">Night</button></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}
