---
title: "Reference · Contexts"
description: "A parameter reference for VFX Graph Contexts: Spawn timing, Initialize, per-frame Update, and shared and specialized settings for ten Output render types including Billboard, Mesh, Trail, and Distortion."
slug: "vfx-graph/context"
banner:
  content: "🚧 This article is under review and screenshots are being added. Parameter descriptions are available."
---

> This reference explains **every parameter** in each Context node’s property panel. A Context is a container for a lifecycle stage. Flow links connect the stages into the pipeline `Event → Spawn → Initialize → Update → Output`.

> Table columns: **Parameter (Caption)** = the name displayed in the panel, **Type**, **Default**, **Value/range**, **Description**, and **Visibility** = when the parameter is shown.
> 📷 marks a placeholder for a screenshot/comparison to be added during review.

---

<span id="处理流水线总览"></span>

## Overview of the flow lines

| Context | Role | Flow input → output |
|---|---|---|
| **Spawn** | Determines spawn timing (particles per second or per burst) | OnStart / OnStop → SpawnEvent |
| **Initialize** | Assigns initial values once when each particle is spawned | Input → Output |
| **Update** | Updates all live particles every frame | Input → Output |
| **Output\*** | Draw live particles out of each frame (in many forms) | Input → (no output) |
| **Output Event** | Receives particle event callbacks on the CPU | Event → (no output) |

---

<span id="1-spawn--生成节奏"></span>

## Spawn — Generate rhythm

