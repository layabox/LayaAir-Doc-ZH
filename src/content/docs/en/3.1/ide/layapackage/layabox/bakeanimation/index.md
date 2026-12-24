---
title: "3D Skeletal Animation Baking Plugin"
slug: "ide/layapackage/layabox/bakeanimation"
---

<span id="一插件概述"></span>

## 1. Plug-in overview

Animation baking is a special animation optimization solution. It pre-calculates all animations once; pre-computes all bone nodes and stores them in memory; the GPU directly reads the matrix values of the corresponding nodes from the memory; and performs rendering. By using animation baking, CPU consumption can be reduced because the GPU animation efficiency is higher than the CPU animation. For scenes that use a large number of skeletal animations, performance can be greatly improved.

- Advantages: high performance, which can be used for a large number of skelletal animation scenarios;

- Disadvantages: Animation cannot be smoothed to switch between drawings, animated mask cannot be used;



<span id="二使用说明"></span>

## 2. Instructions for use

<span id="21-导入插件"></span>

### 2.1 Import the Plugin

When the IDE Asset Store resource `添加至我的资源` is placed, in the `已购资源` list, click `在LayaAirIDE中打开`, pops up a Brownserver call IDE control and clicks again `打开LayaAirIDE`, as shown in Figure 2-1.

<img src="/zh/3.1/ide/layapackage-layabox-bakeanimation-2-1.png" alt="2-1" style="zoom:50%;" />

(Figure 2-1)

The control then moves the Layaair3-IDE and pops the imported resource window. Click on the window `import`, and when the import is completed, the import panel will eject the import completion and click on `确定` to complete the plugin import. As shown in chart 2-2.

<img src="/zh/3.1/ide/layapackage-layabox-bakeanimation-2-2.png" alt="2-2" style="zoom: 80%;" />

(Figures 2-2)

The interface after the import is completed is shown in Figure 2-3:

![2-3](/zh/3.1/ide/layapackage-layabox-bakeanimation-2-3.png)

(Figures 2-3)

**Plug-in update**

When the plugin 's developer releases a new version, the plugin does not proactively update the plugin for the user (some users may not want to upgrade), so the plugin developer needs to click manually on Asset Store to update before clicking `“在LayaAirIDE中打开”`.



<span id="22具体使用"></span>

### 2.2 Specific Usage

Refer to document [Animated Breading.](/ide/animationeditor/anibake/).