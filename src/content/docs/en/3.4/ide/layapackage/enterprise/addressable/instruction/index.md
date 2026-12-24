---
title: "Description of use"
description: "The LayaAir Smart Resource Management Plugin is a plugin for managing and packing program resources, and when the resource is added to the Smart Resource Management, it can be loaded at any location of the code, either locally or on a remote server, by a resource alias, and the Smart Resource Management Plugin processes the resource loading process and returns the data obtained."
slug: "ide/layapackage/enterprise/addressable/instruction"
---

<span id="1-概述"></span>

## 1. General

The LayaAir Smart Resource Management Plugin is a plugin for managing and packing program resources, and when the resource is added to the Smart Resource Management, it can be loaded at any location of the code, either locally or on a remote server, by a resource alias, and the Smart Resource Management Plugin processes the resource loading process and returns the data obtained.

Using smart resource management plugins can significantly increase project flexibility, and a developer can load resources when they are needed, rather than download them with the program. During the development phase, a developer can modify the location of the resource at any time without rewriting any game code.

<span id="11-智能资源管理插件系统概述"></span>

### 1.1 Overview of intelligent resource management plugin systems

This section provides a basic introduction to some concepts in the Smart Resource Management Plugin to help develop a foundational understanding of this plugin.

**Resource alias:** String ID for identifying the resources managed by the plugins, and developer may load the resources using a resource alias.

**Label:** A label that can be assigned to multiple resources and use labels to load resources as keywords.

**Resource group:** Resource management foundation module, with plugins packaged according to resource group settings.

**Resource build:** Packing of resources is done and plugins are packaged according to the settings of the developer.

**Build reports:**After the resource is built, the plugin generates the resource builder report, and the resource settings can be optimized by the development of the resource report.

<span id="2-配置智能资源管理对象"></span>

## 2. Configure intelligent resource management objects

<span id="21-智能资源管理插件配置"></span>

### 2.1 Smart resource management plugin configuration

Opens the configuration panel in the build public - smart resource management bar.

![2-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-2-1-1.png)

<span id="211全局参数及配置"></span>

#### 2.1.1 Global parameters and configuration

**Build when public:**When this configuration is enabled, an intelligent resource management plugin will automatically start a new build when you are running a build public; if this configuration is not enabled, the plugin will use the set bindle generated at the last build.

<span id="212-构建参数及配置"></span>

#### 2.1.2 Build parameters and configurations

**Build output directory:**The root path to the file collection of the builder file, compared to the current project path, will create a subdirectories based on this directory, the subdirectorate name and the buld configuration name activated when the builder generates all files under this subdirectories and will empty the subdirectories at each time.

As a general rule, no changes are proposed.

The output address of the DCC-related file at the build time of **DCC resource output path:** is not modified compared to the subdirectories of the active build configuration name under the build output directory.

**Report output path:** Build reports the path of the repository relative to the current project path.

**Can not open message**The address where the resource version information data is stored, as opposed to the current project path, is used to compare the changes in the resources managed between the last build, which are generally not recommended for change.

<span id="213-运行时参数及配置"></span>

#### 2.1.3 Operational time parameters and configuration

Number of times plugins are retryed when downloading the **Number of retries to download files:** package failed.

When downloading the **Retrying of package downloads delayed:** package fails, how long does the plugin have to be delayed before retrying it? 

**Maximum download thread for package files:** Up to how many packages are downloaded simultaneously.

<span id="22-资源组配置"></span>

### 2.2 Resource group configuration

In smart Assets panel, click on any group to configure this group in the right side panel.

![2-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-2-2-1.png)

**Can not open message**When this program is enabled, the resource group will no longer be built when the last build is being updated. If the resource under the resource group is modified by developer, the plugin will remind developer to move the modified resource to the new group. The new builder will not be affected by the resource.

**Contained in package:** Only the resource group that enabled the program will be packed. The resource group that did not enable the program is equivalent to non-existent.

**Whether to include aliases/labels in Catalog:**If this program is not enabled, the Catalog file generated by the plugin will not contain aliases/labels of the resource in the resource group, nor will it be able to load the resource in the resource group using aliases/labels as keywords.

<span id="23-构建配置"></span>

### 2.3 Build configuration

Opens the Smart Resource Management Build panel in the Smart Resource Management - Toolbar.

