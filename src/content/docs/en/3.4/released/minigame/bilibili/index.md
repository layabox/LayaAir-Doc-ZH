---
title: "Bilibili mini game"
description: "Provides information on how to load project LayaAir public for Bilibili mini game, including AppID, buld products, startup successful tags, developer tool debugging, real machine preview, upload clearance and subcontracting."
slug: "released/minigame/bilibili"
---

<span id="1概述"></span>

## 1, general

Bilibili mini game (hereinafter **Station B, mini game.**) is a free-of-instance game running in the beep miles App. The game bag is hosted by a platform cloud, and the user can enter the game from the game centre, shared links, collections, references, and searches.

Station B is supported by mini game LayaAir 3.x. developer in LayaAir IDE If station B is selected and built, you can import it. **Mini game developer tool** project. Subsequent local debugging, real machine preview, upload development version, submission for clearance and public, need to be done via the site B developer tool and mini game backstage.


> Like other mini game platforms, public needs to be completed before [General](/released/generalsetting/) Settings.
>
> At least the entry file `game.js` and the configuration file `game.json`, LayaAir IDE will be required for station B ' s mini game root catalogue to generate these files and platform approximation codes while building them.

The complete process is as follows:

1. Register and create mini game;

2. Configure AppID in LayaAir IDE and build the mini game project at station B;

3. Local debugging using station B mini game developer;

4. Uploading the development version and scanning the real machine preview;

5. Submission for clearance and adoption of the audit


<span id="2发布为b站小游戏"></span>

## 2, public for station B

<span id="21-创建小游戏并获取-appid"></span>

### 2.1 Create Mini game and get AppID

