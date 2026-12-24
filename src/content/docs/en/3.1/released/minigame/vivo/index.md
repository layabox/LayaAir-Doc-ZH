---
title: "VIVO minigames"
slug: "released/minigame/vivo"
---

<span id="一概述"></span>

## 1. Overview

It is recommended to look at the vivo mini game official [Document](https://minigame.vivo.com.cn/documents/#/guide/), the LayaAir engine documents are more engine-related, and of course they mix the application of the minigame interface, but it is certainly correct to look at the vivo official file.

Vivo mini game does not have a visual development debugging tool, so only the relevant parameters can be configured in LayaAir IDE, and then the public key within LayaAir IDE is successfully (to generate a rpk package). As for debugging, the puk debugging environment ([vivo mini game debugger](https://minigame.vivo.com.cn/documents/#/download/debugger)) is installed in the Vivo mobile phone, the pk files are selected to be opened in the apk, and then the cell phone is enabled to be debugging via Chrome on the PC.

>Before the vivo mini game public, we need to do it first.[General](/released/generalsetting/) Settings.




<span id="二发布为vivo小游戏"></span>

<span id="2-published-as-vivo-mini-game"></span>


## ii. Public is vivo mini game



<span id="21-选择目标平台"></span>

<span id="21-select-target-platform"></span>


### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as vivo mini game. As shown in Figure 2-1,

![2-1](/zh/3.0/released/minigame-vivo-2-1.png)

(Figure 2-1)

Click on the "vivo mini game" option for "build vivo mini game" or "build other" option for "vivo mini game" so that the public project is "vivo mini game".

The following is a description of the entries of these functional parameters:

**1. Name of the game**

Chinese characters are generally used for the game name, although English is also allowed. It appears in app stores, desktop icons, dialogs, and other game entry points. A good name helps attract users. vivo requires the name to be no more than 6 Chinese characters.

**2. Game bag name**

The format of the playbag name is `com.company.module` The first com remains unchanged, the second is the name of the company and the third is the name of the project.`com.layabox.demoGame`。

**3. Game icons**

Game icons are also important game entrance signs, which, like the game name, are very important in terms of insulation elements. If the game icon is well designed, the game name rises well. The same position will get more hits than any other game. The game icon will need to provide a square size of `192*192`.

**4. Game version name**

The game version name identifies the actual functional release. For a major change, 1.0 may become 2.0; for a bug fix, 1.0 may become 1.1. Use version names such as “0.1”, “1.3”, and “5.0”.

**5. Game version**

The version of the game is not the same as the name of the version. This is the channel platform used to distinguish the version from the update. Each review must be at least +1, and it does not matter to test it. But the value here must be at least +1, and +N is also possible, never equal to or less than the previous version, and the recommendation is that the version of the review be returned to +1. Here, it is important to note that the game version must be integer.

**6. Minimum platform number**

The smallest platform version number currently supported by vivo is available by clicking on [Here.](https://minigame.vivo.com.cn/documents/#/lesson/game/configuration?id=%e6%94%af%e6%8c%81%e7%9a%84%e6%9c%80%e5%b0%8f%e5%b9%b3%e5%8f%b0%e7%89%88%e6%9c%ac%e5%8f%b7).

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

The table of contents after public is shown in figure 2-3 and the table of contents under the `build` folder.

 ![2-2](/zh/3.0/released/minigame-vivo-2-2.png)

(Figures 2-2)

 ![2-3](/zh/3.0/released/minigame-vivo-2-3.png)

(Figures 2-3)

`engine`：

The js project file and libs engine library catalogue are project codes and repositories.

`resources`：

Resource Catalogue and Resource Files, Mini game, due to the limitations of the initial package, suggest that the content of the initial package be planned and preferably placed under a single directory to facilitate the removal of the initial package.

`game.js`：

The entry files of the vivo mini game are introduced here, and both the JS files and the fit-out library are introduced here. IDE create a project when it is generated and normally no movement is required.

`manifest.json`： 

The project configuration file of the mini-game. The file includes some information about the mini-game project. If you want to modify it, you can directly edit it here.



<span id="三用vivo小游戏调试器"></span>

## iii. Debugger with vivo mini game



<span id="31-vivo小游戏发布调试环境准备"></span>

<span id="31-vivo-mini-game-release-and-debugging-environment-preparation"></span>


### 3.1 vivo mini game public, debug environment preparation

1 Vivo's mobile phone.

2. Download debugging APP for installation of vivo, downloading page: https://minigame.vivo.com.cn/documents/#/download/debugger

When you enter the page, click Download immediately to download the installation. As for how to install the vivo debug APP, this is not the case.

3. Downloading vivo mini game engines

The current vivo engine version, which is currently embedded in **Debug APP**, is 1034, the version of which has known BUG, and we have to go to the vivo mini game to download the latest version of the mini game engine apk.

Downloads the pages to:

https://minigame.vivo.com.cn/documents/#/download/engine

The current recommended version is **`1090`**, and when downloaded and installed, we can see the platform version number of the vivo fast-apply debugger, which is also shown there.

4/ PC computer chrome browser and cell phone data connection.

5. Installation of nodejs Environment [node officials network: https://nodejs.org/en/

It's just downloading the installation. It's simpler. It's not detailed.

6. Installation of ADB

ADB can be used for authorization, as well as public delivery, etc., and can be downloaded and installed on the ADB network.

[ADB officer downloads: http://adbshell.com/downloads

> A simple hint, downloads ADB Kits, downloads the compressed package and suggests that the pressure be removed to a simple directory with a simple path (e.g. `D:\adb`). Remember to add an environmental variable (the 100 degrees that you can't know how to add an environmental variable).



<span id="32-vivo小游戏发布与接入完整流程"></span>

<span id="32-complete-process-of-vivo-mini-game-release-and-access"></span>


### 3.2 vivo mini game public and access complete

<span id="321-安装并进入快应用调试器"></span>

<span id="321-install-and-enter-the-quick-application-debugger"></span>


#### 3.2.1 Installation and entry of fast-application debuggers

To start the chrome debugging environment of PC, we need to install the debugging APP (Quick Application Debugger) of vivo mini game, as shown in figure 3-1. Then click in.

<img src="/zh/3.0/released/minigame-vivo-3-1.png" alt="Figure 3-1" style="zoom:50%;" />  

(Figure 3-1)

<span id="322-在快应用调试器界面扫码安装vivo小游戏的rpk包"></span>

#### 3.2.2 Scan the code in the quick application debugger interface to install the rpk package of the vivo mini game

After entering the quick application debugger, we can see the APP operation interface as shown in Figure 3-2.

<img src="/zh/3.0/released/minigame-vivo-3-2.png" alt="Figure 3-2" style="zoom:50%;" />   

(Figures 3-2)

Sends the rpk package from the public directory/dist directory to the mobile phone and installs it through the dot `本地安装` button.

<span id="323-保持物理线路连接以及授权"></span>

<span id="323-maintain-physical-line-connection-and-authorization"></span>


#### 3.2.3 Maintenance of physical line connections and authorization

For more experienced developers, ensure that the USB mobile phone connection physical line is connected and that the USB debugging authorization is no problem, you can skip this step.

The relevant actions are as follows:

1. To maintain the physical connection of the mobile phone to PC by first using the cell phone connection.

2. Enter adb shell under the command line previously opened, as shown in figure 3-3. No USB debug mode authorization is obtained.

![Figure 5-1](/zh/3.0/released/minigame-vivo-3-3.png) 

(Figures 3-3)

At this time, we need to pay attention to whether the prompt shown in Figure 3-4 appears on the mobile phone. If so, click OK to allow USB debugging.

![Figure 5-2](/zh/3.0/released/minigame-vivo-3-4.png) 

(Figures 3-4)

3. Re-validation of authorizations.

When the USB debugging mode is authorized, we re-enter adb shell, as shown in figures 3-5.

![Figure 5-3](/zh/3.0/released/minigame-vivo-3-5.png) 

(Figures 3-5)

In short, in this link, we need to ensure that the PC has the authority to debug the mobile device.

<span id="324-启动chrome调试环境"></span>

#### 3.2.4 Start chrome debugging environment

After scanning the QR code to install, you will automatically enter the game or DEMO you just installed.

To start debugging, you must exit first.

Then, as shown in figures 3-6, click on **Start debug** and enter the vivo mini game debugging mode.

<img src="/zh/3.0/released/minigame-vivo-3-6.png" alt="Figure 6" style="zoom: 67%;" />  

(Figures 3-6)

After the real machine enters debugging mode, we open the chrome browser on the PC.

At this time, don’t forget to connect the USB data cable to connect the mobile device to the PC. The issue of permissions has been mentioned above and will not be repeated.

We need to find the IP of the mobile phone on the mobile phone (I don’t know how to check it on Baidu) and remember it. It must be noted that the mobile phone network and the PC network must always be on the same LAN segment.

In the input field of the chrome browser, enter:

```
chrome-devtools://devtools/bundled/inspector.html?v8only=true&ws={IP}:5086/00010002-0003-4004-8005-000600070008
```

Replace {IP} with a mobile IP address, as shown in figures 3-7.

![Figure 7](/zh/3.0/released/minigame-oppo-3-7.png) 

(Figures 3-7)

At this point, the complete process of vivo mini-games from publishing to starting chrome debugging has been introduced. If you want to know more about the access process and documentation of vivo mini games, remember this website:

[https://minigame.vivo.com.cn](https://minigame.vivo.com.cn/)



<span id="四vivo小游戏分包"></span>

## 4. Vivo mini-game subcontracting

I'll take a look at it.[General](/released/generalsetting/). As shown in figure 4-1, you can load the subcontract by clicking on build public and then selecting the folder to subcontract. The IDE automatically loads the subcontract at public time.

<img src="/zh/3.0/released/minigame-vivo-4-1.png" alt="4-1" style="zoom:80%;" />

(Figure 4-1)

After setting "sub1" and "sub2" as subcontracted resource folders, configuration information will be automatically generated in manifest.json. The ability to load subpackages first relies on compile-time tools, which package the project into multiple subpackages according to the subpackages rules configured by the developer in manifest.json. The size of these sub-packages is limited. Currently, the sub-package size of vivo mini-games has the following restrictions:

```json
<分包大小限制20M：主包限制4m + 分包大小16M>
com.application.demo.rpk整体压缩包(包名+.rpk) 
------------- com.application.demo.rpk 原整包(包名+.rpk) (兼容老版本引擎的原整包=分包主包+分包A+分包B)
------------- main.rpk 分包主包(main+.rpk) （4M）
------------- pkgA.rpk pkgA分包(子包名+.rpk) (A+B 16M)
------------- pkgB.rpk pkgB分包(子包名+.rpk)
```

> Reference vivo mini game [Subcontract loaded](https://minigame.vivo.com.cn/documents/#/lesson/base/subpackage).

If the resource is referenced by code, the loading code example is as follows:

```json
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property({ type: Laya.Scene3D })
    scene3d: Laya.Scene3D;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        //mini game Load sub-contract
        Laya.loader.loadPackage("sub1", this.printProgress).then(() => {
            Laya.loader.load("sub1/Cube.lh").then((res: Laya.PrefabImpl) => {
                let sp3: Laya.Sprite3D = res.create() as Laya.Sprite3D;
                this.scene3d.addChild(sp3);
            });
        })

        Laya.loader.loadPackage("sub2", this.printProgress).then(() => {
            Laya.loader.load("sub2/Sphere.lh").then((res: any) => {
                let sp3 = res.create();
                this.scene3d.addChild(sp3);
            });
        })
    }

    printProgress(res: any) {
        console.log("加载进度" + JSON.stringify(res));
    }
}
```

The contents of the `printProgress` printing are described here. After the mini game platform hits the items we export, the debugging address provided by the Vivo network will be printed as follows:

![4-2](/zh/3.0/released/minigame-vivo-4-2.png)

(Figures 4-2)

The vivo mini game official provided the `qg.loadSubpackage()` API to trigger the loading of the sub-contract, calling the caller `qg.loadSubpackage()` to notify the loading completion of the loading by a successful call back of `qg.loadSubpackage()` after the loading has been completed.

At the same time, `qg.loadSubpackage()` returns a LoadSubpackageTask downloading progress can be obtained through LoadSubpackageTask.



<span id="五常见问题"></span>

## 5. Frequently Asked Questions

**Particle Rendering Black Screen Problem**

Vivo mini game ticking 3D particles sometimes encounters a problem of death, black screen, as a result of Vivo supporting the expansion of instance and supporting the vao extension presence [Problem](https://github.com/vivominigame/issues/issues/248).

It is suggested that the vao should be configured directly to avoid the trouble of directly modifying the engine, so that the vivo [Public Template](/released/minigame/) can be configured in the project: the vao is configured in the public template 's human best.json, and the minimum platform version is set at the minimum support engine version (1102) or more.