![2-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-2-3-1.png)

![2-3-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-2-3-2.png)

**Target:** This build configuration will take effect on which platform, either all platforms or customised combinations of multiple platforms.

**Root file:**Plugins will be loaded via the address of the program settings `head.json` File, leave empty if you want to use the item address set up when building public `.dcc/head.json` As root file address.

**DCC server:**Plugins will load DCC-related files based on the address filled in in the program, leaving blanks under the item address set when building public `.dcc` The directory address is the DCC server address.

**Project address:**The HTTP address of the project resources, which is used to access the project resources, is left blank, which means that the project resources are in the package.

<span id="24-预览模式"></span>

### 2.4 Preview model

The preview model is used during the program development phase to simulate loading resources and to facilitate the debugging of the developer.

The preview model is divided into two, local and remote.

When local mode is selected, the resource is not loaded by package file, but by an ensets directory;

![2-4-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-2-4-1.png)

When remote mode is selected, the plugin will start a HTTP service locally for simulation of the Extranet resource loading.
**Notice:**Modified, needs to be used `Ctrl + Shift + R` The HTTP service can be turned on/off only by refreshing the editor.

![2-4-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-2-4-2.png)

<span id="3-资源管理"></span>

## 3. Resource management

<span id="31-资源组管理"></span>

### 3.1 Resource cluster management

<span id="311-新建资源组"></span>

#### 3.1.1 New Resource Group

Click on the New button above the panel to create a new resource group

![3-1-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-1-1-1.webp)

<span id="312-资源组重命名"></span>

#### 3.1.2 Renaming of resource groups

Rename the group by three ways: right group name - rename, slow double-click, or select the group that needs to be renamed and press the `F2` keyboard

![3-1-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-1-2-1.webp)

<span id="313-删除资源组"></span>

#### 3.1.3 Delete Resource Group

The group can be deleted by both right group names - removing the group or selecting the group that needs to be deleted and pressing the keyboard key `Del`

![3-1-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-1-3-1.webp)

<span id="314-改变组顺序"></span>

#### 3.1.4 Change of order of groups

Change the order of the groups through Drag to facilitate user administration

![3-1-4-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-1-4-1.webp)

<span id="32-组内资源管理"></span>

### 3.2 Management of resources within the cluster

<span id="321-添加资源"></span>

#### 3.2.1 Additional resources

The first option is to drag the resources that will need to be packed into the new resource group and generate resource entries. You can drag a single resource or folder into the resource group.

![3-2-1-0](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-1-0.webp)

When the drag folder is reached in the resource group, the plugin automatically adds all resources under the folder, including all subfolders under the file.

![3-2-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-1-1.webp)

Second approach: select the resource to add in Assets panel, tick the option of "smart resource management" on the right side panel and apply it, when the resource is automatically added to the default group.

![3-2-1-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-1-2.webp)

<span id="322-移除资源"></span>

#### 3.2.2 Removal of resources

The first way: in the addressable attachments management panel, right click on the resource that you want to remove and click on the removal.

![3-2-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-2-1.webp)

Second approach: select the resource to remove in Assets panel, remove the option of "smart resource management" from the right side panel and apply

![3-2-2-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-2-2.webp)

<span id="323-资源别名重命名"></span>

#### 3.2.3 Renaming of resource aliases  

Change resource aliases by three ways: right resource - rename, slow double-click, or select the resource to be renamed and press the keyboard `F2`

![3-2-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-3-1.webp)

<span id="324-更改资源所在的资源组"></span>

#### 3.2.4 Relocation of resources to the resource group

Change the resource group through Drag

![3-2-4-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-4-1.webp)

You can also drag resources from Assets panel into different groups to change the resource group in which the resources are located

![3-2-4-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-4-2.webp)

<span id="325-资源标签管理"></span>

#### 3.2.5 Resource labelling management

Adds, removes, renames tabs in label management interface

![3-2-5-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-5-1.webp)

labels the resource. One resource can have multiple labels, and one label can match multiple resources.

![3-2-5-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-2-5-2.webp)

<span id="33-构建配置管理"></span>

### 3.3 Build configuration management

In smart Assets panel, click on the toolbar and open the smart resource build configuration management.

![3-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-3-1.webp)

