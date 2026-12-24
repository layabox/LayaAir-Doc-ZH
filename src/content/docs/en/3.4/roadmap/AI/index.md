---
title: "AI Development Roadmap"
description: "For hope. AI Raise LayaAir3 Develop efficiency developer: from AI Synergy, LayaAir MCP Automation of the command line. AIGC Full learning path for content production."
slug: "roadmap/ai"
---

This route is for hope. LayaAir3 Introduction of projects AI The goal is not "let" AI Instead of writing a complete game, you create a set.**Reusable AI Synergy stream**: decrease API Illusion, reduction. IDE Cost of learning, accelerated prototype and content production.

:::tip[For who?]
- Can already use LayaAir3 for basic development, hoping to use AI to upgrade coding and build efficiency
- The team wants to lower the recruitment threshold of "must be familiar with LayaAir to be able to do it."
- Wants to use AI to support the generation of resources, the setting of scenarios, the writing of screent, and is willing to do an acceptance.
:::

:::caution[It's not a good idea.]
- Pure programming getting started route → [Program beginner route](/roadmap/beginner/)
- Unity/Cocos Migration Contrast → Let's go [Unity/Cocos relocation route](/roadmap/migration/)
:::



<span id="ai-协同在-layaair3-中的能力层次"></span>

## AI Synergy at the capability level in LayaAir3

It can be understood by the "capacity level" before deciding which level to start:

| Level | Representative Tool | What does it do? |
|---|---|---|
| **Engine Collaboration Layer** | [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) | AI Query for specified engine vension API and operate projects, scenes, node, resources and prefab |
| **Automation of command lines** | [LayaAir CLI](/basics/developmentenvironment/cli/) | Departure GUI: Create/ preview/ build/ verify/ run Script, matching Agent and CI |
| **AIGC Resource layer** | [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/) | Generate, process and export 2D, 3D and audio resources in browser or IDE |

The wider pattern of AI (question and answer, AIGC creation, code assistant, Agent) can be read first [AI in collaboration with Development Environment](/basics/developmentenvironment/aigc/).



<span id="学习地图建议-13-周"></span>

## Learning map (recommendation 1～3 week)



<span id="阶段-0建立-ai-协同认知05-天"></span>

## Phase 0: Create AI Synergy Awareness (0.5 days)

**Objective**: Yes LayaAir What's in the ecology? AI Capability to avoid "hard copying engine codes only using the Universal Large Model".

- **Suggested reading**
  - [AI in collaboration with Development Environment](/basics/developmentenvironment/aigc/)
  - [Overview of the Layaair3 engine function](/basics/) (Section IV AI and synergistic development)
  - [How to read LayaAir It's... API](/basics/developmentenvironment/api/)

- **Outputs**
  - Defines the form to be used by the team AI / IDE Control / AIGC Resource Production
  - An agreement "AI to use the boundary" which tasks may be assigned to AI and which must be manually accepted



<span id="阶段-1layaair-mcp-引擎协作23-天"></span>

## Phase 1: LayaAir MCP engine collaboration ( 2～3 days)

**Objective**: Let AI be based on a genuine LayaAir version query API and participate in project, scenario and resource operations in natural languages.

- **Suggested reading**
  - [LayaAir MCP Development guide](/basics/developmentenvironment/layaair-mcp/)
  - [Packet Manager and Aset Bundle Import](/ide/layapackage/pluginimport/)

- **Key Actions**
  1. Selection of installation according to engine vension: LayaAir 3.4 Auto-installation of the "LayaAir smart body" MCP; LayaAir 3.3 or separate installation of the external AI tool when primarily using external tools LayaAir MCP
  2. In Codex, Claude Code, CodeBuddy、OpenCode Configure criteria in external tools HTTP MCP Address
  3. Validate specified version API query before completing creation of node, adding component, saving prefab, running scene and reading controllers
  4. Checking against compile, preview and scenario changes AI Outcome of implementation

- **Outputs**
  - Enables AI to query the interface of the current project version and to generate examples of `Laya.Script` that can be made available to the compile
  - A repossessable "AI Project-Driven" process
  - Team shared MCP Access and acceptance protocols



<span id="阶段-2layaair-cli-命令行自动化12-天"></span>

## Phase 2: LayaAir CLI Automation of command lines ( 1～2 days)

**Objective**: Let AI / CI create, preview, build, verify and perform without starting the IDE graphic interface.

- **Suggested reading**
  - [AI command line tool: LayaAir CLI](/basics/developmentenvironment/cli/)
  - Skills：[layabox/layaair-skills](https://github.com/layabox/layaair-skills)

- **Key Actions**
  1. Installation CLI (Node.js 20+), confirmation `layaair --version`
  2. Create pilot projects using templates and execute `build web` / `validate`
  3. Install for Agent `layaair-skills` to verify that it selects the correct command and parameter

- **Outputs**
  - Recoverable "CLI Create → Validation → Build" stream
  - Group shared version CLI aligned with project version `.laya`



<span id="阶段-3aigc-工作台12-天选修"></span>

## Phase 3: AIGC Workstations 1～2 days, selected

**Objective**: Use the AIGC workstation in the browser or IDE to complete the creation, preview and export of the game resources.

- **Suggested reading**
  - [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/)
  - [LayaAir AI Specialized teaching web page](https://ai.layaair.com/index.html#/docs)

- **Key Actions**
  1. Select an online version, or IDE Installing LayaAir AI Creative Workstation
  2. Select a 2D or 3D resource type and prepare a hint, reference chart or model
  3. Check parameters and projected costs to generate and preview results
  4. Export resources and validate effects in LayaAir projects

- **Outputs**
  - At least one resource generated by AIGC workstation and imported into the project
  - Record valid hints, parameters and manual fixes



<span id="阶段-4aigc-内容生产按项目需要"></span>

## Phase 4:AIGC Content production (as required by project)

**Objective**: accelerate the production of artist and audio material using the generator AI, and establish the "generation → library → engine use" specification.

- **Suggested reading**
  - [AI in collaboration with Development Environment](/basics/developmentenvironment/aigc/)
  - Antist access code can be consulted phase [artist route](/roadmap/artist/) 1

- **Common scene**
  - Textbook: Background, UI Script, texture cap inspiration
  - Rensen 3D: Prototype model (re-repaired)
  - Rent audio: sound, music draft

- **Outputs**
  - One AIGC Resource specification: name, size, format, whether manual drawings are required
  - At least one example of a group "AI Generate → Import LayaAir → Site Validation"



<span id="阶段-5团队工作流与验收持续"></span>

## Phase 5: Team workflow and acceptance (continuing)

**Objective**: Put AI Synergy becomes a stable process, not a personal skill.

- **Recommended practice**
  - **Version Lock**: Project engine version, MCP Capability is consistent with document branch
  - **Quantified acceptance**: AI Generate code → copy by running preview → performance/compatibility check
  - **Clear division of labour**: AI Setup and model code; person responsible for architecture, key logic and over-line acceptance
  - **Knowledge deposition**: Write high frequency Prompt, common bugging team Wiki

- **Outputs**
  - Team AI Synergy norms (tool chain, Key management, receiving and inspection list)
  - Weekly rounding: which tasks AI Saved most time, which still need manual labour



<span id="推荐工具组合"></span>

## Recommended Tool Group

| Your scene. | Recommendations |
|---|---|
| It's just code. It's not familiar. IDE | LayaAir MCP |
| Desire to Generate Game Resources | AIGC Workstation + project resource specifications |
| Agent / CI HF built public | LayaAir CLI + layaair-skills |
| Independent developer fast prototype | LayaAir MCP + CLI + Cursor Agent + AIGC |
| Team reduction efficiency gains | LayaAir MCP (Query and operation) + CLI (Automated) + AIGC Workstation (resource production) |



<span id="你现在应该从哪开始"></span>

## Where do you start now?

- If you're stuck in the main card on **AI Writing wrong API or not operating item**: do it first **Phase 0 + Phase 1 (LayaAir MCP)**
- If you want to do it, **Automation build / Agent None GUI Development**: Priority **Phase 2 (CLI)**
- If you want **Generate 2D, 3D or audio resources**: enter **Phase 3 (AIGC workstation)**
- If you're going to build a stability **Resource production processes**: superposition **Phase 4**, and contrast [artist route](/roadmap/artist/)

Put it on. AI Consider it a band. LayaAir Knowledge collaborators, instead of the "Black Box for Auto-written Full Game", will have the most stable returns.
