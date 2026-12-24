---
title: "Chinese"
description: "I'll tell you how it's going to be. LayaAir Project public is mini game, including WebGL/WebGPU Rendering mode, manifest configuration, debugging and subcontracting of debugging tools."
slug: "released/minigame/huawei"
---

<span id="1概述"></span>

## 1, general

Chinese mini game is a free-of-installation application that can be distributed once to all Chinese devices that support the standard, using HarmonyOS rendering technology with the features of play, auto-update, and occupancy of memory. The distribution scenes include application markets, fast application centres, petals, desktop searches, etc.

Suggested developer first [Chinese 'mini game developer document](https://developer.huawei.com/consumer/cn/doc/quickApp-Guides/quickgame-dev-runtimegame-guide-0000001159778255)，LayaAir The engine documents are more engine-related, and more details on the platform interface and public are provided in the official Chinese document.

The public and debug of mini games relies mainly on the visualization tools that they provide to the government **Déveloper tool**, which supports the creation of signature certificates, debugging, real machine running and public. After configuring parameters with a key in LayaAir IDE buld, the Chinese mini game **Project structure** (engineering); ultimately the buld product needs to be generated in the Chinese fast game developer tool. Next, the Chinese tool opens the project for developer to test and publist, see specifically section 3.

> Like other mini game platforms, China needs to be set up in [General](/released/generalsetting/) before mini game public.
>
> **"War is a special place."** "Words are supplied by mini game on public." **WebGL and WebGPU Two Rendering Modes**, selected according to the target type and platform version, see section 2.2.

<span id="2发布为华为小游戏"></span>

## 2. Public is mini game

<span id="21-选择目标平台"></span>

### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as mini game. As shown in Figure 2-1,

![Figure 2-1](/zh/3.4/released/minigame-huawei-2-1.png)

(Figure 2-1)

Click on the "mini game" option for "build water" or "mini game" for "build other".

The following is a description of the entries of these functional parameters:

> Starting with LayaAir3.2, the game name, the game icon, the game version name (version) are configured in the generic settings.

**Game bag name**

The format of the playname is `com.company.module` first com, the company's second and the project's third. All in English, for example: `com.layabox.demoGame`.

**Game version**

The version of the game is useful unlike the name of the version. This is the channel platform used to distinguish the version from the update. Each review must be at least +1, and it does not matter to test it for itself. But the value here must be at least +1, +N, not at all equal to, or less than, the previous version, and it is recommended that the review number return to +1. Here it is important to note that the game version must be positive.

**Minimum Platform Version**

The smallest version of the platform is provided by the platform version number displayed on the debugger.

**Log Level**

Log level to control output particle size of running logs, corresponding `manifest.json` Medium `config.logLevel`, optional `off`、`error`、`warn`、`info`、`log`、`debug`, to facilitate access to the current program's active state.

**ES6 to ES5**

Whether to turn ES6 ES5. The syntax of ES6 will be converted to ES5 to accommodate lower versions of the operating environment; if the target environment is confirmed to be supportive ES6, the conversion costs may not be reduced.

**Render Mode**

The Chinese are unique configurations for mini game, providing alternative modes of rendering for **WebGL** and **WebGPU**, as detailed in section 2.2.

**Whether to use the official version of the signature**

If only a test version of debug is available, you can not be ticked here.

If ticked, the official version of the signature will be enabled.

1 For companies, a company normally has only one signature, and if it already has one, it is recommended to use the signature of the company. If not, the public in IDE has been assembled to facilitate the creation of signatures by the developer (the fast game developer tool also provides the ability to generate the signature certificate).

2 For individuals using a developer, you can use a formal signature for more than one item. You only need to generate it once.

If the signature has been release, the signature file is placed under the Laya project `sign/release` folder.

**Compress texture**

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not tick " Always include the texture source file ". If you tick, you can wrap the source file (png/jpg) even if the picture is in a compressed format. The purpose is to find a system that does not support the compressed format, fallback to the source file.

<span id="22-渲染模式切换webgl-与-webgpu"></span>

### 2.2 Rendering mode switch: WebGL and WebGPU

Mini game provides the **Render Mode** configuration item in the public panel LayaAir IDE, which can be changed between **WebGL** and **WebGPU**, as shown in figure 2-2.

![Figure 2-2](/zh/3.4/released/minigame-huawei-2-2.png)

(Figures 2-2)

- **WebGL**: Compatibility is better and applies to most types of machines as default/deep-down rendering mode.
- **WebGPU**: Better rendering can be obtained, but there are requirements for systems and minigame versions, which can only be operated on equipment that meets the requirements.

**WebGPU Supported judgement (recommendations)**

Whether or not to use the WebGPU version is determined by the mini game native platform, and the decision can be made whether the current device is fit to run WebGPU:

- `navigator.gpu` Existence;
- `qg.getSystemInfoSync()` Returns `coreVersion` larger than `1001`.

The above is the only basis for a recommendatory judgement, on which a decision to activate may be made. WebGPU Render mode.

**Suggested Operational Environment**

Recommendations **HarmonyOS 5 + mini game service 15.5.2.300.** For use in environments above and above WebGPU Rendering mode; earlier versions may also run, but there may be problems and are not recommended.

**Differentiation of control tables when running**

Once run by public, the current active renderer end can be observed from the developer tool controller (or the log of the real machine), confirming whether the running is WebGL or the WebGPU version. The developer can print on the control table `Laya.LayaGL.renderEngine`, judging the current run rendering end based on the returned rendering engine object:

```javascript
console.log(Laya.LayaGL.renderEngine);
```

<span id="23-构建后的项目目录介绍"></span>

### 2.3 Introduction to the catalogue of projects after build

After clicking on the build, LayaAir IDE produces the project structure (engineering) of the Chinese mini game, **Not the last rpk package**; the rpk package needs to be generated in the Chinese fast game developer tool (see sect. 3).

The catalogue structure of the project after buld is shown in figure 2-3:

![Figure 2-3](/zh/3.4/released/minigame-huawei-2-3.png)

(Figures 2-3)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

Resource directories and scene files Scene.ls, mini game suggests that the content of the initial package be planned and preferably placed under a single directory to facilitate the removal of the initial package due to the limitations of the initial package.

**game.js**：

The mini game main entrance file, the game project entry JS file and the fit library JS are all introduced here. IDE Create a project is generated when it is usually not moved here.

**manifest.json**：

Mini game project configuration file, which includes some information on the mini game project (see section 2.4 for details), can be edited directly here if you want to change it.

<span id="24-manifestjson-配置说明"></span>

### 2.4 manifest.json Configuration description

`manifest.json` The configuration file contains information such as minigame description, interface statement, page route, etc. IDE Public is automatically generated, and manual editing is available as required. The main profile is as follows:

| Attributes | Type | Required | Description |
| --- | --- | --- | --- |
| package | string | M | Mini game |
| name | string | M | Mini game name |
| appType | string | M | Apply Type, mini game fills fastgame |
| icon | string | M | Mini game icon, must be AGC Console check icons are consistent |
| versionName | string | O | Apply version name, e.g. "1.0" |
| versionCode | integer | M | Applying version number, from 1 self-enhancement, each re-uploading of the package must be +1, otherwise it affects the top version update |
| minPlatformVersion | integer | M | Minimum platform version number supported, desired value 1000 for compatibility check |
| config | object | M | System configuration information with log level logLevel (for values see "Log Level" above) |
| display | object | O | UI Show configurations such as backgroundColor, fullScreen, orientation (portrait/landscape/auto), pages, etc. |
| subpackages | object | O | Define and enable subcontract loading, see section 4 for details |

> `minPlatformVersion` Description: If the mini game engine is below this value, the user is reminded to update to the latest version when the fast application centre or petal is opened; if the user chooses not to update it, it exits directly.

_Other Organiser

```json
{
  "package": "com.company.unit",
  "name": "appName",
  "icon": "/Common/icon.png",
  "versionName": "1.0",
  "versionCode": 1,
  "minPlatformVersion": 1000,
  "config": {
    "logLevel": "off"
  },
  "display": {
    "backgroundColor": "#ffffff",
    "fullScreen": false,
    "pages": {
      "Hello": {
        "backgroundColor": "#eeeeee",
        "fullScreen": true
      }
    }
  },
  "subpackages": [
    { "name": "pkgA", "resource": "PackageA" },
    { "name": "pkgB", "resource": "PackageB" }
  ]
}
```

More `manifest.json` Please refer to the official Chinese mini game document.

<span id="3使用华为开发者工具调试"></span>

## 3. Debug using the Chinese version of the developer tool

China has provided the official with a visual **Fast game developer tool**, supporting Windows and Mac systems, which have combined the ability to generate signature certificates, debugging, real machine running and public, and can be used directly to complete debugging.

<span id="31-下载与环境要求"></span>

### 3.1 Downloads and environmental requirements

Download and install fast game developer tools from China for the official web (a copy of the download page is accompanied by instructions on the use of the tools).

> **Version requirements**: Only the Mini game version of **15.0.2.300 and above** supports fast game developer running debugging. Mini game version views the path: Cell phone "Setup" APP Application and Services → Minigame service at four points on the upper right corner. If version is below that requirement, upgrade through the "Application Market" version or more beginner machine system.

<span id="32-开发者工具界面"></span>

### 3.2 Development Tool

Fast game developer tools include guide interface and main interface:

- **Wizard Interface**: Open project, create new project.
- **Main Interface**: Includes menu areas, fast running areas, resource areas, encoded areas, and control platforms. The menu bar contains " File, Edit, Build, Tools, Help" features, which generate certificates in Tools, perform game performance improvements, etc.

![Figure 3-1](/zh/3.4/released/minigame-huawei-3-1.png)

(Figure 3-1)

<span id="33-导入工程并真机调试"></span>

### 3.3 Import project and debugging

Open in developer tool LayaAir Public produces mini game projects that allow the copile, real machine running and debugging:

1, on the developer tool wizard interface click to Open the Project, select the path from the LayaAir project and open the project. As shown in figure 3-2.

![Figure 3-2](/zh/3.4/released/minigame-huawei-3-2.png)

(Figures 3-2)

2, connected to a cell phone with a data line (opening developer mode and debugging USB), running the real machine through a fast-tracking area. As shown in figure 3-3.

![Figure 3-3](/zh/3.4/released/minigame-huawei-3-3.png)

(Figures 3-3)

3. Once running, logs can be viewed and debuggered in the control table area; or the ability to improve the performance of games can be used in the Tools menu.

![Figure 3-4](/zh/3.4/released/minigame-huawei-3-4.png)

(Figures 3-4)

> A fast game debuger tool details mini game, see Chinese debug for official documents.

<span id="4分包加载"></span>

## 4. Subcontract loading

For the more resource-rich sub-contracting strategy: split the package into one main and a number of sub-contracts according to the rules. Players only download and load the main package when they enter the game and trigger other sub-downloads as required during the game, thus reducing the time of entering the game and reducing traffic consumption.[General](/released/generalsetting/) Set the subcontract.

> Mini game Subcontract size limit:
>
> - Mini game Total package size does not exceed **30MB** (without distinguishing whether access to a China is paid).
> - The main package does not exceed **4MB**.
> - Individual ordinary subcontracts do not limit size.
>
> Note: Only mandatory subcontracts of size greater than 20MB are required for the package. Please refer in more detail to China to load the document for the official sub-contract.
>
> Note: If the package is larger than 30MB, use the sub-contracting mode provided by the engine to place the resource files in each sub-contract to a remote server and reduce the size of the package.

Subcontract in LayaAir IDE, as shown in figure 4-1, click on the sub-contract to open and select the folder to which the subcontract is to be made. When set, care is taken to add to `始终包含的资源目录` if the resource is loaded with the code and the scene is not cited.

![Figure 4-1](/zh/3.4/released/minigame-huawei-4-1.png)

(Figure 4-1)

After public, the IDE sub-contracting folder selected automatically generates the `subpackages` configuration in `manifest.json`, and the directory file that is not configured in it will be packaged into the main package.

> Note: China may have several js documents in the subcontract, but **The entry file for each subcontract can only be named `game.js`**, and `game.js` cannot be subcontracted as a separate sub-contract.

It's from the bottom. `qg.loadSubpackage` The interface triggers subcontracting downloads. LayaAir Engine is sealed as `Laya.loader.loadPackage`, the code is loaded with the following sub-contract examples:

```typescript
// mini game Load sub-contract
Laya.loader.loadPackage("sub1", this.printProgress).then(() => {
    Laya.loader.load("sub1/Cube.lh").then((res: Laya.PrefabImpl) => {
        let sp3: Laya.Sprite3D = res.create() as Laya.Sprite3D;
        this.scene3d.addChild(sp3);
    });
})
```
