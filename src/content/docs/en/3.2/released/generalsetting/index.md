---
title: "Universal release"
slug: "released/generalsetting"
---

<span id="一概述"></span>

## 1. Overview

After completing the development of the project in LayaAir, the project needs to be published. Publishing a project is an important step in getting a developer's game or application packaged and ready for deployment to a target platform, whether it's a web browser, mobile device, or other supported platform.

The most recent version of LayaAir-IDE supports batch public, API calls, and plugin extensions.



<span id="二ide中发布"></span>

## 2. Publish in IDE

<span id="21-构建发布"></span>

### 2.1 Build and release

To use the IDE to publish a project, developers first open the "Build and Release" option in the file menu, as shown in Figure 2-1:

<img src="/zh/3.0/released/generalsetting-2-1.png" alt="2-1" style="zoom:80%;" />

(Figure 2-1)



<span id="22-通用选项"></span>

### 2.2 General options

After the build release option is turned on, you can see that there is a common option, which is consistent for each target platform:

`名称`: The name of the project (in the case of Web public, it is the name of the title in html).

`显示名称`: When a name is displayed, the name will be displayed instead of the name of the item. Chinese is usually written in Chinese, and English is also available.

`图标`: The entrance ID of the game requires a square size of `192*192`.

`版本`: The name of the version is a true version and is generally used to distinguish a functional version. For example, there is a large version of the change, originally 1.0, which can become 2.0, and if only Bug, 1.0 can be changed to 1.1. It is proposed to use floating-point designations such as 0.1, 1.3, 5.0...

`输出目录`: The output directory refers to the target directory to which the public is to go, defaulting under the project 's release directory, **No change is recommended here.**. Of course, the developer can customize the output directory if there is a need, either the directory where the project is located or the directory not related to the project.

`压缩引擎库`: General recommendation ticking, after ticking, will use a compressed engine library that can reduce the size of the package.

`压缩JS文件`: General recommendation ticking, after ticking, will use a compressed JS file that reduces the size of the package.

`生成源代码映射`: After ticking, the output directory will be packed". js.map "file, for source-code mapping.

`包含源代码`: Sourcemap can contain the source code, or it can not. If it is, Devtools can see the source code directly. If it is not included, you can see a few rows of stack tips when you are wrong, but the source code is not visible in Devtools.

`Startup Scene`: First scene at start-up.

`包含场景`: In the scenario included, the resources cited are copied to the output directory (detailed reference 2.5.1).

`始终包含的资源目录`: Resources under the selected resource directory are always copied to the output directory (detailed reference 2.5.2).

`拷贝BIN目录下文件`: After ticking, the output directory of public will contain the files in the bin folder in project directory (see section IV for details).

`开启版本管理`: When ticked, the key value will be added to the file name of the public for use in the version management map, which effectively avoids the impact of the cache or the error load from the CDN.

`Enable Remote Main Package`: After ticking, you can put the main package in a remote CDN for matching small pieces of treasures. If the resource is also subcontracted remotely, there are only libs and js in the area.

`Enable Subpackaging`: After ticking, sub-contracting functions are opened (detailed references 2.6, 2.7).



<span id="23-目标平台"></span>

### 2.3 Target platform

At present, there are 12 options available: Web, Android, iOS, Windows, Duyin Mini Game, OPPO mini game, VIVO mini game, WeChat Mini Game, Midway Game, Booty, Harmonyos NEXT. As shown in Figure 2-2, the corresponding platform is selected and then click on build.

<img src="/zh/3.0/released/generalsetting-2-2.png" alt="2-2" style="zoom:80%;" />

(Figures 2-2)

`Web` means public at [HTML5 version](/released/web/) operating in the browser environment, webView, and LayNative APP environment.

`Android` means public is the Andre platform that runs in the APP environment of Andre.

`iOS` is a public platform for iOS operating in iOS APP environment.

`Windows` means public to [Windows platform](/released/native/build-windows/), directly click on.exe files to run.

`Douyin Mini Game` means public is a suitable match for [Douyin mini games](/released/minigame/bytedance/).

`OPPO Mini Game` means public is a suitable item [OPPO Mini Game](/released/minigame/oppo/).

`VIVO小游戏` means public is a suitable item [VIVO minigames](/released/minigame/vivo/).

`WeChat Mini Game` means public is a suitable match for [WeChat Mini Game](/released/minigame/wechat/).

`Xiaomi Quick Game` means public is a suitable item [Xiaomi Quick Game](/released/minigame/xiaomi/).

