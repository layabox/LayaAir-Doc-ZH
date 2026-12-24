---
title: "LayaAir Smart body"
description: "Introduce LayaAir Smart body installation, project context, session and permission management, Skills, MCP Tools, AIGC Resource production and remote session capacity."
slug: "basics/developmentenvironment/layaair-agent"
lastUpdated: 2026-12-02
---

LayaAir Smart is an integrated AI collaboration portal within LayaAir IDE. It puts mainstream AI Agent, project context, Skills skills, MCP tools and file change reviews in the same workspace so that AI not only answers questions, but also reads projects, operating scenes and resources, produces AIGC materials within the delegated authority and provides feedback on actual implementation results.

It's not a fixed model. It's not the same. LayaAir MCP：

- **Smart body** Carrys sessions and connects to Codex, Claude Code, Cursor, etc. compatible with Agent;
- **Model** Responsible for understanding, reasoning and generation;
- **Skills** Provide the knowledge, norms and workflows required for specific tasks;
- **LayaAir MCP** Provide query engines API, access to projects and tools for operating scenes and resources;
- **AIGC Workstation** Provides resource production capacity for human animation, special effects, particles, sky box, sound and music.

These capabilities are combined to constitute a complete workflow from "understanding needs" to "modifying the project and receiving and inspection results".

