---
title: "AI in collaboration with Development Environment"
description: "Face LayaAir Developer present AI Native development models, domestic and external mainstream tools, regulatory drivers and multi-intellectual workflows, game asset lines, and a combination of landable tools."
lastUpdated: 2026-12-02
slug: "basics/developmentenvironment/aigc"
---

AI Develop a complete engineering collaboration system that has evolved from " Ask the code in chat windows": models can read repository, plan, modify multiple files, run commands and tests, and can also perform tasks in parallel in isolation environments, and then accept manual acceptances with differences, logs, and build.

What really affects the quality of development is no longer simply "choice of which model" but whether the following elements are compatible:

- Sufficient and accurate project context for AI;
- (b) Define objectives by specifications, constraints and acceptance criteria;
- (a) Enable Agent to access real information and perform operations through tools;
- Review closed-ring authentication with tests, build, previews and codes;
- Maintain manual control over privileges, keys, costs and sources of products.

This paper does not rank short-term models, but press**Developing models, workflows and tool ecology**How to build a sustainable AI Synergy with the environment. Product updates are rapid, with specific models, packages and available areas being based on a network of product officers.

:::tip[LayaAir Completeness AI Tool Chain]
LayaAir Items are available [LayaAir Smart body](/basics/developmentenvironment/layaair-agent/) Carrying Dialogue with Agent, by [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) Query API And run the project, use [LayaAir CLI](/basics/developmentenvironment/cli/) None Completed GUI Automation, pass again. [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/) Production of game resources.
:::

<span id="1当前-ai-开发的主要模式"></span>

## 1. Main models currently developed AI

<span id="11-代码补全与下一步预测"></span>

### 1.1 Code completion and next forecast

Completion remains the most frequent and least disruptive mode.AI Forecasts the next row, the next code block, or even the next location that needs to be modified, based on the current file, the code near the cursor, and the recent editing of records.

It fits:

- Completing types, condition branches and duplicate codes;
- Generate similar components based on existing styles;
- Rapid preparation of notes, testing of skeletons and data structures;
- Reduces the input volume with continuous control of the code by the developer.

The limitations of completion are also clear: it usually sees fewer context than Agent and is not suitable for independent processing of cross-module design, complex malfunctions and large-scale migration.

<span id="12-问答与只读探索"></span>

### 1.2 Questions and answers and read-only exploration

The Ask, Read-Only or Explore mode in the modern development tool searches the repository, reads the diagnostic and interpretive code, but does not directly modify the document. It is suitable for unfamiliar project understanding, problem positioning, programme comparison and pre-modification research.

Recommendation first. AI Answer:

1. The question arises as to which module;
2. What are the existing call chains and data streams;
3. Which conclusions are derived from the true code, log or document;
4. Changes to which documents and platforms may be affected;
5. There is still little evidence.

This step is more stable than the direct requirement to "repair it" and avoids a continuous modification of the false assumption by Agent.

<span id="13-ide-内交互式-agent"></span>

### 1.3 IDE Intra-Interactive

The Agent mode allows you to read the repository, edit files, execute terminal commands, view diagnostics and preview results.

Typical tasks include:

- Achieving a clear border function;
- (a) Rehabilitation of Bugs, which can be replicated locally;
- (a) Re-engineering and running tests across files;
- Adjusted to screenshot UI;
- Repeatedly check in conjunction with the browser or engine preview.

IDE The main point of Agent is not to create a lot of code at once, but to be able to**Observation → Modify → Run → Reobservation*** The cycle of advancing tasks.

<span id="14-终端-agent-与非交互自动化"></span>

### 1.4 Terminal Agent and non-interactive automation

The terminals Claude Code, Codex, Kimi Code, Qoder CN CLI, CodeBuddy Code, Antigravity CLI, etc., Agent can read and write files directly in the project directory, call Git, run build and test.

Terminals are suitable for:

- Remote servers, containers and WSL environment;
- (a) Mass searches, migrations and batting;
- Group with existing Shell tools;
- Access to script or CI;
- Do not need to keep looking at long tasks for graphic interface.

Terminal Agent usually has more direct system privileges. Before allowing automatic approval or complete access, Git branch or work tree should be used to separate tasks and confirm the range of command execution.

