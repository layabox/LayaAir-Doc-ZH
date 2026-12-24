---
title: "Run Configuration"
description: "The Run Navigation column is used to centrally manage the basic configurations commonly used during project start-up and operation, including screen fit settings, default fonts and font numbers, 2D lights global parameters, 3D global configurations, and debug related options."
slug: "basics/ide/projectsettings/runconfig"
---

> Author ：Charley

Run Consortium field is used to centrally manage basic configurations commonly used during project start-up and operation, including screen fit-out settings, default fonts and fonts,`2D` Global light parameters,`3D` Global configuration and debug related options.

<span id="1分辨率相关设置"></span>

## 1. Resolution-related settings

The resolution-related settings have a direct impact on the preview effect of the project ' s operation, the manner in which the screen fits, the canvas background colour, etc.

You can set the propity as shown in diagram 1-1:

![1-1](/zh/3.3/basics/ide-projectsettings-runconfig-1-1.png)  

(Figures 1-1)

<span id="11-画面宽高适配"></span>

### 1.1 Wideness of the image

The cores that affect the broadness of the product are three settings: **Design Wide** `designWidth`, `designHeight` and **Scale Mode** (`scaleMode`).

The design's wide-ranging. `IDE` Medium `2D` The default size of the scene edit area, which is usually built and arranged `UI`。

When the scene runs, the engine calculates the final display size appropriate for the target device based on the design width and current scale mode.

In the physical operating environment, the size of the device screen varies widely, and it is almost impossible to match all the equipment with the width of the design. To address this difference, the engine is matched by different scale models, such as proportional scale to full screen, to meet project display requirements for various types of equipment.

The full mechanism for screen fit-in involves not only scale models, but also canvass, stage size and fit-out algorithms.[Screen Fitness](/basics/common/adaptscreen/) Read more about the presentation.

<span id="12-基于画布的对齐模式"></span>

### 1.2 Alignment pattern based on canvas

Aligning patterns for canvass include **Vertical Alignment**（`alignV` and**Align Horizontal**（`alignH`. The alignment mode is used to control the display position of the stage in the canvas when the stage size is not full of canvas (i.e. the stage resolution is less than the canvas resolution).

**Vertical alignment mode `alignV`** The following values are supported by specifying the way the stage is aligned in the vertical direction of the canvas:
 `top` (top alignment), `middle` (vertical centering), `bottom` (bottom alignment), indicating that the stage is located at the top, centre or bottom, respectively.

**Horizontal alignment mode `alignH`** The following values are supported by specifying the way the stage is aligned in the horizontal direction of the canvas:
 `left` (left alignment), `center` (hierarchical center), `right` (right alignment), indicating that the stage is located in the left side, centre or right side, respectively.

Some scale mode, where the stage is forced to fill the canvas completely, is the same size as the canvas, and the alignment mode does not have a visible effect.**`IDE` The canvas alignment option will be shown only if the scale mode may cause the stage not to match the size of the canvas.**

> Note: The canvas alignment is different from the relative layout within the scene. If you want the view to be aligned to a position within the scene, search the document search bar for the key word " relative layout " and view the relevant document.

<span id="13-横竖屏适配"></span>

### 1.3 Wide-screen fit

Sometimes, we need to force a screen-wide set-up based on the scale of the screen.`IDE`, and then click**Screen Mode**（`screenMode`) to set.

There are three adaptation modes for horizontal and vertical screens, as shown in Figure 1-2.

 ![1-2](/zh/3.3/basics/ide-projectsettings-runconfig-1-2.png) 

(Figures 1-2)

**No change: none**

When you select `无`, the horizontal direction of the game does not follow the rotation of the screen, regardless of how the device screen rotates. The effect is shown in figure 1-3.

![](/zh/3.0/basics/ide-projectsettings-1-3.webp) 

(Animation 1-3) 

As you can see, when the screen rotates, the screen-based interface becomes unsuitable under the screen, and the screen-based interface under the screen.

And, of course, if we apply the relative layout function reasonably, maybe we can take into account the experience of the vertical screen. The effect is shown in figure 1-4.

![](/zh/3.0/basics/ide-projectsettings-1-4.webp) 

(Animation 1-4)

However, in order to achieve optimal results, the best option is that the screen remains consistent with the direction of the device and the screen with that of the equipment.

**Always horizontal: Horizontal**

When we design the width as a screen product,**Horizontal**It's the best experience. No matter how the screen spins, the design horizontally stays vertical with the shortest edge of the screen, so when the user sets up the screen with a view to viewing the screen, it naturally turns the device across, matching the design of the product. The effect is shown in the moving diagram 1-5.