`Alipay Mini Game` means public is a suitable item [Alipay mini game](/released/minigame/alipaygame/).

`Taobao Mini Game` means public is a suitable item [Taobao Mini-Games](/released/minigame/tbgame/).

`HarmonyOS NEXT` means public is a suitable item [HarmonyOS NEXT](/released/native/build-harmony/).

> This article focuses on the general public settings, where public platforms can click on the above links to view documents.

You can also click on the " Build Other " option in figure 2-2 and direct public to the corresponding platform. After public, you can see the results in the " Build Public Tasks " panel.



<span id="24-发布代码使用的资源resources"></span>

### 2.4 Resources used by published code

Resources are often used using code quotes in projects where IDE is unable to identify them, so IDE has assigned them. `Resources` The directory serves this need as a developer, as shown in Figure 2-3: 

<img src="/zh/3.0/released/web-2-3-058e5ad8a7.png" alt="2-3" style="zoom:50%;" />

(Figures 2-3)

This is an example project, which uses resources only by code, noting that there are two images of image and c1 under the `resources` directory, and look at the postpublish directory.

Taking Web publishing as an example, click the "Build Web" button and wait until the publishing is successful, as shown in Figure 2-4. 

<img src="/zh/3.0/released/generalsetting-2-4.png" alt="2-4" style="zoom:50%;" />

(Figures 2-4)

You'll see one under the web directory (if public is mini game, you'll see mini game) and there'll be one. `resources` The directory contains an image and c1. And there's another one under the web directory. fileconfig.json, which is actually resource information in Json's file, as follows:

```json
{
  "sRGB": true,
  "wrapMode": 0,
  "filterMode": 1,
  "anisoLevel": 0,
  "readWrite": false,
  "mipmap": false,
  "pma": true,
  "hdrEncodeFormat": 0,
  "files": [
    {
      "file": "",
      "ext": "png",
      "format": 1
    }
  ],
  "platforms": {
    "0": 0,
    "1": 0,
    "2": 0
  }
}
```

Any resources in the `resources` directory will be available in the output directory, without extra operation, so the directory `resources` can be used as a directory for the use of resources in code.



<span id="25-ide中使用的资源"></span>

### 2.5 Resources used in IDE

The above `resources` catalogue is primarily about the way resources are used in code, and the resources need to be stored in the `resources` directory. However, in our actual development, resources are usually placed under the catalogues of ensets, including scenes and prefab files, as shown in figure 2-5.

<img src="/zh/3.0/released/web-2-5.png" alt="2-5" style="zoom:50%;" />

(Figures 2-5)

With so many resource directories, changing them all to the resources directory would be a very huge modification work. Therefore, the IDE provides developers with two more convenient ways:



<span id="251-包含场景场景中引用的资源"></span>

#### 2.5.1 Including scenes: resources referenced in the scene

As shown in Figure 2-6, scenes such as Game can be added to the included scene. The resources referenced by these scenes will be published to the output directory. After publishing, open the published directory.

<img src="/zh/3.0/released/generalsetting-2-6.png" alt="2-6" style="zoom:80%;" />

(Figures 2-6)

As shown in Figure 2-7, these directories have been successfully published to the output directory.

<img src="/zh/3.0/released/web-2-7.png" alt="2-7" style="zoom:50%;" />

(Figures 2-7)

Next run it to see the effect, as shown in the animation 2-8:

<img src="/zh/3.0/released/web-2-8.webp" alt="2-8" style="zoom: 50%;" />

(Animation 2-8) 

The scene can be seen running normally, but no enemies are found, and there is no music. Turn on the debugging information, as shown in Figure 2-9. You can see that enemy.lh and bgm.mp3 are not in the output directory. This is because enemy.lh and bgm.mp3 are executed through code. The resources referenced in the code must be placed in the resources directory before they are copied to the release directory. If the resources referenced by the code are not in the resources directory and are not referenced in the scene, the directory where the resource is located needs to be set to Always Contains the resource directory.

<img src="/zh/3.0/released/web-2-9.png" alt="2-9" style="zoom: 50%;" />

(Figures 2-9) 

At this time, we can use the second method



<span id="252-始终包含的资源目录代码中引用的资源"></span>

#### 2.5.2 Always include resource directories: resources referenced in the code

In the "Resource Directory" option, click on the folder where the `+` selection enemy.lh and bgm.mp3 resources are located, as shown in figure 2-10:

<img src="/zh/3.0/released/generalsetting-2-10.png" alt="2-10" style="zoom:80%;" />