> Smart body functions and operations are continuously updated. Specific installation steps and most recent parameters are referred to in [LayaAir AI Smart body instruction](https://ai.layaair.com/#/agent-start).

<span id="1接入智能体"></span>

## 1. Access to the intelligent body

<span id="11-安装并打开"></span>

### 1.1 Install and open

When first used, you need to install LayaAir IDE 3.4 and open a new or existing item. Select [developmenter — package manager] in the project editor, search **LayaAir Agent** and install; confirm that the plugin has been enabled in the [installed] list, pending completion of the attachment and plugins.

The chat window is then opened through the top menu [AI service — smart body]. If there is no available assistant in interface, enter – smart body, find a ready-to-use Agent, click [test connection]. The test results suggest that the program has not been installed, has not yet entered, has failed to start or has successfully connected, the installation and account login for Agent should be completed with specific instructions.

LayaAir 3.4.2 Public has supported the detection and connection of multiple mainstream Agent CLI. Since the way in which different tools are installed, the models available and the fees charged will continue to change, the list actually detected on the setup page should prevail. As shown in figure 1-1, each Agent will show the installation or connection state and provide a test connection and editorial configuration portal.

![Figure 1-1](/zh/3.4/basics/developmentenvironment-layaair-agent-1-1.png)

(Figures 1-1)

:::note[A successful connection is not a normal answer.]
Test connection success means only that IDE can start and connect to the Agent. A simple question needs to be sent to confirm that Agent's own accounts, service privileges and network status are normal.
:::

<span id="12-配置启动信息"></span>

### 1.2 Configure startup information

Most Agents can use the default command directly. If you cannot find a program by setting the page hint, you need to add a full path to the CLI command or to the executable file.

- **CLI Command**: Fill in the order or program path of the actual presence of the computer, without copying the installation catalogues of other computers;
- **Environment variables**: Only the service address, agent or authentication information required by the Agent official statement;
- **Can not open message**: Use your own valid account and do not write keys to chats, hints or public screenshots;
- **Network Agent**: The agent only solves network connectivity problems and does not replace Agent's own login.

macOS Start from Finder IDE I'll be back in a minute. IDE The environmental variables obtained may be different from the terminal. If you can run agent in the terminal, but IDE Undetected, you can fill out the full path of the program in the settings.

<span id="2对话上下文与变更验收"></span>

## Dialogue, context and change acceptance

<span id="21-开始第一次对话"></span>

### 2.1 Commencement of the first dialogue

Click on [new session] and select a connected Agent, and then select a model, strength of thought and authorization based on the task. The first validation suggests the use of read-only tasks, such as:

> Help me to view the current scene and list the main node and its component, without modifying anything.

If the task requires reading the scene or operating resources, in [add--MCP♪ Choosing ♪ LayaAir MCP; add the Skyll corresponding to a specific area of knowledge.

Different Agents provide different models than the intensity of thinking. Complex errors can use stronger models and higher intensity of thinking, and simple explanations do not need to increase waiting time and use.

<span id="22-提供准确的项目上下文"></span>

### 2.2 Provide accurate project context

For game development tasks, it is usually not enough to describe "here" only. IDE Selected target node, pass `@` Quote specific scenes, node, Script, resource files or pictures; pass `/` You can find the current command supplied by Agent and Skills.

You can also click to add a file, drag resources from the resource panel, or paste the clipboard image directly. The draft article can be added to a maximum of 10 attachments, with a maximum of 25 MiB per attachment; the executable file and the Script installation file cannot be used as a chat attachment.

As shown in figure 2-1, the scene, node and project resources can be added directly to the input box, which allows the intelligent body to obtain a more accurate engineering context than a purely text description.

![Figure 2-1](/zh/3.4/basics/developmentenvironment-layaair-agent-2-1.png)

(Figure 2-1)

<span id="23-管理会话和待发送消息"></span>

### 2.3 Manage Sessions and Messages To Send

Separate sessions should be used for different tasks and easily identifiable names such as the " Roles Move Errors " Main Menu UI Adjustments will be renamed. Toggles do not automatically stop active jobs, and the desired conclusions and files should be saved before deleting the session.

The message to be sent can be continued during the mission:

- **Automatic Send**: The following article is automatically sent after the end of the previous round and is suitable for successive tasks in a clearly sequenced order;
- **Manual Send**: Maintain follow-up requests and check the current results before deciding whether to submit them;
- **Pause and continue**: Suspended when login, permission or network error occurs, solved the problem and then recovered.

Saves a maximum of 20 messages per session to send. The previous round should be confirmed before retrying, so that the same changes are not repeated.

<span id="24-权限与操作确认"></span>

### 2.4 Permissions and Operation Confirmation

The authorization pattern of the intelligent body itself is confirmed by the operation of LayaAir MCP as two layers of independent authority:

- **Read-only**: suitable for viewing, interpreting and positioning problems;
- **Smart Body Mode**: Allowing tasks to be handled within the scope of the current work, confirmation may still be sought;
- **Full access**: Possible opening of wider documentation and network operations should not be used as a default option;
- **MCP Operation confirmed**: When modifying, deleting or performing the IDE operation, permission or rejection may be selected for the current operation.

[Advanced settings] The word MCP automatically authorized in [advanced settings] is closed by default and will be effective across projects.

<span id="25-检查智能体的实际修改"></span>

### 2.5 Examination of actual modifications to the smart body

After the smart body has answered "completed", it also needs to open [project file and change]:

1. Confirm on the pages that the changes occurred on the correct items and documents;
2. Highlighting or contrasting to the right or left in the view line of the change page;
3. The Git project distinguishes between temporary and unsustained changes;
4. And run the project, check the scene, the control table and the final picture.

A text file larger than 2 MiB will not be loaded on the panel if it is only 2 MiB above the preview, and a picture larger than 16 MiB will not be loaded on the panel. When you encounter a cut-off hint, you will be checked using a full editor or a special tool, and the original file cannot be overwritten on the basis of a local preview.

<span id="3skills-技能体系"></span>

## 3. Skill systems

<span id="31-skills-的作用"></span>

### 3.1 The role of Skills

The common model knows how to analyse the problem, but it does not necessarily know the correct process of project specifications or specific tools.

The skills management page is divided into three regions:

- **My skill.**: Skills installed or imported;
- **Official skills**: Official capacity provided with plugins LayaAir;
- **Market skills**: Extended capacity received or purchased from the skills market.

As shown in Figure 3-1, official skills include orientations such as knowledge API, plugin development IDE, creation MCP and Skyl creation.

![Figure 3-1](/zh/3.4/basics/developmentenvironment-layaair-agent-3-1.png)

(Figure 3-1)

Common official skills include:

- `layaair-api-knowledge`: Query LayaAir API, different version of the version;
- `layaair-ide-plugin`: Assisted development, packing and public IDE plugins;
- `mcp-creator`: Create, debugger and validate MCP tools;
- `skill-creator`: Collapse the team process into a reusable Skill.

<span id="32-导入和挂载技能"></span>

### 3.2 Importing and Mounting Skills

Enter [Setting - Skills - Adding Skills - Import Skills] to select a single skills catalogue, a parent directory containing multiple skills, or a ZIP file. Local import checks `SKILL.md`, path security and package size, as shown in Figure 3-2.

![Figure 3-2](/zh/3.4/basics/developmentenvironment-layaair-agent-3-2.png)

(Figures 3-2)

The same name import may overwrite the available skills, so only a credible source should be imported and the target name should be confirmed before the import. After installation is complete, you need to load Skill to target Agent and confirm the selected in the new session; simply show that " import success " does not mean that the current session is used.

<span id="33-创作与引擎技能"></span>

### 3.3 Creativity and engine skills

Skills can also encrypt AIGC and engine editing processes into professional capabilities. For example, `layaair-generate-image` is used for game image generation and editing and `laya-premium-particle-design` is used for particle special effects design in CPU, as shown in Figure 3-3.

![Figure 3-3](/zh/3.4/basics/developmentenvironment-layaair-agent-3-3.png)

(Figures 3-3)

Teams can also customize naming specifications, resource directory rules, code review lists or standardized production processes as Skill. This allows different members and different Agents to perform the same tasks without repeating lengthy requests in each dialogue.

<span id="4mcp-与-aigc-工具调用"></span>

## 4, MCP and AIGC Tool calls

<span id="41-使用内置-layaair-mcp"></span>

### 4.1 Use of built-in LayaAir MCP

Skills tells the intelligent "what to do,"MCP provides "what tools can actually be called." The built-in LayaAir MCP can query the items, handle the scene and resources, operate prefab, run debugs, read the control table and get a screenshot.

As shown in figure 4-1, the built-in can be viewed in Settings-Tools LayaAir MCP list of actual tools, or can be used JSON Or if there is an Agent Configuration Import Custom MCP Server。

![Figure 4-1](/zh/3.4/basics/developmentenvironment-layaair-agent-4-1.png)

(Figure 4-1)

MCP Three states have different meanings:

- **Connected successfully**: The setup page is accessible MCP service;
- **Selected**: I hope this session will be used for MCP;
- **Loaded**: Current Agent has physical access to tools.

Therefore, when the settings show a successful connection, the tool has to be selected from the new session [add -- MCP]. If the load fails, the service address, login and network should be checked; if the display is not supported, the compatible Agent or connection will need to be replaced.

Self-defined MCP connections such as `stdio`, HTTP, Streamable HTTP or SSE should be used in strict accordance with the description of the service provider of the configuration order, parameters, URL and the request head, and should not be replaced by a mere approximation of the name.

<span id="42-让智能体调用-aigc-工作台"></span>

### 4.2 Make the smart person call the workstation AIGC

The project installs and activates LayaAir Agent and AIGC Studio at the same time, and the built-in MCP provides a framework for human animation, special effects sequence frames, particles, sky boxes, sound and music tasks. Read the complete material type, parameters and manual workflows [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/).

When describing tasks to intelligent bodies AIGC, it should be clear that:

1. Material use and input of resources;
2. Action, visual or sound requirements;
3. Output size, duration, formatting and recycling;
4. (a) A maximum acceptable cost or credits;
5. Items to be inspected after generation.

The fee-for-mission should be preceded by a list of actual parameters and estimated costs by the smart body. The tasks returned after the creation of the mission ID are retained, and the original tasks are checked on an ongoing basis until the status is successful and the actual output path is obtained. Do not change the request number or repeat the creation task at random when the network is interrupted, otherwise there may be a duplication of fees.

Animation MCP uses a continuous automatic process by default; if a gradual review of reference maps, speculators and videos is required, the manual confirmation process should be selected from the AIGC workstation. The Sky Box MCP is currently delivered to the panorama, which does not automatically complete the scene application and configuration IBL.

<span id="5远程-ai-会话"></span>

## 5. Remote AI Sessions

<span id="51-使用场景"></span>

### 5.1 Use scenes

LayaAir Smart can create a remote message channel by flying book (Lark) or micromail. Developer can still create a session from a mobile phone that combines a smart body with the project context, Skills and MCP Tool analysis codes or tasks.

As shown in figure 5-1, the task in the remote session will still be returned to the execution steps and the final results. It is not a cloud project that is off the computer: IDE, the target project, Agent and the required services will still be available on the computer end.

![Figure 5-1](/zh/3.4/basics/developmentenvironment-layaair-agent-5-1.png)

(Figure 5-1)

<span id="52-连接与授权"></span>

### 5.2 Connectivity and delegation of authority

Enter [Setting - Remote Session] to select the Agent that is already functional, then connect to the flyer book or micromail:

- **Flying Book / Lark**: Networking through WebSocket by filling in robotic applications ID, application keys and required authentication information;
- **We can not open message**: Use of cellular scanners for two-dimensional code and confirmation of login, which will need to be re-launched after expiry;
- **User Pair**: Users who first send messages will generate matching requests, which will need to be cleared after checking identification and matching codes;
- **Unauthorization**: Persons no longer in use should move out of the list of authorized users in a timely manner.

As shown in figure 5-2, the remote session page will show the current bound Agent, connection status, pending matching requests and authorized users.

![Figure 5-2](/zh/3.4/basics/developmentenvironment-layaair-agent-5-2.png)

(Chart 5-2)

Do not forward login two-dimensional codes, apply keys or match codes. Identity cannot be confirmed by a nickname like this, and the actual user must be checked before approval.

<span id="6推荐工作流与问题排查"></span>

## 6. Recommended workflows and problem checks

<span id="61-推荐工作流"></span>

### 6.1 Recommended workflows

The use of smart bodies for actual projects can be gradually released in the following order:

1. **Read-only understanding**: Reference to target scenes and script to allow intelligent persons to describe the status quo first;
2. **Presentation of proposals**: Request for a description of the scope of the changes, the risks and the manner of acceptance;
3. **Selection Tool**: Load necessary Skyl and MCP by task and not load all capabilities at once;
4. **Authorized**: Reconciliation of each request for modification, deletion and operation;
5. **Check Change**: Comparison of file discrepancies, scenario changes and control table outputs;
6. **Run acceptance and inspection**: preview and preview of the project cannot be based solely on a smart body response;
7. **Sediment Experience**: Collapse the stable instructions, specifications and acceptance checklist into team Skill.

<span id="62-常见问题"></span>

### 6.2 Frequent problems

- **Could not find a valid Agent**: Enter [Setting - Smart Body - Test Connection], check program installation, path and login status;
- **You can connect but you can't answer.**: Check Agent's own accounts, networks and service privileges;
- **Answerable, but not operational. IDE**: Confirmed LayaAir MCP already "loaded" in the current session;
- **Model Selection AutoRecover**: Waiting for Agent to confirm the configuration to take effect and remaining on the old options until confirmation is confirmed;
- **Can not append message to mh folder: %s: %s**: number of inspections, 25 MiB single file cap and file type;
- **Skyl installed but not available**: Check whether to load to the current Agent and whether the knowledge index matches the engine version;
- **Mission time-consuming.**: Check the network and login first; when it is a complex task, the request for adjustment is timed out at the advanced setup.

If it is still not resolved, the name of the Agent, the versionIDE and plugin, the time when the error occurred, the complete error text and the step of recurrence should be recorded, and it should be clear whether the question occurred in connection, answer, tool call or access.

<span id="7相关资料"></span>

## 7. Relevant information

- [LayaAir Official Academy of the Smart](https://ai.layaair.com/#/agent-start)
- [LayaAir 3.4.2 AI Capacity presentation](https://mp.weixin.qq.com/s/DTNoDHovqzlmMy3vrkt7Hw)
- [LayaAir MCP Development guide](/basics/developmentenvironment/layaair-mcp/)
- [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/)
- [LayaAir CLI](/basics/developmentenvironment/cli/)