Enter [Station B mini game Open Platform](https://open.biligame.com/), register as mini game developer and create mini game. **(To date, only business developer registration is supported)** After creation is completed, fetch at the developer backstage **AppID**, follow-up needs to be completed LayaAir IDE .

The back-office can configure development and preview privileges for each member:

- Members with **Developing Permissions** may upload code packages;
- Members with **Preview permissions** can scan development or audit version 2D codes;
- Each mini game may add up to 50 members, including the creator himself.

> When checking for "no access", check whether the current B-account has entered the preview list of members rather than re-opening the builded project.

![](/zh/3.4/released/minigame-bilibili-1.png)


<span id="22-选择目标平台"></span>

### 2.2 Targeting platform

In the build public panel LayaAir IDE, the target platform is selected for **Bilibili mini game** and then entered into the platform settings. Public should first confirm in the generic settings the options of game name, version, screen orientation, resource compression and subcontracting.

Station B 's mini game platform settings contain the following parameters:

**App ID**

Filled in applications created at station B after the creation of the backstage AppID. The value will be written into the build project `project.config.json`. You should also confirm it before uploading `game.json` Medium `appId` Same as backstage application.

**Open Data Fields**

When enabled, the build project will keep the `openDataContext` directory and write the open domain configuration in `game.json`. Only when the project actually uses open data capabilities such as friends' rowing.

> Open domain directories cannot be set as subcontracts, nor can they be placed in other subcontracts.

**Compress texture**

`Allow texture compressed format` is used to control the use of texture compression settings; `Keep texture source files` is used to determine whether to keep png, jpg, etc., sources at the same time, so as to revert to use on equipment that does not support compression formats.

When the setup is confirmed, you will be able to create a mini game project.
![](/zh/3.4/released/minigame-bilibili-2.png)!

<span id="23-构建后的项目目录"></span>

### 2.3 Post-Build catalogue of items

LayaAir IDE Build gets the **project** import for station B developer tools, not the final online version. The typical directory contains the following:

**game.js**

Mini game entry file.LayaAir The engine library, site B platform fit library, project code and start-up successful tags will be introduced or called from here.

**game.json**

Station B is a mini game configuration file that is used to configure information such as AppID, version, screen orientation, network overtime, open data fields and subcontracting.

**project.config.json**

The project configuration file for the developer tool contains AppID, project name and relevant settings for the developer tool.

**js, libs and resource directory**

The actual name is affected by the project build settings.

> When importing a station B developer tool, select the mini game directory for station B generated byLayaAir build, and do not select the source root directory for project LayaAir.

![](/zh/3.4/released/minigame-bilibili-3.png)
<span id="24-gamejson-配置说明"></span>

### 2.4 game.json Configuration description

`game.json` is located in the mini game project root directory. LayaAir IDE automatically generates or merges configurations according to the project and platform settings, and the project specific configurations may be added by `build-templates/bilibili/game.json`.

| Attributes | Type | Required | Description |
| --- | --- | --- | --- |
| version | string | Yes | Current Mini game version number |
| appId | string | Yes | Got it from the backstage of the mini game at station B. AppID |
| deviceOrientation | string | No | `portrait` for screens, `landscape` for screens |
| showStatusBar | boolean | No | Whether or not to show the status bar by default to `false` |
| networkTimeout | object | No | Request, Upload, Download and WebSocket Timeout |
| openDataContext | string | No | Open Data Field Directory Name |
| subpackages | array | No | Subcontract configuration, details in section 5 |
| navigateToMiniProgramAppIdList | array | No | Allow mini game AppID Up to 10 |
| iOSHighPerformance | boolean | No | iOS High performance mode |
| androidHighPerformance | boolean | No | Android High Performance Mode |

_Other Organiser

```json
{
  "version": "1.0.0",
  "appId": "biligameXXXXXXXX",
  "deviceOrientation": "landscape",
  "showStatusBar": false,
  "networkTimeout": {
    "request": 10000,
    "connectSocket": 10000,
    "uploadFile": 10000,
    "downloadFile": 10000
  }
}
```

> The same name configuration in `build-templates/bilibili` will be merged into the platform template when you build it. Direct changes to the output directory are only suitable for temporary validation; the configuration that remains to be retained after re-build should be placed back in the project build template.

<span id="25-启动成功标记"></span>

### 2.5 Start success mark

Station B requests call `bl.launchSuccess()` Reported game launch. The lack of this call may result in a failure to upload the tool or failure to pass the platform.

Current LayaAir , the mini game build template will be automatically called after loading the engine library, project code and entry:

```javascript
bl.launchSuccess();
```

When finished, build should check the output directory `game.js` to confirm that the call is not overwritten or deleted by a custom template.

If the project still has a long astride initialization process after the portal has been loaded, e.g., you need to download the first screen resource, read the archive or wait to log in, you should confirm the time to report it in conjunction with the project startup process.

:::caution
Do not call prematurely to shorten the start-up time for Platform statistics `bl.launchSuccess()`. It should mean that the player is already in service, not just the entrance. JavaScript Implemented.
:::

<span id="3使用b站开发者工具调试"></span>

## 3. Debug using station B developer tool

<span id="31-安装开发者工具"></span>

### 3.1 Installation of developer tools

Station B is officially recommended for use **Mini game developer tool IDE** Finish local debug, preview and upload. Please follow [Tool description for station B mini game developer](https://miniapp.bilibili.com/small-game-doc/guide/cli/) Downloads and installs the current version.

The developer tool is currently recommended to use version Node.js 18 or more. Command line tools can also be debugled and uploaded, but are not officially recommended as the preferred method for normal development processes.

<span id="32-导入并调试工程"></span>

### 3.2 Import and debugging projects

1. Open station B 's mini game developer tool;

2. Select to import mini game items;
![](/zh/3.4/released/minigame-bilibili-4.png)

3. Choice LayaAir IDE Generates station B mini game project directlycory;

4. Confirmation project AppID is identical to station B ' s mini game backstage;

5. Compile runs and inspects the control table output.
![](/zh/3.4/released/minigame-bilibili-5.png)

Focus check on local debugging:

- JavaScript Whether there is a running error;
- Whether the engine pool, scene and resource path are correct;
- (a) Whether the first screen is fully accessible and interacts normally;
- `bl.launchSuccess()` Successfully implemented;
- Whether screen orientation, touch control, audio and back-office switch are normal;
- Network requests and remote resources meet the white list of domain names.

<span id="33-配置服务器域名"></span>

### 3.3 Configure server domain names

If the mini game requires a business interface, uploads or downloads a file, loads remote resources, or uses WebSocket, the corresponding white list should be configured in the "developer → Server Domain Name" in the "developer → Development → Server Domain Name".

The main limitations on the domain of the B-station server are:

- `request`, `uploadFile` and `downloadFile` only support HTTPS;
- `connectSocket` Support only WSS;
- Cannot use IP address or `localhost`;
- Domain names must be filed ICP;
- Cannot configure `.bilibili.com` to a developer server domain name;
- Each type of interface can be configured with up to 20 domain names.

:::danger
Don't turn it on. AppSecret Writes the client code or uploads it with the game bag. AppSecret . The platform interface must be called by the server itself.
:::

The " close domain name checker " in the developer tool is only used for positioning problems. The 2-D and online environment of the development version still enforces domain name restrictions and must use the legal domain name to complete the true machine verification before submitting it for clearance.
![](/zh/3.4/released/minigame-bilibili-6.png)
<span id="34-真机预览"></span>

### 3.4 Real machine preview

After local operations, upload or generate a development preview version, and then go to the mini game backstage to get a preview 2D code. Use the B-site account scan that has been added to the preview list to test it on the real device.

It is recommended to verify at least first-time differences with secondary access, weak web environments, horizontal and global screens, contact areas, audio background and desk status, platform opening capabilities, and resource loading and performance of Android and iOS.
![](/zh/3.4/released/minigame-bilibili-7.png)

<span id="4上传审核与发布"></span>

## 4. Upload, Audit and Public

<span id="41-上传开发版本"></span>

### 4.1 Upload development version

After confirming that the project is running properly in the development tool, the upload function is used to generate the development version.

Upload should confirm the contents of AppID, the development version, the upload time and the builder in the backstage, and use the version 's two-dimensional code to complete the real machine experience. Do not submit versions with test entrances, invalid buttons, and unrelated debugging codes.

<span id="42-提交审核"></span>

### 4.2 Submission for clearance

Initiate a review from the development version that has been validated by the true machine and complete the mini game names, icons, introductions, screenshots, test descriptions and necessary qualifications as requested by the back office.

You should also check the required capacity, such as the ability to start a successful tag, sidebar and desktop shortcut, before submitting it, in accordance with the latest requirements of the platform.

<span id="43-发布上线"></span>

### 4.3 Public Online

After the audit is passed, the public operation will be executed at the backstage of the developer before the mini game enters the formal environment. Do not misconstrue the " audit pass " as being automatically online.

After formal public is recommended to re-enter the game from the actual drop-in entrance, confirming that the online version, network domain name, resources CDN, login and payment environment are in line with expectations.

<span id="5分包加载"></span>

## 5. Subcontract loading

Station B supports the division of content into main packages and multiple sub-contracts. The first start only downloads the main package and then loads other sub-contracts as required after entering the game. This reduces the size of the first package and shortens the first start time.

The current subcontract size is limited to:

- The total size of all sub-contracts of the game does not exceed **30MB**;
- (a) The master package does not exceed **4MB**;
- Individual subcontracts do not exceed **4MB**.

Yes. LayaAir IDE , enable subcontracting and select directory in the generic public setup. When public, B-station build plugins write subcontract information `game.json` It's... `subpackages` field. If the resource is loaded only through code paths and is not directly referenced in the scene, add it to the " Resource Directory Always Contained ".

LayaAir Uniform use `Laya.loader.loadPackage` load Mini game sub-contract:

```typescript
Laya.loader.loadPackage("sub1", (progress: number) => {
    console.log("分包加载进度：", progress);
}).then(() => {
    return Laya.loader.load("sub1/Scene.ls");
}).then((sceneRes) => {
    console.log("分包资源加载完成", sceneRes);
});
```

The bottom level calls the `bl.loadSubpackage` interface for station B. Subcontract names should match the names that are transferred to `Laya.loader.loadPackage`.

> Open domain directories cannot be subcontracted. When there is a parent-set directory, the configuration order should be arranged in accordance with the sub-contracting rules of the platform B and the actual size of each sub-contract should be checked in the developer tool.

<span id="6常见问题排查"></span>

## 6. Checklist of frequently asked questions

<span id="61-开发者工具提示找不到-appid"></span>

### 6.1 tooltip not found AppID

Inspection LayaAir Platform settings,`project.config.json` and `game.json` Medium AppID Whether to match station B 's Mini game backstage. Before re-building, fix LayaAir Project Settings or `build-templates/bilibili` .

<span id="62-本地能运行扫码后网络请求失败"></span>

### 6.2 Locally running, network request failed after swipe

Usually the developer tool closes the domain name check, and the preview version begins to implement the real white list limit. Checks if the protocol is HTTPS/WSS, whether the domain name is filed, and whether the domain name has been added to the interface type.

<span id="63-上传时提示缺少启动埋点"></span>

### 6.3 Lack of start-up burial site for uploading

Check Output Directory `game.js` Is there any of them? `bl.launchSuccess()`. If a custom is used for a project `game.js` Templates, the startup should be successfully combined with the custom template, and the timing of the call should be confirmed.

<span id="64-扫码提示无访问权限"></span>

### 6.4 No access to scan tips

Adds the sweep account to the preview member on the backstage of station B. Development and preview privileges are independent and simply uploading privileges does not mean that they can be scanned.

<span id="65-重新构建后手动修改消失"></span>

### 6.5 Rebuild builder manually modified disappears

Do not modify the build output directory directly over time. You need to keep it. `game.json`、`game.js` or other platform documents, which should be placed LayaAir Project `build-templates/bilibili` Directory, which is automatically copied or merged by the builder process.
