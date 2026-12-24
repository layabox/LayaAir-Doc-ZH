---
title: "AI command line tool: LayaAir CLI"
description: "LayaAir CLI Will IDE Capability command is routed so that the developer and AI Agent can create a project in a non-figured interface environment, verify resources, preview, build public and automate. LayaAir 3.4.0 and above."
slug: "basics/developmentenvironment/cli"
---

If [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) solves the problem of "AI whether the LayaAir engine and the IDE capability can be used correctly", then the launch of **LayaAir CLI** further solves the problem of "AI being able to move away from the IDE more efficiently developed".

Yes. MCP In the workflow, AI We're already able to call the engine. API and to adopt IDE The capacity to participate in the creation of scenarios, resource management and development processes such as the project public. But the model still needs to be adopted in essence. MCP and IDE Communications, by IDE Execute specific operations.

This approach is visual and easy for humans to use; but graphic interface is not the most efficient way to work for AI. AI More competent to call standardized commands, process structured input and execute automated processes. Thus, depending on the mode of work of IDE in complex mission settings often leads to additional communication costs and implementation costs.

In order to further develop the link AI, we officially launched the command line tool LayaAir CLI starting with the **3.4.0** version.

LayaAir CLI Order-modified encapsulation of the underlying capabilities in IDE to enable both developer and AI to call engine capabilities directly through standard commands without starting the complete graphic interface environment.

Through LayaAir CLI, a series of tasks can be completed for project creation, resource validation, project preview, build public, automating script execution. Support is also provided for the installation, conversion and management of multiple CLI versions on this machine, thus meeting the development needs of different projects and different engine versions.

Compared to tradition IDE The flow of work, CLI The greatest advantage is...**Light, efficient and naturally appropriate AI**。

No need to start the graphic interface, nor to pass MCP and IDE @Ambassin: #Jan25 #Jan25 AI You can call orders to complete the task directly. Not only does it significantly improve the efficiency of implementation, but it also makes automated workflows more stable and manageable. For those that need to perform a lot of build, test, public, etc. AI The blogger says that the government is not in a position to do so. CLI Models can significantly reduce unnecessary system costs.

To further up. AI Yeah. LayaAir CLI We've also introduced the understanding. [`layabox/layaair-skills`](https://github.com/layabox/layaair-skills) Skills kit. Through the skill kit, AI It's more accurate. LayaAir CLI , the command system, the parameter specifications and best practices, which lead to more efficient project creation, resource processing, building public tasks, etc.

In a sense, LayaAir CLI It's not just a command-line tool, it's... LayaAir Face AI The primary infrastructure of the age of primary development. It allows engine power to be removed from graphic interface constraints for the first time and to be more standardized and automated. AI Open. When more and more development processes begin to develop by AI When Agent took the lead, CLI Light quantification, efficiency and automation of the capacity provided will also be the future AI Develop a critical component of the workflow.

Open source address [https://github.com/layabox/layaair-cli](https://github.com/layabox/layaair-cli)



<span id="一mcp--cli--ide-命令行发布的关系"></span>

## I.MCP / CLI / IDE Command line public relationship

| Modalities | Typical scene. | Whether to start IDE GUI |
|---|---|---|
| [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) | AI Query engine API and operation of projects, scenes and resources | Yes (through MCP and IDE Communications) |
| **LayaAir CLI** (in this paper) | Create/ preview/ build/ verify/run Script for Agent and CI | No |
| [Command Line Publishing](/released/commandline/) | Executable files executed in the backstage through `LayaAirIDE` | Reliance on installed server IDE |

The recommendations are grouped:

- **It's a setup. It's a show.**：MCP + IDE
- **HF Automation (build, check, script)**: priority CLI  
- **Team AI Workstream**: LayaAir MCP (Query API and Operation Project) + CLI (Exercise) + Skills (Teaching) AI with orders)



<span id="二环境要求"></span>

## II. Environmental requirements

- Node.js **20** or higher version  
- macOS, Linux or Windows  
- macOS/ Linux to install `unzip` (installation CLI unpressure dependency during running)  
- Network is required to install version CLI, list cloud templates or create a project from cloud templates  
- Supported CPU Structure:`x64`、`arm64`



<span id="三安装"></span>

## III. Installation

It is recommended that one line of command commands be used to complete the installation of the command entrance and the installation of the CLI running time.

### 3.1 macOS / Linux

```bash
curl -fsSL https://raw.githubusercontent.com/layabox/layaair-cli/master/install.sh | bash && ~/.layaair/layaair install
```

Install specified version:

