---
title: "EngineStatistics"
description: "The engine's Statistics panel is a real-time, visualised performance and resource observation tool. It runs the engine with the most critical performance data. FPS\"Frame Time, all stages.\"DrawCall Geometrics, GPU Memory, Load and Script etc.) continuously appear on screen to:"
slug: "basics/ide/projectsettings/statistics"
---

> Author: Charley

Statics panel of the engine. It's a set.**Real-time, visualized performance and resource observation tool**. It's the most critical performance data when the engine is running. FPS"Frame Time, all stages."DrawCall Geometrics, GPU Memory, Load and Script etc.) continuously appear on screen to:

> **The word "sense card" is replaced by "numbers that can be located, compared and verified."**

It is **First scene of performance debugging**: used to quickly judge the course of bottlenecks, guide optimal decision-making and verify that each change is actually effective.

This will be a full introduction. IDE is the function of every parameter that can be set for the engine Statistics.

<span id="1-统计信息的显示开启关闭"></span>

## 1. Display of Stanistics on/off

<span id="11-统计面板的开启与关闭"></span>

### 1.1 Statistical panel opening and closing

Stanistics panels are usually used for **IDE Development and debugging phase**. Normally, a developer will only have to tick the **"Stapistics"** option in the IDE panel to open the statistical panel, as shown in Figure 1-1.

![](/zh/3.3/basics/ide-projectsettings-statistics-1-1.png) 

(Figures 1-1)

When the Statistics panel is turned on, the currently selected statistical item data will be selected during the running period **Show continuously and refresh in real time**.

In some settings, developer may wish to be in the code, or through DevTools Console **Dynamic control of the display status of the Stanistics panels**. The engine can be called at this time. API。

- **Turn on the statistical panel.**
   After the call `Laya.Stat.show()`, the statistical panel is displayed on the screen and updated to the current configured statistics item.
- **Close the statistical panel**
   After calling `Laya.Stat.hide()`, the statistical panel will stop refreshing and remove it from the screen.

> The updated frequency of the Stanistics panel is **Every frame.** to reflect the performance and resource state of the current frame in real time.

<span id="12-统计项的开启与关闭"></span>

### 1.2 Opening and closing of statistics

If the development needs are not met by the default display of Stanistics, the developer may, in **IDE Statistical Profile Panel for**, customize the statistics that you need to display by ticking or unticking, as shown in figure 1-2.

![](/zh/3.3/basics/ide-projectsettings-statistics-1-2.png) 

(Figures 1-2)

In addition to the IDE panel configuration, the Statistics panel supports accurate control by code. By setting `Laya.Stat.elements`, the develpper specifies the statistical items to be displayed.

The sample code is as follows:

```ts
const { regClass, property } = Laya;

@regClass()
export class Demo extends Laya.Script {
    onEnable(): void {
        Laya.Stat.elements = [
            Laya.StatElement.CT_FPS,
            Laya.StatElement.CT_DrawCall,
            Laya.StatElement.M_GPUMemory
        ];
        // Turn on the statistical panel (parameter x, y coordinates, default 0, 0)
        Laya.Stat.show(5, 5);

        // Close Example:
        // Laya.Stat.hide();
    }
}
```

Configure the statistical panels in a code-based manner, suitable for the following scenarios:

- Show Statuss only at a specific debug stage
- Switch statistics according to active dynamic status
- Using different statistical configurations under different devices or models

<span id="13-统计项的前缀标识"></span>

### 1.3 Prefix identification for statistics

In engines, different statistical types are distinguished by the name prefix of the statistical item, as follows:

Start with `T_`: **Time-class statistics** in **msec**

Start with `M_`: **Memory class statistics** in **MB**

Start with `C_` / `CT_`: **Number or number of statistics**, displaying **Integer (no decimal)**

Although these prefixes are not shown in the IDE Statuss configuration, only for better readability, in the actual use of engines and projects, it is important to note that statistical prefixes exist.



## 2. FPS（CT_FPS）

FPS (Frames Per Second, frame number per second) is used to indicate **Number of rendering frames that can be completed per second during the operation of the current device**, which directly reflects whether the game is running smoothly as a whole.

In most projects FPS are often the first statistical indicators of concern to newcomers and are also **It's the most misleading.**, and therefore in practical analysis there is a need for collaboration **Frame Time** and modules to be read together over time, rather than being recommended as a separate basis for performance judgement.

<span id="21-fps-的意义与应用"></span>

### 2.1 The meaning and application of FPS

FPS First, it's the first signal to determine whether the game is flowing. Generally, 60 FPS is considered to be fully flowing, but less than 20 FPS, the subjective experience of the player is significantly reduced. Second, FPS is the baseline against which performance returns. Under the same scenario, type and path, if the new feature is introduced FPS Declines quickly determine whether there is a backlash.

During the development phase, FPS.00] is often used for rapid self-examination. For example, after adding AI, physical, special effects or reprocessing systems, it is possible to see if FPS declines and to analyse specific performance pressure sources in conjunction with statistical panels. In case of fit-out and performance slotting adjustments, low end machines FPS are low, develpper can determine optimal strategies through statistical panels, including reduced shadow resolution, reduced particle size, reduced texture Map precision or closed part of the treatment.

It is important to emphasize that FPS is a performance result and not a cause. When FPS falls, other key indicators should be linked:

- **Frame Time** (`T_Frame_Time`): Whether to exceed the target threshold (e.g. > 16ms for 60 FPS, > 33ms for 30 FPS).
- **Script Update Time** (`T_ScriptUpdateTime`): Determines whether the logic of the script is too heavy.
- **Shaow and Rendering Costs** (`T_ShadowPass` / `CT_ShadowDrawCall`): Analysis of the shadow calculation of the pressure.
- **Resource occupancy** (`M_AllTexture`/`M_GPUMemory`): Check whether visible or resource occupancy affects performance.

Initial optimization can be done in the following directions: DrawCall priority grouping in case of high height, reduction of the transition of the maternal to the texture map and UI node fragmentation; shadow spending can reduce the projector, resolution or frequency of updates; script logic complexes, split or reduce the frequency of updates, and use caches and object popool optimization.

<span id="22-性能调试总览"></span>

### 2.2 Performance debugging overview

In order to optimize the true guiding performance of the statistical panels, a clear process can be followed: **We'll judge the bottleneck class, then we'll locate the stage, and we'll finally test the optimisation.**.

First, the target frame rate (commonly 60FPS or 30FPS) should be specified and the conditions for recovery fixed, including the type, scenario, perspective and path of the operation. FPS The comparison with Frame Time is only of reference value. FPS Displays the overall result, and the Frame Time is better suited to judge whether the target is met.

This is followed by a rapid diversion, which will determine whether the performance pressure is primarily derived from CPU or from the rendering. The general process is as follows:

- **Script expense**: Check `T_ScriptUpdateTime` / `T_ScriptLateUpdateTime`, if significantly high, the logic of CPU Script is the main bottleneck.
- **2D Rendering Costs**: Observation `T_AllRender2D` and `CT_2DDrawCall`, usually in UI, is complex or highly fragmented.
- **3D Rendering Costs**: View indicators `T_AllRender3D` and `T_ShadowPass`, `T_DepthPass`, `T_3DMainPass_*`, analyze the sources of the resonance pressure.

