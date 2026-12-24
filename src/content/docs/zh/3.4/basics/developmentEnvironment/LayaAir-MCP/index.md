---
title: "LayaAir MCP 开发指南"
description: "从安装到完成第一次调用：介绍 LayaAir 3.3 与 3.4 的 MCP 接入方式，以及外部 AI 编程工具的配置与使用。"
slug: "basics/developmentenvironment/layaair-mcp"
lastUpdated: 2026-12-02
---

让 AI 写一段代码并不难，难的是让它真正进入项目：看懂场景、找到资源、运行游戏，再根据画面和控制台继续修改。LayaAir MCP 解决的就是这段“最后一公里”。

接入以后，你可以直接在 Codex、Claude Code、CodeBuddy、OpenCode 等工具里说：

> 运行当前场景，点击开始按钮，检查控制台是否报错。

工具会通过 MCP 调用 LayaAir 的实际能力，而不是只根据代码猜测结果。引擎 API 知识库也已经包含在其中，可以按项目所用的版本查询接口，减少版本混用。

本文按实际操作顺序展开：**选择安装方式 → 获取连接地址 → 接入编程工具 → 完成第一次调用**。只想查询 API，或准备开发自己的 MCP 工具，也可以直接阅读第 6、7 章。

:::note[先确认安装方式]
- **LayaAir 3.4，在 IDE 内使用 AIGC 工作台**：安装「LayaAir 智能体」，MCP 会随之自动安装。
- **LayaAir 3.3**：从资源商店获取 LayaAir MCP，再到项目的包管理器中安装。
- **LayaAir 3.4，主要使用外部 AI 编程工具**：可以单独安装 LayaAir MCP。首次安装仍需打开一次 IDE，之后不必一直开着图形界面。
:::