(Figure 2-10) 

At this time, publish again. After the publishing is successful, check the output directory, as shown in Figure 2-11. It is found that the enemy.lh and bgm.mp3 files have been published to the prefab and music directories respectively.

<img src="/zh/3.0/released/web-2-11.png" alt="2-11" style="zoom:50%;" />

(Figure 2-11) 

Run it at this time and see the effect. As shown in Figure 2-12, the enemy is running normally, indicating that the resource release has been included. 

<img src="/zh/3.0/released/web-2-12.png" alt="2-12" style="zoom: 50%;" />

(Figure 2-12)

Finally, to summarize, as shown in Figure 2-13, through the resources directory, included scenes, and always included resource directories, all the resources used during the project running process can be successfully packaged into the output directory.

When the project requires fewer resources, they can be placed in the resources directory numbered 1 in the figure, so that resources referenced in the scene or in the code can be published to the output directory; when the project has more resources , it is inconvenient to manage in the resources directory, so when publishing, you need to set up the resource directory outside the resources directory. The scene should be added in the "Included Scenario" numbered 2, and the resources referenced in the code should be added in the "included scene" numbered 3. "Always included in the resource directory".

![2-13](/zh/3.0/released/web-2-13.png)

(Figure 2-13)

In the initial stage of project development, developers should try to plan the directory structure of project resources in advance to avoid repeated use of resources, or continuous modification of resource directories in the later stages of the project, resulting in resource reference errors in the scene.



<span id="26-资源分包"></span>

### 2.6 Resource subcontracting

Yes.`Build and Publish` When, yes.`Enable Subpackaging` The resources are subcontracted into multiple packages of selected resources to facilitate the loading of resources by users and to avoid problems such as network instability.

Here is an example of how to turn the resource subcontract on. Click, as shown in figure 2-14.`Enable Subpackaging`, after which one or more sub-contracts can be added below, two sub-contracts (resource folders) can be added to the movement chart, after which the path "sub1" and "sub2" are selected, each of the resources under the two paths becomes a sub-contract after public."Cube.lh）、 material （CubeMaterial.lmat), texture graphs layaAir.png); only one prefab () in "sub2"Sphere.lh）。

<img src="/zh/3.0/released/web-2-14.gif" alt="2-14" style="zoom: 50%;" />

(Animation 2-14)

When configuring resource subcontracting, you need to set the following parameters:

| Parameters           | illustrate                                                         |
| -------------- | ------------------------------------------------------------ |
| Resource Folder     | The contents in the resource folder are the resources that are subcontracted                     |
| Access       | Subcontracting code in reference to section 2.7                                          |
| Whether to remote package     | When ticked, the resource folder (subcontract) will be available after `Publish` under the menu\xx-remote directory |
| Autoload on startup | After ticking, the resource folder (subcontracting) will automatically be loaded when running the start of the public project |
| Remote package address     | If both " Remote package " and " Automatically load on startup " are ticked, this parameter will be shown, requiring the address of the remote package to be filled in |

> Remote package files after Web public are available under the web-remote folder. Mini game also supports remote packages,**The remote package after public is located under the release directory**, e.g. remote package files after WeChat Mini Game public are located under the release\wxgame-remote folder, and other mini game files are similar.


<span id="261-远程包"></span>

#### 2.6.1 Remote package

