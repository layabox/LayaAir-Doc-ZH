---
title: "Example Validation Index"
description: "Maps the VFX Graph function to an existing sample resource in the project, indicating the scenario that should be opened and the desired effect that should be seen, for community engineers to receive the item by item, with an attachment of the artist level composite example to a receiving and inspection list."
slug: "vfx-graph/examples"
---

> Here's the story. VFX Function point map to project**Examples of resources available**"What scene to open, what to see" for community engineers.**Receiving and inspection according to schedule**: Open the example to run and check for consistency against the "expected effect".

> Paths are relative to the project root `LayaVFXSample/`. Example `.vfx` is mostly under `assets/resources/`; `*_Converted` is prefixed to Unity converter.

---

<span id="如何验证"></span>

## How to Verify

1. Opens the corresponding scene (`assets/scenes/*.ls`) or directly double-click `.vfx` preview of the Graham panel in VFX.
2. Run, observe particle performance.
3. Check against the "expected effect" column: whether the morphology, colour, motion, and quantity levels are consistent.
4. Inconsistencies → Recording phenomena, showing the check in conjunction with the parameters [Context](/vfx-graph/context/)/[Block](/vfx-graph/block/)/[Operator](/vfx-graph/operator/).

Main presentation scenes:
- `assets/scenes/LearningTemplates.ls` - Study template collection (examples below `LearningTemplates/vfx/`)
- `assets/scenes/Scene.ls` - examples of functions in series VfxSample
- `assets/scenes/SDFScene.ls` - SDF Collision/sorption
- `assets/scenes/CollisionDepthBufferScene.ls` - Deep buffer collision

---

<span id="1-生成--spawn"></span>