![](/zh/3.0/basics/ide-projectsettings-1-5.webp)  

(Animation 1-5)

**Always stand up: Vertical**

When we design the width as a screen product,**Vertical**No doubt the best experience. Regardless of how the screen is rotated, the horizontal direction of the game is always vertical with the longer edge of the screen. So even if the user has turned the device over, it still sees the screen, and it naturally returns the device to the screen, which corresponds to the design of the product. The effects are shown in figure 1-6.

![](/zh/3.0/basics/ide-projectsettings-1-6.gif)  

(Animation 1-6)  

:::tip

It should be noted that, when running in the browser, the automatic side screens and the auto-top screens of the engine can only rotate the canvass if the user's cell phone locks are up and the screens are turned around automatically, but the browser does not rotate and the input method continues to pop up in the direction of the browser, which may result in 90 degrees of input method and the browser display.

This does not occur because of the configuration of the mini game bottom with a screen or a screen.
:::

<span id="14-画布背景色设置"></span>

### 1.4 Background setting for canvas

The canvas background colour is used to set the background colour for the canvas, and also as a `IDE` Medium `2D` Background color for scene editor interface.

It's important to note that in practice, if the scene is activated, `3D` Sky Box, or `3D` The camera itself sets the background colour, which covers the canvas in full screen fit mode, so the canvas background color is usually not visible. Only if the picture contains an area that is not filled with content and can be "exactly" shown, as shown in figure 1-7:

![1-7](/zh/3.3/basics/ide-projectsettings-runconfig-1-7.png)

(Figures 1-7)

<span id="2引擎通用的初始化设置"></span>

## 2. Initialization settings common to engines

Under the 2D tab, the main configuration is 2D and the generic global configuration. As shown in figure 2-1:

![](/zh/3.3/basics/ide-projectsettings-runconfig-2-1.png) 

(Figure 2-1)

<span id="21-每秒帧数-fps"></span>

### 2.1 Frames per second `FPS`

In the development of the game,**FPS（Frames Per Second）**Indicates the number of frames per second, i.e. the number of times the image is updated over time, as an important performance indicator for measuring the flow of operations. FPS The higher the image, the more up-to-date it is, the more fluid the visual experience, and the lower usually the delay in input response; conversely, FPS At a lower level, images of Caden, incoherence (often referred to as "fallping the frame"), have a serious impact on the play experience.

In most of the scenes,**60 FPS** More fluid experiences are available. As the high-fibre screens spread, more mobile devices are being moved. VR Equipment support **90Hz、120Hz** Even higher rates of refreshment increase the demand for higher frame rate.

In actual projects, in order to maintain a consistent operational rhythm on different equipment, or to strike a balance between fluidity and performance consumption; FPS The taller you go, the higher you go. CPU and GPU It's usually more expensive. It's possible. IDE where's "**Frames per second (FPS**) is configured in a uniform way.

For example, when the engine value is 60, the logical frame rate cap is 60; if it is 90, the target limit for logical updates is 90. This setting is used to control the update rhythm of the engine 's main cycle, not to force changes in the display rate of the device itself.

If developer does not want the fixed logic frame rate cap, set `Config.fixedFrames` to `false`, close the frame mode so that logical updates follow the platform call frequency `requestAnimationFrame` as much as possible.

```typescript
// - When it is true: rendering and logical updates are limited to the framerate rate defined by Config.FPS. Ensures that applications are running at the same speed on different devices.
// - When it is false: Updates at every requestAnimationFrame return. This may lead to different speeds of application on different devices.
Laya.Config.fixedFrames = false;
```

<span id="22-画布抗锯齿-isantialias"></span>

### 2.2 Paintings resistant to sawing `isAntialias`

The canvas is anti-sawing. `isAntialias` is a global configuration profile for control **WebGL Whether the canvass will enable anti-sawing**. The profile by setting WebGL Context `antialias` Switches are in effect. The main effect is **2D WebGL Render**, to reduce the sawing of the edges of the graphics and enhance the overall visual effect, default value as `true`。

During the engine initialization process, `Config.isAntialias` will be passed to the bottom configuration WebGL and placed as a parameter in the creation of the WebGL context. Once the WebGL context is created, the setting will not be dynamically modified, and if the switch is controlled by code, the configuration will have to be made before the engine is initialized.

```typescript
// Perform custom logic before engine initialization (this method is called before Laya.init)
Laya.addBeforeInitCallback(() => {
    // Do Not Enable Anti-Servedent
    Laya.Config.isAntialias = false;
    console.log("before init");
});
```

