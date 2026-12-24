---
title: "LayaAir MCP Development guide"
description: "From installation to completion of first call: Introduction LayaAir 3.3 and 3.4 MCP Access, and external AI Configure and use programming tools."
slug: "basics/developmentenvironment/layaair-mcp"
lastUpdated: 2026-12-02
---

Jean. AI It is not difficult to write a code; it is difficult to actually get into the project: to see the scene, to find resources, to run the game, and to continue to modify it according to the picture and the control table. LayaAir MCP That's the last kilometer.

Once connected, you can say directly in Codex, Claude Code, CodeBuddy, OpenCode and so on:

> Runs the current scene, clicks on the start button and checks the control table for error.

The tool will be called by MCP using the actual capabilities of LayaAir, rather than simply guessing on the result based on the code. The engine API knowledge base is also included in it, which allows for querying the interface according to the version used for the project, reducing the mix of versions.

This paper is in the operational order: **Choose how to install → Get connection address → Access programming tool → Completion of first call**. Only queries API, or preparation for the development of its own MCP tool, can be read directly in chapters 6, 7.

:::note[Confirm how it's installed.]
- **LayaAir 3.4. In IDE Intrause AIGC Workstation**: Install 'LayaAir I don't know. I don't know. MCP It will be installed automatically.
- **LayaAir 3.3**: Get from Asset Store LayaAir MCP and install it in the project package manager.
- **LayaAir 3.4, mainly using external AI programming tool**: It can be installed separately LayaAir MCP. The first installation still needs to be opened once IDE, and the graphics need not be kept open thereafter.
:::

LayaAir MCP It's free. CodingMCP Independent plugins have been set up, API Query capabilities have been integrated into the new version MCP. The version change instructions can be viewed in the Layabox public article:[LayaAir MCP Upgrade and free of charge: let AI Assistant direct-oper engine development game project](https://mp.weixin.qq.com/s/6Tc0yyj0UmAAHvRQuSc24g)。

<span id="1layaair-mcp-能做什么"></span>

## 1, LayaAir MCP What can I do?

Before you start installation, look at a few of the most common scenes. You do not need to remember the tool name, just to make clear the objectives and check criteria, the programming tool will choose the appropriate MCP capability.

<span id="11-项目管理与构建"></span>

### 1.1 Project management and building

When a project is first taken over, it can first be organized in a project profile: the project name, version IDE, the implemented Engineering Modeules, and the supported builder targets. The environment can be confirmed and the builder can continue.

> Which version is the current project using? LayaAir? Which Engineering Modeules are active? Which platforms are currently supported?

<span id="12-场景和预制体"></span>

### 1.2 Scenes and prefab

When setting up the game, you can read the scenes hirarchy, node and component compliance, or open and save the scene, creating 2D, 3D, UI prefab, or save the existing node as independent prefab.

> Check all Enemy node in the current scene and list the components and related aspects they are mounted.

> Creates a 2D prefab in the current project, under theassets/prefabs directory.

> Save Enemy node in the current scene as prefab.

<span id="13-资源与引用关系"></span>

### 1.3 Resource and Reference Relationships

When project resources are available, the most time-consuming is often not to write the code, but to find out who quoted it. LayaAir MCP New, mobile, renamed resources can be created, or can continue to be searched along the lines of dependence and reference. For saved `.ls`, `.lh` files, node, local modifications and verification of hierarchy can also be read.

> Check which of the naturals the role prefab uses, and then check which resources are cited separately.

> Finds all references in the current project start.png Resources.

<span id="14-预览与问题排查"></span>

### 1.4 Preview and problem check

When the changes are completed, there is no need to stop at the " code looks fine ". MCP You can run, pause or stop previews, simulate mouse and keyboard input, and intercept actual game images. Combining the IDE Console, you can continue to check the script connection, resource import and running errors.

> Runs the current scene, takes a picture that starts the interface, finds the start button and clicks once, intercepts a post-click image, and checks if there are any errors on the control table.

<span id="15-引擎-api-与组件属性"></span>

### 1.5 Engines API and copont propty

If you have an unfamiliar interface, you can query the current engine interface. API Declarations, parameters, inheritance relationships and usages can also be compared with differences between different versions. The fields saved in the context of the component are equally searchable, the value value range is default.

> Queries the parameters and uses of the Laya.Sprite.pos method in the current project version.

> What's the Camera component's fieldOfView property default value? What's the allowed range?

All that needs to be checked for API and no operations need to be performed IDE can be installed without complete plugins and separate knowledge-base skills, see chapter 6.

<span id="16-性能分析与编辑器工具"></span>

### 1.6 PERFORMANCE PROFILING & Editor Tool

When the problem reaches the rendering and performance level, the frame WebGL can be retrieved, the drawing command and rendering state can be viewed, and the frame can be collected CPU and time-consuming. LayaAir 3.4 Also provides the ability of the editor to switch themes, light baking and baking progress queries.

<span id="17-按任务编写临时脚本"></span>

### 1.7 Provisionally prepared by mission

When a one-time batch task is encountered, even if there is no ready-made tool, you can first consult the built-in IDE operating guide and then prepare a temporary TypeScript script, calling a public Editor or Scene API.

> Check all node names in the current scene starting with Spawn_, and sort out their location, hierarchy path.

> Checks all the texture resources they use, and counts the number of references to different textures.

> Batch check all node component configurations in the current scene and find node that is missing from the specified component.

Such ad hoc tasks do not require the prior development of a dedicated tool. Only when the same set of operations is repeated or made available to the team will it be worth registering as a self-defined MCP tool, as described in chapter 7.

<span id="2安装"></span>

## 2. Installation

MCP Installs on a project basis. Select one of the following two paths based on version LayaAir and working methods.

<span id="21-layaair-34随-aigc-工作台自动安装"></span>

### 2.1 LayaAir 3.4: Auto-installation with AIGC workstation

This is the general usage of LayaAir 3.4.AIGC Workstations are named in the package manager **LayaAir Smart body**, and are described as " LayaAir AI creative workstations". When you install a smart body, LayaAir MCP will be automatically loaded into the current project and will not need to be installed again.

As shown in figure 2-1, after installation, the installed list allows for the simultaneous visualization of LayaAir intelligents and LayaAir MCP.

![Figure 2-1](/zh/3.4/basics/developmentenvironment-ide-mcp-2-1.png)

(Figure 2-1)

Go straight to Chapter 3 and copy the connection address for the current item MCP.

<span id="22-手动安装插件"></span>

### 2.2 Manual installation plugins

Separate installation is required **LayaAir MCP**:

- Use LayaAir 3.3。
- Use LayaAir 3.4, but do not want to open IDE graphic interface, to be developed with external tools such as Codex, Claude Code, CodeBuddy.

This refers to "no open" IDE, which means that you do not have to run a graphic interface for follow-up. The first installation is still open once IDE, and the plugins are loaded into the target project. For the general operation of the package manager see [Packet Manager and Aset Bundle Import](/ide/layapackage/pluginimport/).

<span id="221-把插件加入我的资源"></span>

#### 2.2.1 Incorporation of plugins into my resources

with IDE Same account login [LayaAir Official Asset Store](https://store.layaair.com/info.php?id=10427) Open LayaAir MCP Plugin page, click on " Add to My Resources ".

<span id="222-在项目里安装"></span>

#### 2.2.2 Installation in the project

Opens items to use MCP, selects the top menu "developer → package manager", finds LayaAir MCP (bagname `com.layaair.mcp`), clicks on the installation, as shown in figure 2-2.

![Figure 2-2](/zh/3.4/basics/developmentenvironment-layaair-mcp-2-2.png)

(Figures 2-2)

Update the list if this is not included in the resource list; check if it still does not appear IDE Whether the same account is entered with Asset Store.

Once installed successfully, the controller will have a "MCP service started and connected to the address". By this time the installation is complete, continue copying this address in the next chapter.

<span id="3获取连接地址"></span>

## 3. Obtaining a connection

Each project has its own MCP connection address. The external programming tool finds the current item through this address in the following format:

```text
http://127.0.0.1:<端口>/ai/mcp
```

The default port is `18090`. When the port is occupied,IDE attempts to back up automatically, so do not copy this example directly, but the address shown in the current item must be the same.

<span id="31-从-ide-复制地址"></span>

### 3.1 Copy address from IDE

Copy from the following locations according to the version used:

- LayaAir 3.3: Open the Console, find "MCP service started, connect to address" and copy the entire line address. As shown in Figure 3-1.
- LayaAir 3.4: Look at the bottom right corner of the window MCP . The mouse is suspended to see the full address, and the icon is clicked to copy it. As shown in figure 3-2.

![Figure 3-1](/zh/3.4/basics/developmentenvironment-layaair-mcp-3-1.png)

(Figure 3-1)

![Figure 3-2](/zh/3.4/basics/developmentenvironment-layaair-mcp-3-2.png)

(Figures 3-2)

:::caution
Figures 3-1 and 3-2 show the default port. If the server displays the `18094` or other port, the back client configuration also uses the same port.
:::

<span id="32-为项目指定端口"></span>

### 3.2 Designation of ports for projects

This item needs to be modified only if the port conflicts, or if more than one item needs to fix a different port. Opens the "Project Setings → preview service " and changes the " port " .MCP Use the " port " , not the " Https port " on the same page, as shown in graph 3-3.

![Figure 3-3](/zh/3.4/basics/developmentenvironment-layaair-mcp-3-3.png)

(Figures 3-3)

Restart with hint after saving IDE, and reopen the item. Once the service is started, the address is copied from the control table or the status bar. For example, the port is changed to `18100` The address is:

```text
http://127.0.0.1:18100/ai/mcp
```

:::caution
Old addresses in clients like Codex, Claude Code are updated after the port changes, otherwise they will still connect to the old port.
:::

<span id="4配置-ai-编程工具"></span>

## 4. Configure Programming Tool AI

The address is now available and the next step is to add it to the usual programming tool. LayaAir MCP Use standards HTTP MCP protocol, you can automatically configure the tool or manually add it.

:::caution[Pre-configuration check]
The following command and JSON Use `18090` Presentation. If you show other ports, replace them first. When you change the configuration file, just add a name `layaair` Don't cover what's already there. MCP Configure.
:::

<span id="41-让-ai-自动配置"></span>

### 4.1 Allow AI Auto Configuration

If you are unfamiliar with client configuration, send the following prompt to your current coding assistant. Before sending it, replace the connection address with the actual address copied in section 3:

```text
帮我配置 LayaAir MCP，连接地址是 http://127.0.0.1:18090/ai/mcp。请根据当前使用的 AI 客户端，选择合适的方式添加 MCP 服务，并检查是否连接成功。如果需要修改配置文件，请先读取现有配置，保留已有的其他 MCP 服务，不要覆盖或删除原有配置。如果当前客户端不支持自动配置，请告诉我具体需要修改的配置文件位置，并提供完整配置内容。完成后检查连接状态和可用工具，并告诉我配置结果。
```

When the tool requires terminal or file changes, confirm by the interface reminder. After configuration, you should be able to see the list of services and their tools called `layaair`.

<span id="42-手动配置"></span>

### 4.2 Manual Configuration

When you want to control configurations, you will perform the following steps as the client is used. Cursor, Trae, and others follow the same line: add a new HTTP or Remote MCP and fill in the address of the current project.

#### 4.2.1 Claude Code

In the project directory:

```bash
claude mcp add --transport http layaair http://127.0.0.1:18090/ai/mcp
claude mcp list
```

The first command adds a service, the second view configuration. After entering Claude Code, enter `/mcp`, confirm that `layaair` is connected.

#### 4.2.2 Codex CLI

In the project directory:

```bash
codex mcp add layaair --url http://127.0.0.1:18090/ai/mcp
codex mcp list
```

Configures to restart an already opened Codex session and then enter `/mcp` to view the list of tools and connections.

#### 4.2.3 CodeBuddy

CodeBuddy Code command line in project directory:

```bash
codebuddy mcp add --transport http layaair http://127.0.0.1:18090/ai/mcp
codebuddy mcp list
```

When using CodeBuddy IDE, open the setup of the upper right corner of the dialogue sidebar and enter "MCP → configuration MCP ", insert the following in JSON:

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

If the file already has `mcpServers`, only the `layaair` is added. Saved and returned to the MCP list to see the connection status.

#### 4.2.4 OpenCode

View version first:

```bash
opencode --version
```

OpenCode 2.x execute in project directory:

```bash
opencode mcp add layaair --url http://127.0.0.1:18090/ai/mcp
opencode mcp list
```

OpenCode 1.x New or edited in project root directory `opencode.json`:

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

Runs after saving in the project directory OpenCode, then performs `opencode mcp list` to view the connection status.

<span id="5确认可用"></span>

## 5. Confirmation available

The link is checked using three tasks that are gradually going deeper.

<span id="51-第一步读取资源"></span>

### 5.1 First step: access to resources

Send a read-only task first, without modifying the item:

> Check the image resources in the current item 's ansets directory, find a texture map and tell me the actual resource path.

The returned path can be found in the project, indicating that the client is connected to the correct project.

<span id="52-第二步检查场景"></span>

### 5.2 Step 2: Scene inspection

Keep it reading the current scene:

> Lists the root of the current scene, and the component that is mounted by each root. Read only, do not modify the scene.

The results are consistent with the hirarchy scene in IDE, which suggests that the landscape tool can be used normally.

<span id="53-第三步运行并观察"></span>

### 5.3 Step three: running and observing

Finally, let it run the project and collect results:

> Runs the current scene, intercepts the post-start image and checks the control table for any errors. Do not modify the item.

When you get the results of the operation screen and control table, a complete link runs: the client sends the task, MCP calls LayaAir, and the running results return to the client. The real demand can then be processed.

:::tip[When describing the task]
Start with the target, and then the scope of the operation, and finally show how it is done. For example, "check the buttons in the login scene; do not modify the resource; list the missing Click events node." Such a task is easier to obtain a verifiable result than a "check the scene for me".
:::

<span id="6只查询-api"></span>

## 6. Query only API

If you just want to check the current version, API, component version and version differences do not require operating scenes or resources to install lighter quantities `layaair-api-knowledge`. It doesn't depend on the whole. LayaAir MCP And no connection. IDE。

<span id="61-安装技能"></span>

### 6.1 Installation Skills

Open Layabox Skills Repository: <https://github.com/layabox/layaair-skills>

Click on "Code → Download ZIP ", as shown in figure 6-1. The folder `layaair-api-knowledge` was found after the pressure was unpressed, and the entire folder was copied to the client ' s skills directory, with the retention of `SKILL.md`, `scripts` and `data`.

![Figure 6-1](/zh/3.4/basics/developmentenvironment-ide-mcp-6-1.png)

(Figure 6-1)

In the case of Codex, put it in the project root directory only when the current project is effective:

```text
.agents/skills/layaair-api-knowledge/SKILL.md
```

Once a copy is completed, a new dialogue can be used. Other clients that support Skills are placed in the skills directory specified by the client.

<span id="62-查询示例"></span>

### 6.2 Examples of queries

For example, it is not clear which field exists in the viewing angle of the view camera, and it can be asked directly:

> Check out what is the name of the field where the view camera keeps the view angle in the view? What is the scope of the editor's default value and the setup?

Skills will search fields, fields value and range values from the knowledge base. `fieldOfView` The results are similar:

```json
{
  "fieldOfView": {
    "type": "number",
    "default": 60,
    "range": [4, 120]
  }
}
```

Query Script requirements Node.js 20 or more. The first time an engine or engine is checked IDE , download the corresponding database online; if the host LayaAir MCP The database has been cached, and skills are directly reused. API The scenes are searchable offline.

The full LayaAir MCP should be used once the mission involves a scenario, resources, preview or buildild.

<span id="7自定义-mcp-工具"></span>

## 7. Custom MCP Tools

When an operation needs to be executed repeatedly, or needs to be used by the entire team, it can be used as the project ' s own MCP tool. Common uses include a resource specification check, node configuration check, and a project-specific build pre-check.

<span id="71-用装饰器注册"></span>

### 7.1 Register with Decorator

Use `@IEditor.mcp.tool` declaration tool names, descriptions, parameters and access privileges in the Editor Script. The following minimum example is used to return the name of the current item:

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

Save Script and wait for completion of the compile and reconnect MCP. When the tool list appears in `Example_GetProjectName`, you can call it in the dialogue.

`access` For the purpose of declaring permission, the example `read` means read-only. When you write, delete, or execute, you should use the actual operational declaration to state the corresponding authority to avoid opening up too much power to a simple search tool.

<span id="72-随插件分发"></span>

### 7.2 Distribution with Plugins

To provide custom tools to other developers, you can package their plugins and insert them into the plugins. `package.json` Add LayaAir MCP Dependence:

```json
{
  "pluginDependencies": {
    "com.layaair.mcp": "1.0.0"
  }
}
```

Version number is filled in as a result of actual reliance. Other developer installs plugins through the package manager, IDE is treated simultaneously LayaAir MCP.
