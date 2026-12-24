---
title: "Engine Modules"
description: "LayaAir The engine is multimodular in design, with the core objective of achieving the optimal balance between need-based loading and high performance. By removing non-essential functions from the basic engine, it effectively reduces the volume of the engine package and increases the loading speed; and by building on a structure that allows high-level decoupling to operate independently and expand flexibly high-level complex modules such as physics and rendering, so that real-time interactive experiences that support high performance are more affordable in resource-limited operating environments."
slug: "basics/ide/projectsettings/enginemodule"
---

> Author: Charley

LayaAir The engine is multimodular and its core objective is to:**Optimal balance between loading on demand and high performance**. By removing non-essential functions from the basic engine, effectively reducing the volume of the engine package and increasing the loading speed; and by building on the architecture of the high-level decoupling so that the high-complexity modules of physics and rendering can operate independently and expand flexibly so that real-time interactive experiences of high performance are supported by lower-cost operating environments with limited resources.

In IDE, Engineering Modeles is divided into **2D, 3D, common** and **Other** modules according to the functional propity to facilitate the fast positioning and management of the required functionality by developing the engine core library. The engine core must be used on a foundational basis, and therefore is not included in the list of optional modules.

The module option **New UI System** and **3D Core Module** are in the default ticking state. If the item does not use the UI function, or is a pure 2D item, the developmenter can cancel the ticking of the corresponding module according to actual needs to further streamline the package and reduce running costs.

For most commonly used functional modules, IDE automatically detects the current engine pool 's ticking status when a relevant component is created or added in the development service in IDE, or automatically ticks the corresponding module if it is not enabled (delete the component without automatically unchecking).

It is important to note that if the developer uses only certain engine functions in the code and does not create the corresponding component via IDE interface, then the corresponding Engineering Modeles will be manually ticked to ensure that the function is properly effective.

<span id="12d-模块组"></span>

## 1- 2-D module group

The 2D module group contains the engine functionality modules that are commonly used in the 2D project development, as shown in Figure 1-1. Developmenter can be ticked as required according to project requirements.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-1.png) 

(Figures 1-1)

<span id="11-ui系统"></span>

### 1.1 UI System

UI The system is based on a sprite system that encapsifies a common set of UI components and layout capabilities for increasing the efficiency of the interface design and layout.

module options,**New UI System**Defaults are ticked. For compatible history items and old versions, the option is also available for the use of developer. **Classic UI System**or **Enable two systems simultaneously UI**. The need to be aware is to use two sets simultaneously. UI The system will increase the final volume of the builder package, as shown in figure 1-2.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-2.png) 

(Figures 1-2)

<span id="12-2d灯光"></span>

### 1.2 2D light

The 2D light module is used to support lighting effects in 2D scenes. When using 2D light-related component, the module must be enabled.

When adding 2D light to IDE, the system automatically ticks the corresponding engine library, as shown in figure 1-3.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-3.png)  

(Figures 1-3)

<span id="13-2d线渲染器"></span>

### 1.3 2D line REDERER

The 2D line renderer module is used to draw lines and path effects.

When using a 2D line renderer component, the module is optional and IDE is automatically enabled when adding a component, as shown in figure 1-4.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-4.png) 

(Figures 1-4)

<span id="14-2d拖尾"></span>

### 1.4 2D tailings

2D Drag-tailing module is used to achieve visual effects of the kinetic trajectories.

When using 2D drag-end renderer component, the module has to be ticked, IDE will automatically complete the ticking when adding component, as shown in Figure 1-5.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-5.png) 

(Figures 1-5)

<span id="15-2d粒子"></span>

### 1.5 2D particles

The 2D particle module is used to support the rendering and play of 2D particle system.

When using 2D particles renderer component, the module must be enabled and IDE automatically detects and ticks, as shown in Figure 1-6.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-6.png) 

(Figures 1-6)

<span id="16-瓦片地图"></span>

### 1.6 tiles

The tile map module is used to support the scenario structure TileMap.

When using tile floor component, the module is an option. IDE Automatically ticks when adding a component, as shown in figure 1-7.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-7.png) 

(Figures 1-7)

<span id="17-物理系统"></span>

### 1.7 Physics systems

LayaAir Default integration **Box2D  physics engine**, which is provided simultaneously with **JS Version** and **Wasm Version**, the developmenter is free to choose according to need, as shown in figure 1-8.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-8.png) 

(Figures 1-8)

Developer can choose the JS or Wasm version itself, or even custom 2D physical system (reference documents: [Custom physics english](/3d/advanced/customphysicsengine/))

The physical system module must be enabled when using any physical-related component,IDE automatically ticks the corresponding engine library when adding the physics component, as shown in figure 1-9.

 ![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-9.png) 

(Figures 1-9)

<span id="18-spine-动画"></span>

### 1.8 Spine Animation

The Spine Animation Module is based on the operation of the Spine official JS running library for fit and optimized performance, currently supported in version **Spine 3.7–4.2**, as shown in Figure 1-10.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-10.png) 

(Figures 1-10)

When using Spine Renderer Compont, the corresponding Spine Animation Module must be ticked and IDE automatically completes the ticking, as shown in Figure 1-11.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-11.png) 

(Figures 1-11)

It is important to note that the selected Spine module version must be consistent with the Spine resource version and does not support the multi-version Spine animation mix, which would otherwise result in animated resources not playing properly.

<span id="19-导航寻路"></span>

### 1.9 Navigational search

The navigation search module is used to support path search and navigation logic in 2D scenarios.

When using the Navigator Search Associated Module, the module must be enabled and automatically ticked IDE when adding the Component, as shown in Figure 1-12.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-12.png) 