Remote package means that these resources can be placed on CDN (content distribution network, readers who don't understand can first understand it as a kind of server) to provide high performance, scalability and low-cost network content to users. If the web platform does not use remote packages, there is little point in subcontracting them. Mini games use remote packages to reduce the package size.

For example, as shown in Figure 2-15, if the "sub1" and "sub2" directories are set as remote packages, after publishing, these two directories will be published to the "release\web-remote" directory.

<img src="/zh/3.0/released/web-2-15.gif" alt="2-15" style="zoom: 50%;" />

(Animation 2-15)

Developer needs to send all subdirectories under "web-remote" to the CDN itself (not the web-remote directory itself, which is "sub1" and "sub2" under the directory), and can delete the "web-remote" directory after uploading it to prevent occupancy (which can also be retained). Here, for ease of presentation, **Local Servers** is used to simulate the replacement of the CDN.

Create a new folder on the desktop named 'serve', which represents the folder in the local server, where a text file called 'This is a local server.txt' is used to test the local server's success. You can start a local server using Node.js' Anywhere. As shown in figure 2-16, open command line cmd in the 'serve' folder, enter `anywhere  2840`, and then click on the keyboard return key to start a local server.`2840` is the specified port number.

<img src="/zh/3.0/released/web-2-16.webp" alt="2-16" style="zoom: 80%;" />

(Animation 2-16)

The action chart shows the address of the local server as `http://192.168.56.1:2840/`, which will be used for the later demonstration. Here, note that the local server is required to be in a state when running the public project.

The next step is to import the resources to the local server. When actually uploading to CDN, you can use tools to upload, but for the local server, directly upload the remote packages ("sub1" and "sub2") from the "web-remote" file Just cut or copy the folder to the "serve" folder.

After importing the remote package to the local server, there are two situations for loading the remote package, automatic loading in the IDE, and loading with code.



<span id="262-ide中自动加载"></span>

#### 2.6.2 Automatic loading in IDE

As shown in Figure 2-17, after referencing resources in the IDE (adding resources in the scene),

<img src="/zh/3.0/released/web-2-17.png" alt="2-17" style="zoom: 50%;" />

(Figures 2-17)

Check`启动时自动加载` when building public, then fill out the remote package address, which is the address of the local server `http://192.168.56.1:2840/`, as shown in the following graphs:

<img src="/zh/3.0/released/web-2-18.webp" alt="2-18" style="zoom: 80%;" />

(Animation 2-18)

Click on `Publish` to upload "sub1" and "sub2" again to the local server 'serve' folders, as shown in figure 2-19:

<img src="/zh/3.0/released/web-2-19.gif" alt="2-19" style="zoom: 50%;" />

(Animation 2-19)

Web projects can now be run for public, using also local debugging methods, as shown in figure 2-20, to open the command window in the public folder and enter `anywhere` Back to the car and start. We're running the Web project with the default port number.`8000` Watch out for the remote address.`http://192.168.56.1:2840/`. The local server is open.

<img src="/zh/3.0/released/web-2-20.webp" alt="2-20" style="zoom:50%;" />

(Animation 2-20)

It can be seen that the resources are loaded, that the developer tool is opened, and that the resources are loaded from the remote package `http://192.168.56.1:2840/`.

<img src="/zh/3.0/released/web-2-21.png" alt="2-21" style="zoom: 50%;" />

(Figure 2-21)



<span id="263-代码引用的资源"></span>

#### 2.6.3 Resources referenced by the code

Sometimes, we don't want the game to load too many resources at the beginning. This will cause the load to be too large, and then manual code loading is required.

As shown in Figure 2-22, the resource to be subcontracted is not referenced in the scene. Add a custom component script in the attribute settings of the Scene2D node.

<img src="/zh/3.0/released/web-2-22.png" alt="2-22" style="zoom:80%;" />

(Figure 2-22)

Then add the following code to the script:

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
        //Web Platform uses remote packages
        Laya.loader.loadPackage("sub1","http://192.168.56.1:2840/",this.printProgress).then(()=>{
            Laya.loader.load("sub1/cube.lh").then((res:Laya.PrefabImpl) =>{
                let sp3:Laya.Sprite3D =res.create() as Laya.Sprite3D;
                this.scene3d.addChild(sp3);
            });
        })

        Laya.loader.loadPackage("sub2","http://192.168.56.1:2840/",this.printProgress).then(()=>{
            Laya.loader.load("sub2/sphere.lh").then((res:Laya.PrefabImpl) =>{
                let sp3:Laya.Sprite3D =res.create() as Laya.Sprite3D;
                sp3.transform.localPositionX += 1.0; //Prevent overlap between spheres and cubes in their initial position
                this.scene3d.addChild(sp3);
            });
        })
    }

    printProgress(res: any) {
        console.log("加载进度" + JSON.stringify(res)); //Converts a res object to a string in JSON format, where the value is 1. This sentence code is mainly used to print the loadTask response progress after mini game print.
    }

}
```

> Note: Resources are added for reference [Resource Loading](/basics/common/loader/).

When the code is loaded, no check`启动时自动加载` is made, but if the subcontracted resources are not under the resources catalogue (the "sub1" and "sub2" in this example are not), the package is added to `始终包含的资源目录`, configured as follows:

<img src="/zh/3.0/released/web-2-23.png" alt="2-23" style="zoom:50%;" />

(Figures 2-23)

After publishing, as with the previous operation, "sub1" and "sub2" need to be uploaded to the local server "serve" folder.

This Web project can then be run, as was the previous operation, using `anywhere` to be started, with the following effects as shown in figure 2-24:

<img src="/zh/3.0/released/web-2-24.png" alt="2-24" style="zoom:50%;" />

(Figures 2-24)

You can see the resource loaded out, the developer tool opened, as shown in figure 2-25, and the resource is from a remote package.`http://192.168.56.1:2840/` Loaded.

