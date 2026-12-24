---
title: "Overview of the Layaair3 engine function"
description: "LayaAir3 When the engine is run by it, IDE Integration Development Environment, fullplatform public and AI Tool chain formation. This section provides a brief overview of large blocks of functionality and helps develop a holistic understanding of the problem."
slug: "basics"
---

LayaAir3 It is a 2D/3D engine for the entire platform, which covers games, education, advertising, digital twin, meta-cosm AR/VR In terms of product structure, these include:**Engine running**、**IDE Integration Development Environment**、**Item public**♪ And towards ♪ AI Synergy. **MCP / CLI Tool chain**。

Only a large section of functionality is available for this section. Details can be found in the corresponding subject document by sidebar or in the document [Engine API](/docs/en/3.4/api/index.html).



<span id="一引擎运行时"></span>

## I. Engines when running

The bottom of the engine supports open programmable render pipeline, subgenerational PBR Render flow, ClusterLighting more light source, Forward+, etc. rendering capacity; the backend covers **WebGL / WebGPU** and modern graphics such as **OpenGL ES、DirectX 12、Metal、Vulkan** on the side of the Native API. For developer, it can be understood from generic capabilities, 2D, 3D, and 3.

<span id="11-渲染与图形基础"></span>

<span id="11-general-parts-of-the-engine"></span>


### 1.1 Rendering and Graphics Foundation

- Multiend Rendering Driver (Multiple Rear Driver) WebGL、WebGPU、OpenGLES、LayaX Original Graphic Bridge, etc.)
- Programable render pipeline and Rendering Path (including Forward+ et al.)
- PBR / BlinnPhong / Unlit et al. model and lighting
- ClusterLighting More light source, shadow, reflection probe, volume global lighting (Volumetric GI)
- Reprocessing (Bloom, deep view, colour classification, AO, etc.) and CommandBuffer
- Calculate Shader (Compute Shader, dependent) WebGPU (Equivalence)
- LOD / HLOD Render optimization for static batches etc.

<span id="12-引擎通用能力"></span>

### 1.2 Engine General Capabilities

- **Network**: HTTP Request, WebSocket
- **Load**: Load and manage resources such as text, JSON, XML, binary, audio, video, atlas, model, scene, Shader, bone/Spine
- **ECS Component System**: component, script life cycle, scene management
- **Scene and none**: Scene management, node tree, activation/visibility, father and son
- **Events and interactions**: Send/seek/catch; mouse, keyboard, touch, handle/ VR input
- **Multimedia**: Audio, video play
- **Time and Animation Foundation**: Timers, slows (Tween)
- **Math Tool**: vector, matrix, quadruple, ray, interpolation, Bézier, random, etc.
- **object pool**, common type of tool
- **Browser / Device Interface**: Browser wrapping; gyroscopes, accelerometers, geographic location, etc.
- **Screen Adaptation** and multi-resolution strategy
- **Platform fit**: Micro-letters, tremors, payment treasures, OPPO, vivo, millet, scavenger, tit, mini game/fast app run. ]

<span id="13-2d-引擎"></span>

<span id="12-2d-engine"></span>

<span id="13-3d-engine"></span>


### 1.3 2D Engine

- **2D Display Object**: Sprite sprite and container, Area2D area, base drawing command
- **2D Camera**: Camera2D View and Follow
- **2D Text**: base text, HTML rich text, BitmapFont bitmap font
- **2D Animation**: atlas/ frame-by-frame animation, slow animation, time-axis animation, bone animation, Spine animation, Animator2D state machine
- **Classic UI System**: Image, Button, Label, TextInput/ TextArea, CheckBox, Radio, ComboBox, List/Tree, Panel, ScrollBar, Slider, ProgressBar, Tab, ViewStack, ColorPicker, Dialog, etc.
- **New UI System (FairyGUI co-constructed)**：GWidget、GImage、GButton、GList、GTree、GPanel Controls, connections, layout, scrolling, selection, windows and windows, internationalization, etc.
- **2D Render Extension**: 2D mesh (Mesh2D), 2D lines (Line2D), 2D tails, 2D particles, 2D machine and custom 2D Shader, 2D after processing
- **2D Light and Shaw**: Directing light, Sprite Light, Free Light, spot light, shield
- **2D physics**: Box2D (rigid body, collator and multiple joints)
- **2D Search / TileMap**: NavMesh2D, TileMap Layer and editor matching capabilities
- **UI Effect**: mask, filter, etc.
- **2D/3D mix**: Embedded 3D in 2D node, open data field view, etc.

<span id="14-3d-引擎"></span>

### 1.4 3D Engine

- **3D Display Object**: Sprite3D node with packaging, 3D with coordinate system
- **3D Scene Environment**: Environment light, environmental reflection, sky box, fog effect, lightmap
- **3D Camera**: Perspective/problem, crop, render target, camera animation
- **3D  lighting**: direct light, light, spotlight, shadow
- **Mesh with Rendering**: MeshFilter / MeshRenderer, pixel lines, tailings, Spine3D rendering
- **Total and texture**: BlinnPhong, Unlit, PBR, glTF PBR, particles/trawtails/sky material; 2D/3D texture, Cubemap, RenderTexture, etc.
- **Particle and special effects**: 3D parte system, tailing, VFX Graph (extension capacity)
- **3D physics**: Bullet, PhysX; rigid body, static collisions, role controllers and multiple constraints
- **3D Animation**: skelletal animation, rigid body/ maternal animation, time axis, Animator Controller, IK, animated baking
- **Custom** with Shader Blueprint
- **Advanced Render**: refraction probe, volume GI, reprocessing, CommandBuffer, static mass, etc.
- **Navigator search.**: NavMesh, Agent, barriers, links and changes in volume, etc.
- **glTF / WebXR / 3D UI**



