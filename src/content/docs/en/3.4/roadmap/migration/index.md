---
title: "Unity/Cocos Migration Roadmap"
description: "A one-stop migration learning path for teams that move from Unity or Cocos Creator to LayaAir3: variance matching, resource migration, logical rewriting, acceptance public."
slug: "roadmap/migration"
---

This route is directed to the developer and the team that already has Unity or Cocos project experience and wishes to turn to LayaAir3. The migration is not a " key-for-engine ", but a three-step process: **Understanding differences Re-write logic and accept**.

:::tip[For who?]
- Known about Unity or Cocos Creator, the target platform contains Web / mini game / Natalie
- Desire to reuse existing artist assets (models, models, animations, UI, etc.) and continue to be developed in LayaAir
- Accepts the use of games and system logic TypeScript Yes. LayaAir Focus on writing
:::

:::caution[It's not a good idea.]
- Zero base getting started → [Program beginner route](/roadmap/beginner/)
- LayaAir 2.x Old Project Upgrade. See [2.xEngine Project upgrade description](/basics/2-x-upgrade/)
:::



<span id="先选对迁移路径"></span>

## Select the migration path first.

| Source | Main tools | Migration focus |
|---|---|---|
| **Unity** | [Unity resource export plug-in](/3d/advanced/unity/) | 3D scene/ prefab, mesh, material, animation, particles; Script logic to rewrite |
| **Cocos Creator** | [Cocos resource export plugin](/basics/developmentenvironment/cocostolayaair/) | Scan Cocos `assets` to Laya resource; part of component needs to be aligned manually |

Two paths.**Common principles**：

1. **Plugins migrate assets, not complete game logic**  
2. **There may be differences between coordinate system, physics, Shader, and must be run and receive**  
3. **Move a small piece to run the scene, then expand the scope.**



<span id="学习地图建议-26-周"></span>

## Learning map (recommendation 2～6 week)



<span id="阶段-0差异认知与-ide-对照12-天"></span>

## Phase 0: difference perception versus IDE 1～2 days)

**Objective**: Establishment of a comparative table for the "Unity/Cocos concept → LayaAir concept" to reduce the follow-up pedestals.

- **Unity developer must read**
  - [LayaAir3 Guide for Unity Developers](/basics/unitytolayaair/)
  - [Overview of IDE main modules](/basics/ide/gui/)
  - [Engine Structure Overview](/basics/architecture/)

- **Cocos developer suggests we read it first.**
  - [Cocos resource export plugin](/basics/developmentenvironment/cocostolayaair/)
  - [Engineering Foundations Concepts](/basics/common/basicconcepts/)
  - [Entity Component System (ECS)](/basics/common/component/)

- **Outputs**
  - A team comparison note: Hierarchy/Scene, Prefab, Component, Script in LayaAir
  - Clear language differences: C#/ Cocos TS → LayaAir **TypeScript** + `Laya.Script`



<span id="阶段-1搭建-layaair-目标工程051-天"></span>

## Phase 1: Construction LayaAir Target Project 0.5～1 days)

**Objective**: Create clean LayaAir3 project, configured to match the operating environment of the source project.

- **Suggested reading**
  - [Building Foundation Environment](/basics/developmentenvironment/download/)
  - [Creating a New Project](/basics/ide/createnewproject/)
  - [Project engineering directory description](/basics/ide/projecfolders/)
  - [Project start-up portal description](/basics/ide/entry/)
  - [Project Settings ： Run Configuration](/basics/ide/projectsettings/runconfig/)
  - [Project Settings ： Engine Modules](/basics/ide/projectsettings/enginemodule/)

- **Outputs**
  - A blank or minimum template project that stabilizes the profile and run
  - Resolution, vertical screen, 2D/3D module ticking is consistent with source project target platform



<span id="阶段-2aunity-资产迁移37-天"></span>

## Phase 2A: Transfer of Unitity Assets 3～7 days

**Objective**: Export**antist and configuration data** of Unity scene/ prefab to the LayaAir `assets` directory and display correctly in IDE.

- **Suggested order of reading**
  1. [Unity resource export plug-in](/3d/advanced/unity/) (general overview)
  2. [Install and Export Window](/unity-plugin/install/)
  3. [Export Capabilities at a Glance](/unity-plugin/)
  4. [Whole Export Process](/unity-plugin/overview/)
  5. In-depth by resource type:
     - [Mesh Export](/unity-plugin/mesh/)
     - [Export to Metal and Shader](/unity-plugin/material-shader/)
     - [Custom Shader Export](/unity-plugin/custom-shader/)
     - [particle system export](/unity-plugin/particle/)
     - [Animated Export](/unity-plugin/animation/)
     - [2D prite Export](/unity-plugin/sprite-2d/)
  6. [List of issues and questions](/unity-plugin/known-issues/)

- **Key Actions**
  1. Install export plugins in Unity, first export **A little scene.** or **individual prefab**
  2. Import product LayaAir Project `assets` corresponding directory
  3. Yes. IDE Open `.ls` / `.lh` Checks if node tree, animation is normal
  4. Contrast [Unity Export Plugin. Capability Overview](/unity-plugin/) Understanding the border support

- **Outputs**
  - A "gold example scenario": migration successful, previewable, problems documented
  - List of issues on relocation: coordinates, material, particles, animation pending manual processing



<span id="阶段-2bcocos-资产迁移25-天"></span>

## Phase 2B: Cocos Asset Transfers 2～5 days

**Objective**: Conversion of the supported type to LayaAir from Cocos Creator Project `assets`.

- **Suggested reading**
  - [Cocos resource export plugin](/basics/developmentenvironment/cocostolayaair/)
  - [Packet Manager and Aset Bundle Import](/ide/layapackage/pluginimport/)

- **Key Actions**
  1. Install Cocos Migration Plugin to LayaAir Project
  2. Menu `迁移Cocos / 迁移Cocos项目资源`: Select source `assets` and target Laya subdirectories
  3. View Console Warning, Process Unregistered Extensions and Unmaped Compont
  4. Open converted scene/ prefab, check item by item UI, mesh, lighting, physics, animation

- **Known limitations (to be handled manually)**
  - Convert registered extensions only in `Registry`
  - Custom Effect, Part Component Parameters may not have one-to-one maps
  - Physical parameters and operational effects may not fully match Cocos

- **Outputs**
  - Conversion report: list of successful/warning/failure resources
  - A tracklist with a handheld component with parameters



<span id="阶段-3逻辑重写与系统对接12-周"></span>

## Phase 3: Logical rewriting and system docking (weeks 1～2)

**Objective**: In LayaAir Used TypeScript Rewrites the play logic and docks the assets that have been migrated.

- **Suggested reading**
  - [Entity Component System (ECS)](/basics/common/component/)
  - [Component Decorator Description](/ide/customcomponent/decorators/)
  - [Loading of Resources](/basics/common/loader/)
  - [Event management](/basics/common/event/)
  - [Scene management](/basics/common/scene/)

- **Migration Policy**
  - **Data before logic**: Confirm that the scene is right, write again `Script`
  - **The rear edge of the main process**: Mobile, collision, UI interactive priority; complex systems back-up
  - **Compare the functional table of the original project column**: On the LayaAir mark

- **Outputs**
  - Core playables can run in LayaAir (not requiring full functionality at once)
  - Script directory and component naming specification to facilitate team development in parallel



<span id="阶段-4差异修复与验收持续"></span>

## Phase 4: Discrepancies repair and acceptance (continuing)

**Objective**: Addressing the most common "seemingly incorrect" problems after relocation, creating a repeatable acceptance and inspection process.

- **High frequency check items**
  - **coordinate system**: Unity Left Hand Department → LayaAir Right Hand System (camera/light may be extra compensatory)
  - **& Shader**: The mapping failed, HDR, custom Shader needs manual processing
  - **Animation**: Is the state machine, curved, 2D/3D partition correct?
  - **Particle**: GPU/ CPU Modes, Trails/Noise etc. triggers CPU path
  - **Physical**: Rigid body, collider, binding parameters need to be readjusted
  - **UI**: Unity Canvas / Cocos UI The system reconstruction or semi-reconstruction is usually required to be established by LayaAir UI

- **Suggested reading**
  - Unity：[List of issues and questions](/unity-plugin/known-issues/)
  - Performance: [2D Performance Optimization](/2d/performanceoptimization/) and [3D Performance Optimization](/3d/advanced/performanceoptimization/)

- **Outputs**
  - Relocation acceptance Checklist (showing, animation, physics, UI, performances)
  - Problem Repository: a phenomenon → Reason →



<span id="阶段-5发布与平台适配按目标平台"></span>

## Phase 5: Public alignment to the platform (by target platform)

**Objective**: Validation of migration results on target platforms (Web, WeChat Mini Game, Android/iOS, etc.).

- **Suggested reading**
  - [Web  publish](/released/web/)
  - ["mini game public overview"](/released/minigame/)
  - [Native Introduction](/released/native/layanative-introduction/)
  - Reference when automation is required [Command Line Build](/released/commandline/)

- **Outputs**
  - Installable/accessible packages for at least 1 target platform
  - Platform discrepancy records (performance, package, compatibility)



<span id="unity-vs-cocos阶段优先级建议"></span>

## Unity vs Cocos: Phase priority recommendations

| Phase | Unity Team | Cocos Team |
|---|---|---|
| 0 Differential Awareness | [Statement of difference from Unity to LayaAir](/basics/unitytolayaair/) | Cocos plugin description + document ECS |
| 2 Movement of assets | Unity Export Plugin Full Series | Cocos Migration Plugin + Manual Compont |
| 3 Logical Rewriting | C# → TS, rewrite MonoBehaviour Logic | Cocos component logic → `Laya.Script` |
| 4. Acceptance and inspection | Focus: Coordinates, Shader, particles, animations | Focus:UI Map, physics, Effect |



<span id="你现在应该从哪开始"></span>

## Where do you start now?

- **Unity 3D project to move the scene first**: Phase 0 ff 1 ff **2A** ff 3  
- **Cocos project, resources in assets**: Phase 0 ff 1 ff **2B** ff 3  
- **The assets have been moved. We can't run away.**: direct access **Phase 3 + 4**  
- **Online /wib**: finish core play and do it **Phase 5**  

The sign of successful relocation is not that the document is "cooked", but that **Stable to run on target platform, scalable, publish**. It is recommended that a "gold example scenario" be retained as a return benchmark.