<img src="/zh/3.0/released/web-2-25.png" alt="2-25" style="zoom:50%;" />

(Figures 2-25)



<span id="27-代码分包"></span>

### 2.7 Code subcontracting

<span id="271-方法"></span>

#### 2.7.1 Method

In addition to subcontracting resources, codes can be subcontracted. Generally used in **sub-contracting for mini game**, it reduces the size of the first package (because the mini game limits the size of the package) and speeds up loading.

Code subcontracting takes `Script Bundle Definition` to automatically package the assigned directory 's script (under the src directory) into a separate js. It also applies to non-subcontracting uses, such as simply trying to split the code. As shown in Figure 2-26, a Script set definition can be created in Assets panel.

![2-26](/zh/3.0/released/generalsetting-2-26.png)

(Figure 2-26)

> Usually, self-produced Script documents are concentrated in the project directory "bin\js\bundles" bindle.js files.
>
> If a part of the code is separated, the code is transferred to the project directory "bin\js\bundles" set of definitions.js ".

As shown in Figure 2-27, after creation, you can configure it in its property settings panel.

![2-27](/zh/3.0/released/generalsetting-2-27.png)

(Figures 2-27)

`激活`: Usually you need to check. After ticking, the code subcontract is activated.

`全局名称`: there is no need to set it up. For module naming, for example, the module1, the other modules can be used."module1.xxx"Access to categories and functions derived from this module.

`允许编辑器加载`: Usually you have to check. After ticking, the script will also be loaded in the editor environment.

`允许运行时加载` and `自动加载`: general check. After ticking, the script will automatically load when running.

`入口文件` and `包含所有文件`: Controls over which TS script is necessarily included. Subcontracts are defined for the directory, which directory it is, and the files under this directory are entered into the sub-contract.

`依赖`: Like JS plugins, they manage loading sequences. This means that multiple scripts can be set, and these scripts will be prioritized.

`打包外部引用`: Default is not ticked. After ticking, if the Script collection refers to the files outside of the Script collection, the files will be packed into the Script collection. If not, the external files will not be packaged.



When configured, when the project is public, just define the script set at `Entry Script` and then select the non-main package folder at `Asset Folder`, noting that the sub-contract cannot be a remote package, as shown in figure 2-28,

![2-28](/zh/3.0/released/generalsetting-2-28.png)

(Figures 2-28)



<span id="272-演示"></span>

#### 2.7.2 Demonstration

Here we take "2D Getting Started Example" as an example to demonstrate the code subcontracting process.

After the new example item is created, as shown in figure 2-29, add a new `Script Bundle Definition` MyModule.bundledef under the src folder and then tick `Include All文件` in its Inspector. This is where the code under the src directory is split and the developer can split the code according to its own needs.

![2-29](/zh/3.0/released/generalsetting-2-29.png)

(Figure 2-29)

>When MyModule is activated, the volume of the binle.js file in the project directory "bin\js\bundles" becomes smaller, while an additional MyModule.js file is produced.
>
>This is how the code under the src catalogue was split and the code in the bindle.js was split into MyModule.js.

Then, in the build public, MyModule is placed at `Entry Script` and ticking `Load at Startup`, as shown in figure 2-30. Of this, the `Asset Folder` Script folder is an empty folder created under the ansets directory, and the post-publish sub-coding will be located in the folder.

![2-30](/zh/3.0/released/generalsetting-2-30.png)

(Figures 2-30)

>After public, you can find that the code in the original bindle.js was split into the subcontracted Script folder under the js folder of the public directory.





<span id="三打包图集"></span>

## 3. Packaging Album

Atlas is a common art resource in game development. Multiple pictures are merged into one large picture through the IDE publishing process, and the original picture resource information is stored in the atlas format file.

Figure 3-1 is a png atlas resource packaged using LayaAirIDE. 

![3-1](/zh/2.x/layaair-ts/ide-use-ide-atlas-1-712aaefd.png)

(Figure 3-1)

<span id="31-为什么要使用图集资源"></span>

### 3.1 Why use atlas resources?

Using atlas resources synthesized from multiple pictures as art resources in the game has the following advantages:

**1 Optimize Memory**