<span id="二ide集成开发环境"></span>

<span id="2-ide-integrated-development-environment"></span>


## II. IDE (Integration Development Environment)

LayaAir3-IDE provides visual editing, preview and debugging, asset management, and extensions. Its tools can be grouped into common panels, 2D, and 3D.

<span id="21-通用模块"></span>

### 2.1 Common module

- Hierarchy panel, Assets panel, scene panel, Game panel
- Inspector, Console Panel
- Time-axis motion screen, Animator Controller panel
- Project Setings (Run Consultation, Engineering Modeles, UI Systems, Physics, WebGPU, Startup Page, Statistics, Script Communication, Preview Services, preset values, etc.)
- set dependency panel, frame debugger
- Panel layout and shortcuts
- IDE Plugin Development, Asset Store
- Project Directory, Start portal, screent component with run-time shript workflows

<span id="22-2d-模块"></span>

<span id="21-2d-module"></span>

<span id="22-3d-module"></span>


### 2.2 2D Module

- 2D scene interaction and UI editor
- 2D small widgets (indicating objects, classics UI, new UI, skeletal animation node, etc.)
- 2D Camera, 2D Light, 2D Particle/Trail/Mesh Editor
- TileMap / TileSet Edit
- 2D Animation Editor (frame by frame, time axis, Animator2D)
- 2D Physics Editor
- 2D prefab, scene succession class and UI run script

<span id="23-3d-模块"></span>

### 2.3 3D module

- 3D scene editor and environment settings
- 3D cameras, lights and shadow configuration
- Mesh, maternal, texture and Shader resource editor
- 3D particle, drag tail, animated (time axis/state machine/baking) editor
- 3D Physics Editor
- Shader Blueprint, program blueprint
- 3D prefab, 3D UI, LOD etc. copont configuration

<span id="24-扩展与生态"></span>

### 2.4 Extension and ecology

- LayaPackage Plugin package mechanism, plugin import and upscaling
- Official/business value-added plugins (e. g. performance compliance, Addressable smart resource management, CPU particles, Spine bake, LOD, etc.)
- Unity / Cocos resource export plugin to facilitate migration from other tool chains



<span id="三项目发布"></span>

## 3. Project release

A development that can be directed towards Web, Mini game, and Native multi-end public.

<span id="31-web-发布"></span>

<span id="31-web-version-released"></span>


### 3.1 Web  publish

- Standard Web public: run directly or can also be input resources for Natalie packing
- Single file / Specific Web channel public (e. g. partial HTML5 distribution platform)

<span id="32-小游戏--快应用发布"></span>

<span id="32-mini-game-release"></span>


### 3.2 mini game / fast-applicable public

Provide platform-appropriate libraries and IDE fast public with the following common objectives:

- WeChat Mini Game, mini game, Alipay Mini Game
- OPPO / vivo / milli game or fast application
- Minni game, other suitable platforms.

<span id="33-native-打包发布"></span>

<span id="33-native-packaging-and-release"></span>


### 3.3 Native Packing Public

Supports a key or streaming line public to install packages/ executables to overwrite:

- **Move End**：Android、iOS、 HarmonyOS  NEXT（HarmonyOS）
- **Desktop**：Windows、macOS、Linux

The Native side can connect modern graphics API and provide local storage, file systems, networks, audio, WebView, hot update (e.g. DCC/Zip), Startup Page and screen orientations.

<span id="34-命令行与自动化"></span>

### 3.4 Command lines and automation

Support automation of processes such as build and public through **CLI / Command Line build** access CI.



<span id="四ai-与协同开发"></span>

## IV. AI and synergistic development

LayaAir3 From engine to IDE to gradually go through AI workflows to be easily developed in natural language or with Agent driving:

- **[LayaAir MCP](/basics/developmentenvironment/layaair-mcp/)**: let AI query engine API and operate projects, scenes and resources
- **[LayaAir CLI](/basics/developmentenvironment/cli/)**: Script creation, build, public and resource validation for Agent and CI Automation
- **[AIGC Workstation](/basics/developmentenvironment/aigc-workbench/)**: Generate and process 2D, 3D and audio resources in browser or IDE
- **[layaair-skills](https://github.com/layabox/layaair-skills)**: Upgrade AI Understanding of CLI Commands and Best Practices

A more detailed upper hand path, which can be referred to in the document "AI "to develop a course" and "AI This post is part of our special coverage Development Environment.



<span id="五如何继续阅读"></span>

## V. How to continue reading

As a result of the creation of the overall impression, it is proposed to enter as required:

| You want to know... | Suggested entrance |
|---|---|
| Engine history and service positioning | [Engine History and Services](/services/) |
| Structure and Module Relationship | [Engine Structure Overview](/basics/architecture/) |
| IDE How does it work? | [IDE Overview of key modules](/basics/ide/gui/) |
| Core programming concept | [Engine Core](/basics/common/loader/) (loading/scenario/node/event/ ECS et al.) |
| 2D / 3D Topic | Sidebar "2D development base" "3D development base" |
| Public to Platforms | Sidebar "Project public" related chapter |
| API Details | [LayaAir3 Engine API](/docs/en/3.4/api/index.html) |