<span id="15-后台与云端-agent"></span>

### 1.5 Backstage and Cloud

Cloudy Agent clones a repository, installs a dependency, and executes a task in an isolated, remote environment.

Tasks suitable for assignment to the backstage include:

- Independent functions with clear acceptance and inspection conditions;
- Failed to supplement testing, static checking or processing CI;
- Reliance on upgrading and mechanical migration;
- Multi-programme prototype comparison;
- Cross-repository but clear border changes.

A cloud environment must also be clearly configured to depend on, environmental variables, networks, and keys, and cannot be assumed to be fully compatible with a developer computer.

<span id="16-多-agent-与子智能体协作"></span>

### 1.6 More Agent in collaboration with sub-smarts

Complex tasks can be broken down to different Agents or sub-intelligents working in parallel, for example:

- Explore the Agent survey code structure;
- (a) Achieving Agent is responsible for a separate module;
- Test the Agent supplement and verify the boundary;
- Review of Agent read-only inspection deficiencies, safety and conformity of specifications;
- Document Agent synchronizes the description and changes to the record.

Many Agents are generated by **Isolation context and parallel execution**, not simply by increasing the number of Agents. If multiple tasks modify the same file, share undefined interfaces, or rely on the same visual decision-making, parallels increase conflict and return to work.

<span id="2ai-原生开发环境的组成"></span>

## 2、AI Composition of original Development Environment

<span id="21-模型与-agent-harness"></span>

### 2.1 Models and Agent Harness

The model is responsible for understanding and reasoning, while the agent Harness is responsible for receiving the model into documents, terminals, searches, browser, Git and approval of interface. The same model is placed in different Harnesses, and the actual effects may vary significantly from context search, tool quality, permission strategy and feedback loops.

The selection shall examine separately:

- (b) Whether the model is appropriate for the current language, the size of the repository and the difficulty of reasoning;
- Agent can read the project, run command and restore the task accurately;
- Whether different models such as planning, reading-only, implementation are supported;
- (b) The convenience of discrepancy review, rollback, session recovery and parallel tasks;
- The location, retention strategy and corporate governance of data delivery are in line with requirements.

<span id="22-项目指令rules-与持久记忆"></span>

### 2.2 Project Directives, Rules and Persistence Memory

The project instructions are used to tell Agent about the fact that it is valid for a long time, such as a technology store, a directory agreement, a ban on changing areas, testing orders and completion criteria. Different tools may be called Rules, Instructions, Memory, Steering or project knowledge.

Quality project directives should:

- (b) Short and clear to avoid inserting the entire development manual into each context;
- (c) Write enforceable restraints, such as "what order to run after modification";
- Maintenance with repository version;
- (a) Distinguishing between global, project and catalogue rules;
- Delete the historical description that has lapsed.

Temporary requirements should be stated in the present task or specification and should not be all deposited into permanent rules.

<span id="23-mcp连接真实工具和数据"></span>

### 2.3 MCP: Connecting real tools and data

MCP (Model Context Protocol) allows Agent to connect external tools and data sources, such as engines, databases, design platforms, worksheets, browser and internal services, through standard protocols.

The value of MCP is to allow AI to acquire real-time, verifiable capabilities, rather than relying solely on model memory. For LayaAir, [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) can search by version API and read or operate projects, scenes, node, resources and prefab.

When using MCP distinguish between:

- **Installed**: Configuration or plugin already exists;
- **Connected**: client access service MCP;
- **Loaded**: The current session has been equipped with the corresponding tools;
- **Authorized**: A protected operation is permitted.

MCP Server may read and write local files, execute programs or send data to an external service.

<span id="24-skills插件命令与-hooks"></span>

### 2.4 Skills, plugins, commands and Hooks

MCP Provides what can be called, and Skills explains how a certain type of task should be performed. A Skyll can encrypt knowledge, operational steps, tool selection and acceptance lists, making team experience a repeatable asset.

Other common modes of expansion include:

- **Commands**: High-frequency alerts and operations sealed into commands;
- **Plugins**: Grouping Skills, Tools, Configure and Interface capabilities;
- **Hooks**: Automatic inspection when editing, tooling, submission or task completion;
- **Subagents**: Provide an independent context for the role of exploration, testing, vetting, etc.;
- **SDK**: Embedding of Agent capabilities into own products, back-office services or waterlines.