When synthesizing the atlas, the blank area around each picture will be removed, and various optimization algorithms can be implemented as a whole. After the atlas is synthesized, the game package and memory usage can be greatly reduced.

**2 Reduction of CPU operations**

Multiple `Sprite` If you rewrite a picture from the same atlas, these `Sprite` can be handled using the same rewrite batch, significantly reducing the CPU's running time and increasing the efficiency of the operation.



<span id="32-支持图集打包的格式"></span>

### 3.2 Supported album packaging formats

LayaAirIDE supports packaging of two resource formats, PNG and JPG, into atlases. However, it is recommended to use PNG for the original resources packaged in the atlas, because the size of JPG will be larger.

> Tips：
>
> Note that the PNG original resource cannot be more than 32 bits in depth, otherwise atlas that is packaged will have a flower screen. The resource that entered atlas is Texttrue Type compliance set to SpritetTextrue. Moreover, the PNG and JPG resources cannot be renamed PNG and JPG in other formats.



<span id="33-用layaair-ide制作图集的方式"></span>

### 3.3 How to create an atlas using LayaAir IDE

There are two ways to create an atlas using LayaAir IDE. The first way is more detailed, and the second way is simpler and faster. Developers can choose by themselves.

<span id="331-自动生成"></span>

#### 3.3.1 Automatic generation

Automatically packaging image resources is only possible when LayaAir IDE is released, but you need to add and set the album packaging configuration file. Here we explain it through an example, as shown in Figure 3-2: 

<img src="/zh/3.0/released/web-3-2.png" alt="3-2" style="zoom:80%;" />

(Figures 3-2) 

1 All photo resources are placed under the ansets/resources directory. As mentioned above, since pictures in project development may use codes, they will be placed directly in the output directory without specifying the "always included resource directory".

2 The alas catalogue under the resources catalogue, which is used to store a number of wild charts and subfolders (which are also shown), has the advantage of managing resources in a way that is well classified, often with other resource catalogues under the resources catalogue, as much as possible by keeping photographic and other resources separately.

3 Two pictures (img_bg100-0.png and img_bg100-1.png) and subfolders ui1 and ui2 are listed under the ali1 catalogue, with a large number of brackets and a subfolder under the ui1 catalogue.

If not packaged atlas, then after public, the output directory is full of wildshots in the atlas directory. Let's see how to pack atlas:

**Step 1: Add Profile**

Adds the profile under the atlas directory, as shown in figure 3-3 below.  

<img src="/zh/3.0/released/web-3-3.webp" alt="3-3" style="zoom:80%;" />

(Animation 3-3)

Under the resources/ atals directory, the right button->creates and selects " Autoatlas settings ". The Atlas Config. atlascfg file is created. The purpose of the file is to package the image in the atlas directory atlas simultaneously with the image under the subfolder (supports single atlas and multiple subfolders atlas).



**Step 2: atlas setup file**

Click on the AtlasConfig file, as shown in Figure 3-4: 

<img src="/zh/3.0/released/web-3-4.png" alt="3-4" style="zoom:80%;" />

(Figures 3-4)

`子文件夹处理`：

Create one texture set per subdirectory: Pack one atlas per subfolder.

Share a texture set: All images in subfolders and sibling directories are packaged into one large atlas.

`包含子文件夹`：

When checked, it supports packaging subfolders into atlases. When unchecked, only pictures in the same level directory are processed into packaged atlases.

`图集最大宽\高度`：

The value determines the maximum size of a single atlas if the desired value is `2048×2048`. If the original picture is too many and exceeds the maximum width of a single atlas, a new atlas file (multiple atlas) is generated when packing.

`单图最大宽\高度`：

If the value is `512×512`, the single map above this size will not be packed into atlas.

> Tips: It is not recommended to package to atlas for more than 512×512, which can be preloaded separately, but it is also possible to load more than 1024×1024, otherwise it will have an impact on performance.

`纹理集缩放`：

Here you can reduce the size of the atlas by scaling, for example, to 0.5. The IDE will multiply the width and height of the original image by 0.5 to generate it into the atlas. When displayed, the size of the original image will be maintained by stretching. After this processing, although the atlas The size will become smaller, but the display effect will also be affected. It can be regarded as an alternative compression scheme for the atlas. If you want to maintain image accuracy during design, try not to adjust the default values.

`二次幂限制`：