```bash
curl -fsSL https://raw.githubusercontent.com/layabox/layaair-cli/master/install.sh | bash && ~/.layaair/layaair install 3.4.0
```

Install to custom directory:

```bash
curl -fsSL https://raw.githubusercontent.com/layabox/layaair-cli/master/install.sh | LAYAAIR_INSTALL_DIR=/opt/layaair bash && /opt/layaair/layaair install
```

### 3.2 Windows PowerShell

```powershell
iwr https://raw.githubusercontent.com/layabox/layaair-cli/master/install.ps1 | iex; layaair install
```

Install specified version:

```powershell
iwr https://raw.githubusercontent.com/layabox/layaair-cli/master/install.ps1 | iex; & "$env:USERPROFILE\.layaair\layaair.cmd" install 3.4.0
```

Install to custom directory:

```powershell
$env:LAYAAIR_INSTALL_DIR = "C:\tools\layaair"; iwr https://raw.githubusercontent.com/layabox/layaair-cli/master/install.ps1 | iex; & "C:\tools\layaair\layaair.cmd" install
```

Default installation directory:

- macOS/Linux：`~/.layaair`
- Windows：`%USERPROFILE%\.layaair`



<span id="四快速开始"></span>

## IV. Quick start

```bash
# Install the latest CLI Run on
layaair install

# View currently active run-time version
layaair --version

# Create a project (project name as location parameter)
layaair create MyGame

# Start the built-in preview server for the current item
layaair run -p .

# Lists the currently supported building platforms
layaair build --list-platforms -p .

# Build Web Platform
layaair build web -p .
```



<span id="五版本管理"></span>

## V. Version management

```bash
layaair install              # 安装最新版本
layaair install 3.4.0        # 安装指定版本
layaair uninstall 3.4.0      # 卸载指定版本
layaair list                 # 查看已安装版本
layaair --version            # 输出当前激活版本
```

Use by default the most recent version in an installed version. You can also specify a version for a single command display:

```bash
layaair --version=3.4.0 build web -p .
```

When command contains `--project` / `-p` I'll be back in a minute.`layaair` Try to read under the project directory `.laya` And according to which `version` Field matching installed CLI Runs when you have not found a matching version. You return to the latest installed version and output the warning.



<span id="六常用命令"></span>

## VI. USE OF COMMON ORDERS

<span id="61-创建项目"></span>

### 6.1  create a project

```bash
layaair create --list-templates
layaair create MyGame
layaair create MyGame -t "2D empty project"
```

| Parameters | Short Parameters | illustrate |
| --- | --- | --- |
| `--create-name=<name>` | `-n` | Project name, as a file name `.laya` |
| `--create-path=<path>` | `-p` | Parent Directory, Default to Current Directory |
| `--create-subdir` | `-s` | Create a project under `<path>/<name>/`, close by default |
| `--create-template=<name>` | `-t` | Template display name, default `"3D empty project"` |
| `--list-templates` | `-l` | Exit after output of the available template list |

<span id="62-构建项目"></span>

### 6.2 Build the project

```bash
layaair build --list-platforms
layaair build web
layaair build web -p /tmp/demo -o /tmp/out
```

| Parameters | Short Parameters | illustrate |
| --- | --- | --- |
| `--build-platform=<p>` | `-t` | Name of the built target platform |
| `--project=<path>` | `-p` | Project root directory, default as current directory |
| `--build-out=<path>` | `-o` | Build output directory, while omitted using project build configuration |
| `--build-recompile` | `-r` | Skip resource export, only recreate command |
| `--list-platforms` | `-l` | Exit after output of the list of available build platforms |

<span id="63-校验资源文件"></span>

### 6.3 Validation of resource files

```bash
layaair validate assets/main.lh assets/player.lprefab
```

| Parameters | Short Parameters | illustrate |
| --- | --- | --- |
| `--validate-files=<f1,f2>` | `-f` | Comma-separated resource file path list |
| `--project=<path>` | `-p` | Project root directory, default as current directory |

<span id="64-预览项目"></span>

### 6.4 Preview Project

```bash
layaair run -p .
# Equivalent summary:
layaair -p .
```

The server will read the project editor settings and post a searchable preview address after start-up.

<span id="65-执行项目脚本"></span>

### 6.5 Implementation projects

CLI The static method of calling registered classes in the project or plugin code is available.

Example:

```ts
@IEditorEnv.regClass()
export class BuildTools {
    static async exportData(outputPath: string): Promise<void> {
        // Custom automation.
    }
}
```

Command line call:

```bash
layaair run -p . --script=BuildTools.exportData --script-args="./dist/data.json"
```