LayaAir MCP 已免费开放。原 CodingMCP 独立插件已经下架，其 API 查询能力已整合到新版 MCP。版本变更说明可查看 Layabox 公众号文章：[LayaAir MCP 升级并免费：让 AI 助手直接操作引擎开发游戏项目](https://mp.weixin.qq.com/s/6Tc0yyj0UmAAHvRQuSc24g)。

## 1、LayaAir MCP 能做什么

在开始安装之前，先看几个最常用的场景。你不需要记住工具名称，只要把目标和检查标准说清楚，编程工具会选择合适的 MCP 能力。

### 1.1 项目管理与构建

刚接手一个项目时，可以先让它整理项目概况：项目名称、IDE 版本、已启用的引擎模块，以及支持的构建目标。确认环境后，还可以继续启动构建。

> 当前项目使用的是哪个版本的 LayaAir？启用了哪些引擎模块？目前支持发布到哪些平台？

### 1.2 场景和预制体

搭建玩法时，可以读取场景层级、节点和组件属性，也可以打开、保存场景，创建 2D、3D、UI 预制体，或把已有节点保存成独立预制体。

> 检查当前场景中所有 Enemy 节点，列出它们挂载的组件及相关属性。

> 在当前项目中创建一个 2D 预制体，放到 assets/prefabs 目录下。

> 把当前场景中的 Enemy 节点单独保存成预制体。

### 1.3 资源与引用关系

项目资源多起来以后，最费时间的往往不是写代码，而是查找“谁引用了它”。LayaAir MCP 可以新建、移动、重命名资源，也可以顺着依赖和引用关系继续查询。对于已经保存的 `.ls`、`.lh` 文件，还能读取节点、局部修改并校验层级。

> 检查这个角色预制体使用了哪些材质，再分别检查这些材质被哪些资源引用。

> 找出当前项目中所有引用了 start.png 的资源。

### 1.4 预览与问题排查

修改完成后，不必停在“代码看起来没问题”。MCP 可以运行、暂停或停止预览，模拟鼠标和键盘输入，并截取实际游戏画面。再结合 IDE 控制台，就能继续检查脚本编译、资源导入和运行错误。

> 运行当前场景，截取一张开始界面的图片，找到开始按钮并点击一次，再截取一张点击后的图片，同时检查控制台有没有出现错误。

### 1.5 引擎 API 与组件属性

遇到不熟悉的接口时，可以查询当前引擎版本的 API 声明、参数、继承关系和用法，也可以比较不同版本之间的差异。组件在场景中保存的字段、默认值和取值范围同样可以查询。

> 查询当前项目版本中，Laya.Sprite.pos 方法的参数和使用方式。

> Camera 组件的 fieldOfView 属性默认值是多少？允许设置的范围是多少？

只需要查 API、不需要操作 IDE 时，可以不装完整插件，单独安装知识库技能，见第 6 章。

### 1.6 性能分析与编辑器工具

问题深入到渲染和性能层面后，可以抓取 WebGL 帧、查看绘制命令和渲染状态，也可以采集 CPU 与帧耗时。LayaAir 3.4 还提供主题切换、灯光烘焙和烘焙进度查询等编辑器能力。

### 1.7 按任务编写临时脚本

遇到一次性批量任务，即使没有现成工具，也可以先查询内置的 IDE 操作指南，再临时编写 TypeScript 脚本，调用公开的 Editor 或 Scene API。

> 检查当前场景中所有名字以 Spawn_ 开头的节点，把它们的位置、层级路径整理出来。

> 遍历当前场景中的所有 Sprite 节点，检查它们使用的纹理资源，并统计不同纹理的引用数量。

> 批量检查当前场景中所有节点的组件配置，找出缺少指定组件的节点。

这类临时任务不必事先开发专用工具。只有当同一套操作需要反复执行或提供给团队使用时，才值得把它注册成自定义 MCP 工具，具体做法见第 7 章。

## 2、安装

MCP 按项目安装。先根据 LayaAir 版本和工作方式，在下面两种路径中选择一种。

### 2.1 LayaAir 3.4：随 AIGC 工作台自动安装

这是 LayaAir 3.4 的常规用法。AIGC 工作台在包管理器中的名称是 **LayaAir 智能体**，简介为「LayaAir AI创作工作台」。安装智能体时，LayaAir MCP 会作为依赖自动装入当前项目，不需要重复安装。

如图2-1所示，安装完成后，已安装列表里可以同时看到 LayaAir 智能体和 LayaAir MCP。

![图2-1](/zh/3.4/basics/developmentenvironment-ide-mcp-2-1.png)

（图2-1）

接下来直接进入第 3 章，复制当前项目的 MCP 连接地址。

### 2.2 手动安装插件

以下情况需要单独安装 **LayaAir MCP**：

- 使用 LayaAir 3.3。
- 使用 LayaAir 3.4，但不想开着 IDE 图形界面，准备用 Codex、Claude Code、CodeBuddy 等外部工具开发。

这里所说的“不打开 IDE”，是指后续工作时不必一直运行图形界面。首次安装仍要打开一次 IDE，把插件装进目标项目。包管理器的通用操作见 [包管理器与资源包导入](/ide/layapackage/pluginimport/)。

#### 2.2.1 把插件加入我的资源

用与 IDE 相同的账号登录 [LayaAir 官方资源商店](https://store.layaair.com/info.php?id=10427)，打开 LayaAir MCP 插件页，点击「添加至我的资源」。

#### 2.2.2 在项目里安装

打开要使用 MCP 的项目，选择顶部菜单「开发者 → 包管理器」，找到 LayaAir MCP（包名 `com.layaair.mcp`），点击安装。如图2-2所示。

![图2-2](/zh/3.4/basics/developmentenvironment-layaair-mcp-2-2.png)

（图2-2）

如果资源列表里没有这项，先刷新列表；仍未出现时，检查 IDE 与资源商店是否登录了同一个账号。

安装成功后，控制台会出现「MCP 服务已启动，连接地址」。至此安装完成，继续下一章复制这个地址。

## 3、获取连接地址

每个项目都有自己的 MCP 连接地址。外部编程工具通过这个地址找到当前项目，格式如下：

```text
http://127.0.0.1:<端口>/ai/mcp
```

默认端口是 `18090`。端口被占用时，IDE 会自动向后尝试，所以不要直接复制本文示例，必须以当前项目显示的地址为准。

### 3.1 从 IDE 复制地址

根据所用版本，从以下位置复制：

- LayaAir 3.3：打开控制台，找到「MCP 服务已启动，连接地址」，复制整行地址。如图3-1所示。
- LayaAir 3.4：看窗口右下角的 MCP 状态图标。鼠标悬停可查看完整地址，点击图标即可复制。如图3-2所示。

![图3-1](/zh/3.4/basics/developmentenvironment-layaair-mcp-3-1.png)

（图3-1）

![图3-2](/zh/3.4/basics/developmentenvironment-layaair-mcp-3-2.png)

（图3-2）

:::caution
图3-1、图3-2显示的是默认端口。本机如果显示 `18094` 或其他端口，后面的客户端配置也要使用同一个端口。
:::

### 3.2 为项目指定端口

只有在端口冲突，或多个项目需要固定不同端口时，才需要修改这一项。打开「项目设置 → 预览服务」，修改「端口」。MCP 使用的是「端口」，不是同页的「Https端口」，如图3-3所示。

![图3-3](/zh/3.4/basics/developmentenvironment-layaair-mcp-3-3.png)

（图3-3）

保存后按提示重启 IDE，并重新打开项目。服务启动后，再从控制台或状态栏复制一次地址。例如端口改为 `18100`，地址就是：

```text
http://127.0.0.1:18100/ai/mcp
```

:::caution
端口改变后，Codex、Claude Code 等客户端中的旧地址也要更新，否则它们仍会连接旧端口。
:::

## 4、配置 AI 编程工具

现在已经拿到地址，下一步是把它添加到常用的编程工具中。LayaAir MCP 使用标准 HTTP MCP 协议，可以让工具自动配置，也可以手动添加。

:::caution[配置前检查]
下面命令和 JSON 使用 `18090` 演示。你的项目如果显示其他端口，请先替换。修改配置文件时，只新增名为 `layaair` 的服务，不要覆盖已有的 MCP 配置。
:::

### 4.1 让 AI 自动配置

不熟悉客户端配置时，推荐把下面这段话发给当前编程助手。发送前，把连接地址换成第 3 章复制的实际地址：

```text
帮我配置 LayaAir MCP，连接地址是 http://127.0.0.1:18090/ai/mcp。请根据当前使用的 AI 客户端，选择合适的方式添加 MCP 服务，并检查是否连接成功。如果需要修改配置文件，请先读取现有配置，保留已有的其他 MCP 服务，不要覆盖或删除原有配置。如果当前客户端不支持自动配置，请告诉我具体需要修改的配置文件位置，并提供完整配置内容。完成后检查连接状态和可用工具，并告诉我配置结果。
```

工具需要终端或文件修改权限时，按界面提示确认。配置结束后，应当能够看到名为 `layaair` 的服务及其工具列表。

### 4.2 手动配置

希望自己控制配置时，按所用客户端执行下面的步骤。Cursor、Trae 等其他客户端也遵循同一思路：新增一个 HTTP 或 Remote MCP，并填入当前项目的地址。

#### 4.2.1 Claude Code

在项目目录执行：

```bash
claude mcp add --transport http layaair http://127.0.0.1:18090/ai/mcp
claude mcp list
```

第一条命令添加服务，第二条查看配置。进入 Claude Code 后，再输入 `/mcp`，确认 `layaair` 已连接。

#### 4.2.2 Codex CLI

在项目目录执行：

```bash
codex mcp add layaair --url http://127.0.0.1:18090/ai/mcp
codex mcp list
```

配置后重新启动已经打开的 Codex 会话，再输入 `/mcp` 查看工具列表和连接状态。

#### 4.2.3 CodeBuddy

CodeBuddy Code 命令行在项目目录执行：

```bash
codebuddy mcp add --transport http layaair http://127.0.0.1:18090/ai/mcp
codebuddy mcp list
```

使用 CodeBuddy IDE 时，打开对话侧栏右上角的设置，进入「MCP → 配置 MCP」，在 JSON 里加入：

```json
{
  "mcpServers": {
    "layaair": {
      "type": "http",
      "url": "http://127.0.0.1:18090/ai/mcp"
    }
  }
}
```

如果文件里已经有 `mcpServers`，只把 `layaair` 这一项合并进去。保存后回到 MCP 列表查看连接状态。

#### 4.2.4 OpenCode

先查看版本：

```bash
opencode --version
```

OpenCode 2.x 在项目目录执行：

```bash
opencode mcp add layaair --url http://127.0.0.1:18090/ai/mcp
opencode mcp list
```

OpenCode 1.x 在项目根目录新建或编辑 `opencode.json`：

```json
{
  "mcp": {
    "layaair": {
      "type": "remote",
      "url": "http://127.0.0.1:18090/ai/mcp",
      "enabled": true
    }
  }
}
```

保存后在项目目录运行 OpenCode，再执行 `opencode mcp list` 查看连接状态。

## 5、确认可用

看到“已连接”还不算完成，最好让它真正读取一次项目。下面用三个逐步深入的任务检查连接。

### 5.1 第一步：读取资源

先发一个只读任务，不修改项目：

> 检查当前项目中 assets 目录下的图片资源，找出一张贴图，并告诉我它的实际资源路径。

返回的路径能在项目中找到，说明客户端已经连接到正确的项目。

### 5.2 第二步：检查场景

继续让它读取当前场景：

> 列出当前场景的根节点，以及每个根节点挂载的组件。只读取，不要修改场景。

结果与 IDE 中的场景层级一致，说明场景工具可以正常使用。

### 5.3 第三步：运行并观察

最后让它运行项目并收集结果：

> 运行当前场景，截取启动后的画面，并检查控制台是否有错误。不要修改项目。

拿到运行截图和控制台结果后，一条完整链路就跑通了：客户端发出任务，MCP 调用 LayaAir，运行结果再返回客户端。此时可以开始处理真实需求。

:::tip[描述任务时]
先说目标，再说操作范围，最后说明怎样算完成。例如：“检查登录场景中的按钮；不要修改资源；列出缺少 Click 事件的节点。”这样的任务比一句“帮我检查场景”更容易得到可验证的结果。
:::

## 6、只查询 API

如果只想查当前版本的 API、组件属性和版本差异，并不需要操作场景或资源，可以安装更轻量的 `layaair-api-knowledge`。它不依赖完整的 LayaAir MCP，也不用连接 IDE。

### 6.1 安装技能

打开 Layabox 技能仓库：<https://github.com/layabox/layaair-skills>

如图6-1所示，点击「Code → Download ZIP」。解压后找到 `layaair-api-knowledge` 文件夹，把整个文件夹复制到客户端的技能目录，保留其中的 `SKILL.md`、`scripts` 和 `data`。

![图6-1](/zh/3.4/basics/developmentenvironment-ide-mcp-6-1.png)

（图6-1）

以 Codex 为例，只在当前项目生效时，放到项目根目录：

```text
.agents/skills/layaair-api-knowledge/SKILL.md
```

复制完成后，新开一段对话即可使用。其他支持 Skills 的客户端，请放入该客户端指定的技能目录。

### 6.2 查询示例

例如，不清楚透视相机的视野角度存在哪个字段，可以直接问：

> 帮我查一下，透视相机在场景里保存视野角度的字段叫什么？编辑器给的默认值和可设置范围是多少？

技能会从知识库查询字段、默认值和取值范围。Camera 的 `fieldOfView` 结果类似：

```json
{
  "fieldOfView": {
    "type": "number",
    "default": 60,
    "range": [4, 120]
  }
}
```

查询脚本要求 Node.js 20 或更高版本。首次查询某个引擎或 IDE 版本时，需要联网下载对应数据库；如果本机的 LayaAir MCP 已经缓存过该数据库，技能会直接复用。数据准备好后，API、场景节点和组件属性均可离线查询。

一旦任务涉及场景、资源、预览或构建，就应使用完整的 LayaAir MCP。

## 7、自定义 MCP 工具

当某项操作需要反复执行，或需要交给整个团队使用时，可以把它做成项目自己的 MCP 工具。常见用途包括资源规范检查、节点配置检查和项目专用的构建前校验。

### 7.1 用装饰器注册

在 Editor 脚本中使用 `@IEditor.mcp.tool` 声明工具名称、说明、参数和访问权限。下面这个最小示例用于返回当前项目名称：

```ts
import type {} from "~/packages/com.layaair.mcp/types";

@IEditor.regClass()
export class ProjectTools {
    @IEditor.mcp.tool(
        "Example_GetProjectName",
        "Get the name of the current LayaAir project.",
        {},
        { access: "read" }
    )
    static getProjectName(): string {
        return Editor.projectName;
    }
}
```

保存脚本并等待编译完成，再重新连接 MCP。工具列表中出现 `Example_GetProjectName` 后，就可以在对话中调用它。

`access` 用来声明权限，示例中的 `read` 表示只读。涉及写入、删除或执行时，应按实际操作声明相应权限，避免给简单的查询工具开放过多能力。

### 7.2 随插件分发

要把自定义工具提供给其他开发者，可以将其所在插件打包，并在插件的 `package.json` 中加入 LayaAir MCP 依赖：

```json
{
  "pluginDependencies": {
    "com.layaair.mcp": "1.0.0"
  }
}
```

版本号按实际依赖填写。其他开发者通过包管理器安装插件时，IDE 会同时处理 LayaAir MCP 依赖。
