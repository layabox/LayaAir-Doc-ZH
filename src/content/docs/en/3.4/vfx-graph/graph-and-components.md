---
title: "Graph Properties, Blackboard, and Components"
description: "Detail VFX Arguments other than Graph node: pattern profile, Blackboard exposure profile, scene VisualEffect and VFXRenderer Grouping, editing and type support for the component fields, and for the Properties Coverage Panel in the component Inspector."
slug: "vfx-graph/graph-and-components"
---

> Parameters other than node covered by this article:**Figure**(global setting of the whole picture),**Blackboard Exposure**It's in the context of the "Run-readable Variables" **VisualEffect / VFXRenderer  component**Fields, and from copont inspector **Properties Override Panel**。

---

<span id="1-图级属性graph-settings"></span>

## 1. Charting (Graph Settings)

On the VFX Graph panel **Do Not Select any none**, the node column displays the global setup of the entire map (for a set of property called `VFX Graph`).

| Parameters (Caption) | Type | Default | illustrate |
|---|---|---|---|
| Fixed Delta Time (`fixedDeltaTime`) | bool | false | Whether to move in with a fixed dt step (not following framerate rate fluctuations, simulation more stable/recoverable) |
| Exact Fixed Time (`exactFixedTime`) | bool | false | Whether frame is not dropped strictly under Fixed Delta (accurately accumulated time) |
| Ignore Time Scale (`ignoreTimeScale`) | bool | false | Ignore global time scale (play pause) `timeScale=0` Hours VFX Play Still) |
| PreWarm Total Time (`preWarmTotalTime`) | number | 0 | Preheat totals (seconds). The particle is present in a state that already exists at the beginning of the scene. |
| PreWarm Step Count (`preWarmStepCount`) | number | 0 | Preheat steps (integer) |
| PreWarm Delta Time (`preWarmDeltaTime`) | number | 0 | Preheat single steps dt. Three meets `Total = Step × Delta` |
| Initial Event Name (`initialEventName`) | string | OnPlay | Event name triggered on startup |

> **PreWarm Typical usage**: The waterfall/smoke is already a "mobile" state as soon as the scene is loaded, rather than slowly being generated from scratch. Set `Total Time = Step Count × Delta Time` (e.g. 2 = 40 × 0.05).

---

<span id="2-blackboard-暴露属性property"></span>

## 2. Blackboard Exposure

The graphal variables added to the left lower 'property / Blackboard ' panel can be accessed in node maps in `getProperty` or in **Actively read and write with code when running** (see [Code](/vfx-graph/code/)).

<span id="21-支持的属性类型"></span>

### 2.1 Supported Type of Property

`number(float)` / `int` / `bool` / `vec2` / `vec3` / `vec4` / `color` / `Gradient` / `Curve` / `Texture2D` / `Mesh`。

<span id="22-property-settings每个属性的配置面板"></span>

### 2.2 Property Settings (configuration panels for each production)

Click to open a profile to configure:

| Settings | Type | Default | illustrate | Visible. |
|---|---|---|---|---|
| Exposed | bool | true | Whether or not to be exposed (code running after exposure / commonent Inspector visible change) | |
| Group | string | "" | Group name, Properties Panel Collapse Group for component Inspector | |
| Display Name | string | "" | Inspector friendly display name (preparty original name without filling) | |
| Value (`default`) | By Type | Defaults by Type | desired value (number/ vec/ color/ Gradient etc.) | |
| Tooltip | string | "" | Mouse Suspend Tip | |
| Mode | enum | Default | Default (non-binding)/ Range (limited Min~max) | Number / in only |
| Min / Max | number | 0 / 0 | Value Range | Mode=Range |

> `Group` / `Display Name` directly determines the grouping and display name of the Properties panel in the component Inspector (see section 5 below).

---

<span id="3-visualeffect-组件场景节点"></span>

## 3. VisualEffect Conponent (scenario node)

Put it on. `.vfx`/`.lvfx` Hang on to the bridge. **Add Conponent → Rendering / VISIAL Effect**It's going to be automatically connected. `VFXRenderer`。

| Fields (Caption) | Type | Default | illustrate |
|---|---|---|---|
| Asset (`asset`) | VFXAsset | — | Reference `.vfx` / `.lvfx` Resources |
| Random Seed (`randomSeed`) | number | 0 | Random torrent. Random particles that are fully identical to the torrents + simultaneously can be reproduced (effective only if `Reset Seed On Play=false`) |
| Reset Seed On Play (`resetSeedOnPlay`) | bool | true | Whether to reset random torrents each time `play()` |
| Initial Event (`initialEvent`) | string | OnPlay | The initial trigger event name (to start with if you want to match the name of Event node) |
| Properties (`propertyOverrides`) | — | — | Coverage plate for exposed product, see section 5 |

