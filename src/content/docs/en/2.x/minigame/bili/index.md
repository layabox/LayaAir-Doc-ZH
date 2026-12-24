---
title: "Create the first bilibili little game"
description: "LayaAir 2.x tutorial on Create the first bilibili little game."
slug: "minigame/bili"
---

## I. READY FOR THE DEVELOPMENT ENVIRONMENT

### #1 Download and install the LayaairIDE IDE

LayaAirIDE is an integrated development environment for the LayaAir engine, which brings together the LayaAir engine and example projects, visualizing editing such as UI, animation etc., and developing tools such as project code writing and management.**At LayaAirIDE_Version developers after 2.6.1 can publish the Bilibili small game items.**

**URL of the official web download** ：[https://ldc2.layabox.com/layadownload/?type=layaairide-LayaAir%20IDE%202.6.0beta](https://ldc2.layabox.com/layadownload/?type=layaairide-LayaAir%20IDE%202.6.0beta)



### #2 Download and install the Bilibili small game developers tool

The Bilibili small game developers tool is used mainly for preview and debugging of small game products, real machine testing, uploading, etc.. It is a necessary tool for small game development.

Developer tool, currently available only in the MAC version, is not supported in the Window version, and will be supported in the future, focusing on station B officials.

**Develop tool download addresses**：
http://miniapp.bilibili.com/small-game-doc/open/ide-update/



## II. Creating and distributing the Bilibili game project using LayaAirIDE

### 1 Example of a game to launch the bilibili game with LayaAirIDE

The 1.0 engine requires manual initialization of the Bilibili adaptor library.

Add appropriate code before engine initialization:

```typescript
as3: BLIMiniAdapter.init();   js或ts：Laya['BLIMiniAdapter'].init();
```

Engines above 2.0 no longer need to be adapted, but simply select the Bilibili game when the compiled item is released, e.g. by clicking on the red block release button and selecting the Bilibili game in the release of the platform field.

![img](/zh/2.x/minigame/bili-b1-0983324f.png)



File extraction is critical, due to the ability to upload and submit the 4M package of the Bilibili game. Only the files in the 4M package can be copied to the specified Bilibili item directory. The video game is identical to the micro-play.

![Figure: File extraction](/zh/2.x/minigame/bili-b2-5ee3c0dd.png) 
(Chart: File extraction function, click to browse, filtering only the selected 4M package files)

**Tips** ：

> Click to publish the question mark icon on the right side of the platform to see the details of the options.

Configures the content that you want to publish. Eventually you click to publish. You can generate the Bilibili play item.



## III. Creating small game projects using the Bilibili Developer Tool

### 1. Create Project

Opens the Bilibili Developer Tool, and in the popup panel clicks "+ " in the red box at the lower right corner to select the panel for the small game directory.

![img](/zh/2.x/minigame/bili-b3-0740e5fc.png) 

  Popup game project management panels, click on the project directory, pop up the game directory selection menu and select the biligame directory under the item ' s release folder.

  ![img](/zh/2.x/minigame/bili-b4-efa5d14d.png)

After selecting a good directory, the following graphs are presented:

![13](/zh/2.x/minigame/bili-b5-517219fc.png)

AppID can select " Test Good" first, and then click OK.

### #3, compiler of the Bilibili Developer Tool

After completing the creation of a small game item, the effects can be previewed and debuggered in the tool.

![13](/zh/2.x/minigame/bili-b6-6d63d045.png) 

Click for preview. Scanning the 2D code from BilibiliApp allows real machine previews:

![13](/zh/2.x/minigame/bili-b7-f44b714a.jpg)



Please visit more details about the Bilibili development toolhttp://miniapp.bilibili.com/small-game-doc/guide/intro/
