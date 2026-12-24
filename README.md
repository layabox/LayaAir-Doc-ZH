[![LayaAir](https://github.com/layabox/LayaAir/raw/LayaAir_3.2/logo.png)](https://layaair.com/)

# LayaAir 教程与 API 参考 / Tutorials & API Reference

本仓库统一维护 [LayaAir](https://layaair.com/) 1.x、2.x 及 3.0～3.4 各版本的中英文开发教程和 API 参考。LayaAir 是 [Layabox](https://www.layabox.com/) 旗下的全平台 2D/3D 引擎，支持 Web、原生应用和各类小游戏平台，并提供集成场景、材质、粒子、动画、物理、蓝图和 UI 编辑能力的 IDE。

This repository contains the Chinese and English tutorials and API reference for LayaAir 1.x, 2.x, and 3.0–3.4. Tutorials are built with Astro + Starlight, and API reference pages are generated from shared, versioned API data.

## 快速开始

推荐使用 Node.js 22.12+ 和 npm 10。在仓库根目录安装依赖并启动本地教程编辑器。

```bash
npm ci
npm run dev -- zh 3.4
```

打开终端输出的地址，默认是 `http://localhost:4321/docs/`。编辑英文 3.4 时运行 `npm run dev -- en 3.4`，入口为 `http://localhost:4321/docs/en/3.4/`。其他版本同理，端口以终端输出为准。

| 命令 | 用途 |
| --- | --- |
| `npm run dev -- zh 3.4` | 编辑指定语言和版本的教程（默认中文 3.4） |
| `npm run build` | 构建全部中英文教程、API 参考及离线预览，执行链接审计 |
| `npm run build -- en 3.4` | 构建指定语言的教程和该版本的中英文 API |
| `npm run audit:build` | 审计全部已构建版本的站内链接及资源 |
| `npm run api:update -- 3.4 /path/to/LayaAir.d.ts` | 从指定 3.x 版本的声明文件更新共享 API 数据 |
| `npm run api:build -- 3.4` | 从 API 数据单独生成指定版本的中英文 API 参考（也支持 `1.x` 和 `2.x`） |

## 仓库结构

所有语言和版本的日常维护集中在 `main` 分支，原始历史版本提交保存在归档标签 `archive/LayaAir3.0` 至 `archive/LayaAir3.4` 中，以供追溯。

| 路径 | 用途 |
| --- | --- |
| `src/content/docs/<zh\|en>/<版本>/` | 教程正文（Markdown / MDX） |
| `src/navigation/<zh\|en>/<版本>.json` | 对应语言和版本的侧边目录 |
| `public/<zh\|en>/<版本>/` | 图片、视频等静态资源，可跨语言、跨版本复用 |
| `src/api/versions/` | API 版本清单 |
| `src/api/symbols/` | 以内容哈希共享的 API 数据，包括中英文注释 |
| `src/components/`、`src/styles/`、`src/utils/` | 共享 Astro 组件、阅读工具栏、界面样式与交互 |
| `dev-editor/` | 本地页内编辑器及目录编辑器 |
| `tools/` | 构建、发布、审计、图片处理和 API 更新工具 |
| `_book/` | 本地预览和独立官网发布产物，由构建生成 |

`.astro/`、`_book/`、历史工作区遗留的图片目录联接、依赖和临时文件均由 `.gitignore` 排除，不提交生成产物。

## 编辑教程

在 GitHub 中 Fork 本仓库，并克隆自己的仓库副本，从 `main` 开始创建修改分支。已有写入权限的维护者也可使用本地检出。按「快速开始」安装依赖，编辑对应语言和引擎版本的文件。完成后通过 Pull Request 提交并说明修改内容；问题反馈可使用 Issue。

### 页内编辑器

运行 `npm run dev -- zh 3.4`（按需替换语言和版本），打开教程页右下角的「编辑本页」或「编辑目录」。编辑功能仅存在于本地开发模式。

| 操作 | 方法 |
| --- | --- |
| 编辑正文 | 点击「编辑本页」，输入时实时预览，拖动面板左边缘可调整宽度 |
| 保存 | `Ctrl+S`（macOS 也可使用 `⌘+S`）或点击「保存」，直接写入源文件 |
| 定位 | 双击或划选正文中的文字、图片引用，预览自动滚动并高亮对应位置 |
| 撤回 | `Ctrl+Z`（macOS 也可使用 `⌘+Z`）或点击「撤回」，可撤销文字、插图及换图 |
| 放弃修改 | 关闭未保存的编辑面板，按提示放弃，恢复原文件及原图 |
| 添加图片 | 在光标处粘贴截图或拖入图片文件，自动命名并插入引用 |
| 替换图片 | 选中整条图片引用再粘贴，独占图片原地替换，共享图片另存为当前教程的新图 |
| 编辑目录 | 「编辑目录」以缩进文本树展示；`Tab` / `Shift+Tab` 调整层级，`Alt+↑/↓` 移动条目 |

保存目录时会同步写入 `src/navigation/<语言>/<版本>.json`，本地服务会自动刷新目录。目录使用两空格缩进，无链接的行表示分组。新增目录链接（如 `- [新页面](/topics/new-page/)`）时，缺少对应页面会自动生成带 `draft: true` 的骨架教程，刷新后可直接编辑。会话内新上传、保存时已无任何文档引用的图片会自动清理。通过文件编辑器新增页面时，可直接在对应的导航 JSON 中加入 `/slug/` 条目。详见 [页内编辑器说明](dev-editor/README.md)。

### 本地文件编辑

也可以使用 VS Code、Cursor、Typora 等工具直接编辑 `src/content/docs/<语言>/<版本>/` 中的 `.md` 或 `.mdx` 文件。图片统一使用带语言和版本的站内绝对路径，通过 Astro 本地站点预览。

## 教程编写规范

适用于人工、AI 辅助编写及新增教程。优先维护版本对应的正文，存量教程保持现有文件位置和有效的 slug。纯图文可使用 `.md` 或 `.mdx`，使用 Astro 组件、交互演示时选用 `.mdx`。

### 文件命名与 Frontmatter

建议新建教程采用独立目录，例如 `src/content/docs/zh/3.4/topics/material-shader/index.mdx`，其目录和 slug 为 `topics/material-shader`。新目录使用小写英文、数字和连字符。

```mdx
---
title: "材质与着色器基础"
description: "介绍 LayaAir 3.4 中材质与着色器的基本概念、配置方式和常见操作，并通过示例帮助开发者理解二者在渲染流程中的作用。"
slug: "topics/material-shader"
---

## 1、材质概述

### 1.1 基本属性

正文从二级标题开始。
```

- `title` 是页面标题，使用纯文本。
- `description` 是页面的一句话摘要，中文建议约 60～155 字，用于页面描述和搜索。
- `slug` 必须显式声明，仅允许小写英文字母、数字、连字符和斜杠，保持与目录同形。版本首页使用空 slug。
- `draft: true` 用于未完成且可排除发布的页面。
- `pagefind: false` 用于需要保留访问地址的整理中占位页，正式构建中隐藏目录和搜索入口。
- 完成草稿或占位页后补齐正文与描述，移除相应草稿、占位和 `noindex` 标记，再构建验证。
- `banner` 可在页面顶部显示提示横幅，适用于标注已过时或正在重写的内容。

```yaml
banner:
  content: "本篇示例正在更新，请以当前版本的 API 参考为准。"
```

### 正文与图片

- 正文从 `##` 开始，页面 H1 由 `title` 生成。中文教程采用 `## 1、标题`、`### 1.1 标题`、`#### 1.1.1 标题` 的连续章节编号；续写时延续原有编号。
- 提示框使用 Starlight 的 `:::note`、`:::tip`、`:::caution`、`:::danger`。代码块标注语言，例如 `typescript`、`javascript`。
- 外链使用标准 Markdown 链接，构建时自动补充新标签打开属性。普通表格使用标准 Markdown，图片优先引用仓库中的本地资源。
- 新图片存放在 `public/<语言>/<版本>/<一级分类>/`，分类目录使用英文，文件名包含教程名称和序号。中文截图、无文字的通用图片及中英文共用资源统一存放在 `zh`，仅英文教程专用的英文资源放在 `en`。正文使用带语言和版本的绝对路径。中文教程按章节顺序编号并添加图题，如“图1-1”。

```markdown
![材质属性面板](/zh/3.4/ide/material-1-1.png)

（图1-1）
```

- 已有相同图片直接跨语言、跨版本复用，如 `![描述](/zh/3.0/2d/dom-1.png)`，避免重复存储。共享图片保持实际源路径，图题按当前文章编号。
- 站内页面链接使用小写 slug 和前后斜杠（例如 `/topics/material-shader/`）。组件中的图片和视频路径使用站内绝对路径，构建时会补上对应版本的发布前缀。
- 构建统一处理图片路径、懒加载与图片点击放大功能。新增或修改技术内容时，应依据对应版本的引擎实现和 API 声明实测，核对参数、默认值、数值、单位及代码。

### MDX 组件与富媒体

共享组件位于 `src/components/`，import 路径按源文件实际位置计算。以下示例以 `src/content/docs/zh/3.4/topics/material-shader/index.mdx` 为例，其到组件目录的相对路径为 `../../../../../../components/`。

**能力对照表 `FeatureTable`**

```mdx
import FeatureTable from '../../../../../../components/FeatureTable.astro';

<FeatureTable rows={[
  { feat: '功能名', target: '对应实现', level: 'full', note: '说明' },
]} />
```

`rows` 每项包含 `feat`、`target`、`level`、`note`。`level` 取 `full`（完整）、`part`（部分）、`conf`（看配置）、`exp`（实验性）、`no`（不支持）。可通过 `cols` 自定义四列表头，`note` 支持内联 HTML。

**图片前后对比 `ImageCompare`**

```mdx
import ImageCompare from '../../../../../../components/ImageCompare.astro';

<ImageCompare
  before="/zh/3.4/ide/material-shader-before.png"
  after="/zh/3.4/ide/material-shader-after.png"
  beforeLabel="优化前"
  afterLabel="优化后"
  start={50} />
```

将示例中的两张图片替换为实际资源，尺寸比例应一致。组件支持拖动滑块及键盘方向键操作。静态资源放在对应版本的 `public/` 目录，组件属性使用站内绝对路径。

**视频 `VideoEmbed`**

```mdx
import VideoEmbed from '../../../../../../components/VideoEmbed.astro';

{/* 本地或直链 MP4 / WebM */}
<VideoEmbed src="/zh/3.4/ide/material-shader-example.mp4" title="演示视频" />

{/* B 站视频，替换 BV 号 */}
<VideoEmbed bilibili="BVxxxxxxxxxx" title="视频教程" />

{/* YouTube 视频，替换视频 ID */}
<VideoEmbed youtube="VIDEO_ID" title="Tutorial" />
```

根据实际视频来源选择一种属性，也可设置 `poster` 封面图。平台视频在点击后加载播放器。占位示例中的地址、图片名与视频编号须替换为实际可访问的资源。

导航、搜索、版本切换、主题和正文图片交互由框架自动提供。中文章节、图号和图片规范见 [编辑器规则](.cursor/rules/doc-writing-standards.mdc)。

顶部视频教程合集地址配置在 [`src/constants/document-links.mjs`](src/constants/document-links.mjs)。运行 `npm run video:update` 更新 3.x 视频合集，分别运行 `npm run video:update -- 1.x` 和 `npm run video:update -- 2.x` 更新历史版本的独立合集。构建时使用已保存的视频列表，点击视频卡片在新标签页播放。在线示例由官网的「示例」栏目维护。

### AI 辅助编写

AI 辅助编写时，作者负责文章结构、技术准确性和最终审校。可以将本节规范连同对应版本的引擎源码、现有教程及任务要求交给 AI，使用如下提示词。

```text
根据本仓库 README 的“教程编写规范”，为指定语言和引擎版本编写教程。
输出完整的 Markdown/MDX 源文件，明确文件位置、title、description 和 slug。
遵循标题、章节、代码、图片和复用规范，参考对应版本的引擎 API，确保参数、单位、默认值和示例正确。
涉及已有组件时复用 src/components 中的实现，资源引用须经过实际预览验证。
主题与要求：<填写主题、目标读者、版本及内容要点>
```

## API 参考与英文翻译

API 数据从各版本的公开 TypeScript 声明提取。`src/api/versions/` 保存版本清单，`src/api/symbols/` 保存按 SHA-256 前 12 位内容哈希共享的数据。日常构建直接读取 JSON。更新 API 时使用对应版本的 `LayaAir.d.ts`，由更新脚本复用相同数据并清理所有版本均未引用的条目。完整流程见 [API 数据说明](src/api/README.md)。

中英文教程按语言和版本目录对应维护。英文 3.0～3.4 已完成历史目录对齐、补译及一轮技术审校。

1.x 仅使用[旧官网 TypeScript 标签](https://ldc.layabox.com/doc/?nav=zh-ts-0-3-0)的章节顺序和菜单条目。正文主要来自 [LayaAir1.x 分支](https://github.com/layabox/layaair-doc-2.x/tree/02e77309173a5411a33d6a9f4225a8edb38b966c)，该菜单后来增补的鸿蒙 NEXT 教程取自[旧官网原文](https://official.layabox.com/laya_dataold/Chinese/LayaNative/build_Harmony/readme.md)。菜单外的教程仅在正文另有引用时随站点发布。缺少对应译文的内容使用 OPUS-MT 辅助补译。1.x API 使用 LayaAir 1.8.17 TypeScript SDK 的公开声明生成一次性归档。中文教程入口为 `/docs/1.x/`，英文为 `/docs/en/1.x/`。

2.x 教程根据[旧官网 TypeScript 菜单](https://ldc2.layabox.com/doc/?nav=zh-ts-0-3-0)整理，正文主要来自旧 [LayaAir2.0 文档](https://github.com/layabox/layaair-doc/tree/02b519a5/LayaAir2.0)。官网后来增补的条目使用旧官网原文，菜单外教程仅在正文引用时发布。2.x API 基于 IDE 2.13.8 公开声明一次性生成；中英文数据随仓库归档，日常构建可直接读取，`api:update` 仅用于 3.x。教程及 API 补译复用历史译文，并使用 OPUS-MT 辅助翻译，技术规范及术语仍需人工审校。

- 新增或修改教程时，以同一引擎版本的中文内容为基础同步检查英文译文，保持对应文章的 slug、目录入口和草稿状态一致。保留有价值的英文独有内容及本地化资源。
- 对照对应版本的引擎实现及 API 参考，核对术语、标识符、参数、默认值、单位、数值范围、支持条件和代码示例。如果中文原文存在技术问题，应同时修正对应语言的内容。
- 英文界面术语以对应版本的 IDE 为准。优先复用已有英文截图及可跨语言共享的资源，检查图片、文档链接和表格信息是否完整。
- 部分历史英文译文使用 [OPUS-MT Chinese–English](https://huggingface.co/Helsinki-NLP/opus-mt-zh-en) 辅助生成（University of Helsinki Language Technology Research Group，CC BY 4.0）。AI 或机器翻译后的内容需要人工审校，确认技术准确性及英文表达，再构建预览对应版本。

## 构建与发布

```bash
npm run build
npm run audit:build
```

- `npm run build` 生成 `_book/docs/` 供本地 HTTP 预览，并生成 `_book/offline/`。双击 `_book/index.html` 可查看离线版，支持教程、API、版本和语言切换及本地联合搜索。现有官网同步脚本仍可用 `DOC_FILE_PREVIEW=0` 只生成 HTTP 预览产物。
- `npm run build:website` 使用 Node.js 和 Python 3，构建全部语言和版本并审计链接，输出到 `_book/website/docs/`。正式产物包含教程、API、搜索资源、SEO 元数据和 `/docs/sitemap-api.xml`。中文 3.4 入口为 `/docs/`，其他中文版本为 `/docs/<版本>/`，英文为 `/docs/en/<版本>/`。
- 官网版的页头背景和 Logo 标签随文档生成，菜单、账号入口和页脚由官网同域的 `/assets/docs-site-shell.js` 加载。
- 修改单篇教程后可先针对对应版本构建和审计，例如 `npm run build -- zh 3.4`、`npm run audit:build -- zh 3.4`。`DOC_LANG=zh DOC_VERSION=3.4 node tools/verify-content.mjs` 可辅助检查已构建页面与正文的一致性。
- 发布前完整构建并检查实际页面，提交源 Markdown、导航、需要的资源与 API 数据变更。检查 Git diff，避免无意的行尾转换或生成文件入库。

### 独立 COS 发布

发布目标固定为 `cos://client-1251285021/layaair-docs/`（上海）。上传 `_book/website/docs/` 内的文件，例如入口直接存为 `layaair-docs/index.html`。公开 URL 保持 `https://www.layaair.com/docs/`。官网继续提供 `/assets/`。切换回源后，官网总 sitemap 可引用 `/docs/sitemap-api.xml`，由文档发布同步更新 API 列表。

| 命令 | 用途 |
| --- | --- |
| `npm run deploy -- --local-plan` | 核对本地文件和 COS 对象路径 |
| `npm run deploy -- --dry-run` | 只读比对 COS 差异并查询 CDN 刷新额度 |
| `npm run deploy -- --cos-only` | 首次切换前准备 COS 产物并记录待刷新 URL |
| `npm run deploy` | 上传差异、验证对象并刷新 CDN |
| `npm run deploy -- --refresh-only --refresh-directory` | 切换回源后刷新整个 `/docs/` 及其无尾斜杠入口 |

首次切换前先运行官网构建命令和 `--cos-only`。CDN 对 `/docs/*` 使用回源 URL 重写 `/layaair-docs/$1`，让 `/docs/en/3.4/api/Sprite.html` 命中 `layaair-docs/en/3.4/api/Sprite.html`。`/docs/` 回源到 `layaair-docs/`，由 COS 静态网站提供目录首页。发布工具会检查公开地址 `/docs/deployment-origin.json` 是否由文档产物提供，再提交文档缓存刷新。日常发布按差异上传和刷新，覆盖前备份，保留旧对象。`--full-check` 可强制逐项检查。回执和增量基准保存在 `releases/docs/`，中断后用同一份回执继续。

`www.layaair.com` 和 `layaair.com` 的文档目录及 `/docs` 入口使用 365 天的 CDN 节点缓存。浏览器仍可用 ETag 校验固定 URL 的教程和 API 页面。`/docs/deployment-origin.json` 每次从源站验证。发布会在两个域名刷新变动 URL，包含目录和显式 `index.html` 两种入口。

本地命令使用环境变量 `TENCENTCLOUD_SECRET_ID`、`TENCENTCLOUD_SECRET_KEY`、可选 `TENCENTCLOUD_TOKEN`，或读取 `~/.cos.conf` 的 `[common]`（可通过 `DOC_COS_CONFIG` 指定路径）。GitHub Actions 的 **Publish documentation** 只支持手动触发，默认 `local-plan`，发布和刷新模式使用同名仓库 Secrets。COS 覆盖和备份操作限定在 `layaair-docs/`，CDN 刷新限定在官网 `/docs/`。

## 贡献与支持

欢迎开发者通过 GitHub Issue 或 Pull Request 反馈问题、修改教程和完善中英文翻译，共同建设 LayaAir 开发生态。对积极的优质生态贡献者，官方提供荣誉证书及 VIP 级别引擎服务。

如遇教程编写问题，可联系 LayaAir 官方客服（微信：`LayaAir_Engine`），也可访问 [LayaAir 官网](https://layaair.com/) 与 [开发者社区](https://ask.layaair.com/)。

## Contributing (English)

1. Fork and clone the repository. Use Node.js 22.12+ and npm 10, then run `npm ci` and `npm run dev -- en 3.4`. Replace `en` with `zh`, or `3.4` with the engine version you need.
2. Follow the URL printed by the development server. Use the local page editor or edit Markdown/MDX under `src/content/docs/<language>/<version>/`. The local editor can save with `Ctrl+S` or `Cmd+S`, insert images, and edit the navigation tree.
3. Use an explicit lowercase `slug`, a plain-text `title`, and a concise `description`. Start body headings at H2, specify the language of code blocks, and use `draft: true` for unfinished pages. Add the `/slug/` entry to `src/navigation/<language>/<version>.json` when creating a page.
4. Store new images under `public/<language>/<version>/<category>/`, with one category level and tutorial-prefixed filenames. Store Chinese, language-neutral, and shared assets under `zh`; use `en` for English-only assets. Reuse identical assets and reference them with explicit language/version paths such as `/zh/3.0/2d/dom-1.png`. MDX component asset props require site-absolute paths.
5. Check the corresponding Chinese and English articles for the same release, including their slugs, navigation entries, and draft status. Verify terminology, identifiers, parameters, defaults, units, numeric values, and code examples against the matching engine implementation and API reference. Retain useful localized assets and review machine-assisted translations before publication.
6. Run `npm run build` and `npm run audit:build` before publication. Open `_book/index.html` to review the pages, then commit source files and required assets. Submit a pull request describing the changes. Use GitHub Issues for bug reports or requests.

The [MDX examples](#mdx-组件与富媒体) above cover `FeatureTable`, `ImageCompare`, and `VideoEmbed`. The [local editor guide](dev-editor/README.md) and [API data guide](src/api/README.md) provide additional technical details.

仓库许可见 [LICENSE](LICENSE)。