(Figures 1-12)

The navigation search module also provides **JS Version** with **Wasm Version**, default uses JS versions, and the developer can switch according to demand, as shown in Figure 1-13.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-1-13.png) 

(Figures 1-13)

<span id="110-内置骨骼动画"></span>

### 1.10 built-in skelletal animation

The built-in skelletal animation module is used primarily for the skelletal animation program in the historical version of LayaAir, which is to convert Spine or DragonBones animations to `.sk` format.

Due to the relative limited functional support of the program for Spine and Dragon Animation, some advanced features are not usable.**Only recommended for use when compatible with history items** In new project, priority is given to using the Spine Animation Runtime module.

<span id="23d-模块组"></span>

## 2 - 3D module group

The 3D module group contains the engine functionality modules that are commonly used in the 3D project development, as shown in figure 2-1. Developmenter can be ticked as required according to project requirements.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-1.png) 

(Figure 2-1)

<span id="21-3d-核心模块"></span>

### 2.1 3D Core module

3D Core module is all **3D project must enable base engine library**.

If the item is a pure 2D project, the ticking of the module can be removed to reduce unnecessary package size and running costs.

<span id="22-3d-拖尾"></span>

### 2.2 3D Drag tail

3D drag tail module to support drag tail rendering in 3D scenes.

When using 3D drag tail component, the module is optional, IDE Automatically detects and ticks when adding components, as shown in figure 2-2.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-2.png) 

(figure 2-2)

<span id="23-3d-粒子"></span>

### 2.3 3D Particle

The 3D particle module is used to support the rendering and play of 3D particle system.

When using 3D particles renderer component, the module must be enabled, IDE When adding a component, the check is automatically completed, as shown in figure 2-3.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-3.png) 

(figures 2-3)

<span id="24-3d-后处理"></span>

### 2.4 3D Reprocessing

The 3D reprocessing module is used to support the late-processing effects of the camera.

After enabling the 3D camera reprocessing function and creating examples of reprocessing, the module is optional and IDE automatically ticks the corresponding engine library, as shown in figure 2-4.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-4.png) 

(Figures 2-4)

<span id="25-物理系统"></span>

### 2.5 Physics system

3D physical system modules built into multiple mainstream physics engine realization, comprising **Bullet** and **PhysX**, with simultaneous availability **JS Version** and **Wasm Version**, as shown in figure 2-5.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-5.png) 

(figures 2-5)

The developer will choose the JS or Wasm to match the physics engine, depending on the performance needs and platform environment, and will also support custom 3D physical systems. (Reference documents: [Custom physics english](/3d/advanced/customphysicsengine/))

When using any 3D physical-related component, the module must be enabled, and automatically ticked when theIDE component is added, as shown in Figure 2-6.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-6.png) 

(Figures 2-6)

<span id="26-导航寻路"></span>

### 2.6 Navigational search

The 3D navigation search module supports path search and navigation functions in three-dimensional scenarios.

This module is a mandatory option when using 3D navigational search-related components, IDE Automatically ticks when adding component, as shown in figure 2-7.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-7.png) 

(Figures 2-7)

The module also provides **JS Version** with **Wasm Version**, default uses JS versions, and the developer can switch according to actual needs, as shown in figure 2-8.

![](/zh/3.3/basics/ide-projectsettings-enginemodule-2-8.png) 

(Figures 2-8)

<span id="27-gltf-动态解析器"></span>

### 2.7 GLTF Dynamic Parser

♪ When in ♪ IDE Direct use in glTF Do not need to enable resource **GLTF Dynamic Parser** Module.

Only dynamically load and parsing by code glTF When model resources are available, the module needs to be ticked to support glTF The resource is parsed when running.



<span id="3通用模块组"></span>

## 3. Generic module groups

The generic module group contains generic engine functionality modules that can be applied simultaneously in **2D and 3D projects**. At present, the generic module group contains only **Program blueprint module**.

<span id="31-程序蓝图"></span>

### 3.1 Blueprint of procedures

The program blueprint module is used to support visualization programming and to help the development of a logical set-up without, or only a small number of, code writings, through node logical editing, thereby enhancing the efficiency of development and project maintenance.

This module must be enabled when the program blueprint function is used in the project.



<span id="4其它模块组"></span>

## 4. Other module groups

<span id="41-硬件设备支持"></span>

### 4.1 Hardware equipment support

The hardware equipment support module will be enabled before the project can call the relevant Web API provided by the browser to access hardware equipment capabilities such as **gyroscope, accelerometer, geographic location, camera, microphone.**.

<span id="42-worker异步加载器"></span>

### 4.2 Walker Achilles heel loader

The Worker Astral Loader module is used to support the anthropological resource processing capability of **WorkerLoader**, primarily to decode the photo resources in WebWorker, thereby reducing the main line load and increasing the performance.

<span id="43-2x版本文件格式支持"></span>

### 4.3 2.x version file format support

The module is used to support the code. **Dynamic Load LayaAir 2.x Engine Format** It's... `.ls` and `.lh` Documentation.

It should be noted that this module does not affect the use of LayaAir 2.x format resources in IDE, and that the corresponding format resource files in IDE may be used normally even if the module is not ticked.

<span id="44-tiledmap支持"></span>

### 4.4 TiledMap Support

TiledMap Support module used in **Direct loading and use of third parties in code TiledMap map resources**.

If the TiledMap map resource is imported to IDE and used through IDE built-in **Tile Map Layer** component, only the tile-level map matching module will have to be ticked and the module will not need to be enabled.