## 1. Generating / Spawn

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Constant Rate | `VfxGraph.vfx` | A steady number of particles per second. | [Spawn](/vfx-graph/context/#1-spawn--生成节奏) |
| Single Burst | `VfxSample_Burst.vfx` | One-time explosion of particles and stop. | [Spawn](/vfx-graph/block/#1-spawn-生成) |
| Loop Burst | `VfxSample_LoopBurst.vfx` | Circumcision. | Ibid. |
| Fountain (continuous injection) | `VfxSample_Fountain.vfx` | Continuous fountain-like particle currents | Ibid. |
| PreWarm (preheat) | `VfxSample_PreWarm.vfx` | When the scene is loaded with particles, it's already a "played" state. | [Figure](/vfx-graph/graph-and-components/#1-图级属性graph-settings) |
| Spawn Over Distance | `VfxSample_SpawnOverDistance.vfx` | The launcher moves to produce particles (footprints/trails) | [Spawn](/vfx-graph/block/#spawn-over-distance按移动距离生成) |
| Custom Spawner (script driver) | `LearningTemplates/vfx/CustomSpawnerTest.vfx` + `src/CustomSpawnerDemo.ts` | Click on screen to spray 30 and no 0 | [CustomSpawn](/vfx-graph/code/#7-自定义-spawn-回调脚本驱动生成数量) |
| Capacitity (capable capacity) | `LearningTemplates/vfx/CapacityCount.vfx` | The number of live particles is capacitious. | [Initialize](/vfx-graph/context/#2-initialize--诞生初始化) |

---

<span id="2-位置--形状"></span>

## 2. Location/ Shape

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Set Position (Plane) | `LearningTemplates/vfx/SetPositionPlaneTest.vfx` | The particles are randomly distributed in the flat zone. | [Position](/vfx-graph/block/#set-position-shape形状内表面布点-核心-block) |
| Position Sequential | `VfxSample_PositionSequential.vfx` | Particle line/round/array by sequence | [Position](/vfx-graph/block/#position-sequential序列布点) |
| Set Position (Mesh) Surface | `LearningTemplates/vfx/SetPositionMeshSurfaceTest.vfx` | Particle Attaches to the mesh surface | [Position](/vfx-graph/block/#set-position-mesh网格采样布点) |
| Set Position (Mesh) Volume | `LearningTemplates/vfx/SetPositionMeshVolumeTest.vfx` | Particle fills mesh | Ibid. |
| Position SDF | `LearningTemplates/vfx/PositionSDF.vfx` | The particles are distributed SDF Surface/internal | [Position](/vfx-graph/block/#position-sdfsdf-表面体内布点) |

---

<span id="3-速度--朝向--旋转"></span>

## 3. Speed / Toward / Rotation

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Orient Face Camera | `LearningTemplates/vfx/OrientFaceCamera.vfx` | Faces are always directed towards the camera. | [Orient](/vfx-graph/block/#8-orient-朝向) |
| Orient Fixed Axis | `LearningTemplates/vfx/OrientFixedAxis.vfx` | The scaffolds are going around the axis. | Ibid. |
| Pivot Attribute | `LearningTemplates/vfx/PivotAttribute.vfx` | Particle rotation around custom axes/ scale | [getAttribute](/vfx-graph/operator/#4-属性读取attribute) |
| Rotation Angle | `LearningTemplates/vfx/RotationAngle.vfx` | Particle spins at angle. | [Attribute](/vfx-graph/block/#2-attribute-属性) |
| Box Rotation | `VfxSample_BoxRotation.vfx` | Mesh Particles continue to rotate | Ibid. |
| Connect Target | `VfxSample_ConnectTarget.vfx` | Particle stretching to target point (chain) | [Output](/vfx-graph/block/#camera-fade--screen-space-size--connect-target--subpixel-aa--flipbook-play) |

---

<span id="4-力场--物理"></span>

## 4. Force field / physics

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Attractor | `VfxSample_Attractor.vfx` / `LearningTemplates/vfx/AttractorAABoxTest.vfx` | Particle is sucked to centre/area | [Force](/vfx-graph/block/#attractor引力吸引-sphere--aabox) |
| Turbulence | `VfxSample_Turbulence.vfx` | The particles are disturbed by noise. | [Force](/vfx-graph/block/#turbulence湍流) |
| Victor Field (vector field) | `VfxSample_VectorField.vfx` | Particle flows along 3D vector fields | [Force](/vfx-graph/block/#vector-field-force矢量场力) |
| Conform To Sphere | `VfxSample_ConformToSphere.vfx` | Particle adsorbs to the face of the ball | [Force](/vfx-graph/block/#conform-to吸附到形状表面-sphere--aabox--orientedbox--cone--shapesdf) |
| Conform To AABox/OrientedBox/Cone | `LearningTemplates/vfx/ConformTo{AABox,OrientedBox,Cone}Test.vfx` | Particle adsorption to the corresponding shape | Ibid. |
| Conform To SDF | `LearningTemplates/vfx/ConformToSDF.vfx`(`SDFScene.ls`) | Particle adsorption to SDF shape surface | Ibid. |
| Calculate Mass From Volume | `LearningTemplates/vfx/CalculateMassFromVolumeTest.vfx` | Impact by mass size | [Attribute](/vfx-graph/block/#calculate-mass-from-volume按体积算质量) |

---

<span id="5-碰撞--kill"></span>

## 5. Collision/Kill

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Collision Simple | `VfxSample_Collision.vfx` / `LearningTemplates/vfx/CollisionSimple.vfx` | Particle hit plane/ball bounce | [Collision](/vfx-graph/block/#6-collision-碰撞) |
| Collision OrientedBox / Torus | `LearningTemplates/vfx/Collision{OrientedBox,Torus}Test.vfx` | Particle collide with corresponding shape | Ibid. |
| Collision SDF | `LearningTemplates/vfx/CollisionSDF.vfx`(`SDFScene.ls`) | Particle collide with SDF shape | Ibid. |
| Collision Depth Buffer | `VfxSample_CollisionDepthBuffer.vfx`(`CollisionDepthBufferScene.ls`) | Particle collision with screen depth (geometry of scene) | Ibid. |
| Kill Plane/Cone/Torus/OrientedBox/Baseline | `LearningTemplates/vfx/Kill{Plane,Cone,Torus,OrientedBox,Baseline}Test.vfx` | The particles that enter the area immediately disappear. | [Kill](/vfx-graph/block/#7-kill-销毁) |

---

<span id="6-渲染--output"></span>

## 6. Rendering / Output

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Billboard | `VfxSample_Billboard.vfx` / `LearningTemplates/vfx/BillboardPrimitive.vfx` | Texture map | [Billboard](/vfx-graph/context/#41-output-billboard--朝向相机的面片最常用) |
| Output Mesh / Cube | `VfxSample_OutputMesh.vfx` / `LearningTemplates/vfx/CubeOutput.vfx` | Particle as mesh/ cube | [Mesh](/vfx-graph/context/#42-output-mesh--任意网格) |
| Output Point | `VfxSample_OutputPoint.vfx` | Particle is displayed as a dot (point cloud) | [Point](/vfx-graph/context/#47-output-point--点) |
| Output Line / LineStrip | `VfxSample_OutputLine.vfx` / `LearningTemplates/vfx/LineStripOutput.vfx` | Segment / Continuous Break | [Line](/vfx-graph/context/#46-output-line--output-linestrip--线段--折线) |
| Output Distortion | `LearningTemplates/vfx/DistortionTest.vfx` | Screen heat/distortion (camera required opaqueTexture) | [Distortion](/vfx-graph/context/#49-output-distortion--屏幕扭曲) |
| Output ShaderGraph (Quad/Strip) | `VfxSample_ShaderGraphQuad.vfx` / `VfxSample_StripSGQuad.vfx` | Custom Shader Colored Particles/Trails | [ShaderGraph](/vfx-graph/context/#44-output-particle-shadergraph--output-mesh-shadergraph--自定义着色) |
| Output Static Mesh | `LearningTemplates/vfx/StaticMeshOutputTest.vfx` / `StaticMeshBindingTest.vfx` + `src/StaticMeshBindingDemo.ts` | static mesh driven by gram/ codetransform/color | [StaticMesh](/vfx-graph/context/#410-output-static-mesh--静态网格) |
| Multiple Outputs | `VfxSample_MultiOutput.vfx` / `LearningTemplates/vfx/ComposedOutputTest.vfx` | A system with multiple Rendering Overlays | [Output Overview](/vfx-graph/context/#4-output-系列--渲染) |
| Soft Particle | `VfxSample_SoftParticleShowcase.vfx` | Softly faded from the scene. | [Public parameters](/vfx-graph/context/#40-公共参数多数-output-都有) |
| Screen Space Size | `VfxSample_ScreenSpaceSize.vfx` | Particle to maintain the fixed screen pixel size | [Output](/vfx-graph/block/#camera-fade--screen-space-size--connect-target--subpixel-aa--flipbook-play) |
| Subpixel AA | `VfxSample_SubpixelAA.vfx` | The tiny particles are smoother than the saw teeth. | Ibid. |
| Camera Fade | `VfxSample_CameraFade.vfx` | Fade when approaching/distant from the camera | Ibid. |

---

<span id="7-颜色--flipbook--渐变"></span>

## 7. Colour / Flipbook / Gradient

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Color over Life | `LearningTemplates/vfx/ColorizeTest.vfx` | Particle colours evolve with lifetime | [Output](/vfx-graph/block/#color-over-life生命周期颜色) |
| Gradient Property | `VfxSample_GradientProperty.vfx` / `LearningTemplates/vfx/InlineGradientTest.vfx` | Use gradient to control color | [sampleGradient](/vfx-graph/operator/#24-sdf--点云--buffer--曲线--渐变) |
| Flipbook Mode | `LearningTemplates/vfx/FlipbookMode.vfx` | Sequence Frame Animation Hard Cuts | [Public Parameters UV Mode](/vfx-graph/context/#40-公共参数多数-output-都有) |
| Flipbook Blend | `VfxSample_FlipbookBlend.vfx` | Smooth mix between sequences | Ibid. |
| Tile/Warp | `VfxSample_TileWarp.vfx` | The particles are out of range and are round the other side. | [Position](/vfx-graph/block/#set-position-depth-buffer--tile-warp-positions) |

---

<span id="8-采样--噪声--自定义"></span>

## 8. Sample / Noise / Custom

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Sample Texture2D | `LearningTemplates/vfx/SampleTexture2D.vfx` | Sample particles with textureProperty | [Texture Sample](/vfx-graph/operator/#21-纹理采样) |
| Sample Mesh (position/fare/UV/ colour/cut) | `LearningTemplates/vfx/SampleMesh{Position,Normal,UV,Color,Tangent}Test.vfx` | Particle by Mysh corresponds to sample | [Mesh Sample](/vfx-graph/operator/#22-网格采样sample-mesh) |
| Sample Skinned Mesh | `LearningTemplates/vfx/SampleSkinnedMeshTest.vfx` + `src/SampleSkinnedMeshDemo.ts` | Particles are posted on the surface of the skelletal effect | [SkinnedMesh](/vfx-graph/code/#8-绑定-skinnedmesh-源粒子贴骨骼动画角色) |
| Sample Point Cache | `LearningTemplates/vfx/SamplePointCacheTest.vfx` / `VfxSample_MeshPointCache.vfx` | Distribution of particles by cloud data | [The cloud.](/vfx-graph/operator/#24-sdf--点云--buffer--曲线--渐变) |
| Worley Noise | `LearningTemplates/vfx/WorleyNoiseTest.vfx` | Cellular Noise Driver | [Noise](/vfx-graph/operator/#3-噪声noise) |
| Custom GLSL | `LearningTemplates/vfx/CustomGlslTest.vfx` / `CustomGlslBlockTest.vfx` | User GLSL Code control particles | [Custom](/vfx-graph/operator/#7-自定义custom) / [Custom](/vfx-graph/block/#11-custom--static-mesh) |
| Graphics Buffer | `VfxSample_GraphicsBuffer.vfx` + `src/GraphicsBufferDemo.ts` | External GPU Buffer Data Driver Particle | [setBuffer](/vfx-graph/code/#4-动态读写图级属性property) |
| Change Space / Gamma-Linear | `LearningTemplates/vfx/ChangeSpaceTest.vfx` / `GammaLinearTest.vfx` | Coordinate Space/Colour Space Conversion | [Math/Vector](/vfx-graph/operator/#mathvector22) / [Color](/vfx-graph/operator/#color7) |

---

<span id="9-拖尾--strip"></span>

## 9. Drag tail / Strip

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Trail (simple drag) | `VfxSample_Trail.vfx` | Particle drags out successive tails | [Trail](/vfx-graph/context/#45-output-trail--拖尾strip) |
| Head And Trail | `VfxSample_HeadAndTrail.vfx` | Head particles + tailing | Ibid. |
| Fountain Trail / Multi Trail | `VfxSample_FountainTrail.vfx` / `VfxSample_MultiTrail.vfx` | Fountain tailings / multi-trip tailings | Ibid. |
| Strip Spawn Rate | `LearningTemplates/vfx/StripSpawnRate.vfx` | Strip flow generated at speed | Ibid. |
| Multi Strip(SingleBurst/SpawnRate/PeriodicBurst) | `LearningTemplates/vfx/MultiStrip*_Converted.vfx` | Multi-trip different generation mode | Ibid. |
| Ratio Over Strip | `LearningTemplates/vfx/RatioOverStripTest.vfx` | Gradients along the map position | [ratioOverStrip](/vfx-graph/operator/#4-属性读取attribute) |

---

<span id="10-事件--gpu-event"></span>

## 10. Events / GPU Event

| Function Point | Example | Expected impact | Document |
|---|---|---|---|
| Trigger Event (chain of OnDie) | `VfxSample_Firework.vfx` | When the main bullet is dead, the secondary particle is blown up (smoke) | [GPUEvent](/vfx-graph/block/#10-gpuevent) |
| Trigger Event on Shape Enter | `VfxSample_TriggerEventShape.vfx` | When particles enter shape, they trigger new particles. | Ibid. |
| Trigger Event Collide | `LearningTemplates/vfx/TriggerEventCollide_Converted.vfx` | Trigger event during collision | Ibid. |
| GPU Event Multiple Strip Chains | `LearningTemplates/subvfx/MultiStripGPUEvents/T*.vfx` | GPU Event-driven multi-strip chain generation | Ibid. |
| Output Event(CPU returns) | `LearningTemplates/vfx/OutputEventTest.vfx` + `src/OutputEventDemo.ts` | Particle Event Respond to CPU (console printing) | [OutputEvent](/vfx-graph/code/#6-接收-output-event-回调gpu--cpu) |

---

<span id="11-美术级综合示例unity-转换"></span>

## 11. Comprehensive example of artist level (Unity Conversion)

`assets/resources/univfx/` There are a large number of special effects of the finished games that are suitable for the "composite effect" reference (not by parameter, to see if the overall perception is consistent with Unity):

| Series | Path | Contents |
|---|---|---|
| Essentials Visual Effects | `univfx/Essentials/...` | Halo / barrier / Buff / Explosion / Treatment / Jump / Near War / Missile / Pick / Transport |
| Dissolve & Teleport | `univfx/Dissolve & Teleport/...` | Solution (accident/energy/smoke/ line/ pattern) / transport door / wormhole (inclusive SkinnedMesh version) |
| AuraDebug (VFX1~14) | `univfx/Essentials/Prefabs/AuraDebug/` | Phasing version of the photoring class |

---

<span id="验收清单小结"></span>

## Summary of receiving and inspection list

- [ ] Each functional point can run with the corresponding example and see the "expected effect".
- [ ] paralyze (02/03/04/06) parameters against IDE panels, item by item.
- [ ] From coding (05) API Fragment comparison `src/*Demo.ts` It's going to get through.
- [ ] Inconsistent entries + a screenshot to feed back to engine development colleagues.

---

*VFX The Graph teaching document collection is complete (00~07).*
