---
title: "Engine Structure Overview"
description: "Understanding from layered structures LayaAir3: how to work with start-up portals, scenes node, ECS, Rendering drivers, resource loading and platform fit."
slug: "basics/architecture"
---

《[Overview of the Layaair3 engine function](/basics/) The goal is to create a single engine.**Modular maps**: Know the level of code/concept, how to work with each other, and then go into the subject files and [API](/docs/en/3.4/api/index.html)。



<span id="一总体分层"></span>

## I. GENERAL LEVEL

LayaAir3 Engines can be seen roughly as top-down layers (upstream dependent on the lower layer, which provides a stable interface to the upper layer):

```
应用与内容层
  场景 / 预制体 / 组件脚本 / UI / 蓝图逻辑
        ↓
引擎业务层
  节点树 · ECS · 2D/3D 显示与动画 · 物理 · 寻路 · 粒子 · UI 系统 …
        ↓
渲染抽象层（RenderDriver / RenderEngine）
  设备、缓冲、着色器、2D/3D RenderPass、渲染命令
        ↓
图形后端
  WebGL · WebGPU · OpenGL ES · LayaX（DX12 / Metal / Vulkan 等）
        ↓
平台适配层（PAL）
  浏览器 · 文件系统 · 存储 · 字体 · 输入 · 媒体 · 设备
        ↓
宿主环境
  浏览器 / 各小游戏运行时 / Native 容器
```

If you read, you can just catch two main lines:

1. **How does it work?**: The stage → scene → node tree → complete screent.  
2. **How do you draw the picture?**: node / renderer → RenderPass RenderDriver → Specific graphics API.



<span id="二启动流程与全局入口"></span>

## II. Initiating processes and global access

<span id="21-laya-全局入口"></span>

### 2.1 `Laya` Global entrance

`Laya` is the global reference entry for the engine, and the usual single example is:

| Global Objects | Duties |
|---|---|
| `Laya.stage` | Stage: Show list root, screen fit and main interactive area |
| `Laya.timer` | Game Master Clock (scene, animation, damp, etc.) |
| `Laya.loader` | Resource Load Manager |
| `Laya.systemTimer` / `Laya.physicsTimer` | System clocks, physical clocks (engine interior/physical subsystem use) |

Business code usually from `Laya.init` Start. After initialization. `Scene.open` Open the entrance scene.

<span id="22-初始化大致顺序"></span>

### 2.2 General order of initialization

`Laya.init` (facilable design width or stage configuration) move in a dependent order, with the core steps summarized as follows:

1. Create global services such as `timer` / `loader`  
2. Initialization Platform adapter **PAL**  
3. Create master canvas / screenpad, start browser (host) matching  
4. Through `RenderDeviceFactory` **Examples of creating Rendering Engines** (Selecting Graphic Backend)  
5. Initialize 2D rendering and **Stage** (design resolution, scale/ alignment/background, etc.)  
6. If 3D modules exist, perform initialization `Laya3D` (material, Shader, physical creators, etc.)  
7. Execute registered init/ afterInit return  

Therefore: **Platforms and rendering devices are available first, and stage and scene; 3D is a module attached to the skeletons while running 2D.**



<span id="三场景与节点体系"></span>

## III. Scenes and node systems

<span id="31-舞台stage"></span>

### 3.1 The stage

- The stage is on canvas and is the visual roots of the engine ' s actual drawing and impact testing.  
- The design width, scale mode, alignment etc. are in effect here (for further details [Screen Adaptation](/basics/common/adaptscreen/)).  
- Open 2D scenes will be hung up to the stage; if the scene contains 3D, the corresponding `Scene3D` will be added to the stage display list.

The conceptual "paints / stage / display list" is described in [Engineering Foundations Concepts](/basics/common/basicconcepts/).

<span id="32-场景scene"></span>

### 3.2 Scene