If checked, the width and height of the generated atlas image will be a whole power of 2. Here, it is recommended that the artist design according to the whole power of 2 when designing, and use the atlas tool to forcibly maintain the whole power of 2, which will definitely cause the size of the atlas to become larger. Therefore, unless you are faced with some runtime environment that requires optimization by the whole power of 2, under normal circumstances, there is no need to check it. Try to ask the art designer to optimize it by the whole power of 2 such as 32, 64, 128, 256, etc. Design the width and height of the image.

`剪裁图片周边空白`：

If checked, the generated atlas pictures will automatically crop out the blank areas in the original pictures. The default is checked, do not remove it.

`纹理格式`：

png32 is the default format, which supports opacity and more colours; png24, no opacity; texture compressed reference document ["Texture compression"](/ide/uieditor/texturecompress/).



**Step 3: public generation atlas**

After setting up, publish in "Build Release" and wait for the release to be successful. Now let's take a look at the released directory, as shown in Figure 3-5: 

![3-5](/zh/3.0/released/web-3-5.png)

(Figures 3-5)

1. Three atlas (AtlasConfig, ui1 and ui2), each of which is generated by the `One texture per folder` method (the sub-folder is named after the folder name) and atlas (AtlasConfig.atlascfg is named after the Atlas Config file name).