Opening anti-serves improves the display quality of curve lines and non-rectectual graphics, but it will bring a certain amount GPU Performance costs. In a scenario that is sensitive or less demanding, you can set it up as `false`. The need to note that this effect affects only 2D WebGL Rendering, 3D scene anti-sawing (Camera) on camera FXAA or MSAA , and so on.

<span id="23-视网膜画布模式-useretinalcanvas"></span>

### 2.3 Retinal canvas model `useRetinalCanvas`

Retinal canvas mode `useRetinalCanvas` is a global configuration application to enable retinal (high DPI) canvas mode to increase the clarity and rendering accuracy on high-resolution screens. The profile value is `false`. When set to `true`, engines create higher-resolution canvass based on equipment pixel ratio (DPR) and use more pixels to rewrite at the same physical display sizes to achieve sharper visual effects.

In most scale models, the engine will fill the screen with stage content and draw with smaller canvass that can effectively reduce performance consumption. Thus, projects that do not pursue extreme image accuracy are usually preferred to better scale schemes. But in a scenario where high-resolution displays are needed, particularly in small-word text or fine graphics, simply reliance on scale amplification may lead to confusion, when retina models can be activated to enhance display quality.

When the retinal canvas mode is enabled, either scale or scale mode, the canvass is based on the physical resolution size of the screen, increasing the overall rendering accuracy and image clarity without changing the layout and logical size.

Retinal models apply to scenarios that require higher levels of accuracy, such as precise pixel pick-up, higher requirements for text clarity, or applications that pursue high-quality visual performance.

It is important to note that opening `useRetinalCanvas` will significantly increase the amount of computing and visible occupancy GPU, because larger canvasssing means that more pixel data will need to be processed. In a scenario where performance or memory resources are limited, the model should be used with caution and only when high resolution effects are really needed.

<span id="24-画布透明-isalpha"></span>

### 2.4 Transparent canvas `isAlpha`

Transparency `isAlpha` is a global configuration to control whether the canvas supports opacity rendering. The profile value is `false`, which indicates the creation of a non-transparent canvas background; when set to `true`, the engine will enable the canvas 's Alpha channel to be supported by an alpha channel that allows the canvas background to be completely transparent or semi-transparent.

I'm not sure what I'm going to do.`isAlpha` It affects how the bottom graphic context is created: WebGL In Render mode, the program will act as `alpha` Parameters passed to the bottom context; in WebGPU Alpha mode is set to `premultiplied` to ensure the correctness of the opacity mix.

When the canvas is enabled to be transparent and the background colour is set to be transparent at the same time, the canvas content will no longer obscure the background of the running platform (e.g. the bottom colour of the browser page), so that it can be seen directly through the canvas, as shown in figure 2-2.

![](/zh/3.3/basics/ide-projectsettings-runconfig-2-2.png) 

(Figures 2-2) 

The transparent canvas provides greater flexibility for rendering performance, particularly in the context where the replaying content of LayaAir is required to be superimposed with other HTML elements. For example, the 3D particle effect is superimposed on the web page UI, the 3D scene is embedded on the HTML page, or a special transparency superposition is achieved in visualization and applications such as AR. This approach breaks the visual boundary of the traditional canvas, and the buildid is richer in layers and interactive experiences.

It should be noted that the introduction of transparent canvass will increase the co-mingled costs of GPU, and there may be compatibility and performance pressures in a partially mobile device or low performance environment. Therefore, the activation of `isAlpha` should be assessed in conjunction with the specific use of the scenario and performance budget, with a reasonable balance between visual effects and overall performance.

<span id="25--开启ubo模式-enableuniformbufferobject"></span>

### 2.5 Start UBO mode `enableUniformBufferObject`

The UBO mode `enableUniformBufferObject` is used to control whether the function **Uniform Buffer Object（UBO）** is enabled, default value is `true`. UBO is an important optimist technology in modern graphics render pipeline, relying mainly on the unified buffer zone mechanism provided by WebGL 2.0 for efficient management and transmission of uniform data in Shader.

When enabled, the engine will no longer set the uniform variable in a traditional way, but will store multiple relevant uniform data in a single buffer zone and bind them to the shadow. This way can be significantly reduced `gl.uniform*` Wait. API Number of calls, lower CPU and GPU The communication costs between them increase overall rendering performance, especially in scenarios that contain large volumes of material or frequent state-to-state switching.

