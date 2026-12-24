---
title: "Combat Operations"
slug: "ide/layapackage/enterprise/addressable/apply"
---

In this chapter, we are building on an example item to demonstrate the process of using the smart resource management plugin for the development of the resource. Please note that before reading this, it is recommended that the [Description of use](/ide/layapackage/enterprise/addressable/instruction/) document be read first.

<span id="1-导入插件"></span>

## 1. Import Plugins

Developer needs to access IDE using an account that already has access to the smart resource management plugin, open the package manager in the developer bar, select the smart resource management plugin and install it.

![1-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-1-1.png)

<span id="2-资源组管理"></span>

## 2. Resource cluster management

After a successful import plugin, smart Assets panel appears in IDE, which is to add resources to the resource group and set resource aliases and labels.

**Notice:**In the real project development scenario, please identify specific resource clusters based on actual needs, which are used here only for demonstration purposes.

Add resources:

![2-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-2-1.webp)

Modify resource aliases:

![2-2](/zh/3.2/ide/layapackage-enterprise-addressable-apply-2-2.webp)

_Other Organiser

![2-3](/zh/3.2/ide/layapackage-enterprise-addressable-apply-2-3.webp)

<span id="3-预览调试"></span>

## 3. Preview debug

<span id="31-构建资源"></span>

### 3.1 Build resources

Sets the resource group so that the resource is packaged to debug the program in preview mode. Open the smart Assets panel, click on build - new build, start the resource builder of the plugin.

![3-1-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-1-1-1.png)

<span id="32-资源加载示例"></span>

### 3.2 Examples of resource loading

<span id="321-加载一个预制体"></span>

#### 3.2.1 Loading of a prefab

The following resources were used for the example:

![3-2-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-2-1-1.png)

As can be seen, only one resource has been added to the resource group, "Prefab", but this prefab actually uses the resources in the red box, and the resources "layaBox" and "Material" have not been added to resource management. This is a function of the smart resource management plugin, and the resources associated with this resource are automatically packaged.

The sample code is as follows:

```typescript
@regClass()
export class LoadPrefab extends Laya.Script {

    @property(Laya.Scene3D)
    public scene: Laya.Scene3D;

    key: string = "prefabForLoad"

    onStart(): void {
        Addressables.instantiateAsync(this.key).then((res) => {
            res.data.transform.position = new Laya.Vector3(-3, 0, 0);
            this.scene.addChild(res.data);
        })

        Addressables.loadAssetAsync(this.key).then((res) => {
            let prefab = res.data.create();
            prefab.transform.position = new Laya.Vector3(3, 0, 0);
            this.scene.addChild(prefab);
        })
    }

}
```

Mount the above script onto the scene, click on the run, and the results are as follows:

![3-2-1-2](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-2-1-2.png)

When you load prefab, you can create prefab directly as an example using the `Addressables.instantiateAsync` method; you can also load prefab resources first using `Addressables.loadAssetAsync` and create examples by the `create()` method of prefab objects.

<span id="322-加载多个图片"></span>

#### 3.2.2 Loading of multiple pictures

The following resources were used for the example:

![3-2-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-2-2-1.png)

The sample code is as follows:

```typescript
@regClass()
export class LoadImage extends Laya.Script {

    key: string[] = ["test1"];
    resourceLocation: ResourceLocation[] = [];

    onStart(): void {
        this.loadImage(this.key);
    }

    async loadImage(key: string[]){
        //Loading Resources
        await Addressables.loadAssetsAsync(this.key, { mode: MergeMode.Union });
        //Retrieval Address
        this.resourceLocation = await Addressables.getLocationAsync(this.key, MergeMode.Union);
        this.setImage();
    }

    //Add pictures to scene
    setImage(): void{
        let imageJPG: Laya.Image = new Laya.Image(this.resourceLocation[0].path);
        imageJPG.pos(165, 62.5);
        imageJPG.size(300, 200);
        this.owner.addChild(imageJPG);

        let imagePNG: Laya.Image = new Laya.Image(this.resourceLocation[1].path);
        imagePNG.pos(600, 62.5);
        imagePNG.size(300, 200);
        this.owner.addChild(imagePNG);
    }

}
```

As you can see, after loading the resource, the code acquires the resource path through the `Addressables.getLocationAsync` method. Some methods require the resource path to be used as a parameter, and the address of the resource is then obtained.

The results of the operation are shown below:

![3-2-2-2](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-2-2-2.png)

The **Notice:** `Addressables.getLocationAsync` method does not load resources. When resources are loaded through an intelligent resource management plugin, the first step is to call first on the four methods described in section 5 of [Description of use](/ide/layapackage/enterprise/addressable/instruction/).

<span id="323-加载fbx资源"></span>

