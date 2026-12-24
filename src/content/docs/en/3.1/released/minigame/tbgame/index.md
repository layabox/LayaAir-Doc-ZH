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



<span id="五引擎插件"></span>

## Engine Plugins

Engine plugins are game engines (as plugins) that are stored individually on a treasure-hunting client. When mini game is first started, you can re-use them directly or quickly download them in incremental quantities.



<span id="51-创建引擎插件"></span>

### 5.1 Creation of engine plugins

Developer needs [Open Platform for Poetry](https://open.taobao.com/) Creates engine plugins and creates the Demo project.

> A detailed step to check on the State of Poetry [Document](https://open.taobao.com/v2/doc#/abilityToOpen?docType=1&docId=121197&treeId=804).



<span id="52-使用引擎插件"></span>

### 5.2 Using engine plugins

The option " Whether to enable plugins " will need to be ticked, as shown in figure 5-1, when using the LayaAir-IDE public treasures mini game.

![5-1](/zh/3.1/released/minigame-tbgame-5-1.png)

(Figure 5-1)



<span id="53-淘宝开发者工具中的配置"></span>

### 5.3 Configuration of treasures developer tools

Following the presentation in section III, the LayaAir project is opened using the treasure-hunting developer tool in the manner shown in figure 5-2.

![5-2](/zh/3.1/released/minigame-tbgame-5-2.png)

(Chart 5-2)

When the item is opened, as shown in figure 5-3, the game.json file is opened and the configuration information can be seen:

![5-3](/zh/3.1/released/minigame-tbgame-5-3.png)

(Figures 5-3)

Of these, both PluginVersion and PluginId are available.[Open Platform for Poetry](https://open.taobao.com/) Seen in the control table.

`pluginVersion`: Engine plugin version number, uploading, writing engine plugin number to upload, as shown in Figure 5-4.

`pluginId`: AppId of the plugin can be viewed on the console.

`path`: Local folder path for engine plugins.

![5-4](/zh/3.1/released/minigame-tbgame-5-4.png)

(Figures 5-4)

When configuration is complete, click the Debug button to see the effect using the real machine sweep.

If we delete `path`, remote plugins will be automatically used, as shown in figure 5-5.

![5-5](/zh/3.1/released/minigame-tbgame-5-5.png)

(Figures 5-5)





<span id="六qa"></span>

## VI. Q& A

**1. The machine does not match IDE performance, or IDE is misreported**

The real-device preview is the standard. If there are errors in the Taobao IDE, you can report them to Taobao.



**2. Field of play issues**

Minni game is a different field from other platforms.`$global` LayaAir is already in post-publish js, using `var window = $global`, if there is a "xx is undefined" in the process, check whether there is no declaration in the corresponding js.