At this level, the engine detects whether the current hardware and operating environment support UBO properties during the initialization phase of the rendering device and uses or disables the internal UBO associated logic accordingly. In the WebGL rendering process, the engine creates a dedicated Uniform Buffer manager for the uniform allocation, maintenance and reuse of unit memory blocks associated with the material, and achieves efficient batch uploading and binding.

It should be noted that the use of UBO may result in some additional visible occupancy, so that in a situation where the resources are strained or are more sensitive to memory usage, it can be selected to be enabled. For equipment or original platforms that do not support WebGL 2.0, the engine automatically disables the function to ensure compatibility.

In addition, the engine provides a more finer way of controlling the particle size, for example through the use of `matUseUBO` program to manage the level of material UBO, enabling the developer to tailor the configuration to specific needs and hardware performances. This layer design takes into account the appropriate matching needs for low-end equipment and different platforms while taking full advantage of modern GPU performances.

<span id="26-材质使用ubo-matuseubo"></span>

### 2.6 use UBO `matUseUBO`

Use UBO `matUseUBO` is used to control whether Uniform Buffer Object UBO) profile, default value as `true`, a performance optimization mechanism for 3D renderable. When enabled, the engine creates a dedicated Uniform Buffer for data related to material data, and integrates and uploads to a continuous memory block the original decentralized variables (e. g. colour parameters, texture compliance, lighting related data, etc.) GPU. This mass transfer can significantly reduce the number of bindings of the global variable by comparison with the traditional way of setting unit on a case-by-case basis. CPU and GPU The data interface costs while increasing memory access efficiency and overall re-addressing performance.

At the level of practical realization,`matUseUBO` The role of the organization runs through several key links. First, in GLSL Shader code generation phase, which affects the mode of declaration of the self-declared uniform variable to Uniform Block structure; and secondly, during the actual rewrite execution, the engine decides whether to create the corresponding sub Uniform Buffer for the material and synchronize the data with the data through a unified uploading process GPU In addition, in order to accommodate the special needs of 2D rendering, the engine will make temporary adjustments to the profile when creating the shadow example to ensure that the 2D matrix remains in the traditional uniform settings, while the 3D model is fully utilized. UBO And it's a performance advantage.

This design reflects the engine 's refined optimization strategy for different rendering scenarios. UBO Control and Global UBO Switches are separated, developer can regulate the mode of transmission and management of data in a more flexible manner without affecting the use of other Uniform Buffer. At the same time, engines are tested for hardware capability during initialization and operation and are not supported. UBO . This layered and controlled design is fully modern. GPU The potential for performance is accompanied by support for low-end equipment and cross-platform environments.

<span id="27-2d网格内存预分配-webgl2d_meshallocmaxmem"></span>

### 2.7 2D mesh memory preallocation `webGL2D_MeshAllocMaxMem` 

