---
title: "Universal release"
description: "After the project has been developed and debugled, the ultimate goal is to bring games or applications to the target platform so that the player or user can experience them easily. LayaAir IDE provides a complete set of build and public processes to help developer quickly generate run versions of different platforms. Whether the Web, PC client, or the various mobile ends and mini game platforms, IDE..."
slug: "released/generalsetting"
---

> Author: Charley

The ultimate goal, after completion of the project development and debugging, is to bring games or applications to the target platform so that the player or user can experience them easily. LayaAir IDE provides a complete set of build and public processes to help the developer quickly generate run versions of the platform that fit the different platform. Whether the Web, PC client, or the various mobile end and mini game platform, IDE can minimize the public costs of the developer, depending on the platform ' s characteristics.

LayaAir Support the current mainstream platform ' s public capacity, including web end, mobile end (Android, iOS, HarmonyOS Next), mini game end (microconfidence, tremors, divas, OPPO, vivos, payment treasures, scavengeries, etc.), and PC end (Windows, Linux).

The part of this section on "**Universal release**" covers the general basic capabilities of the platforms. The developer needs to focus on the configuration and functionality here to avoid the eventual public effect being inconsistent with expectations.



<span id="1发布入口与流程"></span>

## 1. Public portal and process

<span id="11-构建发布的入口"></span>

### 1.1 entrance to build public  

♪ Developer can pass ♪ IDE Top Menu Bar **"Document" → "Build public"** Opens the build public panel. The panel is free to dock on IDE , which facilitates the build-up configuration, as shown in Figure 1-1:  

<img src="/zh/3.3/released/generalsetting-1-1.png" alt="1-1" style="zoom:80%;" />  

(Figures 1-1)  

At the bottom of the universal panel, the default provides two shortcut buttons: **“ build  Web”** and **"Build Other"**. Developer can either click directly on the button for quick build, as shown in figure 1-2. It can also select the target platform in the left side list of the platform, and then build configuration panels before entering them.  

![](/zh/3.3/released/generalsetting-1-2.png)  

(Figures 1-2)  

`Web` is a public [HTML5 version](/released/web/) environment where the platform runs a browser HTML5 environment, embedded APP or sub-program `webView`.

`Android` Meaning "publish"[Andre Platform](/released/android/) Runs in Andre's APP environment.

`iOS` means public is [iOS platform](/released/ios/) operating in iOS APP environment.

`Windows` means public to [Windows platform](/released/windows/) running directly on the windows desktop.

Liunx refers to public to [Liunx Platform](/released/linux/), which operates directly on the Liunx desktop.

`HarmonyOS NEXT` means public is a project that is suitable for the [HarmonyOS NEXT](/released/harmony/).

`Douyin Mini Game` means public project that is suitable for the [Douyin mini games](/released/minigame/bytedance/).

`OPPO Mini Game` means public is a project that is suitable for the [OPPO Mini Game](/released/minigame/oppo/).

`VIVO小游戏` means public is a project that is suitable for the [VIVO minigames](/released/minigame/vivo/).

`WeChat minigame | playable ads` means public project that is suitable for the [Wecha Mini Game or try commercials](/released/minigame/wechat/).

`Xiaomi Quick Game` means public is a project that is suitable for the [Xiaomi Quick Game](/released/minigame/xiaomi/).

`Alipay Mini Game` means public is a project that is suitable for the [Alipay mini game](/released/minigame/alipaygame/).

`Taobao Mini Game` means public is a project that is suitable for the [Taobao Mini-Games](/released/minigame/tbgame/).

`华为小游戏` means public is a project that is suitable for the [Chinese](/released/minigame/huawei/).

> This article focuses on the general public settings, where public platforms can click on the above links to view documents.

<span id="12-发布任务与操作"></span>

### 1.2 public task and operation

Click on the build button. IDE Switch to **"Build public task"** Panel. When the public process is completed, the developer can perform a series of operations by selecting the corresponding historical records, such as: open the public directory, view the build log, rebuild, run directly, scan or delete the build directory. As shown in Figure 1-3.  

![](/zh/3.3/released/generalsetting-1-3.png)  

(Figures 1-3)  

<span id="2-基础"></span>

## 2. Foundation  

The base set-up covers public information that all platforms use in their public information processes. The developmenter needs to be configured here to ensure that projects are correctly identified and displayed on different platforms.  

<span id="21-名称--name"></span>

<span id="21-build-and-release"></span>


### 2.1 Name `name`

**Internal name of the project**, fill in when developing a project, where changes can be made (usually not modified, consistent with the project file name). If no display name is set, the default is used as the display name.