In locating the causes, it is recommended that the accompanying indicators be used for a combination of judgements.

Time-consuming indicators (`T_`) can be analysed in conjunction with the number or size of indicators (`CT_ / C_`), e.g. `T_3DMainPass_Opaque` when they are high, can be viewed in `CT_OpaqueDrawCall`, `CT_ShaderChange` or `CT_Triangle`.

High resource consumption (%) `M_`) Quantified indicators should also be referred to () `C_`), for example, `M_AllTexture` When high, view `C_AllTexture` and `M_RenderTexture`. For loading or network-related issues, use `T_LoadRequestTime` and `T_LoadResourceTime` compares, distinguishing between slow downloads and slow resolution.

Finally, each optimisation must be validated. Focus on three areas: whether the core indicators are improved (a decline in the target `T_ / CT_`), whether overall performance is enhanced and stabilized (a improvement in FPS and Frame Time), and whether side effects are introduced (acceptability of the drawings, and whether other performance indicators are abnormal, such as a decrease in DrawCall, but the number of triangles is rising sharply or rising dramatically).



<span id="3-module-time模块耗时"></span>

## 3. Module Time (module)

Yes. IDE I don't know.`Module Time` For cluster headings, use for "time-class statistics"`T_`) 'Cultural display. The values in this group are mainly displayed `LayaGL.statAgent.recordTimeData(...)` Write.

**Use Guide**

- **Let's look at the general.**: look first at `FPS` and `T_Frame_Time`, confirm whether a "real card" (FrameTime is obvious > 16ms/33ms).
- **And look for the big guy.**: Comparisons `T_ScriptUpdateTime`, `T_AllRender3D`, `T_AllRender2D`, `T_ShadowPass`, `T_Render_PostProcess`, identify the most occupied modules.
- **And then we'll drill.**: look inside 3D `T_CullMain`、`T_DepthPass`、`T_3DMainPass_*`、`T_3DContext*`• Gradual reduction to a specific stage.

**Debug & Optimised Speed Check**

> Method of use: Maximum/most abnormal item `T_` is first identified and then implemented as the “common cause → priority recommendation” in the table; optimised and returned with the corresponding item `T_Frame_Time` and the corresponding item `T_`.

| Indicators                     | Anomalous signals (Empirical judgement)               | Common causes (from high probability to low probability)                            | Priority for optimization of recommendations (recommendations in order of order)                                 |
| ------------------------ | ---------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `T_Frame_Time`           | Long-term above target (>16ms/33ms) or high volatility | Any module is time-consuming; occasional peaks may be resource creation/ compile/ GC        | Use the other part of this chapter first. `T_` Look for Big Head. Look again. `CT_*/C_*/M_*` Accompanied indicators; prioritizing resource creation and initialization of peaks |
| `T_AllRender3D`          | 3D Total time taken is significantly greater than 2D/ Script          | 3D Main Process Heavy (Main Rendering/ Shaw/ Depth/ Transparency/ MATERIAL Complex)           | Split it first `T_ShadowPass`/ `T_DepthPass`/`T_3DMainPass_*`; then use `CT_*DrawCall`/ `CT_ShaderChange`/ `CT_Triangle` for root causes |
| `T_DepthPass`            | Visible increase after treatment/deep          | Deepth/DepthNormals Extra drawing; too many participants               | Quality/quantity of effect of reducing depth of dependence; reduction of target participants; checking whether to open unnecessarily DepthNormals |
| `T_ShadowPass`           | It's going up a lot after the shadow.                   | Shanow resolution, cascades, projectors, update frequency            | Priority for projecting shadow objects; lower shadow resolution/ cascades; lower shadow update frequency; switch shadowow or change to baking if necessary |
| `T_3DMainPass`           | The main rendering stage is very high.                     | Opaque/transparent drawing heavy, complex, lighting complex                   | First look `T_3DMainPass_Opaque/Trans` assessed; then down DrawCall/ ShaderChange/trigon; less transparent mapping |
| `T_3DContextPre`         | The "preparation stage" is very high                     | Shader first compile, frequent define/state change, UBO/ resource update frequently | Preheat Shader; reduced dynamic changes in material/ macro definition; reduced frequency of creation/destruction of resources; reduced UBO upload (see `CT_UBO*`) |
| `T_3DContextRender`      | High "programming phase"                     | DrawCall Multiple, triangled, transparent drawings, state switching.           | First down `CT_DrawCall/CT_3DDrawCall`; then down `CT_Triangle`; then down `CT_ShaderChange`; reduced full screen transparency/particle |
| `T_3DMainPass_Opaque`    | Opaque takes the highest percentage of time                 | Opaque objects, material shredding, lighting complex                          | Joint/ instantia/static merge; reduction of categories of material; optimization of lighting and shadow participation; LOD/ cropping |
| `T_3DMainPass_Trans`     | Transparency takes an extraordinary amount of time.                     | Transparent object/particle size, sorting and drawing heavily                       | Reduction of transparent quantities and areas of coverage; consolidation of special effects; avoidance of large-scale translucency overlaps to the extent possible; and prioritization of particles |
| `T_3DBatchTime`          | The full batch takes time but... DrawCall It's not obvious.     | The scene is extremely diverse, coupled strategies are not matched and dynamic changes are frequent              | Let's make sure the package's in. DrawCall Gains; reduced participation/change of strategy when no gains are made; reduced frequency of dynamic changes |
| `T_CullMain`             | The scene rises as soon as there's more.                 | 3D node / renderer is large and the cost of crop/ cut-off increases                 | Decrease the number of objects on the same screen; enable/optimize the cropping strategy; minimize the number of objects that are invisible but still participating in the list |
| `T_CullShadow`           | It's expensive when it's turned on.               | Projecting shadow objects too many cascades/ light source               | Reduction of projectors; reduction of shadow range; reduction of cascades/ light source; improvement of filter conditions  |
| `T_Render_PostProcess`   | It's a marked increase after treatment.                 | Reprocessing chain too long/effect heavy/resolution high                            | Close or reduce heavy effect; reduce reprocessing resolution; reduce the number of super-effects         |
| `T_AllRender2D`          | UI 2D has risen significantly in the scene.               | UI node shredded, mask/filter re-created frequently                        | See first `CT_2DDrawCall`; decrease mask/ filter; virtualize list; reduce per frame layout/text reconstruction |
| `T_2DPass`               | More Pass Time Up                     | Mass High Number, Off Screen/Reprocessing                              | Reduce Pass; Merge Effect; Reduce Disconnected Resolution RT                      |
| `T_2DContextPre`         | 2D High preparatory stage                      | 2D element preparation/data upload weight                                  | Reduction of dynamic change; cache/re-use; reduction of geometric reconstruction                        |
| `T_2DContextRender`      | 2D High Drawing Stage                      | DrawCall Multiple, transparent stacks, drawings.                           | Lower `CT_2DDrawCall`; merge atlas; decrease hierarchy with transparent overlay               |
| `T_ScriptUpdateTime`     | Script per frame takes time                     | Logical, extensive, frequently allocated/GC, too many incidents                   | Give priority to reducing each frame distribution; split heavy logic/downtime; cache search results; object pool; reduce full access |
| `T_ScriptLateUpdateTime` | LateUpdate Very high                    | Follow/ interpolation/ reprocessing logic weight associated with animated/bones                 | Same as `T_ScriptUpdateTime`; check for logic to move to low frequency updates or event-driven |