2D memory pre-allocation `webGL2D_MeshAllocMaxMem` is the configuration of 2D WebGL renderable performance optimized by the application of pre-allocation policy to control the use of maximum capacity by 2D vetex buffer (VB. This pre-allocation value is `true`. Once enabled, engines create 2D vetex buffer will allocate memory space at a one-time rate that can accommodate approximately 64K tops, rather than dynamically build-up based on the actual number of tops. By allocating larger successive buffer zones in advance, it will effectively reduce memory redistribution and data copying operations resulting from buffer zone build-up during operations, thereby increasing the overall performance and stability of 2D rebursing.

At this level, the configuration directly influences the memory management strategy of the 2D rendering system. When set at `true`, vetex buffer has a higher cap capacity to process a large number of 2D geometry data on a continuous basis, avoiding frequent buffer zone adjustments; when set at `false`, the engine will use a more conservative needs-based allocation to allocate only the size of the buffer zone required for the current recitation, thus saving the memory (which reduces the visible occupancy of the approximately 64K top) but may introduce additional performance consumption in a complex or highly dynamic 2D scenario.

The optimisation strategy applies to scenes with a large number of 2D graphic elements, such as complex UI interface, 2D particular system or dynamicly generated graphic content. It provides for a higher rendering efficiency by appropriately adding memory usage, reflecting the trade-off between inner use and performance. On devices with visible or memory resource limitations, developer can choose to close the configuration to save memory space, subject to the possible loss of performance in some scenarios.

<span id="28-默认字体与字号"></span>

### 2.8 Default Fonts and Characters

The default font for text is **Arial**, the default character **12**. If text is created without a font or a font number, the system will automatically use the default value in the engine 's global configuration.

This setting can also be modified in IDE, as shown in figure 2-3. Change the default font and character of the engine to affect the default display of the new text.

![](/zh/3.3/basics/ide-projectsettings-runconfig-2-3.png) 

(Figures 2-3)

<span id="32d灯光全局配置"></span>

## Global configuration of 3 and 2D lights

<span id="31-环境光颜色-ambientcolor"></span>

### 3.1 Environment light colour `ambientColor`

The environmental light colour `ambientColor` is the basic environmental light colour configuration of the 2D light system, used to define the basic light intensity and color of the landscape as a whole. The environmental light has no direction and does not produce a shadow, which is semi-transparent, gray news color (0.2, 0.2, 0.2, 0), as shown in figure 3-1. It is used to provide an even, soft and basic lighting effect that avoids the image becoming completely dark in the absence of light source.

![](/zh/3.3/basics/ide-projectsettings-runconfig-3-1.png) 

(Figure 3-1)

On the renderer realization, `ambientColor` will be passed on to a snippet of 2D render pipeline shadow, which will be used as the basis for the lighting fraction to participate in the calculation of the final pixel colour.

**When there is no other light on the scene, the environmental light will be multiplied directly by the color of the material and form the minimum brightness;**

**In the case of direct light or other light, it is added to the bottom lighting effect with other lighting effects, increasing overall dark layers and colour stability.**

The color of environmental light directly affects the color atmosphere of the entire landscape, such as the cooling environment light that creates nighttime or shadow feeling, and the warmer environment light that is better suited to sunlight or indoor scenes. The design simulates the scattering light from all directions in the real world, even in the shadow area. `ambientColor` It's... `RGB` The measure, developer, is flexible enough to control the underlying brightness and overall atmosphere of the scene, from a weak moon to a bright indoor environment.

<span id="33-环境光遮罩-ambientlayermask"></span>

### 3.3 Environmental light mask `ambientLayerMask`

The environmental light mask `ambientLayerMask` is the configuration parameter used to control the environmental light function range in the LayaAir 2D light system, using bitmask (bitmask) as a means of identifying the environmental light impact of the recitation layer by each 32-digit integer.

Its default value is -1 (all bits below binary 1), which means that environmental light will default on all 2D rendering layers of the scene.

During the rendering process, the engine will determine whether the environment light will be enabled by the location calculation `ambientLayerMask & (1 << layer)`. If the result is true, the environment light colour will be included in the lighting calculation of the layer; otherwise, the environment light will be ignored and the layer will be equivalent to a transparent environment light colour.

In IDE, a developer can set a readable name for the layers in the definition of the "Project Sets → preset value → 2D rendering layer name" and configure it through the Environment Light mask `ambientLayerMask`, as shown in figure 3-2, so as to control precisely which 2D mesh layer is subject to environmental light and to achieve more flexible lighting sub-level management.

![](/zh/3.3/basics/ide-projectsettings-runconfig-3-2.png)  

(Figures 3-2)

<span id="34-光影图多重采样数-multisamples"></span>

### 3.4 Multiple sampling of photograms `multiSamples`

The multiplicity of photogram sampling `multiSamples` is the key configuration parameter used in the LayaAir 2D light system to control the rendering quality of photograms, which improves the visual effects of the shadow edges through multiple sampling techniques (Multi-Sampling Anti-Aliasing).

The parameter 's default value is set at 4, which means that photograms are multi-sampling at the time of rendering 4, which means that each pixel point is sampled 4 times, and then the average is taken to calculate the final colour, thereby effectively reducing the sawing effect (jagged shadow edges) on the shadow edge. The developer can also set it at 1 to disable multiple sampling, which can lead to better performance, but the shadow edge may appear rougher.

When the multiSamples value changes, the system recreates the entire light shadow render texture (RenderTexture), because the number of multiple samples directly affects the creation parameters of the render target. It is worth noting that this configuration is only applied to the photo image rendering of the 2D light system, without affecting the antisawing of the other 2D elements in the scene, which is usually controlled by separate canvas settings or by the material protocol.

In practice, developer needs to weigh visual quality and performance: higher multiple sampling values (e.g. 4) can provide a smoother shadow edge but can consume more GPU resources and memory, while lower values (e.g. 1) can enhance rendering, but may produce visible sawing in the shadow transition area.

<span id="43d相关参数说明"></span>

## 4、`3D` Description of relevant parameters:

<span id="41-开启动态合批-enabledynamicbatch"></span>

### 4.1 Commencement of dynamic combinations `enableDynamicBatch`

Starts the dynamic grouping `enableDynamicBatch` switch to control dynamic batting (Dynamic Match). This configuration is default true, which means the dynamic batting function is enabled by default.

Dynamic Matching is a use `GPU` An optimal mechanism for the InstanceRendering technology that combines multiple rendering elements with the same geometry and different forms into a single draw call, thus significantly reducing the number of Draw Call and increasing the rendering performance. When the configuration is enabled, the engine automatically detects the eligible rendering elements during the rendering process and groups them into catching.

To make dynamic batting effective, multiple conditions need to be met: first, the configuration of `enableDynamicBatch` must be true, second, the Render engine must support instantie, and the Rendering element itself needs to support dynamic batting (`canDynamicBatch 属性为 true`), and lastly, the Shader must enable instantie (`enableInstancing 为 true`). Only when all conditions are met, the system will combine the eligible rendering elements with examples.

Developer can disable this function, which usually occurs during the debugging phase when it requires precise control of the rendering order, or when it is necessary to avoid the side effects of batting under certain special rebroadcasting requirements. In the production environment, it is recommended that default opening be maintained to obtain the best performance, especially for scenarios that contain a large number of similar objects, such as a parte system, vegetation rendering or duplicated building elements.

<span id="42-默认物理内存-defaultphysicsmemory"></span>

### 4.2 Default physical memory `defaultPhysicsMemory`

Default physical memory `defaultPhysicsMemory` is used to control the memory size assigned to the physics engine at initialization. The configuration is in MB, default value 16MB, which pre-distributes the stack for physics engine to store computational data from physical objects such as collider, rigid body, joints, etc. in the physical world.

In the process of code realization, the system determines the final memory allocation by means of a calculation of Math.max (16, Config3D.defaultPhysicsMemory)*16 which ensures that the minimum memory is not less than 16MB and then converts the unit MB into the unit of page used internally by physics engine (usually 64KB per page). This design ensures that physics engine reserve sufficient continuous memory space at initialization to avoid frequent memory allocation and release operations during operation.

Developer can adapt to different physical scenarios by adjusting the value defaultPhysicsMemory. For simple physical scenarios, the value can be appropriately reduced to save memory, while for scenarios with large collider and complex physical interactions, the value should be increased to ensure the stability and performance of physical simulations. If set too little, it may cause an anomaly or a loss of performance due to inadequate physics engine memory, and if set too big, it will increase the application 's memory usage.

The configuration will only be effective during the initialization phase of physics engine and will not be dynamically modified once the physical world is created. It is therefore recommended that the parameters be reasonably set at the start of application, depending on the complexity of the expected physical scene, and that performance tests be conducted on different devices to find the best balance.

<span id="43-分辨率倍数-pixelratio"></span>

### 4.3 Resolution multiples `pixelRatio`

Resolution Multiplier pixelRatio is used to set resolution multipliers for 3D render target. This configuration affects the resolution calculation of the entire 3D render pipeline by a floating number multiplier, default value 1.0, which means that the base resolution is used to render.

In the code realization, pixelRatio primarily affects the camera ' s clientWidth and clientHeight production calculations, where the custom resolution (`Config3D.customResolution`) is actually rendered as `Config3D.resoluWidth/_resoluHeight 乘以 pixelRatio` if enabled; and if automatic resolution is used, `RenderContext3D.clientWidth/clientHeight 乘以 pixelRatio`. This design allows the develpper to control the resolution of all 3D render targets by adjusting individual parameters.

pixelRatio Applications run through several key 3D renderings: in the view-point conversion function, to ensure the correct mapping of screen coordinates to world coordenates, in the ray-calculation function, to collect precise mouse picks and collision detection, in the 3D UI interactive processing of correct view-point determinations, and in the world-coordinates to the view-point conversion process, to maintain consistency between coordinate system.

Developer can obtain a 2-fold resolution 3D rendering effect by setting Config3D.pixelRatio = 2.0, which can provide a clearer visual quality on high resolution display devices, but will also increase the renderer load correspondingly GPU; instead, setting smaller values such as 0.5 can reduce the rendering resolution to enhance performance and apply to scenarios that require less quality. It is suggested that different values pixelRatio be tested on different target devices to find the best balance between performance and quality.

It is important to note that this setting will only affect 3D resolution and not 2DUI resolution.

<span id="44-开启多光源-enablemultilight"></span>

### 4.4 Light source `enableMultiLight`

Turn on more light source `enableMultiLight` of the multiple light source cluster renderer technology to determine whether or not to activate modernity. This configuration is defaulted to true, which means that more light source is enabled by default, but will be finalized based on hardware capability.

When enableMultiLight is enabled, the system will initialize a full range of light hours render pipelines: create a Cluster example to manage the lighting cluster, dividing the visual cone space into small three-dimensional mesh areas; generate a dedicated lighting buffer zone to store up to `Config3D.maxLightCount` light source data; and use advanced cluster algorithms to allocate light source to the corresponding cone area. This design allows a large number of light resources (point light, spot light, direct actional light) that each pixel can be lighted by several light resources.

When enableMultiLight When shut down, the system changes to the traditional single light source rendering mode: add `LEGACYSINGLELIGHTING` Shader definition to limit light source calculation to a maximum of 1; to transmit individual light source data using a fixed unit variable; and to call `legacyLightingValueInit()` Initializes the traditional single light source shadow parameters. This mode, although more robust, can only rewrite the effects of the single main light source.

Use a single light mode mode, which is very useful in the development stage when the lighting effect is deactivated or optimized for low end devices; in the production environment, multiple light mode models should be maintained to obtain better visual performance by default for scenarios that require complex lighting effects, such as indoor design, multi-role combat, etc. It is important to note that more light mode mode has a higher requirement for high-level texitity and computing performance of the visible card, and automatically downgrades to single-light source mode for equipment that does not support the floating point.

<span id="45-最大光源数量-maxlightcount"></span>

### 4.5 Maximum light source quantity `maxLightCount`

The maximum light number of light hours is used to control the maximum number of light hours that can be activated at the same time in the scene. This configuration is defaulted to 32, which means a maximum of 32 light hours in the default scenario can also be used in the rehearsing calculation.

In the code realization,maxLightCount will be subject first to system caps and, if set in excess of 2048, will be automatically adjusted to 2048, with warning alerts. Second, the value will be calculated in conjunction with the lighting cluster configuration (lightClusterCount) to ensure that each cluster area is reasonably able to allocate light source resources and to avoid the remote cluster area neglecting too much light source.

When the number of light hours in the scene exceeds maxLightCount, the excess light hours are placed in the reserve (alternateLights), and these light hours do not participate in the actual rendering calculations, but they are kept in the scene for subsequent management. The system will export warning messages from the control table, reminding the developer that the current number of light hours has exceeded the limit.

maxLightCount The value will be used at several key points: during the initialization phase of the multiple light source rendering system, it determines the size of the buffer zone (width × maxLightCount); in GLSL When the code is generated, it's defined as MAX_LIGHT_COUNT Macro, controls the limit of light source through the cycle in the shadow shadow; it is also used as a judgement threshold to add a new light source in the light source management when running.

Developer can be adjusted to project needs maxLightCount Value: For a simple scenario, the value can be appropriately reduced to save memory and calculate expenses; for a complex indoor scenario or a game that requires a lot of dynamic light source, the value can be appropriately raised to achieve a better lighting effect. However, it needs to be noted that it is too high. maxLightCount It's going to increase dramatically. GPU . It is recommended that performance tests be conducted on different target platforms to find the best balance between visual effects and operational performance.

<span id="46-光照集群数量--lightclustercount"></span>

### 4.6 Lighting Number of Clusters `lightClusterCount`

The number of lighting clusters lightClusterCount is used to define the three-dimensional spatial division of light clustering techniques. This configuration is a Vector 3 type value, set by default (12, 12, 12), representing the number of clusters in each of the three axes: X, Y and Z.

In the lighting cluster system, the camera is divided into three-dimensional meth: X and Y axes, which divides the view mouths evenly into rectangular areas, while the Z axis uses logarithm distribution to divide the depth range, as objects nearer need to be measured more finely lighting, while distant objects are less sensitive to lighting changes. This way of dividing them ensures the efficiency and quality balance of the lighting calculation.

The three fractions lightClusterCount play different roles in the system: the X and Y values determine the cluster resolution of the screen space, affecting the lighting data volume that each pixel point needs to query; the Z values not only control the number of clusters in the depth direction, but also directly affect the number of light sources of the largest areas that each cluster area can accommodate, with a formula of `Math.floor(2048 / lightClusterCount.z - 1) * 4`.

These cluster parameters will be used for several key links: creating the Cluster example and the corresponding texture buffer zone during the initialization phase; calculating the cluster plane position according to dynamic camera parameters at the time of operation; and at the time of operation; GLSL Define when code is generated CLUSTER_X_COUNT、CLUSTER_Y_COUNT and CLUSTER_Z_COUNT Macro constant for use by Shader; the maximum number of light resources that each cluster region can handle is determined when light source is allocated.

The value of developer can be adjusted to project needs lightClusterCount: X and Y values can be increased to obtain better lighting accuracy for scenarios that require fine lighting control; for large outdoor scenarios, Z values can be increased to better handle the distance light source distribution. But it is important to note that the maximum value per fraction is limited to 128, and the number of excessive clusters will significantly increase memory usage and calculate costs. It is recommended that performance tests be conducted on different devices to balance visual quality and performance efficiency.

<span id="47-最大变形目标数量-maxmorphtargetcount"></span>

### 4.7 Maximum number of deformation targets `maxMorphTargetCount`

The maximum number of deformation targets maxMorphTargetCount.00] is the quantitative limitation configuration of the Morph Target system in the LayaAir 3D engine to control the number of deformation targets that can be activated at the same time at the most possible time for each mesh reenderer. The default configuration is 32, which means that each mesh can only apply a combination of 32 deformation targets at the same time in default.