Developer can manage the build configuration, including new, delete, rename, activate these operations.

![3-3-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-3-2.webp)

For each build configuration, the Developmenter can set its own profile.
**Notice:**The default configuration of the build platform always is `全部` and cannot be modified, because the user always has a available build profile when the public project is in place.

![3-3-3](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-3-3.webp)

Before building public, developer must select the correct build configuration. If the active builder configuration 's builder target does not contain the building 's platform, the plugin will remind developer to replace the build 's configuration.

![3-3-4](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-3-3-4.webp)

<span id="4-构建内容"></span>

## 4. Build contents

<span id="41-构建设置"></span>

### 4.1 Build Settings

To build resources, the following actions are required:

1. Set up the resource group.

2. Set up on the build public - smart resource management page.

3. Select the correct build profile.

4. Implementation build.

<span id="42-执行构建"></span>

### 4.2 Implementation

<span id="421-新构建"></span>

#### 4.2.1 New build

When building is done, developing a new builder can build a resource in smart resource management on a separate basis instead of a whole project.

![4-2-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-4-2-1-1.png)

<span id="422-构建发布"></span>

#### 4.2.2  build  publish

When building public, the plugin will build the resource if the configuration is automatically built when the library is enabled, the file `.dcc` is stored in the project output directory, and the file `.dcc` and `head.json` file can be moved to the corresponding server by the active build configuration.

![4-2-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-4-2-2-1.png)

<span id="43-更新资源"></span>

### 4.3 Resources updated

The last builder function can be used when the developer needs to update the resource.

![4-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-4-3-1.png)

The last builder will decide whether to use the resource group to build it, depending on whether the resource group is enabled to block the update.

![4-3-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-4-3-2.png)

After completing the build, the generated file is stored in the build output directory, and the developmenter needs to move the newly packed resources, `.dcc` directories and `head.json` files to the specified server.

<span id="5-在运行时使用"></span>

## 5. Use when running

At the time of operation, there are four methods for loading resources.

```typescript
/**
 * Loading Resources
 * Keywords used to filter resources by @param key
 * @param options {LoadAssetOptions} Options for loading resources
 * @returns {Promise<LoadResult>}
 */
static async loadAssetAsync(key: string, options?: LoadAssetOptions): Promise<LoadResult> ;

/**
 * Loading Resources
 * Keywords used to filter resources by @param key
 * @param options {LoadAssetsOptions} Options for loading resources
 * @returns {Promise<LoadResult>}
 */
static async loadAssetsAsync(key: string | string[], options?: LoadAssetsOptions): Promise<LoadResult> ;

/**
 * Examples of resource creation
 * @description returns the created example in {@link LoadResult.data} only when the loaded resource is a Prefab
 * Keywords used to filter resources by @param key
 * @param options
 * @return {Promise<LoadResult>}
 */
static async instantiateAsync(key: string, options?: InstantiateOptions): Promise<LoadResult> ;

/**
 * Load scenes
 * @description returns the path needed to load the scene in {@link LoadResult.data}
 * Keywords used to filter resources by @param key
 * @param options
 * @returns {Promise<LoadResult>} Returns the path of the loaded scene in {@linkLoadResult.data}
 */
static async loadSceneAsync(key: string, options?: LoadSceneOptions): Promise<LoadResult>;
```

<span id="51-加载单个资源"></span>

### 5.1 Loading of individual resources 

```typescript
/**
 * Loading Resources
 * Keywords used to filter resources by @param key
 * @param options {LoadAssetOptions} Options for loading resources
 * @returns {Promise<LoadResult>}
 */
static async loadAssetAsync(key: string, options?: LoadAssetOptions): Promise<LoadResult> ;
```

Addressables.loadAssetAsync This method will load the first found resources according to keyword.

    onStart(): void {
        Addressables.loadAssetAsync('test1').then((result: LoadResult) => {
            console.log(result);
        });
    }

![5-2-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-1-1.png)

Output result:

![5-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-1-1.png)

<span id="52-加载多个资源"></span>

### 5.2 Loading of multiple resources

```typescript
/**
 * Loading Resources
 * Keywords used to filter resources by @param key
 * @param options {LoadAssetsOptions} Options for loading resources
 * @returns {Promise<LoadResult>}
 */
static async loadAssetsAsync(key: string | string[], options?: LoadAssetsOptions): Promise<LoadResult> ;
```

