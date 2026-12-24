---
title: "Cocos resource export plugin"
slug: "basics/developmentenvironment/cocostolayaair"
---

<span id="一关于插件"></span>

## 1. About plug-ins

As the LayaAir engine continues to develop, a growing number of developers have selected the LayaAir engine to develop the game. Some develppers have developed part of the game using the Cocos engine, but want to replace it. Cocos resources export plugins are a LayaAir plugin to migrate Cocos Creator project resources to LayaAir. The plugin converts the resource type supported to the Laya resource format by scanning resources and meta files in the Cocos project and automatically process common components (UI, mesh, lights, cameras, collider, rigid body, animation, etc.).



<span id="二使用基础"></span>

## II. Basis of use

Plugin download address: https://github.com/layabox/CocosMigrationPlugin/releases

![2-1](/zh/3.3/basics/developmentenvironment-cocostolayaair-2-1.png)

Environmental requirements:

Version LayaAir Version: 3.3.6 or more.

Cocos version: The Cocos Creator 3.x series is known to be supported, and the 2.x series is theoretically supported.



<span id="三使用方法"></span>

## III. METHODOLOGY OF USE

1. Download theset bindle and import the plugins into the project via the IDE import access feature. The process can be referred to in section II of [Package Manager and Resource Package Import Guide](/ide/layapackage/pluginimport/).

2. The main menu will add an option after importing set bindle: `迁移Cocos / 迁移Cocos项目资源`

![3-1](/zh/3.3/basics/developmentenvironment-cocostolayaair-3-1.png)

Click on this option to pop out a dialogue box twice:

- First dialogue box: Select **Source Cocos Resource Directory** (usually a directory under Cocos project `assets`, or a subdirectorate)

- Second dialogue box: Select **Target Laya Resource Directory** (must be a subdirectorate in the current Laya project `assets` directory)

4. Pending the completion of the conversion, a developer can view the control table output to see the migration progress and possible warning.



<span id="四已知局限与注意事项"></span>

## IV. Known limitations and concerns

1. Plugins will only convert extensions registered in `core/Registry.ts`, other types will be ignored or warned. The types of resources already supported are:

- Photo resources: png, jpg, jpeg, hdr
- Model resources: fbx, gltf, glb, obj
- Shader resources: effect
- Resource: mtl
- Animation resource: animgraph, anim
- Prefab and scene: prefab, scene

2. Some Cocos-specific component/material parameters may not have a matching map in Laya and require manual adjustment.

3. The conversion of custom Effect is not supported.

Differences between physical parameters (mass, friction, elasticity, etc.) and engine achievement may result in a lack of full alignment of operational effects with the original project



<span id="五拓展与二次开发"></span>

## V. Outreach and secondary development

Cocos resource export plugins are open source items and can be expanded by the developer according to its own needs.

1. New resource conversion:

- Yes. `core/assets` Add a new implementation `ICocosAssetConversion` Conversion classes for interfaces
- Yes. `core/Registry.ts` It's... `ConversionRegistry` Registered extension and conversion map

2. Add/ modify the conversion of:

- Add or modify the corresponding component conversion file under `core/components`

















