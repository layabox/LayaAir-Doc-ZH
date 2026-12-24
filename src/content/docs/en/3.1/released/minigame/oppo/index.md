---
title: "OPPO Mini Game"
slug: "released/minigame/oppo"
---

<span id="一概述"></span>

## 1. Overview

It is recommended to look at OPPO mini game official [Document](https://ie-activity-cn.heytapimage.com/static/minigame/CN/docs/index.html), the LayaAir engine documents are more engine-related, and of course they mix applications for mini game interfaces, but a closer look at OPPO official files is certainly correct.

The OPPO official provides visualization tool, downloads it on [Here.](https://ie-activity-cn.heytapimage.com/static/minigame/CN/docs/index.html#/develop/games/ide), configures the parameters in LayaAirIDE and then makes a public key directly in LayaAirIDE (a rpk package will also be generated) and can be debuggered using the OPPO tool.

Another way of debugging is to install an apk debugging environment through the OPPO mobile phone, to open the rpk file in the apk, and then to connect the cell phone to PC data lines through the chrome.

>Before the OPPO mini game public, the [General](/released/generalsetting/) settings are required.



<span id="二发布为oppo小游戏"></span>

<span id="2-published-as-oppo-mini-game"></span>


## ii. Public for OPPO mini game

<span id="21-选择目标平台"></span>

<span id="21-select-target-platform"></span>


### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as OPPO mini game. As shown in Figure 2-1,

![2-1](/zh/3.0/released/minigame-oppo-2-1.png)

(Figure 2-1)

Click "OPPO mini game" in the "Build OPPO mini game" option or "Build Other" option to use the public project as OPPO mini game.

Let's start with the filling of these functional parameters.

**1. Name of the game**

Chinese characters are usually filled in, and in English as well. A good name is an important element of whether the game can be absorbed. OPPO is available in 6 Chinese.

**2. Game bag name**

The format of the playbag name is `com.company.module` The first com remains unchanged, the second is the name of the company and the third is the name of the project.`com.layabox.demoGame`。

**3. Game icons**

Game icons are also important game entrance signs, which, like the game name, are very important in terms of insulation elements. If the game icon is well designed, the game name rises well. The same position will get more hits than any other game. The game icon will need to provide a square size of `192*192`.

**4. Game version name**

The game version name identifies the actual functional release. For a major change, 1.0 may become 2.0; for a bug fix, 1.0 may become 1.1. Use version names such as “0.1”, “1.3”, and “5.0”.

**5. Game version**

The version of the game is not the same as the name of the version. This is the channel platform used to distinguish the version from the update. Each review must be at least +1, and it does not matter to test it. But the value here must be at least +1, and +N is also possible, never equal to or less than the previous version, and the recommendation is that the version of the review be returned to +1. Here, it is important to note that the game version must be integer.

**6. Minimum platform version**

The smallest version of the platform is completed by the platform version number displayed on the debugger.

**7. Log level**

The seven log levels, the first of which are in the order of the top to the top, are OFF, ERROR, WARN, INFO, LOG, DEBUG and TRACE, provide easy access to the operational status of the current process.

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

Post-publish catalogue structure as shown in Figure 2-2

<img src="/zh/3.0/released/minigame-oppo-2-2.png" style="zoom:50%;" /> 

(Figures 2-2)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

The resources directory and the scene file Scene.ls. Due to the limitations of the initial package of mini-games, it is recommended to plan the content of the initial package well and preferably place it in a unified directory for easy separation of the initial package.

**main.js**：

OPPO entry files are introduced here, and both the JS files and the adaptor library are introduced. IDE create a project when it is generated and normally there is no need to move here.

**manifest.json**：

The project configuration file of the mini-game. The file includes some information about the mini-game project. If you want to modify it, you can directly edit it here.



<span id="三chrome联调oppo小游戏"></span>

<span id="3-chrome-jointly-debugs-oppo-mini-games"></span>


## iii. Chrome Connecting OPPO Mini game

<span id="31-oppo小游戏发布调试环境准备"></span>

<span id="31-oppo-mini-game-release-and-debugging-environment-preparation"></span>


### 3.1 OPO mini game public, debugging environment preparation

1, OPPO brand cell phones.

2. Downloading and installing OPPO real machines to test APP "Quick Application" (OPPO mini game debugger)

Go to OPPO Network [Document](https://ie-activity-cn.heytapimage.com/static/minigame/CN/docs/index.html#/develop/games/use) to find the `安装 runtime.apk 包到 OPPO 手机上` column, which usually selects a new version for download.

Note that the version of the debugger contains the smallest platform version number in the document. At the time of the LayaAirIDE public, the smallest platform version number is matched here.

3. Chrome browser of PC computers and cell phone data conning.

4. Installation of node.js environment, where it is recommended to install a stable version 14.x.x (10.x.x with possible incompatibility over versions), Node Network: https://nodejs.org/en/。.

It's just downloading the installation. It's simpler. It's not detailed.

5. Installation of ADB

When OPPO public, through ADB push the rpk bag to the phone games directory, so this has to be loaded.

[ADB officer downloads: http://adbshell.com/downloads

> prompt, download ADB Kits, download the compressed package and suggest that the pressure be removed to a simple directory with a path (e.g. `D:\adb`. Remember to add an environmental variable (with hundreds of degrees of self-inflicted uncertainty about how to add an environmental variable).



<span id="32-oppo小游戏发布与接入完整流程"></span>

<span id="32-complete-process-of-oppo-mini-game-release-and-access"></span>


### 3.2 OPO mini game public and access complete

To make public OPPO smooth a little bit, there's some work to do.

First, the Node environment, ADB and Chrome must be installed.

Second, in the OPPO cell phone, access to `设置-> 其它设置-> 开发者选项`, the developer option and USB debugging must be opened, as shown in figure 3-1.

<img src="/zh/3.0/released/minigame-oppo-3-1.png" alt="Figure 1" style="zoom:67%;" /> 

(Figure 3-1)

In addition, make sure to install the OPPO mini game debugging environment "Quick Application", as shown in Figure 3-2.

<img src="/zh/3.0/released/minigame-oppo-3-2.png" alt="Figure 2" style="zoom: 67%;" /> 

(Figures 3-2)

Third, connect the PC and mobile phone with a USB data cable. An interface similar to Figure 3-3 will appear on the computer. For example, click on OPPO R9m in the upper left corner of Figure 3-3 to enter the phone storage.

![Figure 3](/zh/3.0/released/minigame-oppo-3-3.png) 

(Figures 3-3)

What should be noted on the mobile phone is that the screen remains lit and open. When publishing the OPPO mini-game in the PC's IDE, if a request for authorization information appears on the mobile phone, be sure to click OK to allow it. As shown in Figure 3-4.

<img src="/zh/3.0/released/minigame-oppo-3-4.png" alt="Figure 4" style="zoom:50%;" />  

(Figures 3-4)



<span id="33-真机调试与chrome输出"></span>

### 3.3 Real machine debugging and Chrome output

OPPO's debugging must be based on real machine debugging. PC's chrome can only output information and cannot see the screen.

If the preparations are OK, under normal circumstances, after the OPPO mini-game is successfully released in LayaAir IDE, the rpk package will automatically appear in the OPPO mini-game list of the mini-game (the IDE pushes it to the specified directory by calling ADB). As shown in Figure 3-5.

![Figure 5](/zh/3.0/released/minigame-oppo-3-5.png) 

(Figures 3-5)

Figure 3-5 `OPPO测试` The name of the game that we filled out when we were public. If we see our corresponding game name, it means normal public has succeeded. Clicking seconds to open our public game.

If you want to see debugging information. At this time, you need to open the chrome browser. Then enter in the input field:

```
devtools://devtools/bundled/inspector.html?v8only=true&ws=10.10.82.111:12345/00010002-0003-4004-8005-000600070008
```

Replace the example IP address `10.10.82.111` with the IP address of your phone. The port is 12345; if that fails, try 12346. Look up how to find your phone’s IP address if needed. **The PC and phone must be on the same local network segment.** Keep the mini-game page open on the phone while debugging.

If there is no problem, the effect is as shown in Figure 3-6, and the debugging log will be printed.

![3-6](/zh/3.0/released/minigame-oppo-3-6.png)

(Figures 3-6)

Release and debugging, if everything goes well, it will be completed.

<span id="34-发布未成功的处理经验"></span>

### 3.4 Publishing unsuccessful processing experience

The release document only talks about the use of functions. The above document is the process under smooth conditions. However, developers may not be so smooth, so here we talk about our experience.

**No games seen in debug list, what's the situation?**

If we fail to automatically send the rpk to the mini-game directory when publishing, then there will be no way to directly see the newly released mini-game in the list in Figure 3-5.

At this time, you can use adb to confirm the environment.

Enter command `adb devices` in cmd.

**1. Connections are irregular:**

![Figure 7-1](/zh/3.0/released/minigame-oppo-3-7-1.png) 

(Figures 3-7-1)

At this point, the developer needs to check whether the mobile phone connection and permissions are correct.

**2. Under normal circumstances of connection:**

![Figure 7-1](/zh/3.0/released/minigame-oppo-3-7-2.png) 

(Figures 3-7-2)

At this time, it means that the mobile phone has been successfully connected, and the developer mode and USB debugging have been turned on. At this time, you can try to restart OPPO's quick app apk and check the list information again.

**In normal connection** If a problem arises again, there may be a connection with the windows privileges, and there is a need to ensure that administrator privileges are used to activate LayaAirIDE.

For issues related to adb or mobile phone permissions, developers can learn by themselves.

------

Another option would allow us to copy the rpk package to **Under the games directory on the cell phone.** using manual models and to create it manually if there is no gay catalogue.

The rpk package is located in the release/OPPOgame/dist directory of the project.

 Copy the rpk file generated by publishing to the games directory stored on the mobile phone, as shown in Figure 3-8.

![3-8](/zh/3.0/released/minigame-oppo-3-8.png)

(Figures 3-8)

This method is more stable.

Yes. `.rpk` When the document is generated successfully, the public process is actually finished.

If there is a problem with the packaging process, you can feedback the problem to the official Layabox team, and Layabox will work with the OPPO team to handle it.



<span id="四oppo开发者工具调试"></span>

## 4. OPPO developer tool debugging

In addition to Chrome debugging, developers can also use official developer tools. As shown in Figure 4-1, open the OPPO developer tools, click Import Game Engine Project, and then select the path.

<img src="/zh/3.0/released/minigame-oppo-4-1.png" alt="4-1" style="zoom:50%;" />

(Figure 4-1)

Then select the compilation method, as shown in Figure 4-2. The default is normal compilation. If subcontracting is performed, select "Compile Subcontracting" and click "Compile" after selection.

<img src="/zh/3.0/released/minigame-oppo-4-2.png" alt="4-2" style="zoom:50%;" />

(Figures 4-2)

After the compilation is successful, connect the USB to the real machine, and then click on the real machine to run:

<img src="/zh/3.0/released/minigame-oppo-4-3.png" alt="4-3" style="zoom:50%;" />

(Figures 4-3)

The real machine effect is shown in Figure 4-4:

<img src="/zh/3.0/released/minigame-oppo-4-4.png" alt="4-4" style="zoom:50%;" />

(Figures 4-4)

The advantage of this method compared to Chrome browser debugging is that it can display the effect of the mobile phone in real time.



<span id="五分包加载"></span>

## 5. Subpackage loading

Allows a developer, after the development is complete, to package other documents other than the sub-contracts in the project into the main package; and then to make the whole package into.rpk files. The developer can first look at the subcontracts set in [General](/released/generalsetting/).

> OPPO Subcontract Load Size Limit
>
> - The sum of all sub-contracts not exceeding 16 M
> - Unlimited individual subcontract size
> - Add master package 4M, the final rpk package size is no greater than 20M
>
> For further information, please contact the Network of Reference Officers [Document](https://ie-activity-cn.heytapimage.com/static/minigame/CN/docs/index.html#/develop/subpackage/subpackage).

By sub-contracting using LayaAirIDE, you can simply click on build public, check to open sub-contracts and select folders to subcontract. When setting up, care is taken that if the resource is loaded with the code and there is no reference in the scene, it must be added to `始终包含的资源目录`.

After release, developers only need to debug according to any of the debugging methods in Sections 3 and 4.