Addressables.loadAssetsAsync This method has three load options based on different options.

#### 5.2.1 UseFirst

When this load option is used, the plugin will load all resources containing the resource alias or label according to the first key that is entered, and if you enter multiple keywords at this time only the first key will be effective.

![5-2-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-1-1.png)

```typescript
onStart(): void {
    Addressables.loadAssetsAsync(['test2', 'test1'], { mode: MergeMode.UseFirst }).then((result: LoadResult) => {

        console.log(result);

        for(let i = 0; i < result.data.length; i++) {
            console.log(result.data[i].url);
        }
    });
}
```

Output result:

![5-2-1-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-1-2.png)

#### 5.2.2 Union

Plugins screen all the resources corresponding to each keyword and combine them.

![5-2-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-1-1.png)

```typescript
onStart(): void {
    Addressables.loadAssetsAsync(['test1', 'test2'], { mode: MergeMode.Union }).then((result: LoadResult) => {

        console.log(result);

        for(let i = 0; i < result.data.length; i++) {
            console.log(result.data[i].url);
        }
    });
}
```

Output result:

![5-2-2-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-2-2.png)

#### 5.2.3 Intersection

Plugins screen all resources corresponding to each keyword and cross-reference these resources.

![5-2-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-1-1.png)

```typescript
onStart(): void {
    Addressables.loadAssetsAsync(['test1', 'test2'], { mode: MergeMode.Intersection }).then((result: LoadResult) => {

        console.log(result);

        for(let i = 0; i < result.data.length; i++) {
            console.log(result.data[i].url);
        }
    });
}
```

Output result:

![5-2-3-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-2-3-2.png)

#### 5.2.4 options

The smart resource management plugin has been internalized by the method `Laya.loader.load` so that the plugin's loading method can also use its property value as a parameter. Developer can set its own parameters according to need.

```typescript
export interface ILoadOptions {
    type?: string; //Type of resource. For example: Loader.IMAGE.
    priority?: number; //(default = 0) The higher the number, the higher the priority.
    group?: string; //Grouping to facilitate resource management.
    cache?: boolean; //Cache
    noRetry?: boolean; //Whether to retry loading
    silent?: boolean; //Failed to load hint
    useWorkerLoader?: boolean; //Whether to load (default = false) with a worker (only for IMAGE and ATLAS types, and effective if supported by browser)
    constructParams?: TextureConstructParams; //Picture Property, see below
    propertyParams?: TexturePropertyParams; //texture production, see below
    blob?: ArrayBuffer; //Pass blob objects for HTMLLimeElement
    noMetaFile?: boolean; //Whether to not download the Meta(json) file
    [key: string]: any;
}

TextureConstructParams {
    width?: number,
    height?: number,
    format?: TextureFormat,
    mipmap?: boolean,
    canRead?: boolean,
    sRGB?: boolean,
}

TexturePropertyParams {
    wrapModeU?: number,
    wrapModeV?: number,
    filterMode?: FilterMode,
    anisoLevel?: number,
    premultiplyAlpha?: boolean,
    hdrEncodeFormat?: HDREncodeFormat,
}
```

If developer wants to call inside the smart resource management plugin `Laya.loader.fetch` How to load the resources requires that `noUseResourceLoader?: boolean` Property set as `true`, and pass on what you need

`contentType?: keyof Laya.ContentTypeMap` Property value.

```typescript
export interface LoadOptions extends Laya.ILoadOptions {
    /** Resource Load Progress Rewind*/
    progress?: Laya.Handler | Laya.ProgressCallback;
    /** Do not use {@linkLaya.IResourceLoader} to parse the downloaded resource, and when the value is true {link LoadResult.data} returns through 
    {@link Laya.Loader.fetch} 接口获取的结果 */
    noUseResourceLoader?: boolean;
    /** When and only when {lninknoUseResourceLoader} is valid as true, this parameter is passed as {linkLaya.Loader.fetch} parameter */
    contentType?: keyof Laya.ContentTypeMap;
}
```

<span id="53-创建资源的实例"></span>

### 5.3 Examples of Resource Creation