For example: **Web  publish** , the name will be displayed in the creation HTML File, as a web page `<title>`。  

As a Natalie package, the name will be the name of the package and the default name on the form. As shown in Figure 2-1.

![](/zh/3.0/released/generalsetting-2-1.png) 

(Figure 2-1)

<span id="22-显示名称-displayname"></span>

<span id="22-general-options"></span>


### 2.2 Display name `displayName`

The name of the product is visible to the user. The name of the product is used for the page browser title, desktop application name, installation package name, etc.  

When set, the system gives priority to the name rather than the name of the item, as shown in figure 2-2.

![](/zh/3.0/released/generalsetting-2-2.png) 

(Figures 2-2)

<span id="23-图标--icon"></span>

<span id="23-target-platform"></span>


### 2.3 Icon `icon`

As the default icon applied to desktops, installation of interfaces, etc., usually needs to be a square icon.

<span id="24-版本-version"></span>

<span id="24-resources-used-by-published-code"></span>


### 2.4 Version `version`

The project version number is used to identify different functional versions.  
- When a larger feature is updated, the version number can be upgraded from `1.0` to `2.0`.  
- If only small-scale Bug repair or optimization is done, it can be increased by the original version number, e.g. `1.0` → `1.1` Recommended **Floating Point Format**(if `0.1`、`1.3`、`5.0`) easy to manage and distinguish.  

<span id="25-输出目录--outputpath"></span>

<span id="25-resources-used-in-ide"></span>


### 2.5 Output Directory `outputPath`

Cannot initialise Evolution's mail component.  
- The default path is the folder `release` under the project root directory.  
- **Suggesting that default path be maintained** for unified management.  
- A developer can also customize a path, either as a subfolder under the project directory or as a completely independent directory, if the need is specific.  

<span id="3脚本"></span>

## 3、 script

<span id="31-压缩引擎库-usecompressedengine"></span>

<span id="31-why-use-atlas-resources"></span>


### 3.1 Compressed engine pool `useCompressedEngine`

When official public is selected, it is recommended that the compressed engine library be ticked and the package size reduced when enabled.

<span id="32--压缩js文件-minifyjs"></span>

<span id="32-supported-album-packaging-formats"></span>


### 3.2 Compressed file `JS` `minifyJS`

When officially public, it is recommended that the compressed `JS` file be ticked and enabled to further reduce its size. 

<span id="33-生成源代码映射-sourcemap"></span>

<span id="33-how-to-create-an-atlas-using-layaair-ide"></span>


### 3.3 Generate source map `sourcemap`

When enabled, the file is generated in the output directory `.js.map`, which is used for the source map at the time of debug.

Source Map is a debug and development technology that creates a mapping relationship between the original source code and the compressed and confused code. By creating a source map file, the compressed code can be accurately mapped back to the original source code in the browser developer tool, thereby facilitating the developer ' s ability to locate problems, view error stacks and variable values during the debugging process and improve debugging efficiency. 

<span id="34-包含源代码-sourcescontent"></span>

<span id="34-introduction-to-packaged-and-generated-atlas-files"></span>


### 3.4 Containing source code `sourcesContent`

Include source code as association of source map,

When ticked, the source-map file `.map` will be directly entered with the source-code content, and the full source-code can be seen directly in the browser at the time of debugging, with the best debugging experience, but will increase the size of the public package and the source-code can be easily returned.

If not ticked, the `.map` file will only preserve the map of the source code, without the source text, and will only see the compressed `JS`. But if error occurs, it will provide the correct error-column position, which is a " debug information minimization" option, often used in the online environment.

<span id="4资源选项"></span>

## 4. Resource options

<span id="41-启动场景-startupscene"></span>

### 4.1 Start scene `startupScene`

The start-up scenario is a project entry scene after engine loading and initialization and will need to be set up.

<span id="42-包含场景-includedscenes"></span>

### 4.2 Inclusion of scenes `includedScenes`

For scenes, only the start-up scene and the included scene files are copied to the public directory.

> The public process packages the resources cited by the scene to the public directory.  

<span id="43-始终包含的资源目录-alwaysincluded"></span>

### 4.3 Directory of resources consistently included `alwaysIncluded`

`IDE` There are many resources in projectassets, and what resources are copied to the public directory is determined by three main rules.

First, the resources cited in the public scene (startup scene + include scenes) are copied to the public directory.

Second, all resources under the directory named with the resources are automatically reproduced in the list of resources under the directory of the assets listed with the resources named with the resources. As shown in figure 4-1.

![](/zh/3.0/released/web-4-1.png) 

(Figure 4-1)