2 If there is a map larger than 512x512, do not enter atlas (512×512 is the setup of map 3-4.

3 ui1 contains a directory and ticks `包含子文件夹`, so the wildshot below a folder was entered in atlas ui1. If not ticked `包含子文件夹`, the ui1/a directory will be kept and the following is a wild map.



<span id="332-工具制作"></span>

#### 3.3.2 Tool production

The second approach is faster and simpler, but it is not possible to have a detailed version of the application set-up as the first one, which is also mentioned in [Animated Node](/2d/displayobject/animation/) and is shown below.

Click first to create atlas in the Tool 's Menu. 

![3-6](/zh/3.0/released/web-3-6.png)

(Figures 3-6)

The folder that you want to pack is then dragged into the folder where the picture is located and clicked `Make`. 

<img src="/zh/3.0/released/web-3-7.png" alt="3-7" style="zoom:80%;" />

(Figures 3-7)

You can also click the folder icon to select the path yourself, as shown in Figure 3-8. 

![3-8](/zh/3.0/released/web-3-8.png)

(Figures 3-8)

After clicking Create, enter the file name and click Save, as shown in Figure 3-9. 

<img src="/zh/3.0/released/web-3-9.png" alt="3-9" style="zoom:80%;" />

(Figures 3-9)

The atlas is now created.

When we add or delete pictures included in the atlas, we only need to repeat the above process, click on the .atlas file, and click Yes to successfully replace it, as shown in Figure 3-10.

<img src="/zh/3.0/released/web-3-10.png" alt="3-10" style="zoom:80%;" />

(Figures 3-10)

> [!Tip]
>
> If you use the second atlas packing method, then the developer ensures that the directory will be very stable and that no additions or deletions to the graphic resources will be made, and if you cannot guarantee a stable catalogue, the first packing method is preferred.



<span id="34-打包生成的图集文件介绍"></span>

### 3.4 Introduction to packaged and generated atlas files

<span id="341-打包生成的图集文件"></span>

#### 3.4.1 Package the generated atlas file

When packaged, atlas will generate atlas dedicated resources (files `.atlas` and `.png`, respectively)

<span id="342-atlas后缀文件"></span>

#### 3.4.2 atlas suffix file

`.atlas` It's a LayairIDE-specific atlas format, which is used only for atlas, so there is no need to fill the type when loading `.atlas`, as with the normal single image, which is more convenient and recommended for atlas loading. The example code for the atlas is:

```typescript
//Atlas method atlas use example
Laya.loader.load("resources/atlas/Atlas_ui.atlas").then( 
	()=>{} 
);
```



<span id="35-如何在项目中使用图集中的小图"></span>

### 3.5 How to use small pictures in the atlas in the project

If resources in atlas are used in the project, an atlas resource must be preloaded and the skin value of the image (*skin*) is set to be "The original small diagram directory/the original small map resource name.png".

For example, now we're going to use the original small diagrams in figure 3-5. `img_head2.png` and comp under the directory image.png Displays this through atlas in the project, with the following example code:

```typescript
        let resArr: Array<any> = [

            { url: "resources/atlas/Atlas.atlas", type: Laya.Loader.ATLAS },
            { url: "resources/atlas/Atlas_ui.atlas", type: Laya.Loader.ATLAS },
            { url: "resources/atlas/Atlas_comp.atlas", type: Laya.Loader.ATLAS }];


        Laya.loader.load(resArr).then( ()=>{
                //Create Image1 instance
                var img1 = new Laya.Image();
                //Set skin (the way to take atlas stint is the original small table name/ original small map resource name.png)
                img1.skin = "resources/atlas/img_head2.png";
                //Add to the stage display
                Laya.stage.addChild(img1);

                //Create Image2 instance
                var img2 = new Laya.Image();
                //Set skin (the way to take atlas stint is the original small table name/ original small map resource name.png)
                img2.skin = "resources/atlas/comp/image.png";
                //Add to the stage display
                Laya.stage.addChild(img2);
            } 
        );
```

The running effect is shown in Figure 3-11:

<img src="/zh/3.0/released/web-3-11.png" alt="3-11" style="zoom:80%;" />

(Figures 3-11)

At this point, the introduction to packaged atlases is complete. Developers need to plan the directory management of images in advance. They can be divided according to functions and create a sub-folder for each function. In this way, the size of the atlas can be controlled within a reasonable range as much as possible and divided according to functions. The advantage is also that it is easy to find. If developers encounter problems during use, please feel free to communicate with us at any time.



<span id="四发布原生资源"></span>

## 4. Release native resources

Native resources refer to resources that load DOM elements through native JS. They are usually used in project development. Therefore, some developers hope to write some JS code that implements DOM in index.html to load these images or video resources. When the preview is running, since index.html is in the bin directory, these resources can only be stored in the bin directory. As shown in Figure 4-1:

<img src="/zh/3.0/released/web-4-1.png" alt="4-1" style="zoom: 50%;" />

(Figure 4-1)

> LayaAir 3.0.0 beta5 starts with the function of raw resources under the public bin directory

After the project Web is published, by default, all resources in the bin directory will be published to the web directory, as shown in Figure 4-2: 

<img src="/zh/3.0/released/web-4-2.png" alt="4-2" style="zoom: 50%;" />

(Figures 4-2)



At the same time, LayaAir3.0 IDE has also provided rules for excluding resources for the developer by adding rules that would direct the packager to exclude some files or folders under bin folders, such as `abc/**', as shown in figure 4-3. 

<img src="/zh/3.0/released/web-4-3.png" alt="4-3" style="zoom: 50%;" />

(Figures 4-3)



After clicking Publish, the native resources in the above bin folder have been excluded, as shown in Figure 4-4: 

<img src="/zh/3.0/released/web-4-4.png" alt="4-4" style="zoom: 50%;" />

(Figures 4-4)



It is recommended to call native objects. Let’s talk about the benefits of using LayaAir to call native objects.

Let's take an example. Add an img tag to index.html in the bin directory to add some styles. The src is designated as bg2.png in the bin directory. At the same time, there is a function to hide the image by clicking on the image, as shown in Figure 4-5. Show. After publishing, this DOM code will also be published to index.html in the web directory. 

<img src="/zh/3.0/released/web-4-5.png" alt="4-5" style="zoom:50%;" />

(Figures 4-5)

There is no problem when we run index.html in the web directory, but bg2.png must be placed in the bin directory. This picture may also be used in the development of the project, which means that it will also be stored in the assets directory. Zhang bg2.png, then the developer needs to maintain the same picture in two places, causing certain trouble. Therefore, we recommend developers to use the method provided by LayaAir to call native objects. The code is as follows:

```typescript
//Create Originalimg Object
let img:any = Laya.Browser.document.createElement("img");
//Set Styles
img.style = "position:absolute;left:10;top:10;cursor:pointer;";
//Specified resource address
img.src = Laya.URL.postFormatURL(Laya.URL.formatURL("resources/bg2.png"));
//Sets the property of the img element
img.setAttribute("onclick", "this.style.display=\'none\'");
//Add to Page
Laya.Browser.document.body.appendChild(img);
```

We delete the DOM code in index.html in the bin directory, cut bg2.png to the resources directory of assets, and publish it again

In this case, index.html in the web directory does not have any DOM code, and there is only one copy of bg2.png in the resources directory, and the running effect is the same as before!

By Use **Laya.URL.postFormatURL(Laya.URL.formatURL("resources/bg2.png"));** The LayaAir engine uses resources/ when previewing IDE and running after public bg2.png As the original src address of img, developer can try it itself.

At this point, the method of calling native objects through LayaAir has been introduced. Developers can use it according to their own needs.

> Note: Old items imported before Beta5 require manual deletion of binridex.html, and new templates will be regenerated during preview

