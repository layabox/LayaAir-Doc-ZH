---
title: "Douyin mini games"
description: "Douyn Mini Game is a completely new game type that starts and starts."
slug: "released/minigame/bytedance"
---

<span id="一概述"></span>

## 1. Overview

Douyn Mini Game is a completely new game type that starts and starts.

Compared to APP, mini game has short development cycles and low development costs that enable the development process to be more easily involved.

Mini game has a natural mix with images, videos, etc. without downloading, simple play, etc. The whole product of matrix is distributed with content, and it is distributed with content-driven mini game and fission.

It is recommended to look at the Douyin Mini Game [Official Documents](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/introduction/), the Layair engine documents are more engine-related, and of course they are mixed with the mini game [Interface](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/overview) application, but it is certainly true to look closely at the official documents.

**Download and install mini game developmenter tools**

[Mini game development tool](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/developer-instrument/developer-instrument-update-and-download) is used mainly for preview and debugging of mini game products, real machine testing, uploading, etc.. is a necessary tool developed by minigame.

> Before Douyin Mini Game public, we need to do it first.[General](/released/generalsetting/) Settings.



<span id="二发布为抖音小游戏"></span>

<span id="2-publish-as-douyin-mini-game"></span>


## ii. Public for Douyin Mini Game



<span id="21-选择目标平台"></span>

<span id="21-select-target-platform"></span>


### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as Douyin Mini Game. As shown in Figure 2-1,

![2-1](/zh/3.0/released/minigame-bytedance-2-1.png)

(Figure 2-1)

Click on "Build Douyin Mini Game" or "Build Other" options to "Douyin Mini Game" so that the public project is "Douyin Mini Game".

`Appid`: Users can fill in the AppID of Douyin Mini Game directly at public.

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.



<span id="22-发布后的小游戏目录介绍"></span>

<span id="22-introduction-to-the-mini-game-directory-after-release"></span>


### 2.2 Introduction to the Mini-Game Directory After Publishing

The directory structure after publishing is shown in Figure 2-2:

![2-2](/zh/3.0/released/minigame-bytedance-2-2.png)

(Figures 2-2)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

The resources directory and the scene file Scene.ls. Due to the limitations of the initial package of mini-games, it is recommended to plan the content of the initial package well and preferably place it in a unified directory for easy separation of the initial package.

**game.js**：

Douyin Mini Game entry files are introduced here, where both the JS files and the fit-out library are introduced. IDE create a project when it is generated, and normally there is no need to move here.

**game.json**：

The configuration file of the mini-game. The developer tool and the client need to read this configuration to complete the relevant interface rendering and property settings. For example, the orientation of the screen.

**project.config.json**：

The project configuration file for the mini game contains some information about the mini game, which can be edited directly here if you want to modify information such as the appid.

**microgame-adapter.js**：

Douyin Mini Game adapt library file.



<span id="三用抖音开发者工具创建小游戏项目"></span>

## iii. Create mini game projects using a shivering developer tool



<span id="31-开发者帐号登录选择项目类型"></span>

<span id="31-log-in-with-a-developer-account-and-select-the-project-type"></span>


### 3.1 Developer account login, select project type

The account creation and login for the shivering development platform, and the creation of the mini game project, the use of tools, the public of the product, the mini game developer to view the vibration.[Document](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/sign). Turn on the "Shake developer tool", login with the "Shake" APP. Select**mini game**Click into Project Settings to select a new one, as shown in figure 3-1.

<img src="/zh/3.0/released/minigame-bytedance-3-1.png" alt="image-20230105105443511" style="zoom:50%;" /> 

(Figure 3-1)

<span id="32-导入小游戏项目"></span>

### 3.2 Import mini-game projects

Select the import directory, which is the target directory after LayaAir IDE is released (usually release\bytedancegame in the project root directory)

<img src="/zh/3.0/released/minigame-bytedance-3-2.png" style="zoom:50%;" /> 

(Figures 3-2)

After selecting the bytedancegame directory, as shown in Figure 3-3

<img src="/zh/3.0/released/minigame-bytedance-3-3.png" style="zoom:50%;" /> 

(Figures 3-3)

`AppID` Test the account, you can click on registration, you can develop debugging without input, you can use test numbers, but the functionality will be limited. So it is better to enter `AppID`

<span id="33-抖音开发者工具的编译"></span>

### 3.3 Compilation of Douyin developer tools

After completing the creation of the mini-game project, you can preview the effects and debug within the tool. As shown in Figure 3-4

![](/zh/3.0/released/minigame-bytedance-3-4.png)

(Figures 3-4)

<span id="34-真机测试与调试"></span>

### 3.4 Real machine testing and debugging

Since the LayaAir IDE also has the ability to debug the effects of the project, there is no difference between essentially the effects of the two sides, unless they are relevant. So the most important thing here is to click on the **Preview** function, test and debugger the real machine in the twilight. As shown in figure 3-5

<img src="/zh/3.0/released/minigame-bytedance-3-5.png" style="zoom:50%;" /> 

(Figures 3-5)

<span id="四分包加载"></span>

## 4. Subpackage loading

The method of subcontracting Layair IDE to Douyin Mini Game is described below. The developer can first look at the subcontract set up in [General](/released/generalsetting/). The subcontracting can be loaded by clicking on build public, as shown in figure 4-1, and then click on the subcontract and then select the folder to be subcontracted. Develpper can also choose whether to open the remote package.

![4-1](/zh/3.0/released/minigame-bytedance-4-1.png)

(Figure 4-1)

> Douyin Mini Game Subcontract Limit:
>
> - The whole little package (main package + sub-contract) does not exceed 20M
> - No more than 4M for individual master packages
> - Unlimited individual subcontract size
>
> Please refer to Douyin Mini Game [Official Documents](https://developer.open-douyin.com/docs/resource/zh-CN/interaction/develop/framework/subpackages/introduction/).

For the IDE to automatically load a subpackage, you need to check the "Automatically load at startup" option of the subpackage when publishing. If the resource is referenced by code, the method is slightly different from web publishing. An example of loading code is as follows:

```typescript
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

This is mainly about the contents of the `printProgress` printout, which will be printed after the shivering developer tool is opened and the item that we export will be replaced with the following logs:

![4-2](/zh/3.0/released/minigame-bytedance-4-2.png)

(Figures 4-2)

[tt.loadSubpackage](https://developer.open-douyin.com/docs/resource/zh-CN/interaction/develop/api/loadSubpackage/tt-loadSubpackage) returns a [LoadSubpackageTask](https://developer.open-douyin.com/docs/resource/zh-CN/interaction/develop/api/loadSubpackage/LoadSubpackageTask) from which the current download progress can be obtained.

> Reference to Douyin Mini Game [Official Documents](https://developer.open-douyin.com/docs/resource/zh-CN/interaction/develop/framework/subpackages/basic).

The meanings of the printed parameters are:

`name`: name of subcontract;

`progress`: Percentage of subcontracted progress;

`totalBytesWritten`: length of data downloaded, units Bytes;

`totalBytesExpectedToWrite`: Total length of data expected to be downloaded, bytes.