The object of transformation is a 3D animated technology that uses predefined top-point deformation data to achieve smooth mesh deformation effects, which are often used in facial animations, muscular simulations, emoticons, etc. that require fine control. Each deformation target contains a complete set of deformation data, such as top-point positions, lines, cuts, etc., and multiple deformation objectives can create complex deformation effects by combining weights.

maxMorphTargetCount The value plays a number of key roles in the system: it determines the size of the deforming target to activate the data buffer when the mesh renderer initials. maxMorphTargetCount × 4 floating points; in GLSL When the code is generated, it's defined as MORPH_MAX_COUNT Macro constant, controls the declaration size of the array of deformation targets in the Shader; it is used as a ceiling to limit the number of simultaneously activated targets when it is activated. The goal is exceeded.

At the shader level, maxMorphTargetCount defines the size of the `u_MorphActiveTargets` array, which stores the indices and weights of active morph targets. During rendering, the vertex shader traverses the active morph targets and linearly interpolates the original vertex data by weight, producing smooth morph transitions.

Developer can be adjusted to project needs maxMorphTargetCount Value: For role systems that require fine facial animation, the value can be appropriately increased to support more emoticons and muscular deformations; for simple mesh deformation needs, the value can be reduced to save memory and calculate expenses. But it should be noted that the number of too high deformation targets will increase significantly. GPU . It is recommended that performance tests be conducted on the target platform to balance animation quality and performance efficiency.