**Role:** Determines when and how many particles to spawn. It connects to Initialize via the `SpawnEvent` flow.
**Supported blocks:** Constant Rate / Single Burst / Periodic Burst / Variable Rate / Set Spawn Event Attribute (see [Spawn Blocks](/vfx-graph/block/#1-spawn-生成)).

| Parameters (Caption) | Type | Default | Value/range | Description | Visibility |
|---|---|---|---|---|---|
| Loop Duration (`durationMode`) | enum | `Infinite` | Infinite / Constant / Random | A cycle mode. Infinite = cycle without interruption | Always |
| Duration (`loopDuration`) | number | 1 | ≥0, step 0.1 | Fixed loop duration (seconds) | Only durationMode = Constant |
| Duration (`loopDurationRange`) | vec2 | (1, 3) | ≥0 | Randomly cycled long interval[min, max] | Only durationMode = Random |
| Loop Count (`countMode`) | enum | `Infinite` | Infinite / Constant / Random | Cycle Number Mode | Always |
| Count (`loopCount`) | number | 1 | ≥0, integer | Number of fixed cycles | Only countMode = Constant |
| Count (`loopCountRange`) | vec2 | (1, 3) | ≥0, integer | Random loop interval | Only countMode = Random |
| Delay Before Loop (`delayBeforeLoop`) | bool | false | — | Whether to insert intervals in each cycle **Front** | Always |
| Delay After Loop (`delayAfterLoop`) | bool | false | — | Whether to insert intervals in each cycle **After** | Always |

> 💡 SingleBurst (one-time outbreak): with Single Burst Block + `Loop Count = Constant 1`.

<span id="-详解--循环机制durationmode--countmode--delay"></span>

#### • Recycled mechanisms (durationMode / countMode / delay)

The Spawn Context runs in **loops**. During each loop, its Spawn Blocks (Constant Rate / Burst) emit particles according to their rules. After each loop completes, the next loop starts if the `loopCount` limit has not been reached. **The loop restart timing is key to Burst effects**, because Single Burst fires once at the start of each loop.

- **`durationMode` (loop duration)**
  - `Infinite` (default): A single infinite loop that never restarts (`loopDuration = -1` internally), suitable for continuous effects such as fire or smoke using Constant Rate.
  - `Constant`: Each loop lasts `loopDuration` seconds and then restarts.
  - `Random`: Each loop lasts a random duration within `loopDurationRange [min,max]`.
- **`countMode` (number of loops)**: `Infinite` loops forever; `Constant` stops completely after `loopCount` loops; `Random` chooses a random count in the configured range.
- **`delayBeforeLoop` / `delayAfterLoop`**: Insert a period with no emission before or after each loop to alternate emission and pauses.

⚠️ **Pitfall 1 · Burst fires only once in Infinite mode:** `Infinite` is a single loop that never restarts. Single Burst fires only once at `t=0`. For periodic bursts, choose `durationMode=Constant` with `loopDuration` to fire again at each restart, or use a **Periodic Burst** Block.

⚠️ **Pitfall 2 · `loopDuration = 0` emits no particles:** A duration of 0 ends the loop immediately, before Spawn can emit particles. Always provide a positive duration in `Constant` mode.

⚠️ **Pitfall 3 · No automatic replay after `loopCount`:** `countMode=Constant, loopCount=1` plays only once. For repeated playback, use `Infinite` or call `vfx.play()` again (see the [code reference](/vfx-graph/code/)).

💡 **Common formula**
| The desired effect. | Configure |
|---|---|
| Constant flame / Smoke | `durationMode=Infinite` + Constant Rate Block |
| One-time explosion. | `durationMode=Constant` (small `loopDuration`) + `countMode=Constant loopCount=1` + Single Burst Block |
| Pulse of the cycle (spray every 2 seconds) | `durationMode=Constant loopDuration=2` + Single Burst Block, or Periodic Burst Block |

🔗 Related: [Spawn Class Block](/vfx-graph/block/#1-spawn-生成) (Constant Rate / Single Burst / Periodic Burst by parameter).

---

<span id="2-initialize--诞生初始化"></span>

## Initialize - Initialization of Birth

**Role:** Runs once on the frame when a new particle is spawned, setting its initial attributes. Those values are stored on the particle, unless a later Update changes them.
**Supported blocks:** Set Attribute / Set Position (Shape) / Position Sequential / Position SDF / Velocity blocks / Kill, and others.

| Parameters (Caption) | Type | Default | Value/range | Description | Visibility |
|---|---|---|---|---|---|
| Space (`space`) | space | `Local` | Local / World | Local = attributes relative to the component node’s local coordinates; World = world coordinates | Always |
| Capacity (`capacity`) | number | 64 | ≥1, integer | Particle pool capacity. The number of simultaneously live particles cannot exceed this value; excess spawns are discarded. | Always |
| Bounds Mode (`boundsMode`) | enum | `Automatic` | Automatic / Manual | Bounding box used for frustum culling. Automatic lets the engine calculate the bounds. | Always |
| Bounds Center (`boundsCenter`) | vec3 | (0,0,0) | — | Manual bounding box center | Only boundsMode=Manual |
| Bounds Size (`boundsSize`) | vec3 | (1,1,1) | — | Manual bounding box size | Only boundsMode=Manual |

> ⚠️ **Capacity is a hard limit**, rather than a target count. When spawn rate × lifetime exceeds Capacity, the excess particles are discarded.

<span id="-详解--capacity粒子池容量"></span>

#### Detailed. Capacity (particle pool capacity)

`Capacity` determines the size of the **preallocated GPU buffer** for the particle system. During initialization, the engine allocates attribute buffers (position/velocity/color, etc.) for every particle up to this limit. They do not expand at runtime. This is a hard limit, rather than a requested particle count.

- **Steady-state live particles ≈ spawn rate × average lifetime.** For `Constant Rate = 100/s` and `lifetime = 2s`, expect about 200 live particles. Set `Capacity` to at least 200, otherwise excess spawns are discarded.
- **Symptoms of exhausted capacity:** Particle count stops growing, newly spawned particles are sparse or flicker, or a burst effect is incomplete. Increase Capacity to confirm the cause.
- **Avoid excessive capacity.** Capacity directly determines GPU memory use and the number of compute threads dispatched per frame. A capacity far beyond actual requirements wastes memory and performance. Leave approximately 1.2 times the steady-state or peak live-particle count.
- Estimate burst effects using the **single-burst peak**. If a burst emits N particles and none die during the burst, Capacity must be at least N. For overlapping bursts, multiply by the number of simultaneously live bursts.

💡 Estimate capacity using **Constant Rate → `rate × lifetime`; Burst → `particles per burst × simultaneously live burst waves`** and leave some headroom.

---

<span id="3-update--每帧更新"></span>

## Update — Updates per frame

**Role:** Runs every frame for all live particles. Even without Blocks, Update performs the implicit operations of position integration, aging, and reaping.
**Supported blocks:** Velocity / Force (gravity, drag, turbulence, attractor, vectorField, conform, and others) / Collision / Kill / Trigger Event.

| Parameters (Caption) | Type | Default | Description |
|---|---|---|---|
| Update Position (`updatePosition`) | bool | true | Automatically integrates position using velocity: `position += velocity × dt` |
| Age Particles (`ageParticles`) | bool | true | Automatically increments particle age |
| Reap Particles (`reapParticles`) | bool | true | Automatically kills particles when `age ≥ lifetime` |
| Skip Zero Delta Time (`skipZeroDeltaTime`) | bool | false | Skips the update when dt=0 (paused frame) |

> These 4 settings are Context-level switches. Usually keep the defaults shown above. Disable `Update Position` when Blocks need to control position entirely.

---

<span id="4-output-系列--渲染"></span>

## 4. Output series — rendering

Each Output Context corresponds to a draw call and draws live particles using the selected geometry. Common settings are described first, followed by the settings specific to each output type.

<span id="40-公共参数多数-output-都有"></span>

### 4.0 Public parameters (most Outputs)

| Parameters (Caption) | Type | Default | Value/range | Description |
|---|---|---|---|---|
| Blend Mode (`blendMode`) | enum | `Alpha` | Alpha / Additive / Premultiplied / Opaque | Additive produces glowing overlap (fire/light); Alpha produces regular translucency. |
| Use Alpha Clipping (`useAlphaClipping`) | bool | false | — | Enables pixel alpha testing/clipping (atlas characters or brush shapes). |
| Alpha Threshold (`alphaThreshold`) | number | 0.5 | 0~1 | Pixels with alpha below this value are discarded; shown when Alpha Clipping is enabled. |
| Soft Particle Fade (`softParticleFade`) | number | 0 | ≥0 | Fade distance in eye space when particles intersect scene geometry; 0 disables fading. |
| UV Mode (`uvMode`) | enum | `Default` | Default / Flipbook / FlipbookBlend | Default uses one frame; Flipbook switches frames directly; FlipbookBlend smoothly blends adjacent frames. |
| Flipbook Size (`flipbookSize`) | vec2 | (4, 4) | — | Column and row counts of the flipbook atlas; shown when UV Mode is not Default. |
| Camera Sort (`cameraSort`) | bool | false | — | Sorts by distance from the camera to correctly order translucent particles. |
| Frustum Culling (`frustumCull`) | bool | false | — | Frustum culling (not drawn outside screen) |

**Supported blocks (common to Output):** Orient / Color over Life / Alpha over Life / Camera Fade / Flipbook Play / Screen Space Size / Connect Target.

<span id="-详解--blend-mode混合模式"></span>

#### Blend Mode (blend mode)

The basic switch that determines how particle pixels mix with existing images is "light" or "transparent":

| Mode | Formula (Simplified) | Fit |
|---|---|---|
| `Alpha` | `dst×(1-a) + src×a` | General translucency: smoke, dust, texture Map particles |
| `Additive` | `dst + src×a` | Glowing accumulation: fire, light, energy, and sparks; overlapping particles become brighter. |
| `Premultiplied` | `dst×(1-a) + src` | Assets whose color is already multiplied by alpha (some flipbooks). |
| `Opaque` | Direct Overwrite | Opaque particles (physical debris, mesh) |

⚠️ **If an Additive effect becomes solid white or a white ellipse, check the scene camera’s `enableHDR`.** Additive blending accumulates color, and HDR components greater than 1 are clamped to 1 in a non-HDR pipeline. Enable camera HDR and appropriate tone mapping to display glow gradations correctly.

⚠️ **Additive / Premultiplied effects often do not require depth sorting in the workflow described here.** With multiple layers of regular `Alpha` translucency, front/back order matters; use `Camera Sort`.

<span id="️-详解--soft-particle-fade软粒子"></span>

#### Soft Particle Fade

When `softParticleFade > 0`, particles fade smoothly where they intersect existing scene geometry, based on the eye-space depth difference. This removes hard edges where particle quads intersect the floor or walls. The value is the fade-start depth distance in eye-space units; 0 disables it.

⚠️ Requires a **camera depth texture**. Without scene depth, soft particles cannot compare depth and have no effect.

<span id="️-详解--uv-mode--flipbook序列帧动画"></span>

#### Detailed information: UV Mode / Flipbook (Sequence Frame Animation)

Play the cells of an atlas as sequential animation frames to produce flames, explosions, or rolling smoke.

- `Default`: The whole picture is a single frame texture map and does not make a sequence frame.
- `Flipbook`: Divide the atlas according to `flipbookSize` (columns × rows), switching directly to the next frame.
- `FlipbookBlend`: Two frames next to each other **Smooth Mix**, animated with two frames per pixel sample → **Approx. 2 × Sampling costs**.

The **Flipbook Play** Block advances frames, driven by particle age or a custom `texIndex`.

⚠️ **`flipbookSize` must match the atlas’s actual column and row counts**, otherwise frame sampling is misaligned.
**wrap/filter** for aatlas texture to be correct: if the use of `Repeat` + bilinear colours on the edge of the frame, the sequence frame atlas should normally be `Clamp`.

---

<span id="41-output-billboard--朝向相机的面片最常用"></span>

### 4.1 Output Billboard — Face to Camera (most commonly used)

**Role**: Draws particles as Quad, topmap effects (smoke, fire, flash) of a Quad camera.

| Specific Parameters (Caption) | Type | Default | Value | Description |
|---|---|---|---|---|
| Primitive (`primitive`) | enum | `Quad` | Quad / Triangle / Octagon | Shape shape. Quad = quadrilateral (6 vertex); Triangle = triangle (3 vertex); Octagon = octangular (18 vertex, overdraw) |
| Crop Factor (`cropFactor`) | number | 0.146 | 0~0.5 | Eight-sided arctic factor. The bigger the greater the circle. | only Primitive=Octagon |

Adds all public parameters. 📷 Comparison of three Primitive shapes.

---

<span id="42-output-mesh--任意网格"></span>

### 4.2 Output Mesh -- any mesh

**Role**: Draw each particle into a mesh (dart, bullet, fragment, rock).

| Specific Parameters (Caption) | Type | Default | Description |
|---|---|---|---|
| Mesh (`mesh`) | Mesh Resources | — | Mesh per particle |

Add all public parameters (Blend / Alpha Clip / Soft / UV / Sort / Cull).

---

<span id="43-output-composed-particle--拓扑着色合一"></span>

### 4.3 Output Composed Partule - Top Up + Colored

**Role**: Alignment Unity VFXComposedParticleOutput, matching "top shape" with "colour" node. Topology=Quad/Triangle/Octagon Walk Billboard Path = Mesh Walk Mesh Path, Visual equivalents but unified API

| Specific Parameters (Caption) | Type | Default | Value | Description | Visibility |
|---|---|---|---|---|---|
| Topology (`topology`) | enum | `Quad` | Quad / Triangle / Octagon / Mesh | Geometric Top | Always |
| Crop Factor (`cropFactor`) | number | 0.146 | 0~0.5 | An eight-sided rectangle. | Topology = Octagon only |
| Mesh (`mesh`) | Mesh | — | Mesh Resources | Topology=Mesh only |

Plus all public parameters.

---

<span id="44-output-particle-shadergraph--output-mesh-shadergraph--自定义着色"></span>

### 4.4 Output Partique (ShaderGraph) / Output Mesh (ShaderGraph) - Custom Colour

**Role**: Use custom ShaderGraph (`.bps` copy) to take over the surface color of the particles. Quad version is a film and Mesh version is a mesh.

| Specific Parameters (Caption) | Type | Default | Description |
|---|---|---|---|
| Shader Name (`shaderName`) | string | `VFXUnlit` | The name of the shadow used |
| Shader Res (`shaderRes`) | string | "" | Shacher Resource Reference |
| Mesh (`mesh`) | Mesh | — | Mesh Resource (Mesh only) |

Plus public parameters (ShaderGraph The Quad version does not have Alpha Clip / Soft special entry, and the Mesh version does.

---

<span id="45-output-trail--拖尾strip"></span>

### 4.5 Output Trail — Drag

**Role**: Ribbon tails (bullet tails, knife light, energy stream) along the particle track.

| Specific Parameters (Caption) | Type | Default | Value/range | Description |
|---|---|---|---|---|
| Blend Mode (`blendMode`) | enum | `Alpha` | — | Public |
| Strip Capacity (`stripCapacity`) | number | 1 | ≥1, integer | Number of mops that exist at the same time |
| Particles Per Strip (`particlePerStripCount`) | number | 128 | ≥2, integer | Number of particles per tugtail (deciding to drag tailing precision/length) |

> **Output Trail (ShaderGraph)**（`outputParticleStripSGQuad`: Idem + `Shader Name` (Default) `VFXStrip`), drag tails with custom shader.

<span id="-详解--strip-拖尾stripcapacity--particleperstripcount"></span>

#### Detailed. Strip mop tailings (stripCapacity / particlePerStripCount)

Drag tails are not just particles. They're just...**A bunch of particles.**The two volume parameters together determine the " number of bars × per accuracy " to be dragged:

- **`stripCapacity` (Number of tails to be dragged)**: How many separate tails can there be at the same time. One bullet with one tail → takes a few.
- **`particlePerStripCount` (number of nodes per item)**: Each tugtail is bound by how many particles node. **The more node, the longer/ smoother the tail, the higher the visible and bandwidth.** It's the **Ring buffer length**: new node is constantly written and the oldest is covered, and it has the effect of dragging tails to roll head.
- The total particle budget ≈ `stripCapacity × particlePerStripCount`, as with `Capacity` is **Hard ceiling**.

**Drag tail "Cut / Fragmentation / The Whole Suddenly Disappears" most common root = Cross-Generation recall**: Once a slot is recovered, it is distributed to a new one, and the old end is covered by new data before it is rendered.

zirconium **Strip output must be first when multiple Output co-existes** (as the main output); ranking after normal billboard/mesh output results in a geometric error or rendering.

⚠️ **♪ Ring buffer doesn't roll ♪**: If Update does not get dead particles out of the Alive list (or if the head index of the tail is not advanced), ring buffer does not scroll, and the tail of the tail does not "stroke" in place.

💡 There are two ways to adjust trail length: increase `particlePerStripCount` (more segments), or increase segment spacing (faster particle movement or less frequent spawning). First determine whether there are too few segments or they are too densely spaced.

🔗 Related: Strip by Strip Random, Flow UV、OnDie See behaviors like life expectancy. [Block](/vfx-graph/block/) The Strip is relevant to Block.

---

<span id="46-output-line--output-linestrip--线段--折线"></span>

### 4.6 Output Line / Output LineStrip — segment / line

| Context | Role | Specific parameters |
|---|---|---|
| **Output Line** | Draw a line section for each particle (particle position — target deviation) | `Target Offset` (vec3, default (0,0.1,0): offset of the end of the line relative to particles + Blend Mode |
| **Output LineStrip** | Particles are connected to continuous fractures (beam/light/laser/trajectories) in order of generation | Blend Mode Only |

Also, we can add Block: Set Attribute / Camera Fade (+ LineStrip) and support Color/Alpha over Life.

---

<span id="47-output-point--点"></span>

### 4.7 Output Point — point

**Role**: Each particle is painted as 1 pixel dots (point clouds, stars, debug).
**Parameters**: Brad Mode only.

---

<span id="48-output-cube--实体立方体"></span>

### 4.8 Output Cube - Entity Cube

**Role**: Draw particles into 3D physical cubes (non-billboard, 6-side, 36-top procedural).

| Parameters (Caption) | Type | Default | Description |
|---|---|---|---|
| Blend Mode (`blendMode`) | enum | Alpha | blend mode |
| Camera Sort (`cameraSort`) | bool | false | Sort Distance |
| Frustum Culling (`frustumCull`) | bool | false | frustum culling |

---

<span id="49-output-distortion--屏幕扭曲"></span>

### Output Disorder — Screen Distortion

**Role**: The sampling camera is not transparent and does UV deflect, do heat waves / shock waves / explosion refraction.
> The camera must be enabled `opaqueTexture` to sample the scene.

| Specific Parameters (Caption) | Type | Default | Value/range | Description |
|---|---|---|---|---|
| Distortion Strength (`distortionStrength`) | number | 0.05 | 0~1 | Distortion intensity (UV Offset multiplicity factor, actual strength multiplied particle.alpha × Edge mask |
| Mode (`mode`) | enum | `Procedural` | Procedural / NormalMap | Procedural = arctic lens (central out); NormalMap= With albedo RG ♪ When the wire xy ♪ |

Adds public parameters (Blend/UV / Sort / Cull).

---

<span id="410-output-static-mesh--静态网格"></span>

### 4.10 Output Static Mesh — static mesh

**Role**: Renders a single static mesh (no running particle simulation), mesh follows a complete node transform.
**Plus Block.**：Set Static Mesh Attr。

| Parameters (Caption) | Type | Default | Description |
|---|---|---|---|
| Mesh (`mesh`) | Mesh | — | Mash to render |
| Material (`material`) | Material | — | Mathematical (fallback unlit without specifying) |

---

<span id="5-output-event--cpu-端事件回调"></span>

## Output Event — End Event Echo CPU

**Role**: Transfer particle events (death/trigger, etc.) from GPU to CPU, trigger code echoes (e.g., particles fall into the ground, generating props). Trigger Event Block from Update comes in through the follow route.

| Parameters (Caption) | Type | Default | Value/range | Description |
|---|---|---|---|---|
| Event Name (`eventName`) | string | `OnReceived` | — | Retrievals used to distinguish event names |
| Buffer Capacity (`capacity`) | number | 256 | 1~4096, integer | Maximum number of repeat events per frame (GPU→CPU buffer size) |

> See [Code](/vfx-graph/code/).

---

<span id="下一步"></span>

## Next

➡️ [Property elaboration: Block.](/vfx-graph/block/): Detailed behavioral unit parameters in Context.