---

<span id="4-vfxrenderer-组件"></span>

## 4. VFXRenderer  component

The active production of the renderer component is automatically mounted by VisualEffect (generally not manually added). It inherits the engine 's general renderer base class (BaseRender), which contains standard rendering fields:

| Fields | illustrate |
|---|---|
| Receive Shadow | Whether to accept shadow |
| Cast Shadow | Whether or not to project |
| Scale In Lightmap | lightmap  scale |
| Reflection Mode | Reflect mode |
| Lightmap Index / Scale Offset | Lightmap Index and Offset |
| Materials | The list of material (VFX is usually determined by Output node, which is not usually set manually here) |

> These are engine generic renderings, VFX Most of the scenes are covered by default.

---

<span id="5-properties-override-面板组件-inspector"></span>

<span id="5-properties-override-panel-compont-inspector"></span>

## 5. Properties Override Panel (component Inspector)

When `Asset` Reference `.vfx` In Blackboard.**It's exposed.**（`Exposed=true` I don't know. VisualEffect A component Inspector will appear automatically. **"Properties" group**, list these exposures, allow**Overwrite property values for individual scenes without changing `.vfx`**。

<span id="使用方式"></span>

### Usage

```
▼ MainVFX                          ← 按 Blackboard Group 分组，点组标题箭头可折叠/展开
  ☑ ColorOverLife    [▆▆渐变条▆▆ HDR]   ← Gradient 可编辑（点开渐变编辑器）
  ☑ SecondaryColor   [██纯色██  HDR]     ← Color 颜色拾取器
  ☑ RingMaskTexture  [🖼 uni_ring_thin]  ← Texture2D 资源选择器（可拖/选换图）
  ☑ GroundSpawnRate  [——●——— 64]        ← 有 Min/Max 区间 → 滑动条
  ☑ TrailsThinSpawnHeightMinMax [ X 0.5 ][ Y 1.5 ]
  ☐ Bounds           [ 0 ]               ← 未勾选时灰显，用 .vfx 默认值
```

- **Tickbox** → The program is "overwrite" and the edit control is interactive and the new value is written in `propertyOverrides` of the component. Tick the status alignment of Unity `m_Overridden` (override tags from prefab).
- **Do Not Check** → Edit control ash, running with the `.vfx` default value.
- Press Blackboard **Group** Group display with group title**Click to fold/exposure**。
- Edits the control to adapt to the panel width, and the value column aligns with the upper standard Inspector.

<span id="各类型支持情况"></span>

### Type of support

| Type | Edit with |
|---|---|
| float / int | Value input box;if Blackboard sets **Min/Max Intersection** (Unity `m_ValueFilter=Range`) → **Slidebar + Number Box** (float reserve 1 decimal, alignment) |
| vec2 / vec3 / vec4 | Multiple value input boxes horizontally |
| color | **Colour Picker**（ColorInput）；HDR Here you go. |
| Gradient | **Editable** (point-opening gradient editor colouring); HDR See below |
| Texture2D | **Resource Selector** (drop or click a diagram, write `res://uuid`) |
| Texture 3D / Cube / Mesh et al. | Show "Not Supported" |

<span id="hdr-颜色渐变显示对齐-unity"></span>

### HDR Colour/gradient display (alignity)

Unity VFX colors and gradients often contain **HDR values** (components greater than 1, obtained from the base color multiplied by 2 raised to the exposure). The panel displays these in the same way as Unity:

- **Gradient**: Superlight fractions **clamp white** display (Reconcile Unity Gradient Plumber Main Visual).
- **Color**: by maximum weight**Qualify reserved colours**Displays (clamp becomes white and colored, so monochromatic); and `hideAlpha` When not transparent displays pure colour.
- **HDR Label**: For > 1 fraction, fold a gray letter **`HDR`** in the center of the bar/bunk (click through, unstoppable editing), consistent with Unity.
- **Edit reservation HDR**: Inside the editor is LDR Edit, but**Unchanged Colours/Colors**Match by location at submission**Revert complete HDR intensity**Only if you actually changed it. LDR。

> These overlay values are automatically applied when running after loading by `setPropertyFloat` / `setPropertyVec2` / `setPropertyVec3` / `setPropertyVec4`; the side of the code may also be directly called by API rewrite (see [Code](/vfx-graph/code/)).

---

<span id="下一步"></span>

## Next

➡️ [Code](/vfx-graph/code/): Control with code VFX (play, write, events, echo).
