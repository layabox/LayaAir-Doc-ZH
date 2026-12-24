---
title: "WeChat Mini Game"
slug: "released/minigame/wechat"
---

<span id="一概述"></span>

## 1. Overview

The WeChat Mini Game operating environment is not browser, nor can it run in the browser, but rather Runtime in the micro-mail APP. Although WeChat Mini Game interfaces are compatible with most Canvas and WebGL, have a play point, without downloading the HTML5 feature. But, by definition, WeChat Mini Game is not a standard HTML5 game.

It's highly recommended to see the official WeChat Mini Game.[Document](https://developers.weixin.qq.com/minigame/dev/index.html) The LayaAir engine documents are more engine-related, and of course they mix applications for minigame interfaces, but it is certainly true to look closely at the official documents of the micro-letter.

**Download and install micromail developer tools**

[Micromail developer tool](https://developers.weixin.qq.com/minigame/dev/devtools/download.html) is used mainly for preview and debugging of mini game products, real machine testing, uploading, etc.. is a necessary tool developed by minigame.

If we're using WeChat Mini Game [API](https://developers.weixin.qq.com/minigame/dev/api/) There's something to be noticed about development, such as not supporting Dom and BOM, mini game only having a canvas, not supporting Eval, not supporting XML, etc....

But for the LayaAir engine developer, there is no need to be careful about what the difference is, just to develop it according to the normal LayaAir engine development rules.

> Before WeChat Mini Game public, the [General](/released/generalsetting/) set-up is required.



<span id="二发布为微信小游戏"></span>

<span id="2-publish-as-wechat-mini-game"></span>


## ii. Public for WeChat Mini Game

<span id="21-选择目标平台"></span>

<span id="21-select-target-platform"></span>


### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as WeChat Mini Game. As shown in Figure 2-1,

![2-1](/zh/3.0/released/minigame-wechat-2-1.png)

(Figure 2-1)

Click on "WeChat Mini Game" in the "Build Wechat Mini Game" option or "Build Other" option to make the public project "WeChat Mini Game".

`Appid`: Users can fill out the AppID of WeChat Mini Game directly at public time.

`Generate Open Data Context Project Template`: A public directory of openDataContext is usually used to show the best friends list, and when completed, public will generate the openDataContext directory. (For further details see section V.)

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.



<span id="22-发布后的小游戏目录介绍"></span>

<span id="22-introduction-to-the-mini-game-directory-after-release"></span>


### 2.2 Introduction to the Mini-Game Directory After Publishing

The catalogue structure after public is shown in figure 2-2.

<img src="/zh/3.0/released/minigame-wechat-2-2.png" style="zoom:50%;" /> 

(Figures 2-2)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

The resources directory and the scene file Scene.ls. Due to the limitations of the initial package of mini-games, it is recommended to plan the content of the initial package well and preferably place it in a unified directory for easy separation of the initial package.

**game.js**：

The entry files of WeChat Mini Game, JS files at the game project entry and the fit-out library are introduced here. IDE create a project when it is generated and normally no movement is required.

**game.json**：

The configuration file, developer tool and client need to read the configuration to complete the relevant interface rendering and compliance settings. For example, the screen vertically-screened direction, the status bar display, the minigame subcontracting, etc. are all configured here. The specific configuration, and the use of parameters, can be viewed.[Developer Guides of Wecha Mini Game](https://mp.weixin.qq.com/debug/wxagame/dev/index.html?t=2018115)。

**fileconfig.json**：

The project configuration file for the mini game contains some information about the mini game, which can be edited directly here if you want to modify information such as the appid.

> The project parameter libVersion must be game value, and this is usually not wrong. But in the event of a normal print in LayaairIDE, and also citing the appropriate library, which is mini game, there is still a mistake in the developer tool, you can check if the value in libVersion is game.

**weapp-adapter.js**：

WeChat Mini Game library file.



<span id="三用微信开发者工具创建小游戏项目"></span>

## Create mini game projects using micromail developer tools

<span id="31-开发者帐号登录选择项目类型"></span>

<span id="31-log-in-with-a-developer-account-and-select-the-project-type"></span>


### 3.1 Developer account login, select project type

Opens the Micromail web tool, login with a micromail sweeper. Select **mini game** to enter Project Settings and select import, as shown in Figure 3-1.

<img src="/zh/3.0/released/minigame-wechat-3-1.png" alt="image-20230105105443511" style="zoom:50%;" /> 

(Figure 3-1)

<span id="32-导入小游戏项目"></span>

### 3.2 Import mini-game projects

Select the directory of items to be the target directory after LayaAirIDE public (release\wxgame)

<img src="/zh/3.0/released/minigame-wechat-3-2.png" style="zoom:50%;" /> 

(Figures 3-2)

After selecting the wxgame directory, as shown in figure 3-3

<img src="/zh/3.0/released/minigame-wechat-3-3.png" style="zoom:50%;" /> 

(Figures 3-3)

`AppID` Test the account, you can click on registration, you can develop debugging without input, you can use test numbers, but the functionality will be limited. So it is better to enter `AppID`

<span id="33-微信开发者工具的编译"></span>

<span id="33-compilation-of-wechat-developer-tools"></span>


### 3.3 Compile for micro-mail developer tools

After completing the creation of the mini-game project, you can preview the effects and debug within the tool. As shown in Figure 3-4

![](/zh/3.0/released/minigame-wechat-3-4.png)

(Figures 3-4)

<span id="34-真机测试与调试"></span>

### 3.4 Real machine testing and debugging

Since there is also debugging of project effects in LayaAirIDE, unless it is a relevant issue, there will be no difference between basically the two sides. So the most important thing here is to click.**Preview**function, with a cell phone micro-scanning, to test and debugger the real machine in the micro-mail.

<img src="/zh/3.0/released/minigame-wechat-3-5.png" style="zoom:50%;" /> 

(Figures 3-5)

A complete mini game development process is completed. The mini game project developed using Layair IDE is essentially seamless for the WeChat Mini Game project.



<span id="四分包与动态资源加载"></span>

<span id="4-subcontracting-and-dynamic-resource-loading"></span>


## Subcontracting and dynamic resource loading

Load resources in WeChat Mini Game if local paths are cited, such as:

```typescript
Laya.loader.load("resources/layaair.png");
```

If the entire size of the project catalogue is not more than 4M, it is no problem to write it as long as local resources are available.

However, the local package of WeChat Mini Game has a 4M limit, and once this limit is exceeded, uploading is not allowed, and a real machine preview is not allowed.

So, **What if the project is more than 4M?**

<span id="41-分包"></span>

<span id="41-subcontracting"></span>


### 4.1 Subcontracts

One option is subcontracting.

> WeChat Mini Game Subcontract Limit:
>
> - The whole mini game, all major + sub-contract sizes do not exceed 20M.
> - Main package does not exceed 4M
> - No size limit for individual ordinary subcontracts
> - Individual individual subcontracts not exceeding 4M
>
> Please refer to WeChat Mini Game [Official Documents](https://developers.weixin.qq.com/minigame/dev/guide/base-ability/subPackage/useSubPackage.html).

I'd like to introduce the method of subcontracting LayaAir IDE to Wechat Mini Game, developer.[General](/released/generalsetting/) Set the subcontract.

As shown in figure 4-1, when subcontracting is opened, the subcontracting folder is selected, which is to be subcontracted. Developer also chooses whether to use remote packages.

<img src="/zh/3.0/released/minigame-wechat-4-1.png" alt="4-1" style="zoom:80%;" />

(Figure 4-1)

Unlike the Web subcontracting, the resource reference for the mini game sub-contract is different. In the web platform, there are three parameters for loading the package using the `loadPackage` method, and the Mini game subcontracting requires a load of two parameters, not only for WeChat Mini Game, but also for the other minigame platforms. Here is an example code for a code loading the subcontract:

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

Let's get to the point.`printProgress` Prints the following logs after the micromail developer tool opens and completes the items we export:

![4-2](/zh/3.0/released/minigame-wechat-4-2.png)

(Figures 4-2)

 [wx.loadSubpackage()](https://developers.weixin.qq.com/minigame/dev/api/base/subpackage/wx.loadSubpackage.html) returns one [LoadSubpackageTask](https://developers.weixin.qq.com/minigame/dev/api/base/subpackage/LoadSubpackageTask.html) through which the current download progress can be obtained.

> See WeChat Mini Game [Official Documents](https://developers.weixin.qq.com/minigame/dev/guide/base-ability/subPackage/useSubPackage.html).

The meanings of the printed parameters are:

`progress`: download progress;

`totalBytesWritten`: The length of data downloaded;

`totalBytesExpectedToWrite`: Total length of data expected to be downloaded.



<span id="42-网络动态加载"></span>

<span id="42-network-dynamic-loading"></span>


### 4.2 Network dynamics loaded

Another option is to load the web dynamic.

We have to put the JS code in the local package, because JS is not allowed to load dynamic creation of the network. So if there is more than 4M in the local package, the first thing to think about is how to optimize the JS volume, such as confusing compression, and separating the UI code. Or, if not, it can only be done through a minigame sub-contracting solution. If JS is not more than 4M, it can also preload some basic resources as appropriate.

There.**What about the web dynamic loading path?**. Load locally `load()` After the methodology is used `URL.basePath` Method.

For example:

```typescript
onAwake(): void {
        //Network Dynamic Load
        Laya.URL.basePath = "https://XXXX";//Please replace XXX with your own real web site;
        //Under this scenario, you automatically add the URL to the URL site using the load of the load resource.
        Laya.loader.load("resources/layaair.png").then((res: Laya.Texture) => {
            let sprite:Laya.Sprite = new Laya.Sprite();
            sprite.texture = res;
            this.owner.addChild(sprite);
        });
    }
```

The URL.basePath is automatically added to the local path using the `URL.basePath` method. This allows local integration with network loading.

> [!Tip]
>
> When assigning values to URL.basePath, develpper must look at the official description document for [Network](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/network.html) and only meet the requirements.

**Is that it? No!** Expand a local white list mechanism here.

In the same way, `resources/layabox.png` if the local directory of WeChat Mini Game has been uploaded, but if the use of `URL.basePath` is followed by the loading of `res/layabox.png` again, it will not be loaded locally, but rather from network dynamics.

So, the engine is for use.`URL.basePath` And then, how to load it locally again, and it's done.**Processing of special directories and documents**This is the local white list mechanism.

```json
MiniAdpter.nativefiles=[
    "layaNativeDir",
    "wxlocal",
    "resources/layaair.png"
]
```

> The code is located in the laya.wxmini.js file under "libs\min" in the public directory, which is added manually by "resources/layaair.png".

**As long as there is a directory name or file in MiniAdpter.nativefiles, the engine automatically treats the directory as a local directory.** Even with the use of URL. basePath, directory names or documents included in the white list of nativefiles are not loaded from network dynamics and are only loaded locally.



<span id="五生成开放数据域工程模板"></span>

<span id="5-generate-open-data-domain-project-template"></span>


## V. Generating open-area engineering templates

Open domain is usually used to show best friends rankings.

<span id="51-开放数据域"></span>

<span id="51-open-data-domain"></span>


### 5.1 Open Data Fields

First, as shown in figure 5-1, by adding an OpenDataContexView component to the Ocean 2D in Hierarchy panel, the display of the open data field (there is no display of the effect of the ranking, which needs to be seen before public is needed), the size of the component is the size of the best friend list panel.

<img src="/zh/3.0/released/minigame-wechat-5-1.png" alt="5-1" style="zoom:67%;" />

(Figure 5-1)

Added to this, FPS compliance can be seen in the Infoctor, which, as shown in figure 5-2, means that share Canvas has been updated to the main field's frame rate.

![5-2](/zh/3.0/released/minigame-wechat-5-2.png)

(Chart 5-2)

When you build the library, check the `Generate Open Data Context Project Template` shown in figure 2-1. When you complete the library, you generate the openDataContext directory, as shown in figure 5-3. Developer can modify the contents as needed. Next time in public, if you do not have the buildild template directory as shown in 5.2, the directory will not be removed or modified.

![5-3](/zh/3.0/released/minigame-wechat-5-3.png)

(Figures 5-3)

> Modifys the project template generated (files in the openDataContext directory) and recommends a light value of [Third-party Canvas engine](https://github.com/wechat-miniprogram/minigame-canvas-engine) to address this need. Developer can use this engine to create custom friends list and then replace the code in the corresponding file under the openDataContext directory.

After public, debugging is done in the " Micromail developer tool ", using the default engineering template, as shown in figure 5-4.

<img src="/zh/3.0/released/minigame-wechat-5-4.png" alt="5-4" style="zoom: 67%;" />

(Figures 5-4)

<span id="52-构建模板目录"></span>

### 5.2 Build template directory

The developer can create `build-templates/平台名称` in the project directory, e.g., buld-templates/wxgame, public copying the contents to the output directory. In the case of a json file, the contents are combined. For example, the game.json is placed in the buld-templates/wxgame, and the value is `{"showStatusBar": true }`, then the key value in the final game.json file will be added and the other key values in the engine template will be retained.

In the development of the game friend list, the post-publish release directory will not normally be included in the version management, where the openDataContext directory may not be convenient for co-development, so that the custom-defined openDataContext directory can be placed in the buld template directory, which is the wxgame placed under the project root directory shown in figure 5-5 so that the `Generate Open Data Context Project Template` chosen at each time of the publish will no longer be the IDE default template as shown in figure 5-4 and will be copied from the template directory `build-templates/wxgame`.

![5-5](/zh/3.0/released/minigame-wechat-5-5.png)

(Figures 5-5)


