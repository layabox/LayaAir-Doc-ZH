---
title: "Web publish"
slug: "released/web"
---

<span id="一概述"></span>

## 1. Overview

The Web public function is a very core function, usually referred to as a public version of HTML5, which operates in the browser environment,webView, and the LayNative APP environment. When a project is developed, or is phased in, and is prepared for submission to a production environment for testing, the project public function is usually used. Because of the significant changes in the function and structure of Layair 3.0 IDE compared to 2.0, there is a need for greater attention to the resource catalogue, as explained in this section.



<span id="二ide中发布"></span>

## 2. Publish in IDE

<span id="21-构建发布"></span>

<span id="21-select-target-platform"></span>


### 2.1 Build and release

Use the IDE public project, developer to first open the "Build public" option in the file menu, as shown in figure 2-1:

![2-1](/zh/3.0/released/web-2-1.png)

(Figure 2-1)



<span id="22-发布选项"></span>

<span id="22-directory-after-release"></span>


### 2.2 Public Options

When the build public option is opened, let's see what options are:

`名称`: The name of the project, for Web public, is the name of the html title.

`target platform`: Selecting different platform types will fit different platforms when public is available (detailed reference 2.3).

`输出目录`: The output directory refers to the target directory that you want to publish to, defaulting under the project 's release directory, which is not recommended here. Of course, if there is a need to customize the output directory, it can be in the directory where the project is located, or in a directory that is not related to the project.

`压缩引擎库`: After ticking, a compressed engine library will be used.

`压缩JS文件`: After ticking, a compressed JS file will be used.

`源代码映射`: After ticking, the output directory will be packed". js.map "file, for source-code mapping.

`Startup Scene`: First scene at start-up.

`包含场景`: The resources cited in the included scenario are copied into the output catalogue (detailed reference 2.5.1).

`始终包含的资源目录`: Resources under the selected resource directory are always copied to the output directory (detailed reference 2.5.2).

`拷贝BIN目录下文件`: After ticking, the output directory of public will contain the files in the bin folder in project directory (see section IV for details).

`开启版本管理`: When ticked, the key value will be added to the file name of the public for use in the version management map, which effectively avoids the impact of the cache or the error load from the CDN.

`Enable Subpackaging`: After ticking, sub-contracting functions are opened (Ref. 2.6 for details).



<span id="23-目标平台"></span>

### 2.3 Target platform

There are currently nine options available on the public platform: Web, Android, iOS, Douyin Mini Game, OPPO mini game, Vivo mini game, WeChat Mini Game, Alipay Mini Game. As shown in Figure 2-2.

![2-2](/zh/3.0/released/web-2-2.png)

(Figures 2-2)

`Web` is a public version of HTML5 operating in the browser environment, webView, and LayaNative APP environment.

`Android` means public is the Andre platform that runs in the APP environment of Andre.

`iOS` is a public platform for iOS operating in iOS APP environment.

`Douyin Mini Game` is a public project that is suitable for the Douyin Mini Game, and the post-publish project can run in a shivering developer tool (relative to Douyin Mini Game readable [Document](/released/minigame/bytedance/)).

`OPPO Mini Game` is a public project that is suitable for OPPO mini game, and the post-publicism project can run in the OPPO developer tool (for OPPO mini game readable relevance [Document](/released/minigame/oppo/)).

`VIVO小游戏` is a public project that has been adapted to the VIVO mini game, and the post-public project can run in the VIVO tool (regarding the readable relevance of the VIVO mini game [Document](/released/minigame/vivo/)).

`WeChat Mini Game` is a public project that is suitable for the WeChat Mini Game, and the post-publish project can be run in the micro-mail developer tool (for WeChat Mini Game readable relevance [Document](/released/minigame/wechat/)).

`Xiaomi Quick Game` is a public project that is suitable for a millet fast game, and the post-publish project can run within the millet developer tool (regarding the readable relevance of the millet fast game [Document](/released/minigame/xiaomi/)).

`Alipay Mini Game` is a public project that is suitable for the Alipay Mini Game, and the post-publish project can be run in the Alipay Mini Game tool (about the readable relevance of Alipay Mini Game [Document](/released/minigame/alipaygame/)).

