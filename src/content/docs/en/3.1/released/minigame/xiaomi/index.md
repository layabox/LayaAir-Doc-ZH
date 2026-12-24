---
title: "Xiaomi Quick Game"
slug: "released/minigame/xiaomi"
---

<span id="一概述"></span>

## 1. Overview

It is recommended to look at the Mi-Quick Game [Official Documents](https://dev.mi.com/distribute/doc/details?pId=1450) and the LayaAir engine documents are more engine-related.

There is no visualization development debugging tool in the Mi-Quick game, so only the LayaAir IDE has been configured to the relevant parameters, and then a button in the LayaAir IDE has been successfully created (to generate a rpk bag). As for debugging, the mode is the installation of an apk debugging environment in the Mi-phone, the selection of a rpk file in the apk, and the calibration of the mobile phone via the Chrome Brownser is connected to the PC with a data line.

>Before the millet game public, the [General](/released/generalsetting/) settings need to be performed.



<span id="二发布为小米快游戏"></span>

## ii. Public game for millet



<span id="21-选择目标平台"></span>

<span id="21-select-target-platform"></span>


### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as a millet fast game. As shown in Figure 2-1,

![2-1](/zh/3.0/released/minigame-xiaomi-2-1.png)

(Figure 2-1)

Click on the 'Build Mi-Quick Game ' or 'Build Other 'options to make the public project a Mi-Quick Game.

Here's what we're going to do with these functional parameters:

**1. Name of the game**

In Chinese, Chinese, English, for example. Applied to stores, desktop icons, windows, etc.. A good name is an important element of whether a game is insufficieble. Our advice is not to exceed six Chinese characters, which is too long.

**2. Game bag name**

The format of the playbag name is `com.company.module` The first com remains unchanged, the second is the name of the company and the third is the name of the project.`com.layabox.demoGame`。

**3. Game icons**

Game icons are also important game entrance signs, which, like the game name, are very important in terms of insulation elements. If the game icon is well designed, the game name rises well. The same position will get more hits than any other game. The game icon will need to provide a square size of `192*192`.

**4. Game version name**

The game version name identifies the actual functional release. For a major change, 1.0 may become 2.0; for a bug fix, 1.0 may become 1.1. Use version names such as “0.1”, “1.3”, and “5.0”.

**5. Game version**

The version of the game is not the same as the name of the version. This is the channel platform used to distinguish the version from the update. Each review must be at least +1, and it does not matter to test it. But the value here must be at least +1, and +N is also possible, never equal to or less than the previous version, and the recommendation is that the version of the review be returned to +1. Here, it is important to note that the game version must be integer.

**6. Minimum platform number**

The minimum platform number, which will be filled in by the platform version number displayed on the debugger.

**7. Log level**

The seven log levels, the first of which are in the order of the top to the top, are OFF, ERROR, WARN, INFO, DEBUG, TRACE and ALL, provide easy access to the operational status of the current process.

**8. Whether to use an official version of the signature**

If only a test version of debug is available, you can not be ticked here.

If ticked, the official version of the signature is enabled.

In the case of companies, a company normally uses only one signature, and if it already has a signature, it is recommended to use the signature of the company. If not, the public in IDE combines this function to facilitate the creation of a signature by the developer.

2 For individuals using a developer, you can use one official signature for more than one item. You only need to generate it once.

If the signature has been signed, the signature file is placed under the sign/ signature folder for the Laya project.

**9. Compression texture**

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.



<span id="22-发布后的小游戏目录介绍"></span>

<span id="22-introduction-to-the-mini-game-directory-after-release"></span>


### 2.2 Introduction to the Mini-Game Directory After Publishing

Click on version public, because the rpk public environment (for the generation of the rpk package) will be checked before the publish, and the download will start if there is no public environment.

The table of contents after public is shown in figure 2-2: 

<img src="/zh/3.0/released/minigame-xiaomi-2-2.png" alt="2-2" style="zoom:80%;" />

(Figures 2-2)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

The resources directory and the scene file Scene.ls. Due to the limitations of the initial package of mini-games, it is recommended to plan the content of the initial package well and preferably place it in a unified directory for easy separation of the initial package.

**main.js**：

The entry files for the Mi-Quick game, the JS files for the game items entry and the fit-out library are all introduced here. IDE create a project when it is generated and normally no movement is required.

**manifest.json**：

The project configuration file of the mini-game. The file includes some information about the mini-game project. If you want to modify it, you can directly edit it here.



<span id="三用小米快游戏调试器"></span>

## iii. Debugger with Mi-Quick Game



<span id="31-小米快游戏发布调试环境准备"></span>

<span id="31-xiaomi-quick-game-release-and-debugging-environment-preparation"></span>


### 3.1 Mi-Quick Game Public, Debug Environment Preparedness

1. Cellular telephones of the Mi brand (note that they must be MIUI 8.5 or more).

2- Download the test APP for the installation of millet and, upon entering [Download Page](https://dev.mi.com/distribute/doc/details?pId=1100), find a third step, which will be sufficient for direct downloads.

3. Chrome Brownser of PC computers and cell phone data connection.

4. Installation of node.js environment, detailed steps described in [Building Foundations](/basics/developmentenvironment/download/).

5. Installation of ADB.

> It is proposed to install [ADB](https://adbshell.com/downloads) because sometimes, because of authorization or other strange reasons. This would result in a failure to start the Chrame machine debugging properly. Therefore, the installation of ADB would verify the authorization to connect a mobile phone to a PC. If there is no USB debugging authorization problem, it could also not be installed.
>
> A simple reminder, downloads ADB Kits, downloads the compressed package and suggests that the pressure be removed to a path-simple directory (e.g. `D:\adb`). Remember to add an environmental variable (unknowing how to add a hundred degrees of environmental variables).



<span id="32-小米快游戏发布与接入完整流程"></span>

<span id="32-xiaomi-quick-game-release-and-access-complete-process"></span>


### 3.2 Mi-Quick Game Public and Access Full Process

<span id="321-安装并进入快应用调试器"></span>

<span id="321-install-and-enter-the-quick-application-debugger"></span>


#### 3.2.1 Installation and entry of fast-application debuggers

Installs the debugging APP (Quick Application Debugger) of the Mi-Quick Game on the mobile phone, as shown in figure 3-1. Click into it.

<img src="/zh/3.0/released/minigame-xiaomi-3-1.png" alt="Figure 3" style="zoom:67%;" /> 

(Figure 3-1)

<span id="322-在快应用调试器界面扫码安装小米快游戏的rpk包"></span>

#### 3.2.2 Scan the QR code in the quick application debugger interface to install the rpk package of Xiaomi Quick Game

After entering the quick application debugger, we can see the APP operation interface as shown in Figure 3-2. 

<img src="/zh/3.0/released/minigame-xiaomi-3-2.png" alt="3-2" style="zoom: 33%;" />

(Figures 3-2)

You can scan and install it, or connect USB data lines to send the rpk package in the public directory/dist directory to the mobile phone and install it through the dot `本地安装` button.

<span id="323-保持物理线路连接以及授权"></span>

<span id="323-maintain-physical-line-connection-and-authorization"></span>


#### 3.2.3 Maintenance of physical line connections and authorization

For more experienced developers, ensure that the USB mobile phone connection physical line is connected and that the USB debugging authorization is no problem, you can skip this step.

<span id="相关操作如下"></span>

<span id="the-relevant-operations-are-as-follows"></span>


##### The relevant actions are as follows:

1. Use mobile phone connection to maintain physical connection to PCs. Open the cell phone 's developer mode and open the USB debugging.

At this point, we'll be concerned about whether the cellular end has a hint as shown in figure 3-3 and, if so, the dot is sure to allow debugging.

<img src="/zh/3.0/released/minigame-oppo-3-4.png" alt="Figure 5-1" style="zoom:67%;" />  

(Figures 3-3)

2. Certification authorization.

When the USB debugging mode is authorized, we open the cd window at the PC end and enter adb devices, as shown in figure 3-4.

![Figure 5-2](/zh/3.0/released/minigame-xiaomi-3-4.png) 

(Figures 3-4)

In short, in this link, we need to ensure that the PC has the authority to debug the mobile device.

<span id="44-启动chrome调试环境"></span>

#### 4.4 Start the chrome debugging environment

A debugging environment without tools on the PC for the MiG game is connected to the mobile phone device through the USB and then, in PC command line mode, through `npm run debug` Commands to pull the Chrome debugger (provided that the PC is installed in Chrome Brownser) to connect to the real-phone environment, as shown in figure 3-5. When we can see it,`Debugger URL opened in Chrome.` This tip suggests that chrome has been successfully moved up.

![Figure 6](/zh/3.0/released/minigame-xiaomi-3-5.png) 

(Figures 3-5)

Or enter `chrome://inspect/#devices` in Chrome Brownser and find a cell phone option for connection after entering and click on `inspect`, as shown in Figure 3-6:

<img src="/zh/3.0/released/minigame-xiaomi-3-6.png" alt="3-6" style="zoom:67%;" />

(Figures 3-6)

After the operation is completed, as shown in Figure 3-7, you can debug the Xiaomi Quick Game project according to Chrome's debugging method.

![3-7](/zh/3.0/released/minigame-xiaomi-3-7.png)

(Figures 3-7)

At this point, the complete process of Xiaomi Quick Game from publishing to starting Chrome debugging has been introduced.



<span id="四小米快游戏分包"></span>

## 4. Xiaomi Quick Game Subcontracting

After the development is completed, the developer can subcontract the folders that need to be subcontracted, and other files in the project other than the subcontracted files are packaged into the main package.

> The size limit for the subpacking of the Mi-Quick Game
>
> - (a) All sub-contracts of the whole Mini game together do not exceed 10 M;
> - (b) Individual subcontracts/base packages should not exceed 5M;
> - Total compressed packages (including original packages and all sub-contracts;) do not exceed 20 M.

As shown in Figure 4-1, after clicking to enable subcontracting, select the folder to be subcontracted.

![4-1](/zh/3.0/released/minigame-xiaomi-4-1.png)

(Figure 4-1)

> Subcontracted APIs, etc., can be consulted [Mi official file](https://dev.mi.com/distribute/doc/details?pId=1112).

