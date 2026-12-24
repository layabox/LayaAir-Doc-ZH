---
title: "IDE Workflow · Creating Your First VFX"
description: "Hand guide for fools: From creating vfx resources, recognizing editor panels, understanding Event to Output execution links, adding node connections, to hanging VisualEffect component running, making the first moving particle in ten minutes, with beginner self-checking and debugging checklists."
slug: "vfx-graph/ide-workflow"
---

> This is **You're a fool.**: Runs from creating resources, recognizing panels, adding node lines, to hanging coponts. Follow the steps and make the first moving particles in 10 minutes.

> Prefix: The project has been opened **WebGPU** redding back (VFX running only under WebGPU).

---

<span id="1-创建一个-vfx-资源"></span>

## 1. Creation of a new `.vfx` Resources

1. In the IDE **Project resources** panel, position to the directory to be stored.
2. Right key → **Create (New) → VFX Graph**, get a `.vfx` file.
3. **double-click** The `.vfx` file → Open **VFX Graph editor panel**.

> When saving `.vfx`, the editor will automatically perform run-time product `.lvfx` + group `*.computeshader` sub-assets without manual processing.

---

<span id="2-认识-vfx-graph-面板"></span>

## 2. Awareness VFX Graph Panel

When opened, the panels are broadly divided into several areas:

```
┌───────────────────────────────────────────────┬───────────────┐
│                                               │  节点属性栏    │
│              画布 (Canvas)                     │ (选中节点的    │
│   摆放 / 连接 Event · Context · Operator       │  参数面板)     │
│                                               │               │
│                                               │               │
├───────────────────────────────────────────────┤               │
│  属性 / Blackboard 面板                         │               │
│  (图级暴露属性 int/float/Color/Texture...)      │               │
└───────────────────────────────────────────────┴───────────────┘
```

- **Canvas**: Place and connect node main area.
- **Node production bar** (right): When a node is selected, show all its parameters (i. e. those described in the "property expository ").
- **Property / Blackboard Panel**: Management profile exposure (Run-time code read-write).
- **Preview**: Real-time effects are observed in the IDE scene/prospect.

---

<span id="3-执行链路event--spawn--initialize--update--output"></span>

## 3. Implementation links: Event → Spawn → Initialize → Update → Output

One map VFX is a series of **Context** data streaming with `flow` (flow line). Understanding this link is the key to working on VFX:

```
┌─────────┐      ┌──────────┐      ┌────────────┐      ┌────────┐      ┌──────────┐
│  Event  ├─────►│  Spawn   ├─────►│ Initialize ├─────►│ Update ├─────►│  Output  │
│ OnPlay  │trigger│ rate=10 │spawn │ pos/vel/.. │ flow │ /tick  │ flow │ Mesh/... │
└─────────┘      └──────────┘ Evt  └────────────┘      └────────┘      └──────────┘
                  每秒生成 N 个      诞生时一次性          每帧全部活粒子      每帧绘制
```

| Phase | What? | One word. |
|---|---|---|
| **Event** | Trigger entrance. | component `play()` Trigger `OnPlay`, start the whole picture |
| **Spawn** | It's decided to generate rhythm. | Just "when do you generate it?" No matter what the particles look like. |
| **Initialize** | One-time initialization at birth | Set the initial position/speed/color/size/life of new particles |
| **Update** | Every frame updates all live particles. | Force field/collidation/flow/Kill etc. (without Block automatic points + aging + death) |
| **Output** | Draws per frame | Draw live particles in Billboard/ Mesh/ Trail, etc. |

> Every Context, Block**Specific parameters**See? [Context](/vfx-graph/context/) / [Block](/vfx-graph/block/)。

---

<span id="4-加节点连线的基本操作"></span>

## 4. Basic operation of connection with node

<span id="41-添加-event--context--operator"></span>

### 4.1 Add Event / Context / Operator

- It's a canvas.**Blank Right** → Eject**Node Selector**(A search box is available at the top, with trees organized by category: Event / Context / Operator/<subcategory>).
- Enter a name using a search box (for more visualization by English name, e.g. `Spawn`, `add`, `sampleCurve`), or expand the classified tree, the selection is added to the canvas.

<span id="42-添加-block粒子行为"></span>

### 4.2 Add Block (particle behaviour)

