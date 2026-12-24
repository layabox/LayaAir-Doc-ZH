---
title: "Windows Publishing"
slug: "released/native/build-windows"
---

<span id="一简介"></span>

## 1. Introduction

Starting from LayaAir 3.2 version, it is supported to build and publish LayaAir projects to the Windows platform.

The published project can be run directly by clicking the.exe executable file.

> Prior to Windows public, the [General](/released/generalsetting/) set-up is required to ensure that sub-contracts are not ticked.



<span id="二发布为windows"></span>

## 2. Publishing as Windows

<span id="21-选择目标平台"></span>

### 2.1 Select the Target Platform

In the build and publish panel, select Windows as the target platform on the sidebar. As shown in Figure 2-1,

![2-1](/zh/3.2/released/native-build_windows-2-1.png)

(Figure 2-1)

Click "Build Windows" or "Windows" in "Build Others" to publish as a Windows project.

`打包资源`: The general recommendation is ticked. After ticking, the project resources are packaged separately for storage on the server end.

`混淆资源`: If ticked, resources are randomly confused when packed, the primary role being to avoid being scanned by the platform for certain sensitive functions at the time they are mounted.

`资源服务器URL`: Fill in the server address, note that index.js (as shown in figure 2-2) should be added after the address.

`热更新DCC`: reference [DCC Documentation](/released/native/layadcc-tool/).

`渲染模式`: There are two modes of rendering OpenGL and WebGL, which are usually defaulted to select OpenGL.

`导出VS项目`: After ticking, the public Windows project will not generate.exe files, and the developer will have to pack itself using the Visual Studio Compile, this option applies to developer with debugging needs after build public.

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.



<span id="22-发布后的小游戏目录介绍"></span>

### 2.2 Introduction to the Mini-Game Directory After Publishing

Publish as shown in Figure 2-2, check Package Resources, and fill in the Resource Server URL,

![2-2](/zh/3.2/released/native-build_windows-2-2.png)

(Figures 2-2)

The directory structure after publishing is shown in Figure 2-3,

![2-3](/zh/3.2/released/native-build_windows-2-3.png)

(Figures 2-3)

Among them, the resource directory is the packaged resources, as shown in Figure 2-4. The js directory and libs directory are the project code and engine libraries. fileconfig.json is the project configuration file, and index.js is the entry file of the project.

![2-4](/zh/3.2/released/native-build_windows-2-4.png)

(Figures 2-4)

The release directory is the project directory after publishing Windows. It can be seen that the.exe file has been automatically generated.

![2-5](/zh/3.2/released/native-build_windows-2-5.png)

(Figures 2-5)



<span id="三运行windows项目"></span>

## 3. Running the Windows Project

First, transfer the resources to the server. Here, anywhere is used to simulate a local server, as shown in Figure 3-1,

![3-1](/zh/3.2/released/native-build_windows-3-1.png)

(Figure 3-1)

Then, double-click the.exe file shown in Figure 3-2 to run the published Windows project.

![3-2](/zh/3.2/released/native-build_windows-3-2.png)

(Figures 3-2)

The running effect is shown in the animation 3-3,

<img src="/zh/3.2/released/native-build_windows-3-3.webp" alt="3-3" style="zoom: 60%;" />

(Animation 3-3)