This section focuses on the Web public directory, other than which the public platform can refer to other documents.



<span id="24-发布代码使用的资源resources"></span>

### 2.4 Resources used by published code

Resources are often used using code quotes in projects where IDE is unable to identify them, so IDE has assigned them. `Resources` The directory serves this need as a developer, as shown in Figure 2-3: 

<img src="/zh/3.0/released/web-2-3.png" alt="2-3" style="zoom:50%;" />

(Figures 2-3)

It's an example project. Use resources only through code. Watch out.`resources` Under the directory there are two images of image and c1, look at the directory after public. Click on the " Version public" button and wait for public success, as shown in figure 2-4. 

![2-4](/zh/3.0/released/web-2-4.png)

(Figures 2-4)

We see a directory of `resources` under the web directory, which includes the image and c1, and we find two more json files, which are actually resource information, which reads as follows:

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

The above `resources` directory is mainly about the way resources are used in code. The resource needs to be stored in the `resources` directory. However, in the course of our actual development, the resource is usually placed under theassets directory, including scenes and prefab files, and so on, as shown in figure 2-5, this is the "3D-RPG example" project that IDE has itself brought with it. 

<img src="/zh/3.0/released/web-2-5.png" alt="2-5" style="zoom:50%;" />

(Figures 2-5)

With so many resource directories, changing them all to the resources directory would be a very huge modification work. Therefore, the IDE provides developers with two more convenient ways:



<span id="251-包含场景场景中引用的资源"></span>

#### 2.5.1 Including scenes: resources referenced in the scene

As shown in Figure 2-6, scenes such as Game can be added to the included scene. The resources referenced by these scenes will be published to the output directory. After publishing, open the published directory.

![2-6](/zh/3.0/released/web-2-6.png)

(Figures 2-6)

As shown in Figure 2-7, these directories have been successfully published to the output directory.



<img src="/zh/3.0/released/web-2-7.png" alt="2-7" style="zoom:50%;" />

(Figures 2-7)

Next run it to see the effect, as shown in the animation 2-8:

![2-8](/zh/3.0/released/web-2-8.webp)

(Animation 2-8) 

The scene can be seen running normally, but no enemies are found, and there is no music. Turn on the debugging information, as shown in Figure 2-9. You can see that enemy.lh and bgm.mp3 are not in the output directory. This is because enemy.lh and bgm.mp3 are executed through code. The resources referenced in the code must be placed in the resources directory before they are copied to the release directory. If the resources referenced by the code are not in the resources directory and are not referenced in the scene, the directory where the resource is located needs to be set to Always Contains the resource directory.

![2-9](/zh/3.0/released/web-2-9.png)

(Figures 2-9) 

At this time, we can use the second method



<span id="252-始终包含的资源目录代码中引用的资源"></span>

#### 2.5.2 Always include resource directories: resources referenced in the code

In the "Resource Directory" option, click on the folder where the `+` selection enemy.lh and bgm.mp3 resources are located, as shown in figure 2-10:

![2-10](/zh/3.0/released/web-2-10.png)

(Figure 2-10) 

At this point, click on Version Public again and, after the public has succeeded, look at the output directory, as shown in figure 2-11, and find that the files enemy.lh and bgm.mp3 have already been printed to prefab and music directories, respectively.

<img src="/zh/3.0/released/web-2-11.png" alt="2-11" style="zoom:50%;" />

(Figure 2-11) 

Run it at this time and see the effect. As shown in Figure 2-12, the enemy is running normally, indicating that the resource release has been included.

<img src="/zh/3.0/released/web-2-12.png" alt="image-20230104103052904" style="zoom:50%;" /> 

(Figure 2-12)

Finally, to summarize, as shown in Figure 2-13, through the resources directory, included scenes, and always included resource directories, all the resources used during the project running process can be successfully packaged into the output directory.

When the project requires fewer resources, they can be placed in the resources directory numbered 1 in the figure, so that resources referenced in the scene or in the code can be published to the output directory; when the project has more resources , it is inconvenient to manage in the resources directory, so when publishing, you need to set up the resource directory outside the resources directory. The scene should be added in the "Included Scenario" numbered 2, and the resources referenced in the code should be added in the "included scene" numbered 3. "Always included in the resource directory".