Third, in addition to the two rules above, the directory in the configuration `始终包含的资源目录` will also be copied into the public directory. As shown in Figure 4-2.

![](/zh/3.0/released/web-4-2.png) 

(Figures 4-2)

<span id="5非托管资源"></span>

## 5. Non-trust resources

<span id="51-拷贝bin目录下文件-copybinfiles"></span>

### 5.1 Copies of documents under BIN directory `copyBinFiles`

After ticking, files under project **bin Contents** will be copied to the public directory.  

This function applies mainly to the following scenarios:  
- **Custom modified `bin/index.html`** (No direct revision of the document is recommended);  
- Yes. **bin Contents** I'll put some inconveniences in there. `assets` Special resources for the catalogue, e.g. for adoption **DOM Modalities** Directly loaded resources.  

<span id="52-排除文件规则-excludefilesrule"></span>

### 5.2 Rule of exclusion of documents `excludeFilesRule`

`排除文件规则` is an adjunct option for `拷贝 BIN 目录下文件`.  

When you have ticked **Copy BIN File under Directory**, you can configure the files or directories that need to be excluded in this rule. For example:  
- Exclude all files from a specified directory (including subdirectories), e.g. `abc/**/*`  

- Exclusion of specific documents, for example `bg2.png`  

  As shown in figure 5-1

![](/zh/3.3/released/generalsetting-5-1.png) 

(Figure 5-1)

<span id="6版本管理"></span>

## 6. Version management

<span id="61-开启版本管理-enableversion"></span>

### 6.1 Opening version management `enableVersion`

When version management is enabled, the names of the files that have not been ignored will be added to the engine's own entry file to a version label generated by the specified algorithm and length, as shown in figure 6-1.  

![](/zh/3.3/released/generalsetting-6-1.png) 

(Figure 6-1)

This approach effectively avoids the problem of display anomalies caused by late document updates resulting from the `CDN` or browser caches.  

<span id="62-忽略版本管理的文件-ignorefilesinversion"></span>

### 6.2 Ignore version managed files `ignoreFilesInVersion`

When a version management is opened, all files will carry a version label, except for the engine ' s own entry file.

Ignores the functionality of the files managed by the version, allowing a developer to specify that some files do not carry version labels.

<span id="63-版本标签生成算法-versionalgorithm"></span>

### 6.3 Version Tab Generation Algorithm `versionAlgorithm`

The default algorithm for a version of the label is **MD5**, or the option is **SHA1** or **SHA256**.  

The appropriate algorithm can be selected according to project requirements.  

<span id="64-版本标签长度-versiontaglength"></span>

### 6.4 Version Label Length `versionTagLength`

The default length of the version tab is **5 bits**.  

Developer is free to adjust, but with due regard to reasonableness, for example. MD5 The maximum length of the algorithm is **32 places**。

<span id="7分包"></span>

## 7. Subcontracts

<span id="71-开启远程主包-enableremotemainpackage"></span>

### 7.1 Launch of remote master package `enableRemoteMainPackage`

In actual projects, **Game Resources** is usually stored separately from the Script code, engine library, and entry files.  

For example, the resource is hosted on remote servers such as tungsten cloud COS (object storage), while the script and engine hangars are kept in the mini game local package.  

Enables `Enable Remote Main Package`, the resource server address `mainPackageRemoteUrl` is required as a path prefix for the resource load, as shown in figure 7-1.  

![](/zh/3.3/released/generalsetting-7-1.png) 
(Figure 7-1)

When configuration is completed, the public process will export all resources separately to a directory named **`目标平台-remote`**.  

The contents of the directory need to be uploaded to a remote server, while the original public directory no longer contains project resources, but only access documents, engine libraries (libs) and projects script (js), as shown in figure 7-2. 

![](/zh/3.3/released/generalsetting-7-2.png)   

(Figures 7-2)

During the development or testing phase, if remote servers are not available for the time being, a local Web service (e.g., use `anywhere`) can be activated directly under **Remote Resource Directory** and access addresses configured to the resource server URL, as shown in figure 7-3.

![](/zh/3.3/released/generalsetting-7-3.png) 

(Figures 7-3)

When completed, the loading of resources can be verified through debugging. At this point, the resource request path will point to the configured remote address, rather than to the start of the project URL, as shown in figure 7-4.  

![](/zh/3.3/released/generalsetting-7-4.png) 

(Figures 7-4)

<span id="72-开启分包-enablesubpackages"></span>

### 7.2 Subcontracts opened `enableSubpackages`

In order to avoid overpacking, users wait long enough to lose their users. And the Platform's limitations (e.g. mini game package limitations), code and resource modularization development are required.