```typescript
/**
 * Examples of resource creation
 * @description returns the created example in {@link LoadResult.data} only when the loaded resource is a Prefab
 * Keywords used to filter resources by @param key
 * @param options
 * @return {Promise<LoadResult>}
 */
static async instantiateAsync(key: string, options?: InstantiateOptions): Promise<LoadResult> ;
```

Addressables.instantiateAsync The plugin will convert the first prefab resource retrieved directly to the corresponding node based on the key word transferred and other resources will be ignored

![5-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-3-1.png)

```typescript
onStart(): void {
    Addressables.instantiateAsync('test1').then((result: LoadResult) => {
        console.log(result);
    });

    Addressables.instantiateAsync('test3').then((result: LoadResult) => {
        console.log(result);
    });
}
```

Output result:

![5-3-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-3-2.png)

<span id="54-加载场景"></span>

### **5.4 Loading scenes**

```typescript
/**
 * Load scenes
 * @description returns the path needed to load the scene in {@link LoadResult.data}
 * Keywords used to filter resources by @param key
 * @param options
 * @returns {Promise<LoadResult>} Returns the path of the loaded scene in {@linkLoadResult.data}
 */
static async loadSceneAsync(key: string, options?: LoadSceneOptions): Promise<LoadResult> 
```

Addressables.loadSceneAsync The plugin will load the first scene resource retrieved according to the key word that is passed and the non-scenario resource will be ignored.

![5-4-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-4-1.png)

```typescript
onStart(): void {
    Addressables.loadSceneAsync("resources/scene/SceneForLoad.ls").then((res) => {
        console.log(res);
        Laya.Scene.open(res.data);
    })
}
```

Output result:

![5-4-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-4-2.png)

<span id="55-获取资源的描述信息列表"></span>

### 5.5 List of descriptive information on access to resources

Addressables.getLocationAsync The plugins will load and return the resource description according to the key word that is passed. It is important to note that this method will not load the resource.

```typescript
/**
 * List of description information to fetch resources
 * @paramkeys list of keywords used to filter resources
 * @parammode merge mode
 * @returns {Promise<ResourceLocation[]>}
 */
static async getLocationAsync(key: string | string[], mode?: MergeMode): Promise<ResourceLocation[]>
```

Similar to the method of loading multiple resources, Addressable.getLocationAsync may also use different loading options, unlike the underlying keywords.

![5-5-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-5-1.png)

```typescript
onStart(): void {
    Addressables.getLocationAsync(["test2"], MergeMode.Union).then((res) => {
        console.log(res);
    })
}
```

![5-5-2](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-5-5-2.png)

<span id="6-构建报告"></span>

## 6. Build report

After the resource build is completed, the resource report is generated. Click on the smart resource management build report panel to view the information. The report contains three pages outlining, browsing, and potential problems.

<span id="61-概要"></span>

### 6.1 Summary

The summary page contains information on the report 's compile time, version number, resource volume statistics, conflict issues, etc.

![6-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-6-1-1.png)

<span id="62-浏览"></span>

### 6.2 Browse

A page view shows information on the resources included in each package, the dependency relationship between the resources, the dependency relationship between the packages, etc.

![6-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-6-2-1.png)

<span id="63-潜在问题"></span>

### 6.3 Potential problems

Multiple resources in different packages were cited simultaneously and the resource was not part of the resource management, at a time when the cited resource was present in multiple packages, causing space to be wasted.

![6-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-6-3-1.png)

<span id="7-日志查看器"></span>

## 7. Log viewer

When previewing in IDE, the plugin generates a running log that records the actions of the plugin while it is running. Depending on the running log, a developer can check whether the plugin is properly run according to design requirements or optimizes the sub-contracting of codes and resources.

<span id="71-打开日志查看器"></span>

### 7.1 Open log viewer

Opens the log viewer by clicking on the event viewer on the smart Assets panel, selecting the toolbar.

![7-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-7-1-1.webp)

<span id="72-预览时生成日志"></span>

### 7.2 Generate logs at preview

![7-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-7-2-1.gif)

When you start the preview, the plugin automatically clears the logs generated by the last preview.

<span id="73-资源优化"></span>

### 7.3 Resource optimization

Under remote preview mode, the plugin generates theset bindle download log, and the resource management model can be optimized by the log.

![7-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-instruction-7-3-1.png)