![2-13](/zh/3.0/released/web-2-13.png)

(Figure 2-13)

In the initial stage of project development, developers should try to plan the directory structure of project resources in advance to avoid repeated use of resources, or continuous modification of resource directories in the later stages of the project, resulting in resource reference errors in the scene.



<span id="26-分包"></span>

### 2.6 Subcontracts

At `Build and Publish`, it is possible to go into `Subpackaging`, and subcontracting is to divide selected resources into multiple packages to facilitate the loading of resources by users and to avoid disruptions to network instability. For Web target platforms, remote packages are generally used, and the reasons are detailed in section 2.6.1 below.

Here's a concrete example of how to start subcontracting. Click, as shown in figure 2-14.`Enable Subpackaging`, after which one or more sub-contracts can be added below, two sub-contracts (resource folders) can be added to the movement chart, after which the path "sub1" and "sub2" are selected, each of the resources under the two paths becomes a sub-contract after public."Cube.lh）、 material （CubeMaterial.lmat), texture graphs layaAir.png); only one prefab () in "sub2"Sphere.lh）。

![2-14](/zh/3.0/released/web-2-14.gif)

(Animation 2-14)

The following parameters are required to be set when subcontracting:

| Parameters           | illustrate                                                         |
| -------------- | ------------------------------------------------------------ |
| Resource Folder     | The contents in the resource folder are the resources that are subcontracted                     |
| Whether to remote package     | When ticked, the resource folder (subcontract) will be available after `Publish` under the menu\xx-remote directory |
| Autoload on startup | After ticking, the resource folder (subcontracting) will automatically be loaded when running the start of the public project |
| Remote package address     | If both " Remote package " and " Automatically load on startup " are ticked, this parameter will be shown, requiring the address of the remote package to be filled in |

> Remote package files after Web public are available under the web-remote folder. Mini game also supports remote packages,**The remote package after public is located under the release directory**, e.g. remote package files after WeChat Mini Game public are located under the release\wxgame-remote folder, and other mini game files are similar.


<span id="261-web远程包"></span>

#### 2.6.1 Web remote packages

Web platforms can use remote packages. Remote packages are those that can place this part of the resource in a CDN (content distribution network, which an ununderstood reader can first understand as a server) to provide high-performance, scalability and low-cost web content to users. If Web platforms do not use remote packages, subcontracting is of little significance to them.

For example, as shown in Figure 2-15, if the "sub1" and "sub2" directories are set as remote packages, after publishing, these two directories will be published to the "release\web-remote" directory.

![2-15](/zh/3.0/released/web-2-15.gif)

(Animation 2-15)

Developer needs to send all subdirectories under "web-remote" to the CDN itself (not the web-remote directory itself, which is "sub1" and "sub2" under the directory), and can delete the "web-remote" directory after uploading it to prevent occupancy (which can also be retained). Here, for ease of presentation, **Local Servers** is used to simulate the replacement of the CDN.

Create a new folder on the desktop named 'serve', which represents the folder in the local server, where a text file called 'This is a local server.txt' is used to test the local server's success. You can start a local server using Node.js' Anywhere. As shown in figure 2-16, open command line cmd in the 'serve' folder, enter `anywhere  2840`, and then click on the keyboard return key to start a local server.`2840` is the specified port number.

![2-16](/zh/3.0/released/web-2-16.webp)

(Animation 2-16)

The action chart shows the address of the local server as `http://192.168.56.1:2840/`, which will be used for the later demonstration. Here, note that the local server is required to be in a state when running the public project.

The next step is to import the resources to the local server. When actually uploading to CDN, you can use tools to upload, but for the local server, directly upload the remote packages ("sub1" and "sub2") from the "web-remote" file Just cut or copy the folder to the "serve" folder.

After importing the remote package to the local server, there are two situations for loading the remote package, automatic loading in the IDE, and loading with code.



<span id="262-ide中自动加载"></span>

#### 2.6.2 Automatic loading in IDE