For stable processes, priority should be given to the sequestering of the Skill, Script or CI tasks, rather than relying on a long hint saved by a person.

<span id="25-上下文工程"></span>

### 2.5 Contextwork

The context work is a proactive decision to "what to show" to Agent at this point in time. The valid context usually includes:

- Current objectives, non-targets and achievement criteria;
- Relevant documents, logs, screenshots and reinstatement steps;
- Engines and dependent versions;
- (a) Technical constraints identified;
- (b) Callable tools and privileges;
- The results were validated in the previous round.

The context is not as many as possible. Documents that are not related to files, lengthy chat histories, and conflicting files dilute key facts.

<span id="3从-vibe-coding-到规范驱动开发"></span>

## 3. From Vibe Coding to Standard Drive Development

<span id="31-vibe-coding-的适用边界"></span>

### 3.1 Applicable boundary for Vibe Code

The advantage of this is that it is quick to try in natural language, and then to read the results and adjust them to suit the individual prototype, a one-time script, a game-based validation and an interface draft. The problem is that the demand, design and acceptance basis can easily be found only in chat records.

When a mission enters the team-based, long-term maintenance or commercial public stage, it should be moved from "continuing with a sense" to reviewable specifications and engineering evidence.

<span id="32-规格驱动开发"></span>

### 3.2 Specifications-driven development

Spec-Drivence Development defines what to do and lets Agent design and encode. Specifications should contain at least:

- User objectives and use scenarios;
- Clear functional scope and non-targeting;
- Enter, output, state and abnormal behaviour;
- Performance, platform and compatibility constraints;
- (b) Validability of acceptance and inspection criteria;
- Visual or operational boundaries requiring manual judgement.

Specifications are not a single-time dead waterfall document. When new facts are discovered, the specifications should be updated in a synchronized manner, and the design and task should be adjusted instead of gradually separating the code from the need.

<span id="33-推荐的-agent-工作流"></span>

### 3.3 Recommended Agent workflow

A stable AI teamwork can be carried out in the following order:

1. **Collection of evidence**: Recovering the problem, providing logs, screenshots, relevant documents and versions;
2. **Clear specification**: Clearing out objectives, non-targets, constraints and acceptance conditions;
3. **Read-only exploration**: allow Agent to pre-position the code, dependence and risk;
4. **Form the plan.**: Split separately verifiable steps, indicating areas subject to modification;
5. **Select Executing Location**: HF communications are required to remain locally, and a clear border task is assigned to a backstage or sub-smart body;
6. **A little step.**: Each batch of changes runs the corresponding type check, test or preview;
7. **Receiving and inspection against specifications**: not only check the "test pass" but also confirm that the behaviour is in line with the target;
8. **Independent review**: use of another read-only Agent or manual review of discrepancies, boundaries and security;
9. **Merge and Sediment**: Keep specifications, tests and necessary documents and sort duplicate processes into Skill or Script.

The core of this process is to give Agent real feedback on every step of the way, rather than generate it for the last time.

<span id="34-并行任务如何拆分"></span>

### 3.4 How to split parallel tasks

Fits for parallel:

- Non-overlapping modules;
- (b) Different roles such as research, realization, testing and documentation;
- Multiple examples of independent failures;
- Different programme experiments under the same specifications;
- Validation tasks for different platforms.

Not suitable for parallel:

- (a) The same core document should be amended;
- Up/downstream modules for interfaces not yet identified;
- Reliance on the same non-submission status;
- Continuous assets that require uniformity of judgement by artist;
- It involves production data and high-capacity operations.

Parallel Agent shall use separate branches, working trees or sandboxes, which shall ultimately be integrated and validated by the main task.

<span id="4国际-ai-开发工具生态"></span>

## 4. International AI Development Tool Ecology

The current international tool has been expanded from a single editor plugin to IDE, CLI, desktop end, cloud end Agent and moving end synergy. The following is a representative product, not a quality ranking.

### 4.1 Cursor