<span id="5杂项"></span>

## 5, miscellaneous

In miscellaneous items, mainly debug-related functional items, as shown in figure 5-1:

![](/zh/3.3/basics/ide-projectsettings-runconfig-5-1.png) 

(Figure 5-1)

<span id="51-显示统计信息"></span>

### 5.1 DisplayStatistics

In IDE, the role of Statistics is shown to be in real-time monitoring of project performance and performance indicators, including framerate rattery, number of rewrite batches, caps and triangles, memory usage and rendering mode information, thereby helping developer analytical bottlenecks, optimizing resource management and debugging rendering effects, and improving project performance efficiency and visual experience.

Check to display the Stanistics after, as shown in figure 5-2.

![](/zh/3.3/basics/ide-projectsettings-runconfig-5-2.png) 

(Chart 5-2)

For more detailed parameters on the Statistics panel, as well as custom Stanistics, please consult the document [Engines Statics](/basics/ide/projectsettings/statistics/).

<span id="52-显示-vconsole移动端调试工具"></span>

### 5.2 Display VConsole (Moved-end debugging tool)

Debugging on the mobile side usually requires connecting to the browser on the computer side.

If a developer does not need a breakpoint, but just some common log printing, loading, etc., you can turn on `显示VConsole`, and when you look at the browser on the moving end, you will see the debugging tool panel as shown in Figure 5-3.

<img src="/zh/3.0/basics/ide-projectsettings-1-15.png" alt="1-11" style="zoom: 50%;" /> 

(Figures 5-3)

> Note: only mobile browser is supported to turn VConsole on
>

<span id="53-弹窗显示全局错误"></span>

### 5.3 Global error on window display

If you catch a global error [window.onerror](https://www.w3school.com.cn/jsref/event_onerror.asp), tick `弹窗显示全局错误` to throw a detailed error stack at the window. For example, you can customize a global error with the following code:

```typescript
//Customise a global error
let err = new Error("自定义的Error");
Laya.Browser.window.onerror(err.message, "", "", "", err); 
```

When running, a window is thrown out abnormally, as shown in figure 5-4. 

<img src="/zh/3.0/basics/ide-projectsettings-1-16.png" alt="1-12" style="zoom:50%;" /> 

(Figures 5-4)