As shown in Figure 2-17, after referencing resources in the IDE (adding resources in the scene),

![2-17](/zh/3.0/released/web-2-17.png)

(Figures 2-17)

Check`启动时自动加载` when building public, then fill out the remote package address, which is the address of the local server `http://192.168.56.1:2840/`, as shown in the following graphs:

<img src="/zh/3.0/released/web-2-18.webp" alt="2-18" style="zoom:80%;" />

(Animation 2-18)

Click on `Publish` to upload "sub1" and "sub2" again to the local server 'serve' folders, as shown in figure 2-19:

![2-19](/zh/3.0/released/web-2-19.gif)

(Animation 2-19)

Web projects can now be run for public, using also local debugging methods, as shown in figure 2-20, to open the command window in the public folder and enter `anywhere` Back to the car and start. We're running the Web project with the default port number.`8000` Watch out for the remote address.`http://192.168.56.1:2840/`. The local server is open.

![2-20](/zh/3.0/released/web-2-20.webp)

(Animation 2-20)

It can be seen that the resources are loaded, that the developer tool is opened, and that the resources are loaded from the remote package `http://192.168.56.1:2840/`.

![2-21](/zh/3.0/released/web-2-21.png)

(Figure 2-21)



<span id="263-代码引用的资源"></span>

#### 2.6.3 Resources referenced by the code

Sometimes, we don't want the game to load too many resources at the beginning. This will cause the load to be too large, and then manual code loading is required.

As shown in Figure 2-22, the resource to be subcontracted is not referenced in the scene. Add a custom component script in the attribute settings of the Scene2D node.

![2-22](/zh/3.0/released/web-2-22.png)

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

<img src="/zh/3.0/released/web-2-23.png" alt="2-23" style="zoom:80%;" />

(Figures 2-23)

Click on `Publish` to upload "sub1" and "sub2" to the local server 'server 'server' folder, as in the previous operation.

This Web project can then be run, as was the previous operation, using `anywhere` to be started, with the following effects as shown in figure 2-24:

![2-24](/zh/3.0/released/web-2-24.png)

(Figures 2-24)

You can see the resource loaded out, the developer tool opened, as shown in figure 2-25, and the resource is from a remote package.`http://192.168.56.1:2840/` Loaded.

![2-25](/zh/3.0/released/web-2-25.png)

(Figures 2-25)



<span id="三打包图集"></span>

## 3. Packaging Album

Atlas is a common art resource in game development. Multiple pictures are merged into one large picture through the IDE publishing process, and the original picture resource information is stored in the atlas format file.

Figure 3-1 is a png atlas resource packaged using LayaAirIDE.

![1](/zh/2.x/layaair-ts/ide-use-ide-atlas-1-712aaefd.png) 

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

<img src="/zh/3.0/released/web-3-2.png" style="zoom: 80%;" /> 

(Figures 3-2) 

1 All photo resources are placed under the ansets/resources directory. As mentioned above, since pictures in project development may use codes, they will be placed directly in the output directory without specifying the "always included resource directory".

2 The alas catalogue under the resources catalogue, which is used to store a number of wild charts and subfolders (which are also shown), has the advantage of managing resources in a way that is well classified, often with other resource catalogues under the resources catalogue, as much as possible by keeping photographic and other resources separately.

3 Two pictures (img_bg100-0.png and img_bg100-1.png) and subfolders ui1 and ui2 are listed under the ali1 catalogue, with a large number of brackets and a subfolder under the ui1 catalogue.

If not packaged atlas, then after public, the output directory is full of wildshots in the atlas directory. Let's see how to pack atlas:

**Step 1: Add Profile**

Adds the profile under the atlas directory, as shown in figure 3-3 below.

<img src="/zh/3.0/released/web-3-3.webp" style="zoom: 80%;" />  

(Animation 3-3)

Under the resources/ atals directory, the right button->creates and selects " Autoatlas settings ". The Atlas Config. atlascfg file is created. The purpose of the file is to package the image in the atlas directory atlas simultaneously with the image under the subfolder (supports single atlas and multiple subfolders atlas).



**Step 2: atlas setup file**