Use `--script-file` to add a file TypeScript to the running of this CLI file (do not import resource database):

```bash
layaair run -p . --script=AX.test --script-file=/tmp/a.ts
layaair run -p . --script-file=/tmp/a.ts
```

Skip user plugins and packages:

```bash
layaair run -p . --disable-plugins
```

| Parameters | illustrate |
| --- | --- |
| `--script=<Class.method>` | The static method to be used |
| `--script-file=<file.ts>` | TypeScript File for this running extra compile |
| `--script-args="..."` | Position parameters passed to Script (support quotes) |
| `--disable-plugins` | Skip to load user plugins and packages |



<span id="七全局选项与命令速查"></span>

## VII. Global Options and Commands Quick Check

| Options | Short Parameters | illustrate |
| --- | --- | --- |
| `--help` | `-h` | Show help; available after subcommand (e. g. `layaair build -h`) |
| `--debug` | `-d` | Enable debug log |
| `--enable-all-panels` | | Load all editors and extensions in CLI mode |

| Command | Use |
| --- | --- |
| `layaair install [version]` | Install up-to-date or specified CLI Run on |
| `layaair uninstall <version>` | Unmount specified CLI Run on |
| `layaair list` | View installed CLI run |
| `layaair --version` | Output the currently active running-time version of CLI |
| `layaair create [name]` | Create Project LayaAir |
| `layaair build [platform]` | Build LayaAir Project |
| `layaair validate [files...]` | Verify Resource Files |
| `layaair run [-p <path>]` | Start project built-in preview server |
| `layaair run -p <path> --script=Class.method` | Execute registered Script method |
| `layaair help [command]` | View Help |



<span id="八ai-agent-与-skills"></span>

## VIII.AI Agent and Skills

<span id="81-为什么-cli-更适合-ai"></span>

### 8.1 Why CLI Better suited AI

- **Standard input output**: Commands and parameters are clearly structured so that Agent can plan and retry  
- **GUI Dependence**: No need to maintain IDE process and MCP session  
- **Easy access CI**: The same set of orders can be reused on the same machine, Agent, GitHub Actions, server  

<span id="82-layaair-skills-技能包"></span>

### 8.2 LayaAir-kills skill packs

Collaboration [`layabox/layaair-skills`](https://github.com/layabox/layaair-skills), allowing AI to understand more accurately:

- CLI Command system and parameter specification  
- Create a project, resource processing, build public best practices  
- Common automated tasks associated with engines/IDE (for example, call in Agent according to skill guidance CLI)

After installing the skill pack in a Cursor and other environments that support Skills, Agent prioritizes the choice of the correct command rather than the hypothesis when performing tasks such as " Creating the LayaAir Project / Build Web / Verify prefab ".

<span id="83-推荐提示词示例"></span>

### 8.3 Recommended examples of hint words

```text
请使用本机已安装的 LayaAir CLI（版本与项目 .laya 一致）：
1. 列出可用模板
2. 用「2D empty project」模板在 ./workspace 创建项目 Demo2D
3. 校验 assets 下预制体
4. 构建 web 平台到 ./dist/web
```



<span id="九常见问题"></span>

## IX. Qualified problems

<span id="提示-no-versions-installed"></span>

### Hints `No versions installed`

Not yet installed CLI Run at:

```bash
layaair install
```

<span id="提示-nodejs-v20-required"></span>

### Hints `Node.js v20+ required`

Please install or switch to Node.js20 and above and try again.

<span id="提示-unzip-not-foundmacoslinux"></span>

### Hints `unzip not found`（macOS/Linux）

```bash
# macOS
xcode-select --install

# Debian/Ubuntu
sudo apt-get install unzip
```

Then re-executed `layaair install`.

<span id="提示-version-x-not-installed"></span>

### Hints `Version <x> not installed`

```bash
layaair install <version>
```

Or take it off. `--version=<version>`, using the latest installed version.

<span id="模板或运行时下载失败"></span>

### Failed to download template or running

Check the network and confirm the target LayaAir Version exists. Cloud template list with CLI You need access to the installation when running LayaAir Download service.



<span id="十相关文档"></span>

## X. RELATED DOCUMENTS

- CLI Open source repository: [layabox/layaair-cli](https://github.com/layabox/layaair-cli)  
- AI Skills：[layabox/layaair-skills](https://github.com/layabox/layaair-skills)  
- [LayaAir MCP Development guide](/basics/developmentenvironment/layaair-mcp/)
- [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/)
- [AI development route](/roadmap/ai/)
