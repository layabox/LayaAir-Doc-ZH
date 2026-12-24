---
title: "LayaAir3 Guide for Unity Developers"
slug: "basics/unitytolayaair"
---

> The LayaAir-IDE version used in the preparation of this document is 3.2.1

Unity is the three-D engine locomotive at the mobile end. LayaAir is the main 3D engine locomotive at the market with HTML5.

Instead of Unity, the LayaAir engine focuses more on the platform than on public, not only supporting public installation packages for mobile platforms (Andrew, iOS, HarmonyOS Next), but also supporting public installation packages for Windows platforms, especially HTML5 web platforms, and Minigame platforms (micro-telephone, shivering, scavenging, paying treasures, OPPO, vivo, millet, etc.). For example, Engineering Fundamentals packages are smaller, more efficient and more performing.

More and more markets are tilting toward mini game and web market developer, which has begun to turn to the LayaAir engine to gain better user experience and more comprehensive platform public effects. And to save a lot of R&D costs.

This document therefore provides an overview of the main technical differences in LayaAir for users familiar with Unity and helps Unity Development fast getting started LayaAir engines.



Download the LayaAir editor to click [Here.](/en/download/) and clone engine source click [Here.](https://github.com/layabox/LayaAir).

<span id="一概述"></span>

## 1. Overview

### 1.1 LayaAir-IDE

Development using LayaAir is highly dependent on LayaAir-IDE. The functions of the Unity Editor (Figure 1-1) and LayaAir-IDE (Figure 1-2) regions are compared as follows, and the same colours represent the same functions.

![1-1](/zh/3.2/basics/unitytolayaair-1-1.jpg)

(Figures 1-1) Unity Editor

![1-2](/zh/3.2/basics/unitytolayaair-1-2.jpg)

(Figure 1-2) LayaAir3-IDE Editor



<span id="12-面板术语简表"></span>

### 1.2 Summary of panel terminology

LayaAir supports [Custom Layout](/basics/ide/layouts/), which can drag and drop panels, pop up suspended displays, etc. When used, you can also click on the icon " Is it? " at the top right corner of the panel to see the relevant document description. The following table left side is the term used in Unity, and the right side is the corresponding term (or similar) LayaAir-IDE.

| Unity                | LayaAir                                                      |
| -------------------- | ------------------------------------------------------------ |
| Toolbar              | Menu Bar                                                       |
| Hierarchy            | [hierarchy](/basics/ide/hierarchy/)                           |
| Project              | [Project resources](/basics/ide/assets/) / [Small](/ide/uieditor/widgets/) |
| Play/Pause/Step      | [Preview in IDE / browser / Moveend Preview / PCend Preview Options](/basics/ide/game/) |
| Scene View/Game View | [Scene](/basics/ide/shortcutkeycombinations/) / [Animator Controller](/ide/animationeditor/anicontroller/) / [preview and run](/basics/ide/game/) / [Project Settings](/basics/ide/projectsettings/) |
| Console              | Console / [Animation of Time Axis](/ide/animationeditor/timelinegui/) |
| Inspector            | [Property Settings](/basics/ide/inspector/)                       |



<span id="13-项目和文件"></span>

### 1.3 PROJECTS AND DOCUMENTATION

The LayaAir project, like the Unitity project, is maintained in a dedicated catalogue structure and has its own project file, which is expanded by the name `.laya`.

[Project Directory](/basics/ide/projecfolders/) contains different subdirectories, preserving the asset content and source code of the game, as well as various configuration files.

In LayaAir, the directory for the preservation of game assets is the **Assets** folder, the source code (TypeScript class) which can be stored under the **src** directory for ease of management.

In LayaAir, some of the most common types of documents are supported:

| Asset type | Supported Format                          |
| -------- | ----------------------------------- |
| 3D       | .fbx、.obj、.gltf、.glb             |
| texture     | .png、.jpg、.tiff、.tif、.tga、.dds |
| Audio     | .mp3、.wav                          |
| Video     | .mp4                                |
| Fonts     | .ttf                                |



<span id="二资产"></span>

## Assets

<span id="21-常见资产类型"></span>

### 2.1 Common types of assets

The following are the common resources in LayaAir:

| Suffixes for files         | File type description           |
| :----------------- | :--------------------- |
| **.ls**            | Scene file.             |
| **.lh**            | prefab document.           |
| **.shader**        | Shacher file.           |
| **.bps**           | Shader Blueprint file.       |
| **.bpsf**          | Shader Blueprint function file.   |
| **.bp**            | Program blueprint document.         |
| **.lmat**          | Data file.         |
| **.bundledef**     | Script set defines the file.       |
| **.cubemap**       | Cube texture file.       |
| **.rendertexture** | The render texture file.         |
| **.tex2darray**    | 2D texture set file.         |
| **.lavm**          | Animated mask file.         |
| **.mcc**           | 2D Animator Controller file.     |
| **.mc**            | 2D animated data file.       |
| **.controller**    | 3D Animator Controller file.     |
| **.lani**          | 3D animated data file.       |
| **.atlascfg**      | Auto atlas profile.     |
| **.lighting**      | Lightmap bake configuration file. |
| **.fnt**           | bitmap font file.         |



<span id="22-从unity导出资源到layaair"></span>

### 2.2 Export resources from Unity to LayaAir

If you want to export the resources from the Unity project to LayaAir for development, you need to use the "Unity resource export plugin".

It should be noted that this plugin does not support the export of all types of resources, and that specific support and usage methods are referred to in the [Unity Resource Export Plugin](/3d/advanced/unity/) document.



<span id="三开发流程"></span>

## III. DEVELOPMENT PROCESS

<span id="31-基础使用流程"></span>

### 3.1 Basic use processes

The development process can be understood by reference to the document ["Development Process: Hello World"](/basics/ide/helloworld/), which includes environmental configuration, creation a project, basic settings, running debugging, etc.



<span id="32-ui编辑"></span>

### 3.2 UI Editor

In LayaAir, if it is a pure 2D item, delete "Scene3D" node" directly from the scene. Developer can edit UI using various kinds of [Small](/ide/uieditor/widgets/).



<span id="33-蓝图与ts"></span>

### 3.3 Blueprints and TS

When a game is developed in LayaAir, the script code is prepared for logical control, and the script needs to be developed in the TypeScript language.

The program blueprint function allows a program to write a screent interface or expands the built-in UI control.

The program blueprint can be used with reference to the [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/) document.



<span id="34-动画编辑"></span>

### 3.4 Animation editing

Similar to the creation and editing of animations in Unity, LayaAir provides related functionality.

If you create an animated file, edit a custom animated image, reference document ["The Animation of Time Axis."](/ide/animationeditor/timelinegui/).

If animated files are available, you can refer to the ["Animator Controller"](/ide/animationeditor/anicontroller/) document and learn how to use animated files. 



<span id="35-渲染"></span>

### 3.5 Rendering

Both LayaAir and Unity can achieve a variety of effects through Shader by applying Shader to the material and then to the object.

Use 3D shader reference [Custom Shader 3D](/3d/advanced/customshader/) documents, and use 2Dshader reference [Custom Shader2D](/2d/advanced/customshader/) documents.



<span id="36-物理系统"></span>

### 3.6 Physics systems

LayaAir contains 2D physics engine from Box2D, and 3D physics engine from Bullet, PhysX.

2D physics engine use reference document [2D Physical Editor](/ide/physicseditor/physics2d/), 3D physics engine use reference document [3D Physical Editor](/ide/physicseditor/physics3d/).

Of course, a developer can also use a variety of physics engine to directly switch the use of other third party physics engine using the physical interface of the LayaAir engine, which can refer to the [Custom physics engine library](/3d/advanced/customphysicsengine/) document.



<span id="37-自定义插件"></span>

### 3.7 Custom Plugins

LayaAir-IDE supports user custom plugins and develops more extension features. The plugin system covers most of the features on the basis of the Element framework. Plugins do not need to study the relevant front-end frames, and custom plugins can be completed only using the UI framework provided by IDE.

Develop plugins in LayaAir-IDE for reference [Plugin Development Notes](/ide/layapackage/plug-in/) Document, import plugin reference using LayaAir Asset Store [Plugin Import Use Description](/ide/layapackage/pluginimport/) document.



<span id="38-构建发布"></span>

### 3.8  build  publish

The LayaAir public project supports a number of platforms, allowing the project to be developed in one instance and run on each platform. At the same time, the same code ensures consistency in the game experience across platforms.

Do it first when building public [General](/released/generalsetting/), and then configure the options for each platform. The currently supported platforms are:[Webend](/released/web/), mini game platform ([WeChat Mini Game](/released/minigame/wechat/)、[Douyin mini games](/released/minigame/bytedance/)、[OPPO Mini Game](/released/minigame/oppo/)、[vivo mini game](/released/minigame/vivo/)、[Xiaomi Quick Game](/released/minigame/xiaomi/)、[Alipay mini game](/released/minigame/alipaygame/)、[Taobao Mini-Games](/released/minigame/tbgame/)), mobile end ([Android](/released/native/build-tool/)、[iOS](/released/native/build-tool/)、[HarmonyOS NEXT](/released/native/build-harmony/)), PCend() [Windows](/released/native/build-windows/)）



<span id="四layaair引擎生态"></span>

## iv. LayaAir Engine Ecology

For Unity developer, LayaAir's curriculum, community, Asset Store can help them to quickly master the use of LayaAir.

<span id="41-教程"></span>

### 4.1 Curriculum

The LayaAir official provided documentation and video instruction.

In addition to the documents for the modules mentioned in this section, more details can be found in the directory that you click on left side.

For a video tutorial, please see LayaAir's [Site B Home Page](https://space.bilibili.com/1736809941).



<span id="42-开发者社区"></span>

### 4.2 Community developer

Once entered [Community](https://ask.layaair.com/), questions can be asked, experiences shared, feedback on BUG, etc. in the community.



<span id="43-资源商店"></span>

### 4.3  Asset Store

The Asset Store help developer is profitable in engine ecology and can also help them to develop products more efficiently and at lower cost.

LayaAir3[Asset Store](https://store.layaair.com/) allows a developer to add free or fee-paying resources to development projects in Asset Store. Supports developer certification to become an individual or a firm developer to upload IDE-based plugins, or artist resources, sound resources, development tools, projects or functional Demo source, etc.

The Asset Store uploading process can be viewed in [Video Tutor](https://www.bilibili.com/video/BV1oQ4y1E7j3/?share_source=copy_web&vd_source=f3dd357b10b2bb3c4e1be310439eb5cd).



<span id="五常见问题"></span>

## 5. Frequently Asked Questions

**How do Windows have multiple LayaAir-IDE versions locally?**

There is only one installation, but it does not affect the green version. You can copy the current version to another directory, send the main program (.exe) to the desktop in a quick way, and use the green version. Next time you install it, it will not be covered.



**What's going on?**

If software such as a virtual machine is installed, a virtual network card may be created, leaving the cell phone and PC outside the same local area network.`ipconfig` After the command is found, set the preview address in the Project Settings panel of LayaAir-IDE.

![5-1](/zh/3.2/basics/unitytolayaair-5-1.png)

(Figure 5-1)



**Why is the name shown in IDE not Chinese?**

If you want the name of the application to be shown in Chinese, check the " Allow for translation engine symbols " in the " Edit-> Preferred " panel in the menu bar.

![5-2](/zh/3.2/basics/unitytolayaair-5-2.png)

(Chart 5-2)



**What's the measurement unit in the physical system?**

In the LayaAir-IDE's Project Settings panel, you can customize the length unit conversion ratio.

![5-3](/zh/3.2/basics/unitytolayaair-5-3.png)

(Figures 5-3)



**Why are some modules unusable?**

In the LayaAir-IDE, you need to check the corresponding modules in the Project Settings panel. Otherwise, you will get an error at runtime saying the module or method cannot be found.

![5-4](/zh/3.2/basics/unitytolayaair-5-4.png)

(Figures 5-4)



**Is WebGPU supported?**

Yes, it does. You need to check the option in the Project Settings panel to enable it.

![5-5](/zh/3.2/basics/unitytolayaair-5-5.png)

(Figures 5-5)

