Once the subcontract has been opened, one or more sub-contracts may be configured, as well as the WASM sub-contract, as shown in figures 7-5.

![](/zh/3.3/released/generalsetting-7-5.png) 

(Figures 7-5)

<span id="73-分包配置-subpackages"></span>

### 7.3 Subcontract configuration `subpackages`

<span id="731-资源文件夹-path"></span>

#### 7.3.1 Resource folder `path`

`Asset Folder` Specifies the root directory path for each subcontract.  
Usually we name the directory `sub1`, `sub2` etc. and then bind it to the configuration item `Asset Folder` by selecting or drag, as shown in figures 7-6.  

![](/zh/3.3/released/generalsetting-7-6.png)  

(Figures 7-6)

Note: If the resources in the subcontracted directory are not in the "Inclusion scene" but rely on code dynamic loading, the subcontracted directory must be added to **Directory of Resources Always Contained** As shown in figure 7-7, otherwise public may be ignored.

![](/zh/3.3/released/generalsetting-7-7.png) 

(Figures 7-7)

<span id="732-入口脚本--mainscript"></span>

#### 7.3.2 Entrances  `mainScript`

If the purpose of subcontracting is simply to subcontract resources, then the `入口脚本` location may not be set, defaulting to nothing, and that is sufficient.

The primary function of the access script is to subcontract the code. Documents `Script Bundle Definition` can be received, as shown in figures 7-8:

![7-8](/zh/3.3/released/generalsetting-7-8.png)

(Figures 7-8)

By script set definition, you can package the code in the subcontracts into a full script set `game.js`。

> If the Script set definition is not known, see the relevant document [Script Bundle Definition](/ide/assets/bundledef/)

<span id="733-启动时自动加载-autoload"></span>

#### 7.3.3 Automatic loading on startup `autoLoad`

After the check, the subcontract will be in **Automatically load the first scene before loading**.

If you want to control the loading time of sub-contracts through code logic, you can cancel the check and load them manually in the code.

Manually loaded as follows:

```js
//Non-remote package loading
Laya.loader.loadPackage("NewFolder");  // "NewFolder" is the name of the subcontracted directory

//The remote package is loaded by providing a resource network address to be considered as loading the remote package
Laya.loader.loadPackage("NewFolder", "http://cdn.cn/"); //"http://cdn.cn/" is an online address.
```

> loadPackage The method does not load all resources immediately. It simply loads a package of descriptions.

After the subcontracting has been completed, the resources in the subcontract are used in exactly the same way as the ordinary resources.

For example, the resource path is `"NewFolder/a.png"`, whether the resource comes from local subcontracting or from remote subcontracting, and can be loaded through the same path.

<span id="734-是否远程包-remote"></span>

#### 7.3.4 Whether to remote package `remote`

In sub-section 7.1, we have already introduced the concept of "tele-sourcing". In fact, whether it be master or subcontracting, **The remote package is consistent with the function.**.

When ticked, the current sub-contract will be used as a remote package public. When built public, the sub-contracted resources will be exported to the remote package directory`release\平台名-remote` together with Script (if configured).

Subcontracting functions are applicable to all platforms, noting that:

Non-remote subcontracting for mini game platforms is of little significance for web platforms, and it is recommended that the option be ticked and remote packages used.

<span id="735-远程地址remoteurl"></span>

#### 7.3.5 Remote address `remoteUrl`

When the same check `启动时自动加载` and `是否远程包`, the remote address `remoteUrl` is shown as the parameter shown in the moving figure 7-9.

![](/zh/3.3/released/generalsetting-7-9.webp) 

(Model figures 7-9)

The remote package configuration will only be effective when a valid remote address is completed.

It is loaded in the same way as the remote master package described in **7.1 Subsection** and is not repeated here.

<span id="74-wasm分包-enablewasmsubpackage"></span>

#### 7.4 `WASM` Subcontracts `enableWasmSubpackage`

Check `Enable Subpackaging` and `WASM Subpackaging` After that, the public will filter all with "`.wasm`"end of file (and file selected) `Import As插件`) when qualified to exist `WASM` When a file is filed, the builder public system automatically creates a subcontracting object `wasmSubpackage` , set as `Load at Startup`. Creates an automatic "in the resource output directory"`wasm_files"` Folder, will qualify."`.wasm`"The files at the end are copied to this folder, as shown in figures 7-10.

![](/zh/3.3/released/generalsetting-7-10.png) 

(Figures 7-10)

It is important to emphasize that the file `.wasm` must be ticked in `IDE` `导入为插件` before it can be reproduced in the subcontracted directory (`wasm_files`).