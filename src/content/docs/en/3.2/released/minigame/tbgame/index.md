---
title: "Taobao Mini-Games"
slug: "released/minigame/tbgame"
---

>Version >= LayaAir 3.1.1

<span id="一概述"></span>

## 1. Overview

The mini game refers to a developer based on [Open Platform for Poetry](https://open.taobao.com/) development, which is directed to hand-picking, cat-hunting, top-level consumer-hunting, and which provides age-appropriate games for predators and predators, which include class development, intelligence, synthesis, construction, etc.

It's recommended that the developer look at the officials' comments on the situation.[Introduction to Mini game](https://open.taobao.com/v2/doc#/abilityToOpen?docType=1&docId=121009&treeId=804), you can get an idea of the application, see the access guide, and so on.[Development guide](https://open.taobao.com/v2/doc#/abilityToOpen?treeId=776&docId=119114&docType=1)。

**Download and install a treasure-hunting tool**

[A tool to dig for treasures](https://developer.taobao.com/) is used mainly for preview and debugging of mini game products, real machine testing, uploading, etc.

> [General](/released/generalsetting/) Settings need to be made before the mini game public.



<span id="二发布为淘宝小游戏"></span>

## 2. Publishing as Taobao Mini-Games

<span id="21-选择目标平台"></span>

### 2.1 Select the Target Platform

In the build and publish panel, select Taobao mini-games as the target platform on the sidebar. As shown in Figure 2-1,

![2-1](/zh/3.1/released/minigame-tbgame-2-1.png)

(Figure 2-1)

Click "Build Taobao Mini-Game" or "Taobao Mini-Game" in the "Build Others" option to publish the project as a Taobao mini-game.

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.



<span id="22-发布后的小游戏目录介绍"></span>

### 2.2 Introduction to the Mini-Game Directory After Publishing

The directory structure after publishing is shown in Figure 2-2:

![2-2](/zh/3.1/released/minigame-tbgame-2-2.png)

(Figures 2-2)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

The resources directory and the scene file Scene.ls. Due to the limitations of the initial package of mini-games, it is recommended to plan the content of the initial package well and preferably place it in a unified directory for easy separation of the initial package.

**game.js**：

The entry file of the Taobao mini-game. The game project entry JS file and the adaptation library JS are all imported here. When the IDE creates the project, it has been generated. Generally, there is no need to modify it here.

**game.json**：

The configuration file of the mini-game. The developer tool and the client need to read this configuration to complete the relevant interface rendering and property settings. For example, the orientation of the screen.

**mini.project.json**：

The project configuration file of the mini-game. The file includes some information about the mini-game project. If you want to modify it, you can directly edit it here.

**my-adapter.js**：

The adaptation library file for Taobao mini-games.



<span id="三使用淘宝开发者工具创建小游戏项目"></span>

## 3. Creating Mini-Game Projects Using the Taobao Developer Tool

<span id="31-账号准备"></span>

### 3.1 Account Preparation

You need to be stationed when previewing and debugging the treasures. Developer needs to log in [Open Platform for Poetry](https://open.taobao.com/), log into its own developer account (the treasure-hunting account) and create applications. The specific operation can be referred to official [Document](https://open.taobao.com/doc.htm?docId=121007&docType=1&spm=0.0.0.0.qtzgFm), and the steps can be followed when you are successful.



<span id="32-导入项目"></span>

### 3.2 Importing the Project

After creating and publishing the Taobao mini-game project in the LayaAir IDE, open the Taobao developer tool. On the sidebar, select mini-games and click Open Project, as shown in Figure 3-1,

<img src="/zh/3.1/released/minigame-tbgame-3-1.png" alt="3-1" style="zoom:80%;" />

(Figure 3-1)

Then, select the project path, choose the option in the "Mini-Game - New" column for the project type, and the associated application is the one created in Section 3.1. Finally, click OK to open the project.

![3-2](/zh/3.1/released/minigame-tbgame-3-2.png)

(Figures 3-2)



<span id="33-真机测试与调试"></span>

### 3.3 Real-Device Testing and Debugging

After opening the Taobao developer tool, when previewing generally, it is necessary to check Cloud Build, as shown in Figure 3-3,

![3-3](/zh/3.1/released/minigame-tbgame-3-3.png)

(Figures 3-3)

Then you can preview and debug on a real device. As shown in Figure 3-4, click the debug button, wait for the QR code to be generated, and scan it with the Taobao APP on your mobile phone.

![3-4](/zh/3.1/released/minigame-tbgame-3-4.png)

(Figures 3-4)



<span id="四分包加载"></span>

## 4. Subpackage loading

I'll give you a little bit of how LayaAir IDE subcontracts to the treasures, developer.[General](/released/generalsetting/) set. The subcontracting can be loaded by checking to open the subcontract and then selecting the folder to subcontract, as shown in figure 4-1. Developer can also choose whether to open the remote package.

![4-1](/zh/3.1/released/minigame-tbgame-4-1.png)

(Figure 4-1)

Note that the remote package addresses need to be configured using the "CDN address of Ali Cloud" or "Blacklist configuration in applications created on [Open Platform for Poetry](https://open.taobao.com/). So, if the remote package addresses are local server addresses, there is a failure to download, etc.. The external server resource address of https is therefore better used and added to the white list field at the background of the mini game.

> Minni game Subcontract limit:
>
> 1) All sub-contracts of the entire sub-program are no more than 20MB.
>
> 2) individual subcontracts or masters may not exceed 2MB.
>
> Please refer to the treasures.[Official Documents](https://open.taobao.com/v2/doc#/abilityToOpen?docId=119146&docType=1)。

<span id="41-推荐使用根目录进行分包"></span>

### 4.1 It is recommended to use the root directory for subpackaging

Generally, when performing subpackaging as shown in Figure 4-1, the selected sub1 and sub2 are usually the resource root directories (under the assets directory), as shown in Figure 4-2,

![4-2](/zh/3.2/released/minigame-tbgame-4-2.png)

(Figures 4-2)

The situation after publishing is shown in Figure 4-3 (both sub1 and sub2 are root directories).

![4-3](/zh/3.2/released/minigame-tbgame-4-3.png)

(Figures 4-3)

At this time, when loading subpackages in the code, resources within the subpackage can be loaded:

```typescript
        Laya.loader.load("sub1/Cube.lh").then((res: Laya.PrefabImpl) => {
            // ......
        });

        Laya.loader.load("sub2/Sphere.lh").then((res: Laya.PrefabImpl) => {
            // ......
        });
```



<span id="42-特殊情况下多级目录的分包"></span>

### 4.2 Subpackaging with multi-level directories in special cases

Sometimes the subpackage selected by developers is not the resource root directory (under the assets directory), as shown in Figure 4-4,

![4-4](/zh/3.2/released/minigame-tbgame-4-4.png)

(Figures 4-4)

When subpackaging in this way, the result after publishing is shown in Figure 4-5 (neither sub1 nor sub2 is the root directory),

![4-5](/zh/3.2/released/minigame-tbgame-4-5.png)

(Figures 4-5)

At this time, when loading subpackages in the code:

```typescript
        Laya.loader.load("sub/sub1/Cube.lh").then((res: Laya.PrefabImpl) => {
            // ......
        });

        Laya.loader.load("sub/sub2/Sphere.lh").then((res: Laya.PrefabImpl) => {
            // ......
        });
```

During real-device debugging, a compilation error will occur, as shown in Figure 4-6.

![4-6](/zh/3.2/released/minigame-tbgame-4-6.png)

(Figures 4-6)

This is due to the restrictions of Taobao mini-games. Therefore, after publishing, developers need to modify the content in game.json, as shown in Figure 4-7, and change the name to a single directory name.

![4-7](/zh/3.2/released/minigame-tbgame-4-7.png)

(Figures 4-7)

At this time, when loading subpackages in the code, do not load them through the path but use the subpackage name for loading:

```typescript
        Laya.loader.load("subname1/Cube.lh").then((res) => {
            // ......
        });

        Laya.loader.load("subname2/Sphere.lh").then((res) => {
            // ......
        });
```

It is also to be noted that option `启动时自动加载` was ticked on the build public, and the automatically loaded sub-contract path needs to be changed to sub-contract names, as shown in figure 4-8.

![4-8](/zh/3.2/released/minigame-tbgame-4-8.png)

(Figures 4-8)

In addition, after changing the subpackage name, if the resources in the subpackage reference resources in the resources directory, attention should be paid to the hierarchical relationship, as shown in Figure 4-9. Therefore, it is not recommended that developers reference resources in other directories within the subpackage.

![4-9](/zh/3.2/released/minigame-tbgame-4-9.png)

(Figures 4-9)

In conclusion, if subpackaging is performed in the way described in Section 4.2, the subpackage name needs to be manually changed after publishing. Therefore, it is recommended that developers plan resources in the way described in Section 4.1 when managing resources to facilitate the final subpackaging.



<span id="五qa"></span>

## V.Q/A

**1. The machine does not match IDE performance, or IDE is misreported**

The real-device preview is the standard. If there are errors in the Taobao IDE, you can report them to Taobao.



**2. Field of play issues**

Minni game is a different field from other platforms.`$global` LayaAir is already in post-publish js, using `var window = $global`, if there is a "xx is undefined" in the process, check whether there is no declaration in the corresponding js.