### 3.1 Frame Time（T_Frame_Time）

Indicates the approximation value of **Single frame time (ms)**, which is internally calculated in \\(1000/FPS\.

Frame Time directly quantifies smoothness and stutter in milliseconds, allowing you to determine whether the target frame rate is met (for example, 60 FPS ≈ 16.6 ms and 30 FPS ≈ 33.3 ms). During optimization, Frame Time is also a direct measure of improvements.

**Typical uses:**

- **Move Port Stable**: The target of 30 FPS needs to be as stable as possible in ~33ms; the occasional tip-up summit brings a clear loss of frame.
- **Function regression validation**: The increase in the flame Time after the new system indicates a higher overall cost; further look at the script or the rewrite.

### 3.2 All Render 3D（T_AllRender3D）

Indicates **All 3D scenes in this frame are submitted to render (ms) time-consuming**. It counts the sum of the `renderSubmit()` call time taken for all `Scene3D` during the stage.

In the project, this indicator is most frequently used to answer two questions:

- **"Is Caden mainly from 3D?"**: Compared with `T_AllRender2D`, `T_ScriptUpdateTime`, it is usually possible to quickly judge the bottlenecks.
- **"Is a 3D scene/camera expensive?"**: When you switch the scene, turn off/off the special effects or post-processing, the value changes immediately.

**Typical uses:**

This often rises significantly when big scenes, complex materials, intensive lights, shadowows are turned on and there is too much transparency.

### 3.3 Depth Pass（T_DepthPass）

Expressing **Total time (ms) for depth-related Pass**, including:

- Generate Dept Texture
- Generates DepthNormals TextureDepthNormals

In the project, this is often used to determine whether depth pre-treatment is worth it: when you open depth texture (e.g. reprocessing needs Deepth/DepthNormals), Deepth Pass will draw additional (or multiple) scene objects, and the cost will be directly reflected here.

**Typical uses:**

- **Use reprocessing depth**Depth Pass is usually essential (deep view, fog effect, screen space special effects, etc.).
- When **There's a lot of objects.**, Deepth Pass may be a significant expense; you need to consider reducing the number of participants or the quality of the associated effects.

### 3.4 Shadow Pass（T_ShadowPass）

Indicates **total time (ms) for the duration phase of the shadow texture map** that the statistical range is the entire phase of the " Shaow texture Map " in the main rendering process.

In the project, the item is used to measure the " total cost of the shadow system ". Shadow texture map often requires extra mapping of the object of the project (and possibly repeated by cascade/ light source type) and is therefore one of the most common performance hotspots at the moving end.

**Typical uses:**

- **Open real-time shadow after FPS Clear drop.**: Priority is given to `T_ShadowPass` and `CT_ShadowDrawCall`.
- **Shadow Too High Quality**: Shaow resolution, number of cascades, frequency of updates, etc. will significantly influence this value.

### 3.5 3D Main Pass（T_3DMainPass）

Indicates **3D Main rendering Pass total time (ms)**, which typically includes such main processes as opaque drawing, skybox/environment drawing, transparent drawing, etc.

When further splitting is required, the following two sub-items (3.8, 3.9) can be matched by a non-transparent and transparent ratio.

In the project, this indicator is often used to determine whether "the main rendering is the maximum cost". If `T_3DMainPass` is very high, and `T_ShadowPass`, `T_DepthPass` is not high, the main costs usually indicate that they occur at the true stage of home mapping (material complexity, lighting complex, transparent drawing, etc.).

### 3.6 3D Context Pre（T_3DContextPre）

means **3D time-consuming "pre-painting phase" in context (ms)**. Usually includes:

- Context Level Shader Definine Merge and Prepare
- RenderElement Pre-update (e. g. preparatory/ Shader ready, necessary compile and state readiness)
- Preparation and trigger before uploading Uniform/ Buffer

**Typical uses:**

- **"DrawCall Not high, but still card."**: Possible cards are in the preparatory stage (e.g. frequent shadower phase, frequent UBO update, frequent state changes).
- **"First frame/toggle material timecuffs"**: Could be the first time the Shader has been prepared for the peaks.

### 3.7 3D Context Render（T_3DContextRender）

Indicates **3D The time-consuming "actual drawing phase" in context (ms)**. It counts the time of the RenderElement execution of the `_render(...)` process, usually closer to the cost of GPU submission/programming associated with CPU.

In the project, if the `T_3DContextRender` is significantly higher than `T_3DContextPre`, it often means that the real drawing submission is heavier (e.g. large number of drawings, state switch, high number of triangles, transparent drawing, etc.).

### 3.8 3D Main Pass Opaque（T_3DMainPass_Opaque）

Express **3D Main Rendering Opaque Queues in Pass takes time to draw (ms)**.

**Typical uses:** Opaque drawings are usually the largest; they may increase significantly when large numbers of static objects, complex materials and intensive lights are turned on.

### 3.9 3D Main Pass Trans（T_3DMainPass_Trans）

Express **3D Main Rendering Transparency Queues in Pass takes time to draw (ms)**.

**Typical uses:**Transparency queues are often accompanied by sequencing, mixing and drawing, which can easily lead to an increase in frame consumption; when the number/area of transparent objects is large, they need to be focused.

### 3.10 3D Batch Time（T_3DBatchTime）

indicates **3D Combined (Batch) phase time-consuming (ms)**. Before the translucent render queue rendering, the engine tries to combine the examples/ques, recording the cost of CPU at this step.

**Typical uses:** When dynamic/examples combinations are opened and there are a large number of objects on the scene, they are used to observe whether the batch itself becomes a bottleneck.

### 3.11 Cull Main（T_CullMain）

This means **The main camera looks at the cone and the time (and associated removal logic) (ms)** the cost of the phase in which the frame is screened from the renderer list.

Typical use: The cost of cropping may be significant when the scene is very large; it can be optimized by combining means such as BVH/occlusion collating.

### 3.12 Cull Shadow（T_CullShadow）

represents **Shaw rendering phase cropping time (ms)**, i.e. the cost of selecting the object pool from the render list (including cascades/ spotlights etc.) that need to project the shadow.

**Typical uses:** Shadow opened and, in addition to Shadow Pass itself, Shadow Cull may be an additional source of expenditure.

### 3.13 Render PostProcess（T_Render_PostProcess）

Organisation **Time-consuming (ms) for reprocessing (PostProcess)**. When the camera is enabled and the effect chain is not empty, the time-consuming phase of the reprocessing command execution is counted.

**Typical uses:** Whether the positioning reprocessing chain is the primary factor in the consumption of the frame (the usual cost is higher such as Bloom/SSR/SSAO).

### 3.14 All Render 2D（T_AllRender2D）

This means **All 2D scenes in this frame are time-consuming (ms)**, the whole amount of time spent on stage rendering `_render2d()`.

**Typical uses:** When UI/2D special effects are intense, the use is to determine whether 2D is the main time-consuming source.

### 3.15 2D Pass（T_2DPass）

Indicates **2D Pass Manager Implementation Time (ms)**, which is the overall phase of 2D PassManager `apply(...)`.

**Typical uses:** When 2D exists with more than Pass (e. g. off screen, reprocessing, mask, etc.), it can be used to assess the costs of Pass management and switching.

### 3.16 2D Context Pre（T_2DContextPre）

indicates **2D Time-consuming "pre-painting phase" in the context (ms)**. Commonly contains:

- RenderElement2D It's... `_prepare(...)`
- Uniform/ Buffer etc. upload trigger

### 3.17 2D Context Render（T_2DContextRender）

Organisation **2D time-consuming to render context "actual drawing stage" (ms)**The statistics are... RenderElement2D It's... `_render(...)` Phase time.

### 3.18 Script Update Time（T_ScriptUpdateTime）

Indicates **Total time (ms) for all component scripts `onUpdate()`**. It counts the time taken to implement the Script update within `ComponentDriver.callUpdate()`.

**Typical uses:** Determines whether CPU is consumed mainly in the script logic (AI, path search, numerical calculation, state machine, etc.).

### 3.19 Script Late Update Time（T_ScriptLateUpdateTime）

Indicates **Total time (ms) for all component scripts `onLateUpdate()`**. It counts the time taken to implement the Script LateUpdate in `ComponentDriver.callLateUpdate()`.

**Typical uses:**Judgement LateUpdate Whether heavy logic exists (e. g. following/ interpolation, delayed refreshing, bone/IK Drivers etc.)



<span id="4-draw-call绘制调用"></span>

## 4. Draw Call（ draw call ）

Yes. IDE Medium `Draw Call` Group title to use for "Draw Call Number per Frame (`CT_`"As a group, we'll show it."`CT_` Type is usually shown on a 1-second window average.

**Use Guide**

- DrawCall It can be understood as "Render submission times." The more frequent the number, the higher the cost of rendering tissue versus state switching on the side of CPU.
- Many projects are optimized by **First. DrawCall Down.** (package/ reduction of the material switch with texture) and by looking at triangles and pixel pressure.
- When judging whether the difference is unusual DrawCall, it is suggested to look at the same time: `CT_ShaderChange` (Shader switch) and `CT_Triangle` (trigonal number).

**Debug & Optimised Speed Check**

| Indicators                     | Anomalous signal.                     | Common causes                                   | Prioritization of recommendations (in order of priority)                                   | How to Verify                                                     |
| ------------------------ | ---------------------------- | ------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `CT_DrawCall`            | It's all very high and linear as the scene unfolds. | Object/ material fracturing; batch invalid; frequent switching texture Map / material | Harmonize atlas with maternal / instantial / decrease UI Fragment and hierarchy | Observe `CT_DrawCall` decline, and at the same time `T_3DContextRender`/ `T_AllRender2D` decline |
| `CT_2DDrawCall`          | UI It's a very high scene.                  | UI none shredded, mask/ filtered, atlas not harmonized       | UI Atlas → Reduction mask/ filter virtualization list → Reduction of dynamic text/ layout re-establishment | `CT_2DDrawCall` Falling and `T_AllRender2D` Falling                  |
| `CT_3DDrawCall`          | 3D. High scene.                  | Mesh / material fragmentation, lighting / shadow breaking             | Combined/ instantia/static merge → Lower categories of material → Merge small objects             | `CT_3DDrawCall` Decline and `T_AllRender3D`/ `T_3DContextRender` Decline |
| `CT_OpaqueDrawCall`      | Opaque batch heights                 | Opaque objects, polymatials                       | Static merge/ instantiate; reduced changes                            | `CT_OpaqueDrawCall` Decline, `T_3DMainPass_Opaque` Decline         |
| `CT_TransDrawCall`       | Transparent batch height                   | Particle/Transparent                  | Reduction of transparent quantities and areas of coverage; consolidation of special effects; lack of transparency           | `CT_TransDrawCall` And it's going down at the same time as `T_3DMainPass_Trans`          |
| `CT_ShadowDrawCall`      | Shadow Batch High                   | Projecting shadow object multiplicity, cascades/ light source    | Reduction of projectors; reduction of shadow resolution/ cascade/renewal frequency                   | `CT_ShadowDrawCall` and `T_ShadowPass` Decline                   |
| `CT_DepthCastDrawCall`   | Depth Batch High                   | Deepth/DepthNormals Too many participants            | Enable depth only when necessary; reduce participants                             | `CT_DepthCastDrawCall` and `T_DepthPass` Decline                 |
| `CT_Instancing_DrawCall` | The value is 0, but expected instantiate        | Instantia / matery not satisfied/ data not matched         | Confirms the same state of material and rendering; replaces repeat objects with instantial                 | `CT_Instancing_DrawCall` Up and `CT_DrawCall` Down           |
| `CT_IndirectDrawCall`    | The value rose suddenly.                   | Using Direct Draw (WebGPU)             | Normal; if abnormally high, check whether indirect orders are repeated           | Link with `CT_DrawCall`, `T_3DContextRender` to determine whether there are benefits   |

### 4.1 Opaque DrawCall（CT_OpaqueDrawCall）

means **Number of untransparent render queues DrawCall** (number of Rendering Elements).

**Typical uses:**

- **Opaque usually takes the head of a 3D drawing**. When the value is high, the common reason is: the object is too broken, there is too many material and batch consolidation is not working well.
- Joint interpretation with `T_3DMainPass_Opaque`:  
  - DrawCall High + time-consuming: Mostly "too many submissions" or "too frequent state switching".  
  - DrawCall Not high + time-consuming: Most are "separated" (shader complex, triangle complex, lighting complex, etc.).

### 4.2 Trans DrawCall（CT_TransDrawCall）

means **Number of DrawCall transparent render queues** (number of Rendering Elements).

**Typical uses:**

- Transparent audiences often need to be sorted and mixed, **It's harder to get together.** and are more likely to be "transparent than card".
- When transparency is high DrawCall, the common counterpart is: too many particles/special effects, UI transparent hirarchy too complex, semi-transparent matricial shatter.

### 4.3 Depth Cast DrawCall（CT_DepthCastDrawCall）

Organisation **Number of DrawCall in Deepth/DepthNormals Pass**(Draw call count to generate depth-relevant depth related texture map).

**Typical uses:**

- The value rise usually means: **There's a lot of objects involved in depth pre-reforming.**. When you enable the reprocess or effect of relying on depth, you need to focus on whether it "paints the whole scene again."
- If `T_DepthPass` At the same time, the rise indicates that Deepth Pass has become a visible cost; consideration could be given to reducing the number of participants, the depth of demand or the quality of impact.

### 4.4 Shadow DrawCall（CT_ShadowDrawCall）

This represents **Shadow texture map rendering DrawCall Number** (draw call count for projecting shadow objects).

**Typical uses:**

- Shaw DrawCall height usually means that **Too many objects are projecting.**, or that shadow cascade/more light source leads to repeated drawings.
- If mobile end performance is strained, the shadow associated DrawCall is usually the first indicator to be pressured (reduce projectors, reduce shadow resolution/update frequency).

### 4.5 2D DrawCall（CT_2DDrawCall）

Indicate **Number of 2D rendering context submissions DrawCall** (based on 2D RenderElement).

**Typical uses:**

- 2D DrawCall High is usually derived from: UI node shatter, mask (mask)/ filters, frequent change of text/ atlas frequent changes, etc.
- When you find a rise in `T_AllRender2D`, give priority to this value, and you can often quickly judge whether it is caused by a "too many submissions".

### 4.6 3D DrawCall（CT_3DDrawCall）

Indicates **Number of 3D rendering context submissions DrawCall** (based on 3D RenderElement).

**Typical uses:**

- In contrast to `CT_2DDrawCall`, a quick judgement can be made that the pressure of DrawCall comes mainly from 2D or 3D.
- When you do 3D combinations, instantiate, LOD changes in 3D DrawCall are the most direct manifestation of the proceeds.

### 4.7 DrawCall（CT_DrawCall）

is indicated **Number of total DrawCall**. This value is usually derived from the count of the bottom rendering device (including 2D, 3D) at each time the draw command is executed.

**Typical uses:**It is the final summary of the total number of submissions. `CT_DrawCall` as one of the first target indicators (in particular: CPU When the side is bottled.

### 4.8 Indirect DrawCall（CT_IndirectDrawCall）

Indicate **Number of calls for Direct Draw** (e.g. WebGPU `drawIndirect/drawIndexedIndirect`).

Note: Indirect Draw is not usually generated under the WebGL path; if the current operating environment is not supported/not used, it may be 0.

### 4.9 Instancing DrawCall（CT_Instancing_DrawCall）

Express **Number of Instandate drawings DrawCall**.

**Typical uses:**

- This is used to determine whether "instantiatate is actually working." For example, a grass sea/tree/ bullet hole/ repeat object, which would normally be significantly reduced if the instantiate were to take effect DrawCall.
- See jointly with `CT_DrawCall`: When `CT_Instancing_DrawCall` rises, but `CT_DrawCall` falls or remains stable, usually means that the instantie is playing a role.



<span id="5-gpu-buffer-resourcememorygpu-缓冲资源内存"></span>

## 5. GPU Buffer Resource/Memory（GPU buffer resources/RAM)

The group contains resources of the Buffer class **Memory (`M_`, units MB)** and **Number `C_`**. The statistics are usually cumulatively updated when Buffer is created, expanded, and destroyed.

**Use Guide**

- This set of indicators is used mainly to answer two questions: **"GPU Is Buffer too much/is it leaking?"** and **"Is the Buffer visible abnormally rising?"**  
- It is very useful practice to compare these values before and after the key scene switching (entry into combat/exit/loading large maps/opening shut-down UI) and to see whether "not drop" (spill/unrelease) or "surge" (unjustified resource allocation).

### 5.1 GPU Buffer Memory（M_GPUBuffer）

Indicates **Sum of all GPU Buffer memory MB**. Buffer includes top buffers, index buffers, Uniform/UBO, etc.

**Typical uses:** For monitoring "How much space is geometric/Uniform data in GPU." When the value continues to rise and does not fall, it often means that there are problems of resource non-release, dynamic mesh/particle buffers growing.

### 5.2 GPU Buffer Count（C_GPUBuffer）

Indicate **GPU Number of Buffer objects** (create +1, destroy -1).

**Typical uses:** is used to check whether "Buffer objects are increasing. If the number does not decrease after a change of scene or closure of a system, the resource life cycle is usually checked for reference.

### 5.3 Vertex Buffer Memory（M_VertexBuffer）

Express **Vertex Buffer 'morry user (MB)**.

**Typical uses:**The top buffer corresponds directly to the mesh/particle/2D to generate the mesh top data; when you do "reduce mesh breakdowns, reduce the number of particles, reduce the number of particles" UI This is usually declining when it comes to dynamic reconstruction.

### 5.4 Vertex Buffer Count（C_VertexBuffer）

Express **Number of vertex buffer objects**.

**Typical uses:** The data at the top are used to determine whether the data are either excessively divided (substantially small VB) or unreleased; excessive quantities may also result in management and uploading costs.

### 5.5 Index Buffer Memory（M_IndexBuffer）

Express **Index buffer memory user(MB)**.

**Typical uses:**The index buffer is related to the mesh topup; if you find it high, it usually means that there is a large amount of mesh or particle system using larger index data.

### 5.6 Index Buffer Count（C_IndexBuffer）

Express **Number of index buffer objects**.

**Typical uses:**and `C_VertexBuffer` Similarly, index data are used to check whether they have been over-several or unreleased.

### 5.7 UBO Buffer Memory（M_UBOBuffer）

Express **Uniform Buffer（UBO♪ Memory Usage ♪MB）**.

**Typical uses:** UBO is often used for uniform data blocks such as material / camera / scenario parameters. This is too large to mean that the distribution strategy UBO is unreasonable or has a large number of dynamics UBO.

### 5.8 UBO Buffer Count（C_UBOBuffer）

Express **Number of Uniform Buffer objectsUBO**.

**Typical uses:**When the number is abnormally high, it usually means that each object/ object is generating independence UBO, which may require a consolidation/sharing strategy.

### 5.9 Device Buffer Memory（M_DeviceBuffer）

Express **Device Buffer (WebGPU DeviceBuffer/StorageBuffer ♪ Memory Usage(MB）**.

> It is usually more common under the WebGPU path; it may be 0 under the WebGL path or only in some extensions.

Whether the resource occupancy is reasonable for the purpose of observing "relevant data structures such as StorageBuffer/Compute" under the WebGPU path.

### 5.10 Device Buffer Count（C_DeviceBuffer）

Express **Number of objects on device side Buffer**.

**Typical uses:** Co-operation `M_DeviceBuffer` is used together to check if the buffer object leaks or creates too much.



<span id="6-gpu-texture-resourcememorygpu-纹理资源内存"></span>

<span id="6-gpu-texture-resourcememorygpu-textture-resourcesmics"></span>

## 6. GPU Texture Resource/Memory（GPU Texture Resources/Mics)

This group contains Texture class resources **Memory (`M_`, units MB)** and **Number `C_`**. Statistics in texture/RenderTexture Create, update and cumulatively update the visible estimates at destruction.

**Use Guide**

- The texture with the render texture (RenderTexture) is usually one of the sources of the most easy "explosive presence" on the moving end.  
- When **Carton, bouquet, black screen, WebGL Loss of context (context lost) or severe heat** appears, priority is given to this set of indicators, in particular `M_GPUMemory`, `M_AllTexture`, `M_RenderTexture`.

**Debug & Optimised Speed Check**

| Indicators                        | Anomalous signal.                       | Common causes                                    | Prioritization of recommendations (in order of priority)                                   | How to Verify                                        |
| --------------------------- | ------------------------------ | ------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------- |
| `M_AllTexture`              | Total texture, high or incisive. | Texture Map resolution too large/ too many; atlas fragmentation; unreleased | Preference compression/down resolution → Reduction of permanent presence tab → Check resource release and cache policy    | The value returns after the staggering/closing system; loading peaks are down       |
| `M_RenderTexture`           | RT It's very visible.                    | Reprocessing/disconnection RT Too many, too high resolution, RT not recovered  | Reduce RT Resolution (especially reprocessing) → Reduction Effect Chain/Pass → Check RT Pooling/Recovery | `M_RenderTexture` And it's going down at the same time as `C_RenderTexture` |
| `C_AllTexture`              | Numbers keep rising.                   | Repeat creation/reloading, cache out of control, reference to unreleased     | Check resource life cycle and references; avoid duplication of loading; rationalize grouping and release         | The scene is switched back to a stable value.                        |
| `M_Texture2D`/`C_Texture2D` | UI/ texture map class indicators are unusually high            | UI atlas excess/excess; multilingual/skin resources resident       | Merge atlas/ load as required; lower texture map dimensions; and subcontract                  | Target is down and UI Rendering performance is improved                      |
| `M_TextureCube`             | Cube Aberrations                 | Sky Box/ Reflection probe resolution                   | Lower cube resolution; reduce number of probes; enable by scenario                   | It's a drop in visuals and it's not so bad.                        |
| `M_Texture2DArray`          | Array texture Visible               | Too many layers/ too many resolutions                         | Control layer numbers and resolution; creating as required                                   | Visible drop and functional.                              |

### 6.1 All Texture Memory（M_AllTexture）

Express **Total visible occupancy sum of all textures (including normal textures and RenderTexture) MB**.

**Typical uses:** It is the most visual " texture summary ". When you suspect that the texture Map is too large, that the texture Map is too overloaded or that RT is overused, you will see whether it is beyond the acceptable range of the target type.

### 6.2 All Texture Count（C_AllTexture）

Express **Number of all texture objects**.

**Typical uses:** Checks whether the texture is "more and more used." If the number does not fall after the intimacy, there is usually an unreleased texture resource or an inappropriate cache strategy.

### 6.3 Texture2D Memory（M_Texture2D）

Express **2D texture visible occupancy MB**.

The vast majority of artist texture map, UI atlas in Project **Typical uses:** belong to Texture2D. When this is too high, the most common treatment is compressed texture, reduced resolution, reduced resident texim map, and a split-loading strategy.

### 6.4 Texture2D Count（C_Texture2D）

Express **Number of 2D texture objects**.

**Typical uses:**The excessive number of Texture2D usually means: atlas fragmentation, reloading, or resources are not released.

### 6.5 TextureCube Memory（M_TextureCube）

Express **Cube texture visible occupancy MB**.

**Typical uses:** Used often in skycases, reflection probes, etc. Cube resolution easily leads to a sharp rise in memory (6-face) and requires special care at the moving end.

### 6.6 TextureCube Count（C_TextureCube）

Express **Number of Cube Texture Objects**.

**Typical uses:** is used to check whether the reflection probe/sky box resources are created again or not released.

### 6.7 Texture3D Memory（M_Texture3D）

Express **3D texture visible occupancy MB**.

**Typical uses:**3D texture frequently used for volume data, some advanced effects or GPU Calculates the data. If the item does not use the function but the value is not 0, it is recommended that it be checked for misuse or non-recovering of resources.

### 6.8 Texture3D Count（C_Texture3D）

Express **Number of 3D texture objects**.

**Typical uses:** is used to determine whether 3D texture is created frequently (which may bring visible and creation costs).

### 6.9 Texture2DArray Memory（M_Texture2DArray）

Express **2DArray texture visible occupancy MB**.

**Typical use:** Texture2DArray is commonly used for batched texture sampling and instanced rendering. A high value may indicate too many array layers or excessive resolution.

### 6.10 Texture2DArray Count（C_Texture2DArray）

Express **Number of 2DArray objects**.

**Typical use:** Check whether Texture2DArray resources are being created repeatedly or not released.

### 6.11 RenderTexture Memory（M_RenderTexture）

Express **Persistence of all RenderTexture MB**.

**Typical uses:** RenderTexture They are often used for reprocessing, off-screen rendering, UI special effects, reflective, etc. They are often high resolution, high quantity and bandwidth costs, and high incidence of performance problems.

### 6.12 RenderTexture Count（C_RenderTexture）

Express **RenderTexture Number of objects**.

**Typical uses:**When the number is too high, the common reason is: multi-camera/multi-reprocessing chain/frequent temporary creation RT Not recovered. RT Pooling and life-cycle management.

---

<span id="7-gpu-miscgpu-其他统计"></span>

## 7. GPU Misc (GPU Other statistics)

**Use Guide**

This group is more "Render Details." When you already know that it's slow (e.g. `T_AllRender3D` high), they help you further judge whether it's "slow in the number of submissions, Shader switching, geometry, or data uploading."

**Debug & Optimised Speed Check**

| Indicators                                                 | Anomalous signal.           | Common causes                                 | Prioritization of recommendations (in order of priority)                       | How to Verify                                          |
| ---------------------------------------------------- | ------------------ | ---------------------------------------- | ------------------------------------------------ | ------------------------------------------------- |
| `M_GPUMemory`                                        | It's always high or it's not coming back.   | Texture /RT/ Buffer overoccupancy or leak            | Prefer Texture Map and Down RT → Check Resource Release → Reuse and Poolation  | Scene switch/dismantling of systems Falls; peaks fall                 |
| `CT_ShaderChange`                                    | Frequent Switching           | Mathematical / Shader is crushed; many different screens | Unified material and Shader variants; reduced categories of material; merging small objects | `CT_ShaderChange` Falling and `T_3DContextRender` Falling |
| `CT_Triangle`                                        | The triangle is very high.       | Model size, LOD Missing, particles mesh too much       | LOD/ Simple model; reduction of the same screen high model; reduction of particles mesh             | `CT_Triangle` Falling and acceptable.                    |
| `CT_BufferUploadCount`                               | High number of uploads         | Dynamic VB/ IB/ UBO Update frequently                  | Reduces each frame update; merges batch updates; caches with object pool         | It's a drop in numbers and a drop in frame consumption.                            |
| `CT_GeometryBufferUploadCount`                       | Geometric Uplifting         | Dynamic mesh/text/particle reconstruction                   | Cache geometry, reduce the frequency of reconstruction, reduce dynamic text updates         | Decline in number and 2D/3D over time                     |
| `CT_UBOBufferUploadCount`/`CT_UBOBufferUploadMemory` | UBO Number or quantity of uploads | Significant changes in the parameters of material/object                | Reduce unnecessary parameter changes; share batch parameters; merge update       | The upload indicator is down and `T_3DContextPre`/ `Render`     |

### 7.1 GPU Memory（M_GPUMemory）

represents **GPU Total Side Memory Estimation (C) MB）**. The cumulative update is usually synchronized with the memory changes of Buffer and Texture.

**Typical uses:**This is one of the most recommended indicators of long-term concern. Over-scanning can lead to the loading of vibrations, rendering of instability and even collapse (especially of the mobile end). If you see that it continues to rise and does not fall after certain operations, priority is given to screening the release of resources and the release of resources. RT Pool.

### 7.2 Shader Change（CT_ShaderChange）

means **Shader Programme Switches** (on a 1-second window average). It increases when rendering is frequent `useProgram`.

**Typical uses:**

- Shader has a high number of switchings, which usually means that the massial/Shader is too fragmented, resulting in GPU state switchings.
- Commonly: A large number of small objects with different screens, UI There are many different scenes that are mixed with different shades, special effects of the matrinal variety.

### 7.3 Triangle（CT_Triangle）

is indicated **Number of triangles** (average per frame/sec window, depending on the statistical window display strategy).

**Typical uses:**

- The number of triangles directly reflects the "geometric complexity" and is one of the core indicators for determining the apex to handle stress.
- Used frequently: to assess whether the number of pages of the model is exceeded, whether it is necessary LOD, whether it is required in a simple template or in a combination.

### 7.4 Buffer Upload Count（CT_BufferUploadCount）

Indicates **BufferSubData Uploads** (e.g. the number of data updates in WebGL for buffer).

**Typical uses:**

- The value is high. CPU->GPU Data are frequently updated and easily generated CPU Cost with bandwidth pressure.
- Common sources: particle system VB written per frame, dynamic text/ graphics frequently reconstructed, dynamic mesh/skin data frequently updated, etc.

### 7.5 Geometry Buffer Upload Count（CT_GeometryBufferUploadCount）

Express **Geometry Buffer (VB/ IB) uploads**.

**Typical uses:** Focus more on "geometric data uploading." When you see that DrawCall is not high, but still Caden, if it is high, it often means that "the upload is slowing you down" and that there is a need to reduce or convert each frame to a cache/volume update.

### 7.6 UBO Buffer Upload Count（CT_UBOBufferUploadCount）

Express **UBO Uploads**.

### 7.7 UBO Buffer Upload Memory（CT_UBOBufferUploadMemory）

Indicates **UBO Amount of data uploaded MB** (statistically uploaded size cumulative).

**Typical uses:**

- Both are used to measure whether "Uniform data updates are excessive." When objects are large and the parameters of the matrix are substantially modified, the number of uploads and the number of uploads UBO will increase significantly.
- Common optimisation: Reduces unnecessary changes in each frame parameter, merges the same matrix parameters, shares as many times as possible, uploads per-object data using instantial.

---

<span id="8-other-game-counttime其他对象数量耗时"></span>

## 8. Other Game Count/Time (number of other objects/time-consuming)

**Use Guide**

- This group is used to answer the question "How large the scene is, how many objects are, whether the animation/skeletal/particle update is heavier".  
- When you do not know where to start optimizing, see if the number of objects is abnormal (`C_Sprite2DCount/C_Sprite3DCount/C_BaseRenderCount`) and whether the update takes time to be abnormal (`T_AnimatorUpdate/T_SkinBoneUpdate/T_ShurikenUpdate`).

### 8.1 Sprite2D Count（C_Sprite2DCount）

is indicated in **Number of 2D node (Node/Sprite) in active hierarchy**. Node activates entry into the hierarchy +1, exit -1.

**Typical uses:**

- 2D node is too high, usually meaning that the UI structure is complex or fragmented, which results in: a combination of excursions/ layouts/ events/ script/ rendering.
- Common scenes: The list is not virtualized, complex HUD permanent, dynamic node is not recycled, etc.

### 8.2 Sprite3D Count（C_Sprite3DCount）

Express **Number of 3D node (Sprite3D) in active hierarchy**.

The high number of 3D nodes **Typical uses:** usually means that the size of the scene will increase the costs of cropping and rendering tissue; together with `T_CullMain`, it is possible to determine whether the "cut phase" is expensive.

### 8.3 BaseRender Count（C_BaseRenderCount）

Indicate **Number of all Reder (BaseRender derivatives)**, e.g. MeshRenderer, SkinnedMeshRenderer, ParticleRenderer, etc.

**Typical uses:**The number of renderers determines "the size of the object that needs to be regulated by the rewrite system." When the value is high, it usually means that there are a lot of rewrite objects. DrawCall The pressure will increase. / Crop/update.

### 8.4 MeshRender Count（C_MeshRenderCount）

Express **MeshRenderer Number**.

**Typical uses:** is used to determine whether there are too many ordinary mesh renderer quantities. If there are large numbers, it is recommended to check whether static objects can be merged, whether instantie can be used, whether there is a LOD/cut strategy.

### 8.5 SkinnedMeshRender Count（C_SkinnedMeshRenderCount）

Express **SkinnedMeshRenderer Number**.

**Typical uses:**The number of skins is right. CPU (bones compute) with GPU There are pressures. There are a lot of characters, monsters, same screen animations that need to be focused.

### 8.6 ShurikenParticleRender Count（C_ShurikenParticleRenderCount）

Express **ShurikenParticleRenderer Number**.

**Typical uses:**Use to determine the size of the particle renderer. Particle system often leads to transparent drawing, over-painting, VB Issues such as updating, and `CT_TransDrawCall`、`T_ShurikenUpdate` Joint check.

### 8.7 Animator Update（T_AnimatorUpdate）

Indicates **Animator update takes time (ms)**. The statistical range is the total time taken by Animator to update/integrate/incidents and other processes.

**Typical uses:**When the number of screen players/monsters leads to Carton, this is often important for "outside of the screent." CPU Expendable point. If this is high, it usually requires a reduction in the frequency of animated updates, reduction in the complexity of state machines, reduction in the number of roles associated with the same screen activity, etc.

### 8.8 SkinBone Update（T_SkinBoneUpdate）

Organisation **Molybreath data update time (ms)**And the statistics are... SkinnedMeshRenderer The skeletal matrix calculation and submission time-consuming at the rendering update stage.

**Typical uses:**This height usually means that there are more bones, more skin-skinned characters, or more frequent updates. LOD To reduce the number of invisible role updates.

### 8.9 Shuriken Update（T_ShurikenUpdate）

Indicates **Shuriken particle system update (ms)**. The statistical parte system is the stage cost of launching, updating and possibly rewriting VertexBuffer each frame (or using an updated mask).

**Typical uses:**Particle is often a high point for mobile end performance problems (especially transparent drawing + updates per frame). When this is high, the common strategy is to reduce the number of particles, reduce the frequency of launch, combine special effects, shorten the life cycle, and reduce the full screen coverage of transparent particles.



<span id="9-physics-3d3d-物理"></span>

## 9. physics 3D (3D physics)

`physics 3D` For group headings, for the compilation of statistics related to physical modules. Note: **Two sets of statistical sources exist for physical modules**:

- One type is written directly `LayaGL.statAgent` (so it can be shown directly by the statistical panel).
- The category is written `Physics3DStatInfo` (need to synchronize the developer to `statAgent` if needed, otherwise the statistical panel may be shown as 0). This category is more suitable for the calculation of "zero-per-frame" events in the physical interior.

**Use Guide**

- Physically relevant Caden is most commonly shown in **The same screen drops when the number of rigid body / collider increases** or **Incident storm (Enter/ Stay/Exit) slows down the script and the strategist**.
- It is recommended to look first: `T_Physics_Simulation` (simulation per se), `T_Physics_UpdateNode` (synchronous), `T_PhysicsEvent` (dispatch) and `C_PhysicsEventCount` (incident volume), and whether the question of quick judgement is "simulation is impossible" or "incident is too many".

**Debug & Optimised Speed Check**

| Indicators                          | Anomalous signal.             | Common causes                                | Prioritization of recommendations (in order of priority)                                  | How to Verify                 |
| ----------------------------- | -------------------- | --------------------------------------- | ----------------------------------------------------------- | ------------------------ |
| `T_Physics_Simulation`        | The same screen, the rigid body, the same screen. | Dynamic, rigid body, complex collision shape, multi-boundary.        | Reduce Dynamic body; Simplified collider; Reduce Update Frequency/ Substeps                 | Simulation time-consuming and acceptable behaviour |
| `T_Physics_UpdateNode`        | Synchronization takes time           | A lot of rigid body rewrite                  | Reduce dynamic rigid body; reduce mandatory syncs per frame; reduce the frequency of updates                | Synchronization timed down             |
| `T_PhysicsEvent`              | Events are time-consuming.       | Incident storm (stay over), lack of filtering           | Layer filtering/event filtering; reduction of trigger density; reduction of continuous contact             | Time and number of incidents are down.     |
| `C_PhysicsEventCount`         | It's an unusually high number.           | Stay Too Large, Tregger Large, Collision Group Unfiltered | Priority for collision group/layer filter; reduction of tripger overlay; avoidance of meaningless Stay listening | Decline in numbers and play is not affected   |
| `C_Physica*`/`C_PhysicsJoint` | It's too big or not.     | Physical objects not destroyed/not removed                   | Check life cycle; scene switch release; avoid duplication of creation                    | The number returns to a stable value after the intimacy |

### 9.1 Physics Simulation（T_Physics_Simulation）

Indicate **Time-consuming physical world simulation phase (ms)** (usually corresponding to steps such as `simulate + fetchResults`).

> If the item is not written to the current running backend `statAgent`, the statistical panel may be shown as 0;

**Typical uses:**This height usually means that there is a high amount of simulation (rigid body/ collider multi-bound, multi-interrupted). The common strategy for newer optimization is to reduce the same screen dynamics as the rigid body, reduce the frequency of physical updates/substeps, and simplify collision shapes.

### 9.2 Physics Update Node（T_Physics_UpdateNode）

Indicates **It takes time to synchronize physical to rendering changes (ms)** (e. g. rewrite to node).

### 9.3 Physics Event（T_PhysicsEvent）

Indicate **Time-consuming physical event distribution phase (ms)** (injection of collision/trigger entry/stay/exit).

### 9.4 Physics Event Count（C_PhysicsEventCount）

Indicates **Number of physical events** (total number of incidents that have been added up by Enter/Stay/Exit etc.).

> In PhysX, this count is mainly written in `Physics3DStatInfo`;

The number of events **Typical uses:** is a direct signal of a "physical event storm". If the value is too high, the common reasons are: a large number of objects continue to be exposed (Stay too much), the tripger is too large/too dense, no layer filtering/event filtering, etc.

### 9.5 Physics Collider（T_PhysicsCollider）

Express **Collision event processing phase time-consuming (ms)** (excluding Trigger).

### 9.6 Physics Trigger（T_PhysicsTrigger）

Express **Trigger (Trigger) incident processing phase time-consuming (ms)**.

### 9.7 Physics Collider Enter（T_PhysicsColliderEnter）

Express **Collision Enter incident processing time (ms)**.

### 9.8 Physics Collider Exit（T_PhysicsColliderExit）

Express **Collision Exit event processing time-consuming (ms)**.

### 9.9 Physics Collider Stay（T_PhysicsColliderStay）

Express **Collision Stay event processing time-consuming (ms)**.

### 9.10 Physics Trigger Enter（T_PhysicsTriggerEnter）

Express **Trigger Enter event processing time (ms)**.

### 9.11 Physics Trigger Exit（T_PhysicsTriggerExit）

Express **Trigger Exit event processing time-consuming (ms)**.

### 9.12 Physics Trigger Stay（T_PhysicsTriggerStay）

Express **Trigger Stay event processing time-consuming (ms)**.

### 9.13 Physics Dynamic RigidBody（C_PhysicaDynamicRigidBody）

Organisation **Dynamic number of Rigid body**(+1 when the physical world was created/ joined, and -1 when removed).

### 9.14 Physics Static RigidBody Count（C_PhysicaStaticRigidBody）

Express **Number of static rigid body**.

### 9.15 Physics Kinematic RigidBody Count（C_PhysicaKinematicRigidBody）

Express **Number of sports**.

### 9.16 Physics Character Controller Count（C_PhysicaCharacterController）

Express **Number of role controllers**.

### 9.17 Physics Joint Count（C_PhysicsJoint）

Express **Number of physical joints**.

---

<span id="10-loader加载"></span>

## 10. Loader (load)

`Loader` The cluster heading is used to aggregate resource loading (disaggregation/networking) related statistics.

**Use Guide**

- Loading usually takes the form of: **Slow load, Carton load, big first bag, high failure rate with network fluctuations**. This set of indicators helps you distinguish between "slow in the solution" and "slow in the network".  
- Recommended practice: Observe changes in `T_LoadRequestTime` and `T_LoadResourceTime` at the critical loading stage (entry into game, cut-off scenario, opening large UI), and determine which of the bottlenecks are.

**Debug & Optimised Speed Check**

| Indicators                  | Anomalous signal.           | Common causes                              | Prioritization of recommendations (in order of priority)                              | How to Verify                             |
| --------------------- | ------------------ | ------------------------------------- | ------------------------------------------------------- | ------------------------------------ |
| `T_LoadRequestTime`   | High or volatile download time | Network bandwidth/delays; resources oversized; requests for shredding | Resource compression/subcontracting; merger requests; optimization CDN; rational co-match and cache       | Lower download time; lower number of requests; lower failure rate |
| `C_LoadRequestCount`  | High number of requests       | Resource fragmented and missing package/ atlas           | Package, atlas, preload key resources                            | Number of requests down and first package improvement                 |
| `T_LoadResourceTime`  | Parsing time         | Parsing weight (model/ texture Map decoding/ atlas/ countersequencing) | Reduced resource complexity (model face/ texture map dimensions); delayed resolution; and frame load | Decrypt time down and load Carton down           |
| `C_LoadResourceCount` | Loading is unusually high.     | Repeat load/cache lapse/logic repeat trigger        | Check duplicate load points; harmonize caches; avoid loop triggers                  | Decreased number of times and more stable memory/surveillance            |

### 10.1 Load Resource Time（T_LoadResourceTime）

Organisation **Resource loading + total time to parse (ms)**The statistics are one time. `Loader.load(...)` Internal implementation specific `assetLoader.load(task)` , which takes time (including interpretation).

**Typical uses:**

- This is more inclined to the overall cost of " load + parsing ". If the network is not slow but very high, it usually indicates the weight of the resolution phase (e. g. model resolution, texture decoding, atlas resolution, inverse serisation of resources, etc.).
- And when you get a "loading card" (main thread shaking), this is often one of the first row objects.

### 10.2 Load Resource Count（C_LoadResourceCount）

Indicate **Resource loads** (for each triggering resource load +1).

**Typical uses:** is used to assess whether the "loading times are abnormal ". If the same resource is loaded repeatedly, or logically activated again, it leads to a high load and unnecessary IO and a disassembly charge.

### 10.3 Load Request Count（C_LoadRequestCount）

Express **Number of network requests** (per download request initiated +1).

**Typical uses:** is used to assess whether a network request is broken. Overrequests can lead to combined pressure and scheduling costs, often optimized by a combination of packages, atlas, reasonable settings and a cache.

### 10.4 Load Request Time（T_LoadRequestTime）

Indicate **Web downloads take time (ms)** (time lag between request launch and completion of return).

**Typical uses:** is used to judge "slow in the network". If this is high and low `T_LoadResourceTime`, it usually means network bandwidth/delay problems or the volume of resources; consideration needs to be given to CDN, resource compression, subcontracting, breakpoints and retesting strategies, etc.