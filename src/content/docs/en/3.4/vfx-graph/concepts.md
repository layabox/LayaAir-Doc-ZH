---
title: "Introduction to VFX Graph"
description: "Create a preliminary understanding of LayaAir VFX Graph: what it is, what it addresses, the four-storey node system, the vertical processing flow and the horizontal expression of double work flow, resource and running models, typical application scenarios, and platform constraints that only support WebGPU."
slug: "vfx-graph/concepts"
---

> This article helps you build the right one. VFX Graph's initial understanding: what it is, what it solves, what it uses, what core concepts it uses.**Read this first and then do it.**

---

<span id="1-一句话定位"></span>

## 1. Positioning in a single sentence

**VFX - Graph. - Yes. LayaAir 3.x GPU Driver visualizing special effects system** - Edit large-scale particles / Mesh / drag tail visual effects in the "Line node" way, all of which are simulated and rendered on GPU (Compute Shader).

It is highly consistent with the word "Wisual Edit Graph" for the logo Unity, the workflow, the node system, and if you have used Unity VFX Graph, you can move your knowledge almost seamlessly.

---

<span id="2-解决什么痛点"></span>

## 2. Addressing what pain

Traditional CPU particle system (position/velocity/collapse by particle on CPU, and upload to GPU) has two hard ceilings:

| It hurts. | CPU Particle | VFX Graph（GPU） |
|---|---|---|
| **Number** | Thousands of particles start to card (CPU not moving + upload bandwidth bottlenecks) | Tens of thousands to hundreds of thousands of particles running easily, simulations parallel to GPU |
| **Complex acts** | Collision, SDF, vector field, stream, etc., per particle, CPU | All in Compute Shader parallel, almost zero. CPU Cost |

**Core values**: Initialization → of particles → Every frame update → Rendering the whole chain to GPU, with visual node description, which can be a sea mass without a line of shadow.

---

<span id="3-主要特点"></span>

## 3. Main features

- **GPU Full process**: Spawn count, initialization, each frame integral/ force field/collapse, rendering, all at GPU.
- **Visual node editor**: Four floor node (Event / Context / Block / Operator) drag line without handwriting Compute Shader.
- **Data driver**: Diagram profile (Property) + Blackboard exposed and running code dynamically read and write (rate of speed, colour change, change texture map).
- **Multiple Rendering Forms**: Billboard (to camera), Mesh, Trail (tow), Line/LineStrip, Point, Cube, Disstortion (screen distortion), ShaderGraph custom colour, etc.
- **GPU Event chain**: Particles can trigger another group of particles (e.g., fire-bombing by fireworks) when they are dead / entering the area, pure GPU none CPU round-trip.
- **Alignment with Unity**: node semantic match of Unity VFX Graph 17.3, with set-up of Unity `.vfx` → Laya conversion tool chain.

---

<span id="4-核心概念四层节点体系"></span>

## 4. Core concept: a four-storey node system

VFX Graph's diagram consists of four nodes, from size to size:

```
Event  ──flow──►  Context  ┐
                           │ 内含
                         Block（堆叠在 Context 里，从上到下顺序执行）
                           ▲
                           │ slot 输入
                        Operator（独立计算节点，算出值喂给 Block 的参数）
```

| hierarchy | What is it? | Example: |
|---|---|---|
| **Event (events)** | Trigger entrance to the whole map | `OnPlay` (component play), `OnStop`, custom events, GPUEvent |
| **Context** | Life cycle packagings, connected to flow lines | Spawn / Initialize / Update / Output |
| **Block (Block)** | The "behavior unit" stacked in Context, **The only element that can write particles** | Set Position、Gravity、Collision、Color over Life |
| **Operator (operator)** | Independent pure calculation node, output value to input slot | add / multiply / sampleCurve / noise / getAttribute |

---

<span id="5-双工作流纵向处理流--横向表达式网络"></span>

## 5. Double workflow: vertical processing stream + horizontal expression network