Click on the AtlasConfig file, as shown in Figure 3-4:

<img src="/zh/3.0/released/web-3-4.png" style="zoom:80%;" /> 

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

<img src="/zh/3.0/released/web-3-5.png"  /> 

(Figures 3-5)

1. Three atlas (AtlasConfig, ui1 and ui2), each of which is generated by the `One texture per folder` method (the sub-folder is named after the folder name) and atlas (AtlasConfig.atlascfg is named after the Atlas Config file name).

2 If there is a map larger than 512x512, do not enter atlas (512×512 is the setup of map 3-4.

3 ui1 contains a directory and ticks `包含子文件夹`, so the wildshot below a folder was entered in atlas ui1. If not ticked `包含子文件夹`, the ui1/a directory will be kept and the following is a wild map.



<span id="332-工具制作"></span>

#### 3.3.2 Tool production

The second approach is faster and simpler, but it is not possible to have a detailed version of the application set-up as the first one, which is also mentioned in [Animated Node](/2d/displayobject/animation/) and is shown below.

Click first to create atlas in the Tool 's Menu.

![](/zh/3.0/released/web-3-6.png) 

(Figures 3-6)

The folder that you want to pack is then dragged into the folder where the picture is located and clicked `Make`.

![](/zh/3.0/released/web-3-7.png) 

(Figures 3-7)

You can also click the folder icon to select the path yourself, as shown in Figure 3-8.

![](/zh/3.0/released/web-3-8.png) 

(Figures 3-8)

After clicking Create, enter the file name and click Save, as shown in Figure 3-9.

![](/zh/3.0/released/web-3-9.png) 

(Figures 3-9)

The atlas is now created.

When we add or delete pictures included in the atlas, we only need to repeat the above process, click on the .atlas file, and click Yes to successfully replace it, as shown in Figure 3-10.

![3-10](/zh/3.0/released/web-3-10.png)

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

<img src="/zh/3.0/released/web-3-11.png" alt="3-11" style="zoom:50%;" />

(Figures 3-11)

At this point, the introduction to packaged atlases is complete. Developers need to plan the directory management of images in advance. They can be divided according to functions and create a sub-folder for each function. In this way, the size of the atlas can be controlled within a reasonable range as much as possible and divided according to functions. The advantage is also that it is easy to find. If developers encounter problems during use, please feel free to communicate with us at any time.



<span id="四发布原生资源"></span>

## 4. Release native resources

Native resources refer to resources that load DOM elements through native JS. They are usually used in project development. Therefore, some developers hope to write some JS code that implements DOM in index.html to load these images or video resources. When the preview is running, since index.html is in the bin directory, these resources can only be stored in the bin directory. As shown in Figure 4-1:

<img src="/zh/3.0/released/web-4-1.png" alt="4-1" style="zoom:50%;" />

(Figure 4-1)

> LayaAir 3.0.0 beta5 starts with the function of raw resources under the public bin directory
>

After the project Web is published, by default, all resources in the bin directory will be published to the web directory, as shown in Figure 4-2:

<img src="/zh/3.0/released/web-4-2.png" alt="4-2" style="zoom: 50%;" /> 

(Figures 4-2)



At the same time, LayaAir3.0 IDE has also provided rules for excluding resources for the developer by adding rules that would direct the packager to exclude some files or folders under bin folders, such as `abc/**', as shown in figure 4-3.

<img src="/zh/3.0/released/web-4-3.png" style="zoom:50%;" /> 

(Figures 4-3)



After clicking Publish, the native resources in the above bin folder have been excluded, as shown in Figure 4-4:

<img src="/zh/3.0/released/web-4-4.png" style="zoom:50%;" /> 

(Figures 4-4)



It is recommended to call native objects. Let’s talk about the benefits of using LayaAir to call native objects.

Let's take an example. Add an img tag to index.html in the bin directory to add some styles. The src is designated as bg2.png in the bin directory. At the same time, there is a function to hide the image by clicking on the image, as shown in Figure 4-5. Show. After publishing, this DOM code will also be published to index.html in the web directory.

<img src="/zh/3.0/released/web-4-5.png" style="zoom:50%;" /> 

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