- Block has to hang in some Context. At the target Context point **「+」** (add Block) → popup the Context **Compatible Block Menu** → choose one to add.
- Block in Context**Up to Down Order**, can reorder and temporarily disable.

<span id="43-连接-flow纵向处理流"></span>

### 4.3 Connecting flow (vertical processing stream)

- Drag from bottom of one node **flow  output port** to top of next node **flow  input port**.
- Standard order: `Event.evt → Spawn.OnStart`, `Spawn.spawnEvt → Initialize.input`, `Initialize.output → Update.input`, `Update.output → Output.input`.

<span id="44-连接-slot横向表达式"></span>

### 4.4 Connect slot (horizontal expression)

- From a **Output of Operator** drag to **Block/Operator input slot**, feed the calculated value into it.
- Example: The output of `getProperty("Speed")` is connected to the speed of entry of `Set Velocity` Block.

<span id="45-切换-operator-数据类型"></span>

### 4.5 Switching Oberator data type

- Multi-state Operator (e.g. `add` / `multiply` / `normalize`) node has **gear/arrow button** and point openable to switch the type of data it processes (float / vec2 / vec3...).

---

<span id="5-挂到场景里运行"></span>

## 5. Hanging in scenes

`.vfx` When you're done, you're going to pass. **Visual Effect  component**Hang on to scene node to play:

1. Tow a 3D scene **`Sprite3D`** (empty node).
2. Select the node → **Add Conponent → Rendering / VISIAL Effect**. Component **AutoSystem Creation `VFXRenderer`** (actually responsible for drawing).
3. Setup `Visual Effect` component field:
   - **Asset**: Drag into your `.vfx` / `.lvfx` resource.
   - **Initial Event**: Default `OnPlay` (it starts only when the name of the event is matched to the name of the event in the Turi Event node).
   - For the remaining fields, see [Property Detail. Diagram and Component](/vfx-graph/graph-and-components/).
4. Run scene → `VisualEffect` Autostart simulations, `VFXRenderer` draw out every particle of Output.

> See [Diagram and Component](/vfx-graph/graph-and-components/) for details of the component field, Blackboard Exposure profile, Properties Override panel.

---

<span id="6-最小示例从零跑通"></span>

## 6. Minimal example (Standover)

The smallest example in the project: `assets/resources/VfxGraph.vfx` (IDE opens to see complete node).

Links:

```
OnPlay
  │
  ▼
Spawn  (Loop: Infinite)
  └ Constant Rate (Rate = 10)          每秒生成 10 个
  │ spawnEvt
  ▼
Initialize (Space: Local, Capacity: 64)
  ├ Set Position  position = (0,0,0)
  └ Set Velocity  velocity = (0,5,0)    初速度向上
  │ output
  ▼
Update  (无自定义 Block)               默认: pos += vel·dt + 老化 + 死亡
  │ output
  ▼
Output Mesh  (Mesh = Sphere.lm, Blend = Alpha)   把活粒子画成小球
```

**Result**: Component `play()` → comes out of 10 little ball per second, floats upwards and automatically disappears into life.

**Beginner, three-step self-check.**：
1. The particles don't come out → confirmed WebGPU open + `Initial Event` name is right.
2. The particles came out and remained silent { it was confirmed that the Initialize set the velocity, Update `Update Position` hook.
3. The quantity is not enough → Initialize `Capacity` to increase (default 64).

---

<span id="7-调试与排查"></span>

## 7. Debug and check-out

| Phenomenon | Check |
|---|---|
| The particles don't come out. | 1) browser / whether the device is open WebGPU; 2) `Initial Event` Whether the image event name is correct |
| The particles can't move. | Whether Initialize has velocity; Update `Update Position` ticked |
| Fewer particles than expected | Initialize’s `Capacity` is too small (default 64; use hundreds to thousands for dense effects). |
| Changed node settings not effective | Some Settings changes need to be recreated / saved `.vfx`; changes in value are generally effective in real time |
| `.vfx` Not generated `.lvfx` sub-asset | The dev mode requires the installation of local tool chains (KTX tools, etc.) |

---

<span id="下一步"></span>

## Next

Read the details on demand:[Context](/vfx-graph/context/) · [Block](/vfx-graph/block/) · [Diagram and Component](/vfx-graph/graph-and-components/)
➡️ Driving with code VFX: [Code](/vfx-graph/code/)