Understanding these two directions gives an understanding of the whole picture:

```
纵向（处理工作流，flow 连接）              横向（属性工作流，slot 连接）
─────────────────────────────            ───────────────────────────────
 Event                                     Operator ── Operator ─┐
   │                                                             ▼
 Spawn   ← 决定生成节奏（每秒几个）          Blackboard Property ──► Block 的输入参数
   │
 Initialize ← 粒子诞生时一次性设初值
   │
 Update  ← 每帧更新所有活粒子（力/碰撞/...）
   │
 Output  ← 每帧把活粒子画出来
```

- **Vertical**: Connect between Context ports with `flow`, defining the life-cycle sequence of particles: **Event → Spawn → Initialize → Update → Output**.
- **Horizontal**: Superctor forms an expression network with output values fed from `slot` to the parameter port of Block; Blackboard's pattern is also fed from here.

> See you in detail about the implementation of the link (what to do at each stage) [IDE Operating process](/vfx-graph/ide-workflow/) Section 3.

---

<span id="6-资源与运行模型"></span>

## 6. Resource and running models

```
.vfx  （节点图源文件，在 IDE「VFX Graph」面板里编辑）
  │
  │  导入/保存时编辑器编译
  ▼
.lvfx （运行时资源） + 一组 *.computeshader 子资产
  │
  │  VisualEffect 组件加载
  ▼
运行时：GPU Compute 模拟 + VFXRenderer 渲染
```

- **`.vfx`**: You edit node source files.
- **`.lvfx` + computeshader**: The editor automatically produces the running-time product of `.vfx` compile (developer usually does not use manual tubes, IDE report).
- **`VisualEffect`  component**: On the attached scene `Sprite3D`, load `.vfx`/`.lvfx` resources and drive simulations; automatic cascades `VFXRenderer` are responsible for drawing.

---

<span id="7-典型应用场景"></span>

## 7. Typical application scenarios

- **Combat effects**: Skill hits, explosions, shock waves, energy halo, buff halo.
- **Environment atmosphere**: Flames, smoke, snow, leaves, fireflies, water falls.
- **Drag tail light**: Bullets towing, knife light, energy beams, lightning.
- **Role-related**: Transfer / dissolved (coupled with SkinnedMesh sampled particles to the character surface, hit Mars.
- **Large-scale scenes**: Stars, particles, clouds visualization (tens of thousands to hundreds of thousands of particles).

> There is a large number of effects of game games of the artist class under this project `assets/resources/univfx/` that can be directly referenced (the photoring / barrier / treatment / missile / transport / dissolved, etc.

---

<span id="8-平台约束重要"></span>

## 8. Platform constraints (important)

> ⚠️ **VFX ♪ Graph's just ♪ WebGPU Rendering back under.**

- **Reason**：GPU Particle system dependent on Compute Shader, StorageBuffer、IndirectDraw I don't know.**WebGL2 Not supported**These. WebGPU Original support.
- **Impact**: project to start WebGPU backend;not required WebGL Compatibility or demotion schemes.
- When particles are not shown, the first thing is to confirm whether the browser/equipment is enabled WebGPU (see debugging table No. 01).

---

<span id="9-与-unity-vfx-graph-的关系"></span>

## 9. Relationship with Unity VFX Graph

- **Dialoging to Punctuation**：Unity Visual Effect Graph 17.3。
- **Coverage** (continuing improvement): Block ~ 95% / Operator ~ 92% / Context ~ 80%.
- **Migration Tool**: This project `tools/unity-vfx-to-laya.js` may convert Unity `.vfx` into Laya `.vfx`; `shadertools/unity-shader-to-laya.js` turns ShaderGraph.
- **Same terminology**: Non-compulsory translation of Context / Block / Operator / Spawn / Initialize / Update / Output to facilitate comparison of Unity documents.

---

<span id="下一步"></span>

## Next

Read it. [IDE Operating process](/vfx-graph/ide-workflow/) And then the next step is to make the first step from zero in the editor. VFX。
