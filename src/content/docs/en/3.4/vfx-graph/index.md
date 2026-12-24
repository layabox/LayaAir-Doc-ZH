---
title: "VFX Graph Tutorials"
description: "The official teaching document collection for LayaAir 3.x VFX Graph (GPU particle special effects system), covering concepts getting started, IDE operating processes, Context and Block detailed, code-driven and example validation, from cognitive to API one stop."
slug: "vfx-graph"
---

> Official teaching documents for LayaAir 3.x **VFX Graph(GPU particle special effects system)**, based on four core plates of the New Characteristics Document and Demo Code 2.1.2.

This collection is a complete teaching resource for the VFX Graph function: from "What is this, what can be solved" to "How do you use it step by step in IDE" to "What does each parameter do" and "How does it drive in the code" and finally to give the "Exist of Existing → Expected Effects" checklist.

> ⚙️ **Operating Preconditions**：VFX Graph is based on Compute Shader.**Run only under WebGPU Redding backend**Not supported WebGL / WebGL2. Details [Concept](/vfx-graph/concepts/)。

---

<span id="阅读顺序"></span>

## Read Order

| Document | Code plate | Contents | For who? |
|---|---|---|---|
| [Concept](/vfx-graph/concepts/) | 1 Concept piece | VFX Graph, what's the pain, the four-storey node system, typical applications, platform constraints? | First contact, first awareness. |
| [IDE Operating process](/vfx-graph/ide-workflow/) | 2 IDE Operating process | Create `.vfx`, open the editor, panel partition, plus node connection, hang up from component (minimum example running from scratch) | I want to do it right away. |
| [Property Detailed Context](/vfx-graph/context/) | 3 detail | Every parameter in each Output context | Check parameters when configure context |
| [Property elaboration: Block.](/vfx-graph/block/) | 3 detail | Detail each parameter of all Block (behavior unit) by category | Check parameters when Configure particle behaviour |
| [Property Detail. Diagram and Component](/vfx-graph/graph-and-components/) | 3 detail | Diagram Property, Blackboard Exposure Property, VisualEffect / VFXRenderer Component, Properties Panel | Configure schematic and scene check for component |
| [Code](/vfx-graph/code/) | 4 Code Books | Control with code VFX: playback control, property reading, event, OutputEvent echo, etc. | Program run-time driver VFX |
| [Property Detailed:](/vfx-graph/operator/) | 3 detail | Operator (expression node): VFX Specific parameter by parameter + General Quick Checker | Check on the expression network |
| [Example Validation Index](/vfx-graph/examples/) | Authentication | Function → Example `.vfx` → scenes → Expected effects, acceptance by item | Community engineer certified by form |

> 06、07 is the second delivery. 00~05 is the first core document.

---

<span id="文档与规范四板块的对应"></span>

## The document corresponds to the regular four plate

The Norms require that the teaching documents for each function contain 4 a core plate. VFX Graph is a complete system that is mapped as follows:

- **1 Concept piece** → `00-概念篇.md`
- **2 IDE Operating process** → `01-IDE操作流程.md`
- **3 detail** (IDE Panels per parameter) → `02` / `03` / `04` / `06` (several by node type to avoid a single file being too long)
- **4 Code Books** (API Dynamic creation and call) → `05-代码篇.md`

---

<span id="相关资料"></span>

## Relevant information

- Old version of streamlined usage guide: `../VFX-Guide.md` (Synchronous with plugin `VfxEditor/README.md`, this document collection is its extended official version)
- Example Project: This Project `assets/resources/` (90+ Learning Template + 40+ Example of Function)
- Engine Source at Runtime: `LayaAir/src/layaAir/laya/vfx/`
- Editor Plugin Source: `com.layabox.vfx` (`VfxEditor/`)

---

*Document set version: v1.0 Drafting • CREDIT_CREDIT_CREDIT_TRANSLATORS*
