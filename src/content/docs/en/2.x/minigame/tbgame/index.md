---
title: "Taobao Mini Games"
description: "LayaAir 2.x tutorial on Taobao Mini Games."
slug: "minigame/tbgame"
---

## 1. Overview

Taobao Mini Games are built on the [Taobao Open Platform](https://open.taobao.com/) and distributed directly through consumer apps such as Taobao, Tmall, and Taote. They include raising, puzzle, merging, and building games for different age groups.

Taobao's [Mini Games overview](https://open.taobao.com/v2/doc#/abilityToOpen?docType=1&docId=121009&treeId=804) explains typical use cases and how to get started. See also the official [development guide](https://open.taobao.com/v2/doc#/abilityToOpen?treeId=776&docId=119114&docType=1).

Download the [Taobao Developer Tools](https://developer.taobao.com/) to preview and debug projects, test them on a device, and upload builds for review.

## 2. Publish a Taobao Mini Game

### 2.1 Install LayaAir IDE

LayaAir IDE includes the LayaAir engine, sample projects, visual UI and animation editors, and tools for writing and managing project code. Install a version that supports publishing to Taobao Mini Games.

[Download LayaAir IDE 2.13.4](https://ldc2.layabox.com/layadownload/?type=layaairide-LayaAir%20IDE%202.13.4)

### 2.2 Select the target platform

With LayaAir 2.0 or later, open the compiled project, click the red square Publish button, and choose Taobao Mini Games as the publishing platform.

<img src="/zh/2.x/minigame/tbgame-2-1-5a2dd63a.png" alt="Taobao Mini Games publishing platform in LayaAir IDE" style="zoom:80%;" />

The question mark beside the platform selector explains the available options. Configure the required settings and click Publish to generate the Taobao Mini Game project.

## 3. Create a project in Taobao Developer Tools

### 3.1 Set up your account

Register before previewing or debugging a Taobao Mini Game. Sign in to the [Taobao Open Platform](https://open.taobao.com/) with your Taobao developer account and create an application. Follow the [registration documentation](https://open.taobao.com/doc.htm?docId=121007&docType=1&spm=0.0.0.0.qtzgFm).

### 3.2 Import the project

After publishing the project from LayaAir IDE, open Taobao Developer Tools. Select Mini Games in the sidebar and click Open Project.

<img src="/zh/3.1/released/minigame-tbgame-3-1.png" alt="Open a mini game project in Taobao Developer Tools" style="zoom:80%;" />

Select the project path, choose the new Mini Game project type, and associate the application you created in step 3.1. Confirm to open the project.

![Project import settings](/zh/3.1/released/minigame-tbgame-3-2.png)

### 3.3 Preview and debug on a device

The preview generally requires enabling Cloud Build in Taobao Developer Tools.

![Cloud Build setting](/zh/3.1/released/minigame-tbgame-3-3.png)

To debug on a device, click Debug, wait for the QR code, and scan it with the Taobao mobile app.

![Device debugging](/zh/3.1/released/minigame-tbgame-3-4.png)

## 4. Q&A

**The game behaves differently on a device, or the IDE reports an error.** Use the device preview to verify behavior. Report errors in Taobao Developer Tools to Taobao.

**Scope differences.** Taobao Mini Games use `$global`. LayaAir's published JavaScript uses `var window = $global` to adapt to that scope. If you see an error such as `xx is undefined`, check whether the corresponding JavaScript file declares that variable.

**Subpackages.** After publishing with subpackages enabled, `game.json` lists each subpackage's name and path.

![Subpackage settings in game.json](/zh/2.x/minigame/tbgame-4-1-52405a8f.jpg)

When loading an asset from a subpackage, use the subpackage's name in the asset URL.

![Loading assets with a subpackage name](/zh/2.x/minigame/tbgame-4-2-5da8f712.jpg)
