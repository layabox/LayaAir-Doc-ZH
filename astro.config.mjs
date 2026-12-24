// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeExternalLinks from 'rehype-external-links';
import fs from 'node:fs';
import path from 'node:path';
import { base as SITE_BASE, docsDir, guideStagingDir, publicDir, sidebarFile, language, locale } from './tools/target.mjs';
const generatedSidebar = JSON.parse(fs.readFileSync(sidebarFile, 'utf8'));
// 页内编辑器：仅 astro dev 生效，build 时集成内部直接 return，正式产物零残留
import devEditor from './dev-editor/integration.mjs';
// 图片路径转换及静态资源发布路径解析
import { remarkDocImages } from './tools/remark-doc-images.mjs';
import { publishReference } from './tools/lib/published-routes.mjs';
import deployment from './config/deploy.json' with { type: 'json' };

// —— 未完成文档的目录裁剪 ——
// 两类页面不进正式版目录：
//   1. draft: true —— 空文档/占位文档且无其他文档链接，正式构建时 Starlight 直接不输出该页；
//   2. pagefind: false —— 「内容整理中」占位页（被其他文档正文链接着，必须保留页面防死链），
//      页面照常构建但不出现在目录、不进站内搜索、noindex。
// dev 模式不裁——本地预览/编辑模式照常可见可编辑；某篇写完后删掉 frontmatter 里的
// draft: true（或 pagefind/noindex 几行）并替换占位正文，页面和目录条目即自动恢复上线。
const IS_BUILD = process.argv.includes('build');
function collectHiddenLinks() {
  const hidden = new Set();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.mdx?$/i.test(e.name)) {
        const head = fs.readFileSync(p, 'utf8').slice(0, 2000);
        const fm = head.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (!fm) continue;
        if (!/^draft:\s*true/m.test(fm[1]) && !/^pagefind:\s*false/m.test(fm[1])) continue;
        const slug = fm[1].match(/^slug:\s*"([^"]*)"/m);
        if (slug) hidden.add(('/' + (slug[1] ? slug[1] + '/' : '')).toLowerCase());
      }
    }
  };
  walk(docsDir);
  return hidden;
}
function pruneSidebar(items, hidden) {
  return items
    .map((it) => {
      if (it.items) {
        const kids = pruneSidebar(it.items, hidden);
        return kids.length ? { ...it, items: kids } : null;
      }
      return it.link && hidden.has(it.link.toLowerCase()) ? null : it;
    })
    .filter(Boolean);
}
const sidebar = IS_BUILD ? pruneSidebar(generatedSidebar, collectHiddenLinks()) : generatedSidebar;

// 全站图片懒加载：给每个 <img> 加 loading="lazy" + decoding="async"。
// 正文图走 public 绝对路径，Astro 不会自动优化，所以这里手动注入 ——
// 打开页面时只下载视口内的图，滚到哪加载到哪，图多的页首屏立刻变快。零依赖递归遍历 hast。
function rehypeLazyImages() {
  return (tree) => {
    const walk = (node) => {
      if (node.tagName === 'img' && node.properties) {
        if (node.properties.loading == null) node.properties.loading = 'lazy';
        if (node.properties.decoding == null) node.properties.decoding = 'async';
      }
      if (node.children) node.children.forEach(walk);
    };
    walk(tree);
  };
}

// 最终 HTML AST 阶段统一补部署子目录，覆盖 Markdown 链接和 Starlight MDX 组件链接。
function rehypeBaseUrls() {
  const keys = ['href', 'src', 'poster', 'dataSrc'];
  return (tree) => {
    const walk = (node) => {
      if (node.properties) {
        for (const key of keys) {
          const value = node.properties[key];
          if (typeof value === 'string') {
            node.properties[key] = publishReference(value, SITE_BASE);
          }
        }
      }
      if (node.children) node.children.forEach(walk);
    };
    walk(tree);
  };
}

// LayaAir 中英文教程 — Astro + Starlight
// 教程目录、搜索、版本切换和阅读设置由源仓库维护；官网提供公共导航、品牌和页脚。
export default defineConfig({
  site: deployment.publicBaseUrl,
  // Astro 直接生成官网发布路径，离线预览由 build-file-preview.mjs 生成。
  base: SITE_BASE,
  // 单版指南先构建到临时目录，审计后再安装到版本根目录。
  outDir: guideStagingDir,
  publicDir,
  vite: {
    server: {
      // _book 是构建产物，dev 监视它会锁住目录，Windows 下次 build 重命名/删除就会 EPERM
      watch: { ignored: ['**/_book/**'] },
    },
  },
  // 教程 HTML 在点击时加载，避免悬停预取后重复下载。
  prefetch: false,
  // 站外链接自动新标签打开 + 安全 rel；图片相对路径在 remark 阶段转绝对（见 remark-doc-images）
  markdown: {
    remarkPlugins: [[remarkDocImages, { base: SITE_BASE }]],
    rehypePlugins: [
      rehypeBaseUrls,
      [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      rehypeLazyImages,
    ],
  },
  integrations: [
    devEditor(),
    starlight({
      title: language === 'zh' ? 'LayaAir 引擎教程' : 'LayaAir Engine Tutorials',
      // 每套教程以当前语言为根语言，并使用对应的 Pagefind 分词设置。
      defaultLocale: 'root',
      locales: {
        root: { label: language === 'zh' ? '简体中文' : 'English', lang: locale },
      },
      customCss: ['./src/styles/custom.css', './src/styles/document-tabs.css', './src/styles/document-toolbar.css', './src/styles/document.css'],
      // 页脚显示本文最近更新时间（优先 frontmatter.lastUpdated，否则取该文件 Git 最近提交时间）
      lastUpdated: true,
      components: {
        // 更新时间展示：中文文案 + 本地时区日期
        LastUpdated: './src/components/LastUpdated.astro',
        Header: './src/components/DocumentHeader.astro',
        // 教程侧栏：共享目录、选中项定位及分组交互
        Sidebar: './src/components/VersionSidebar.astro',
        // 页脚注入图片点击放大灯箱
        Footer: './src/components/CustomFooter.astro',
        // Head 注入 ClientRouter（无刷新切换；过场动画已在 custom.css 中关闭）
        Head: './src/components/Head.astro',
        // 搜索：修复 ClientRouter 换页后搜索框不再挂载的问题（挂载改到自定义元素构造函数内）
        Search: './src/components/Search.astro',
        // 不显示 Starlight 的默认主题选择器，统一由阅读工具栏控制主题。
        ThemeSelect: './src/components/EmptyThemeSelect.astro',
        // GitHub 图标：按当前页动态指向 LayaAir-Doc 仓库中的对应源文件（见 SocialIcons.astro）
        SocialIcons: './src/components/SocialIcons.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/layabox/LayaAir-Doc' },
      ],
      // 侧边导航 —— 数据源是 src/navigation/<语言>/<版本>.json；dev 模式下可在页内「编辑目录」面板中
      // 直接调整（见 dev-editor/README.md），保存后自动重启生效；正式构建时裁掉 draft 页条目
      sidebar,
    }),
  ],
});