API Medium `Scene` (Inheritance from `Sprite` (Reply) IDE It's common in here. **Scene2D root**：

- Open, load, switch and destroy scenes; remove from node **No automatic recovery** with visible `destroy` (excerpts can be detected from the non-destructive scene list).  
- One `Scene` can be associated `_scene3D` (`Scene3D`: 2D coexists with 3D in the same scenario resource, but **Node Tree still splits.**.  
- There are also 2D dedicated management (e.g. `Scene2DSpecialManager`), 2D global Uniform, lighting management etc.

IDE Hierarchy rules are consistent with this text: **2D node only under Scene2D, 3D node only under Scene3D, not one father to the other.** (see [Hierarchy panel](/basics/ide/hierarchy/)).

<span id="33-节点继承关系简化"></span>

### 3.3 Node Succession (Simplification)

```
Node                 ← 可进显示列表、可挂组件
 ├─ Sprite           ← 2D 基础显示/容器（含 Scene、Text、Area2D …）
 └─ Sprite3D         ← 3D 基础显示/容器（Camera、MeshSprite3D、Light …）
```

- **Entities** These are the nodes in the project; logic is expanded by **component  script** on the node.  
- 2D Also `NodeRender2D` / `BaseRenderNode2D` etc., hangs light, mesh, tug end, etc. 2D rendering power on node reder pipeline.  
- 3D participation through components engaged in `MeshFilter` / `MeshRenderer`, `BaseRender`, various Light/ Camera et al. `Scene3D`.



<span id="四ecs-与逻辑驱动"></span>

## IV. ECS and logic drivers

LayaAir Adopt a engineered ECS approach (for details [Entity component system](/basics/common/component/):

| Concept | Droppoint in LayaAir |
|---|---|
| Entity | `Node` and its sub-type examples |
| Component + System | Succession `Component` / `Script` & Compont script (property stored data, life cycle and event approach logic) |
| Driver | `ComponentDriver` Waiting for node active state schedule `onAwake` / `onEnable` / `onUpdate`... |

Key points:

- **Data and performance** As far as possible on node and built-in component; **Play logic** in custom `Script`.  
- Frame cycle is driven by `Laya.timer` and physical independence is available `physicsTimer`.  
- IDE The interior decorator exposes the program to Inspector, which is essentially a visual configuration of the same set of component structures.



<span id="五渲染架构"></span>

## V. Rendering Structures

<span id="51-为什么要有-renderdriver"></span>

### 5.1 Why have there been RenderDriver

Top level (Sprite / Scene3D / Medical / Shader) should not directly bind a graphic API Engines. **RenderDriver** The abstract of doing backends are irrelevant:

```
业务渲染（2D Graphics / 3D Camera·RenderElement·CommandBuffer …）
        ↓
DriverDesign（设备、缓冲、Shader、2D/3D RenderPass 接口）
        ↓
具体 Driver 实现
  WebGLDriver · WebGPUDriver · OpenGLESDriver · LayaXDriver · …
```

- **DriverDesign**: Agreed `IRenderEngine`, `IRenderDeviceFactory`, buffer/texture/Shader, ComputeShader, 2D/3D Pass.  
- **RenderEngine**: Rendering base type across the back end (top/index buffer, mix/template status, Shader data structure, etc.).  
- **Each, Driver.**: Achieve the same set of interfaces and provide each of them `2DRenderPass` / `3DRenderPass`.

The same set of scenes and materials can therefore be switched to run on WebGL, WebGPU or on the modern Native graphics API (the specific capabilities are based on the current platform and Project Settings).

<span id="52-2d-渲染路径概念"></span>

### 5.2 2D Rendering Path (Concept)

1. Node Tree Through / Dirty Zone and Change Update  
2. Graphics command, UI, particles, Mesh2D, lights etc. enter 2D renderer processing (e.g. `Render2DProcessor`, Graphics pipe, RenderCMD2D)  
3. Presented after 2D RenderPass RenderDriver  
4. Optional 2D reprocessing `PostProcess2D`

<span id="53-3d-渲染路径概念"></span>

### 5.3 3D Rendering Path (Concept)

1. `Scene3D` Organize cameras, lights, refractory objects and the environment (sky, fog, reflection, etc.)  
2. `Camera` Build view, collect `RenderElement`, walk shadow Pass, depth Pass, master drawing, reprocessing, etc.  
3. Advanced extension: `CommandBuffer`, recovery probe, Volumetric GI, custom Shader/ blueprint blueprint compile results, etc.  
4. Submitted to the same set after 3D RenderPass RenderDriver

2D shares 3D equipment in the **Pass and Resources** layer in abstract, remaining separated from the **Scene** layer, and is shown in combination with capabilities such as RenderTexture, Bridge3D, UI3D.



<span id="六资源与加载架构"></span>

## VI. RESOURCES AND INSTITUTIONS

```
磁盘 / 网络 / 包内资源
        ↓
Laya.loader（Loader）
        ↓
按类型分发的 Loader（Texture / Atlas / Hierarchy / Mesh / Material / Shader / Animation …）
        ↓
Resource 体系（Texture、Prefab/Hierarchy、Material、Mesh …）
        ↓
被节点、组件、渲染器引用
```

- Scene, prefab go Hierarchy loads, instantite enters node tree.  
- The material, Shader, mesh, etc. can be cited in many ways; life cycle and citation calculations need to be understood in conjunction with resource management and performance practices.  
- The module ensures that the IDE resources match the running-time type through `ModuleDef` + `ClassUtils.regClass` registered serialised type.

Thematic portal: [Loading of Resources](/basics/common/loader/).



<span id="七平台适配架构pal"></span>

## Platform adaptation structure PAL

Host Difference (browser) DOM We're in the middle of something. `wx`,Native Files and Inputs etc.) **PAL（Platform Adapter Libraries）**：

| Adaptor | Typical duties |
|---|---|
| `browser` | Capability to create, activate, and relate to host windows |
| `fs` | File System |
| `storage` | Local storage |
| `font` / `textInput` | Font and Text Inputs |
| `media` | Audio Video |
| `device` | Device sensors, etc. |

`platforms/` Press the micro-mail, the twitching, the payment of the treasure, OPPO, vivo, millet, pea, pea, hua, native, etc., provide specific tailoring; upper-level networks, loading, input, multimedia are as dependent as possible PAL With engines API This is how "one development, multi-end public" is done.



<span id="八主要子系统如何挂接"></span>

## VIII. How the main subsystems are connected

You don't have to remember it once. API Just know which floor they hang:

| Subsystem | Hanging position (concept) |
|---|---|
| Classic UI / New UI (ui/ ui2) | 2D node tree, scene or prefab |
| 2D light, TileMap, Spine, particle, tug tail | 2D node+component |
| 3D lighting, mesh, animation, reprocessing, WebXR | `Scene3D` / `Sprite3D` Component Chain |
| 2D Physics / 3D Physics | Physics factory interface + rigid body/ collision/ restraint on node `physicsTimer` |
| Navigation | Components such as navigation surfaces and agents are attached to 2D or 3D scene nodes. |
| Network (net) | With service layer displaying tree decoupling, called by Script |
| glTF / Partial bridge capacity | Resource Load + 3D node instantial |

IDE, public, MCP/CLI belongs to **Tool Chain**: the editing and building products eventually remain in the operating structure (scenario, resources, platform packages) as described above.



<span id="九一张心智图建议记住"></span>

## IX. A mental map (recommended to remember)

```
Laya.init
   → PAL + RenderDevice + Stage
        → Scene.open
             → Scene（2D 根）[+ Scene3D]
                  → Node 树
                       → Component / Script（每帧与事件）
                       → 2D/3D Renderer
                            → RenderPass → RenderDriver → GPU
```

When developing, you can quickly locate the type of document that should be checked:

1. **Node / Component question, or pure logic service?** → scenenode/ ECS or Timer, Loader, Net  
2. **is it a 2D or 3D display list?** → Don't climb up trees and kids.  
3. **Is it wrong or is it backend/platform difference?** → material with Pass, or WebGPU/Native/ PAL settings  



<span id="十推荐阅读顺序"></span>

## X. Recommended reading order

| Purpose | Document |
|---|---|
| Function List Shortcut | [Overview of the Layaair3 engine function](/basics/) |
| Canvas, stage, node, display list | [Engineering Foundations Concepts](/basics/common/basicconcepts/) |
| Scene and node operations | [Scene management](/basics/common/scene/) · [Node Management](/basics/common/node/) |
| Script and Life Cycle | [Entity Component System (ECS)](/basics/common/component/) |
| Load and Resources | [Loading of Resources](/basics/common/loader/) |
| Hierarchy and scene in IDE | [Hierarchy panel](/basics/ide/hierarchy/) · [IDE Overview of key modules](/basics/ide/gui/) |
| Graphic backend and calculation shadow | [WebGPU  Project Settings](/basics/ide/projectsettings/webgpu/) · [Compute Shader](/basics/webgpu/computeshader/) |
| Class & Interface Details | [LayaAir3 Engine API](/docs/en/3.4/api/index.html) |