[Cursor](https://cursor.com/) Provision AI Original editor, CLI . The cloud side can perform a clear task in parallel with the isolation environment.

<span id="42-github-copilot-与-vs-code-agents"></span>

### 4.2 GitHub Copilot and VS Code Agents

[GitHub Copilot](https://github.com/features/copilot) Overwrite VS Code、Visual Studio、JetBrains、GitHub and command lines. New edition [VS Code Agents](https://code.visualstudio.com/docs/agents/overview) Different models and Agent Harness can also be selected and tasks can continue between local, remote developers and cloud sessions.

It suits the teams that have built processes around GitHub, Pull Request, Actions and VS Code.

### 4.3 Claude Code

[Claude Code](https://code.claude.com/docs/en/overview) can run at terminals, VS Code, JetBrains, desktop end and web pages. Terminals are suitable for complete tool chains and script use, IDE for visual review of differences, and webends are suitable for back-office task and parallel sessions.

Claude Code ' s project instructions, Skills, Hooks, MCP and sub-smart body capabilities are suitable for sedimentation of team-level coding and development processes into reusable configurations.

### 4.4 OpenAI Codex

[Codex](https://openai.com/codex/) Overwrite CLI、IDE Extensions, desktop applications, web pages and cloud environments. It can interact locally, and it can leave tasks to the independent cloud workspace to continue; many Agents and work trees are suitable for parallel restoration, review and programme experiments.

### 4.5 Google Antigravity

[Antigravity](https://antigravity.google/) Provide desktop workspaces and terminals CLI, shared identities, context, Skills and configurations. It is oriented towards multistep reasoning, multi-file editing, tooling and multiAgent layout and is also suitable for development and automation in the Google Cloud environment.

<span id="46-kirowindsurf-等专项工具"></span>

### 4.6 Special tools such as Kiro, Windsurf

[Kiro](https://kiro.dev/) Emphasis on the continuous relationship between specifications, design, tasks and realization, appropriate to the desire to direct normative-driven development IDE Team.[Windsurf](https://windsurf.com/) Wait. AI IDE It also provides the engineering context, multiple files and extension of tools.

The selection should not be based only on comparison of model names, but also on actual validation of index accuracy, command privileges, closed loop testing, cost and data policies in the target repository.

<span id="5中国-ai-开发工具生态"></span>

## 5. China AI Development Tool Ecology

Chinese tools are often easier to access in terms of domestic networks, Chinese needs understanding, local models, enterprise deployment and data compliance, and have also covered IDE, plugins, CLI, cloudy Agent and multi-intellectual bodies.

### 5.1 TRAE

[TRAE](https://www.trae.cn/) Yes AI Native development platform, available IDE With the Agent Workspace. It supports multi-project, multi-Agent, custom smarts, Rules and MCP is suitable for users wishing to integrate multiple development tasks in a graphic interface.

### 5.2 Qoder CN

[Qoder CN](https://docs.qoder.cn/product-overview/introduction-of-qodercn) is a series of products with an upgraded common sense code, covering integrated workspaces, IDE, JetBrains plugins, CLI, Agent SDK and cloud end Agent. It supports a variety of domestic models and provides domestic deployment and corporate governance capabilities for financial, political and other scenarios.

The Qoder code in the old information is an evolutionary relationship between the current Qoder CN, and the selection and configuration should give priority to new documents.

### 5.3 Kimi Code

[Kimi Code](https://www.kimi.com/code/docs/) Cover desktop end, CLI and VS Code extensions. Kimi Code CLI is a terminal stream that can read and modify repository, execute orders, use MCP, Skills, Hooks and sub-intelligents, and also supports multi-model settings such as videos.

It is suitable for end-Agent, long-term context project understanding and automation tasks in a domestic network environment.

<span id="54-腾讯云-codebuddy"></span>

### 5.4 Tsingyun CodeBuddy

[CodeBuddy](https://www.codebuddy.cn/) Covers IDE, plugins and CLI, connecting multiple models and accessing external tools or editors through MCP and ACP. CLI Support interactive and non-interactive calls, suitable for local development, script and CI scenarios.

<span id="55-文心快码-comate"></span>

### 5.5 Comate

[Quality Code](https://comate.baidu.com/docs/) Provide independence AI IDE with plugins such as VS Code, JetBrains overlay code completion, knowledge enhancement, intelligent and multi-intellectual collaboration, and support deployment of Rules, MCP, corporate knowledge and privatization.

<span id="56-codegeex-等插件型工具"></span>

### 5.6 Plugin-type tool etc. CodeGeeX

Tools such as [CodeGeeX](https://codegeex.cn/) are better suited to retain existing IDE to complete, question and answer, code interpretation, translation and light Agent capabilities gradually access AI. For teams that do not wish to migrate the editor temporarily, plugin forms remain the lowest cost starting point.

<span id="6游戏内容生产从生成到可用资产"></span>

## 6. Content production: from generation to available assets

The game development AIGC should not be left in the " Generate a good picture ". Available assets also need to meet dimensions, transparent access, pinging, bone, material, animation, performance, naming and authorization requirements.

<span id="61-2d-资产工作流"></span>

### 6.1 2D Asset workflow

Recommended process:

1. (a) The style reference, lens, size and use are determined first;
2. Generate conceptual maps, roles, props, UI or draft effects;
3. Complete stratification, mapping, margin restoration, sequence frame and atlas processing;
4. (b) To organize and name the drawings according to the engine 's rules;
5. Import items, check scale, compress, anccher and actual images;
6. Saves the hint, model, generation time and manual changes.

International tools are common in Midjourney, Recraft, Scenario, Adobe Firefly, etc.; Chinese tools are common in dream, plain sense, mix, bean buns, etc. LayaAir Priority for direct project connections [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/) Medium UI Generating, character stratification, sequence frame, atlas and image reprocessing capability.

<span id="62-3d-资产工作流"></span>

### 6.2 3D Asset workflow

Text or image-generation models are only the starting point.

1. Select a stable positive or multiple view reference;
2. Generates mesh, UV, texture map and PBR material;
3. Clean-up, scale and mathematical in Blender et al. DCC tools;
4. (b) To bind bones and check animated deformations;
5. Generate or artificially produce LOD;
6. Import engines with glTF, GLB or FBX;
7. Checks the effects and performances on real cameras, lighting and target devices.

Common services include Meshy, Tripo, Rodin, 3D, etc. LayaAir AIGC Stations have provided textural models, graphic models, multiviews, LOD, bone binding and animation reoriented to reduce tool switching.

<span id="63-音频视频与多模态"></span>

### 6.3 Audio, video and multi-model

AI Sound, sounding, music drafts, action references and promotional videos can be generated, but will still need to be checked:

- Audio sampling rates, peaks, loop points and actual hours of play;
- Human voice authorization, cloning authorization and regional restrictions;
- Commercial use terms for music and model services;
- Video frame rate, shot continuity and source of material;
- Get on the platform. AI Disclosure requirements for generating content.

Generates the content into the asset account, recording the source, licence and manual processing.

<span id="7layaair-推荐组合"></span>

## 7, LayaAir Recommended combination

<span id="71-ide-内完整协作"></span>

### 7.1 IDE Full collaboration within

Fit to hope to do the main job in the engine:

- Agent compatible with [LayaAir Smart body](/basics/developmentenvironment/layaair-agent/);
- Through `@` Quoting scenes, node, screent, resources and screenshots;
- Loading LayaAir MCP query API, operating scene and running debugging;
- Add official or custom Skills by task;
- Check actual modifications in project documents and change panels.

<span id="72-外部-ai-ide-或终端-agent"></span>

### 7.2 External AI IDE or terminal

If developed mainly in Cursor, Claude Code, Codex, TRAE, Kimi Code or CodeBuddy, it may:

1. Open project source code LayaAir;
2. Access [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/);
3. Let Agent query by project version API;
4. Reading and operating scenes through MCP;
5. Perform verification, preview and build using [LayaAir CLI](/basics/developmentenvironment/cli/);
6. Go back to IDE to check the scene and the picture.

<span id="73-资源生产与代码开发联动"></span>

### 7.3 Resource production and code development linked

Generate or process 2D, 3D and audio resources using [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/), and then let the LayaAir smart body obtain the result of the task, import the item and verify it through MCP.

Resource assignments should first identify parameters and projected costs. ID Queries of the original task on an ongoing basis should not be repeated without results for the time being.

<span id="74-团队自动化"></span>

### 7.4 Team automation

Teams can combine stable processes to:

- (a) Specifications and task list entry into the version library;
- Project rules and Skills solidification codes and resource specifications;
- Agent is realized in an independent branch or working tree;
- LayaAir CLI Perform verification and build on this machine or CI;
- Read-only Agent reviews differences against specifications;
- The manual manager identifies visual effects, risks and eventual consolidation.

<span id="8选型安全与成本"></span>

## 8 - Options, security and costs

<span id="81-按任务选工具"></span>

### 8.1 Task-selection tools

- **Just want to reduce the input.**: completion using existing IDE codes;
- **Learning or understanding project**: Using read-only questions and answers and repository to explore;
- **Keep changing and viewing images**: use IDE Agent;
- **Terminals, Servers and Matching**: use CLI Agent;
- **Clear and time-consuming stand-alone tasks**: use backstage or cloud side Agent;
- **Split Complex Tasks**: use of sub-smarts or multiple segregated workspaces;
- **LayaAir API and scene operation**: access LayaAir MCP;
- **Project automation**: use LayaAir CLI;
- **Game Resource Production**: Use of AIGC workstation.

Do not default to allow a tool to perform all tasks because it has the most functionality. The cost of switching a tool is usually less than allowing an inappropriate Agent to try again and again in a wrong environment.

<span id="82-安全底线"></span>

### 8.2 Security floors

Create AI Development Environment should at least comply with:

1. Default to use minimum permissions, read-only tasks are not open for writing;
2. Automatic approval only for credible tools and isolation environments;
3. Key entry to the system, environmental variables or key management services, without entering the hint and repository;
4. Third party MCP, Skill, plugin and script first examine the source;
5. Cloud Agent uses independent, restricted and rotating documents;
6. AI The generation of dependence is still subject to licensing, loopholes and supply chain checks;
7. Production deployment, data removal, fee-for-service and high-risk migration retention of manual confirmation;
8. All codes and assets are operated and manually accepted.

<span id="83-控制成本"></span>

### 8.3 Control costs

Agent costs include not only the model Token, but also cloud execution time, parallel tasks, search and tool calls, AIGC credits and manual back-to-work.

Effective ways to reduce costs include:

- (a) To reduce the problem first by using read-only exploration and planning;
- (a) Provide accurate documentation, logs and acceptance conditions;
- Simple task selection of faster models and more complex tasks leading to increased reasoning;
- (b) Not allow multiple Agents to repeat the same question;
- Budget caps and query tasks for AIGC;
- Regular clean-up of outdated rules, irrelevant contexts and failed tools;
- Use tests and script to detect errors as early as possible, reducing the number of long links to work.

<span id="9建议的起步方式"></span>

## 9 Recommended starting mode

The individual developer can start with a minimum closed circle:

1. Choose a familiar one IDE Agent or LayaAir Smart body;
2. Explains the current scene and screent using read-only mode;
3. Access LayaAir MCP, validation API query and scene reading;
4. Let Agent finish a small modification;
5. Check differences and run previews;
6. Add to the Skills, CLI and AIGC workstations.

The team should first be unified:

- Which repository and data allow for distribution to which services;
- Project rules, specifications and acceptance lists;
- Tools, networks and privileges available to Agent;
- (b) Branch, work tree, test and code review requirements;
- AI Codes and records of origin of assets;
- Processing process in the event of error, breach of confidentiality or duplication of charges.

AI The stable gain comes from clear targets, real tools, and rigorous acceptance. It is more reliable to treat it as a guiding, restricted, and also subject to review engineering collaboration than a black box that uses it as a "key-generated whole project."

<span id="10延伸阅读"></span>

## 10. Extended reading

- [AI development route](/roadmap/ai/)
- [LayaAir Smart body](/basics/developmentenvironment/layaair-agent/)
- [LayaAir MCP Development guide](/basics/developmentenvironment/layaair-mcp/)
- [AI command line tool: LayaAir CLI](/basics/developmentenvironment/cli/)
- [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/)
- [GitHub Spec Kit](https://github.github.com/spec-kit/)
- [Microsoft: Standard-driven development](https://developer.microsoft.com/blog/spec-driven-development-ai-native-engineering/)