#### 3.2.3 Loading of FBX resources

The following resources were used for the example:

![3-2-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-2-3-1.png)

The sample code is as follows:

```typescript
@regClass()
export class NewScript extends Laya.Script {
    
    @property(Laya.Scene3D)
    public scene: Laya.Scene3D;

    resource: any;

    onStart(): void {
        this.loadFBX();
    }

    async loadFBX() {
        let loadResult = await Addressables.loadAssetAsync("resources/res/FBX/LayaMonkey.fbx", { type: Laya.Loader.HIERARCHY});
        let monkey: Laya.Sprite3D = loadResult.data.create();
        this.scene.addChild(monkey);
    }
}
```

Engines need to enter the resource type as a parameter when loading certain resources.

When plugins load resources, the asset bindle that is loaded will be stored in caches, and when an asset bindle is loaded, the developer can load the rest of the asset bindle through `Laya.loader.load`.

The results of the operation are shown below:

![3-2-3-3](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-2-3-3.png)

In practice, resources can also be created as prefab and then loaded.

Loading resources on demand is also an advantage of smart resource management plugins. When you do not use plugins, the system downloads all resources, even if some resources are not necessarily used; and the smart resource management plugins are selected to load the resources (for example, 10 sets of applications are available, and only two of them are needed at this point, and the plugins only download the two sets of assets instead of the remaining eight sets), which greatly increases the speed of loading the programs.

<span id="33-优化资源包"></span>

### 3.3 Optimization

After each resource build, the plugin automatically generates the builder report. If multiple resources are cited in the same resource and the resources cited are not added to the smart resource management, the resource is repackaged by the plugin, causing waste in space. Developer needs to optimize the set bindle according to actual needs.

![3-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-3-3-1.png)

<span id="4-构建发布"></span>

## 4.  build  publish

When the preview debugging has no problem, you can build public.

<span id="41-智能资源构建配置管理"></span>

### 4.1 Smart resource build configuration management

In smart Assets panel, click on the toolbar and open the build configuration management panel.

![4-1-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-1-1.png)

Sets the build configuration and activates it as required.

![4-1-2](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-1-2.png)

Operation methods for uild configuration and compliance [Reference Document](/ide/layapackage/enterprise/addressable/instruction/)

<span id="42-构建发布设置"></span>

### 4.2 Build public settings

Once the build configuration settings are completed, the next step is to set up the build library - smart resource management page, and explain the specific profile to sections 2.1 and 2.3 in [Description of use](/ide/layapackage/enterprise/addressable/instruction/).

![4-2-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-2-1.png)

<span id="43-构建发布"></span>

### 4.3  build  publish

Once the process is completed, the developer can do the builder public, and the builder public process is the same as the general public process, without extra settings.

![4-3-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-3-1.png)

When finished, build will generate a packaged item under the output directory, and a.dcc file will exist in the project file.

<span id="44-分发远程包"></span>

### 4.4 Distribution of remote packages

Next is the distribution of remote packages.

The project resources mentioned below are described as follows: project resources are those generated after building public and normally stored in the release folder.

![4-4-3](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-4-3.png)

The first is to place project resources in the project address.

![4-4-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-4-1.png)

Next is the `head.json` file, which will be generated in the project resource.dcc file, which will be transferred to the root file address by developer. Leaves space in the DCC resource output path under the project path.
`head.json` Path.

![4-4-2](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-4-2.png)

Finally, the documents generated by DCC are generated in the directory of project resources `.dcc`, which are transferred to the DCC server address. Leave space to use the DCC resource output path under the project path as the DCC server address.

![4-4-3](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-4-3.png)

<span id="45-更新资源"></span>

### 4.5 Resource updates

The last builder function can be used when the resource needs to be updated.

![4-5-1](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-5-1.png)

Updates the last set binle generated by builder that will be activated at this time in a folder with the same name as builder in the build output directory.

The developer simply needs to transfer the `.dcc` and `head.json` files, as well as new export resources, to the corresponding server address, without the need to change the code of the program.

Here, too, the advantage of using smart resource management plugins is felt. If a resource changes (e.g. renaming, changing resource paths, etc.) are made without plugins, codes need to be modified to ensure that the program can find resources properly; if plugins are used, there will be no problem because plugins are loaded with key words (resource aliases and labels), and the plugins can find and load resources, as long as the key remains unchanged, regardless of any resource changes made by develpper.

Here we change the prefab used in 3.2.1 to aaaa

![4-5-2](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-5-2.png)

Once the builder resources have been recreated, without changing any code, it can be found that the resources are still normally loaded.

![4-5-3](/zh/3.2/ide/layapackage-enterprise-addressable-apply-4-5-3.gif)









