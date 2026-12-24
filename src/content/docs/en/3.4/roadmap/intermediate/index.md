---
title: "Intermediate Programming Roadmap"
description: "A developer for demo that can be independently done: upgrades the LayaAir3 project to an iterative and online level around engineering, performance, rendering, resources and multi-end public."
slug: "roadmap/intermediate"
---

This route is designed for you to complete the main line of the program beginner route and to make a self-sustaining Demo phase: then to upgrade the running to **Good job, good work, good hair, good maintenance.**. This does not repeat the base API, but gives **Advanced Learning Order** and **Outputs at each stage** and links it to the corresponding in-depth sections in the document.

:::tip[For who?]
- You already understand. `Stage / Scene / Node / Script` These core concepts, they write basic play.
- You're starting to have real project problems like "Carton, memory up, slow load, big load, multi-end differences, complex public processes."
- Your goal has been to move from "doing Demo" to "doing a product that can be long-term and online."
:::

:::caution[It's not a good idea.]
- Zero base gets started route. [Program beginner route](/roadmap/beginner/)
- Unity/Cocos Migration Contrast Manual → Go [Unity/Cocos relocation route](/roadmap/migration/)
:::


<span id="怎么学最有效"></span>

## How do you learn to be the most effective?

- **We'll build the project bone and fill in the details.**: The essence of the step is to cement the workflow into a reusable suite.
- **"Verifiable output" is required at each stage**: e.g. performance indicators, build output, repossible debugging processes.
- **Problem-priority level**: is script logic, resources, redding back, or is the platform suitable? (Reference is given [Engine Structure Overview](/basics/architecture/))


<span id="学习地图建议-48-周"></span>

## Learning map (recommendation 4～8 week)

The following is organized in the order of “Projects from Development to Upline”. You do not have to complete the full phase once, but it is recommended that at least the pre 4 stage be completed, followed by a selection of projects.


<span id="阶段-0先补一张架构地图12-小时"></span>

## Phase 0: Completion of a structure map (1-2 hours)

**Objective**: Know where the engine modules are broadly stratified, the boundaries of 2D/3D, the Rendering Driver and the Platform fit, and thus the problem is to quickly judge which type of document to look for.

- **Read**
  - [Overview of the Layaair3 engine function](/basics/)
  - [Engine Structure Overview](/basics/architecture/)
  - [Engineering Foundations Concepts](/basics/common/basicconcepts/)

- **Outputs**
  - I'm going to say it myself.`Laya.init → Stage → Scene.open → Node + Script → RenderPass → RenderDriver` Main Links


<span id="阶段-1工程化与开发流程固化051-周"></span>

## Phase 1: process stabilization and consolidation of engineering and development 0.5～1 weeks)

**Objective**: Fixed project structure, entry scene, script organization, debugging mode and reduced "doing more and less."  

- **Suggested reading**
  - [Project engineering directory description](/basics/ide/projecfolders/)
  - [Project start-up portal description](/basics/ide/entry/)
  - [Entity Component System (ECS)](/basics/common/component/)
  - [DevTools debugging tools](/basics/devtools/)
  - [DevTools Debug Tool](/basics/devtools/)

- **Outputs (recommendations completed)**
  - Develops a set of script organizational norms: module stratification, naming, event and life-cycle protocols
  - Form a recyclable debugging process: control counter log, breakpoint, frame debugger positioning renderer/resource problem


<span id="阶段-2资源加载与资源管理051-周"></span>

## Phase 2: Resource loading and resource management 0.5～1 weeks

**Objective**: Addressing typical problems such as "loading slow, Caden, resource confusion, reloading, memory uplifting" and establishing stable resource flows.

- **Suggested reading**
  - [Loading of Resources](/basics/common/loader/)
  - [Scene management](/basics/common/scene/)
  - [object pool](/basics/common/pool/)
  - [set depency panel](/basics/ide/assetdependency/)

- **Outputs**
  - A reusable loading framework: start loading, silo loading, progress statistics, failed retry/downscaling strategy
  - Explain and validate: which resources should be permanently located and which needs to be released on demand (and use tools to observe memory changes)


<span id="阶段-3性能优化12-周持续迭代"></span>

## Stage 3: Performance optimization (1-2 weeks, continuous)

**Objective**: Establishment of `quantifiable' performance optimisation closed: sampling → Positioning → Changes → Validation to avoid blindness.

- **Suggested reading (read first and then read only)**
  - 2D Performance: [2D Performance Optimization](/2d/performanceoptimization/)
  - 3D performance: [3D Render Performance Optimisation](/3d/advanced/performanceoptimization/)
  - Method of analysis [DevTools Debug Tool](/basics/devtools/)

- **Output (suggested to be written into project document)**
  - FPS, memory, first screen time baseline under target equipment (low/medium/high end)
  - 2～3 `Maximum yield' optimisation points (e.g., batching UI, resource compression, reduction of per frame allocation, etc.) & regressing data


<span id="阶段-4渲染与图形能力进阶选修12-周"></span>

## Stage 4: Rendering and graphics progression (optional, 1～2 weeks)

**Objective**: Know which path to go when you need a stronger picture to perform or perform more: WebGPU, reprocessing, CommandBuffer, custom Shader, etc.

- **3D Orientation Suggested Reading**
  - [3D reprocessing](/3d/advanced/postprocessing/)
  - [CommandBuffer](/3d/advanced/commandbuffer/)
  - [Custom 3D Shader](/3d/advanced/customshader/)
  - [3D Render Performance Optimization](/3d/advanced/performanceoptimization/)

- **2D Orientation Suggested Reading**
  - [Custom 2D Shader](/2d/advanced/customshader/)
  - 2D characteristic portals can combine the sidebar "2D development base" with particles/ tails/ mesh/light chapters

- **WebGPU Orientation**
  - [WebGPU  Project Settings](/basics/ide/projectsettings/webgpu/)
  - [Calculate Shader](/basics/webgpu/computeshader/)

- **Outputs**
  - A reusable rendering effect Demo (reprocessing chain/self-defined Shader/Compute), with clear application of platform and downgrade strategy


<span id="阶段-5物理导航联机等系统化能力按项目需要"></span>

## Phase 5: Systematization capabilities such as physics, navigation, on-line (as required by the project)

**Objective**: Use "playing systems" as replicable modules and understand their relationship to ECS/resource/reflection.

- **Physical**
  - 2D: Sidebar "Physics engine → 2D Physics System"
  - 3D: Sidebar "Physics engine → 3D Physics System"
  - For extension, see: [Custom physics english](/3d/advanced/customphysicsengine/)

- **Navigator search.**
  - Sidebar "Navigator Search" sections (NavMesh, Agent, barriers, links, etc.)

- **Online**
  - [Multi-person online game learning portal](/basics/common/network/multiplayergame/)

- **Outputs**
  - Draws the system into "Configureable Contribut + Reusable Script" and can be used again at 2～3 level/ scene


<span id="阶段-6多端发布与自动化1-周起随后长期维护"></span>

## Stage 6: Multiend public and automation (1 week, followed by long maintenance)

**Objective**: Let public be stable instead of "every time you go online, you try it manually."  

- **Suggested reading**
  - Web public: Sidebar "Project public → Web"
  - Mini game public: Sidebar "Project public → mini game"
  - Native: Sidebar "Project public → Native"
  - Command Line: Sidebar "Project public → command line CLI" section

- **Outputs**
  - At least 2 target platforms public closed (e.g. Web + WeChat Mini Game, or Web + Android)
  - A public check list: configurations, resource paths, performance/compatibility validation points


<span id="阶段-7扩展能力与团队协作选修"></span>

## Phase 7: Expanding capacity and teamwork (optional)

**Objective**: When a project is larger or requires custom workflows, learn to solve with plugins/tool chains instead of stacks.

- **Suggested direction**
  - IDE Plugin with Asset Store (Extension workflow, team-sharing tools)
  - Blueprint (Program Blueprint) for visual collaboration
  - Enterprise plugins (e. g., services compliance, Addressable, etc.) are selected according to team requirements


<span id="你现在应该从哪开始"></span>

## Where do you start now?

- If you're just finished with the first Demo: start with **Phase 0 + Phase 1**, get the engineering bones steady.  
- If you have a load/carton/repository problem: prioritize. **Phase 2 + Phase 3**.  
- If you want the image and the ceiling: enter **Phase 4** and cooperate WebGPU/reprocessing/self-defined Shader.  

And when you're done, you'll have a reusable methodology for "from development to online," not just a fragmented memory of API.
