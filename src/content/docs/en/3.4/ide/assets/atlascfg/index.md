---
title: "Auto atlas configuration"
description: "Atlas (Texture Atlas) is a big set of images in game development, a resource optimization technique that integrates many small pictures as a big picture, with the advantages of reducing DrawCall, reducing the number of texture switches, and reducing I/O requests. It is one of the key tools used by the 2D product type to increase renderability and increase the utilization of visible."
slug: "ide/assets/atlascfg"
---

> Author: Charley

<span id="1图集基础"></span>

## 1. Base

<span id="11-什么是图集"></span>

### 1.1 What is atlas

In the development of the game,**atlas （Texture Atlas）**It's called the Great Atlas. It's a...**I want you to combine a couple of small pictures into one big picture.**RESOURCES PERSPECTIVE TECHNOLOGY, WITH DESTRUCTION `DrawCall`, reduce number of Texture switches, decrease `I/O` The advantages of a request are:`2D` Product types are one of the key tools used to increase the rendering performance and increase the utilization of visible stocks.

<span id="12-如何制作图集"></span>

### 1.2 How to make atlas

In `LayaAir3-IDE`, atlas is generated in two ways: manual production atlas and automatic production atlas.

<span id="121-手动制作图集"></span>

#### 1.2.1 Manual production

The first way to do it is through the menu bar: **Tools → Make atlas**, open the atlas production tool.

In this tool, drag or select **Synchronising folder**, click on the **Production** button to combine several of its small drawings into atlas, as shown in figure 1-1.

![](/zh/3.3/ide/assets-atlascfg-1-1.png) 

(Figures 1-1)

The results are produced in two parts:

- A large-map resource file after `.png`;
- An atlas configuration file with a suffix `.atlas` to record the name, location and dimensions of each small diagram.

<span id="122-自动制作图集"></span>

#### 1.2.2 Autoproduction atlas

The second is the auto-production atlas highlighted in this document.

Automatic atlas through a **Auto atlas profile `AutoAtlas.atlascfg`**.

In everyday development, the development does not require manual operation or perception of the alas generation process, but the normal use of small graphic resources is done.**public build or run debug**Automatically generate and use the corresponding atlas resource to achieve**Automation of performance optimization**。

To create the automatic atlas configuration, just select the target image directory in the resource panel, **context menu** → **Create → Auto atlas configuration**, which will generate `AutoAtlas.atlascfg` files, as shown in figure 1-2.

![](/zh/3.3/ide/assets-atlascfg-1-2.png) 

(Figures 1-2) 

> The detailed profile description for the autoatlas profile will be presented in subsection 2.

It is important to note that the small graph resource that is included in the automatic atlas must be of the **sprite  texture （`spriteTexture`）** type, as shown in figures 1-3. Only resources that match this type are correctly identified and integrated into the atlas at the time of packing.

![](/zh/3.3/ide/assets-atlascfg-1-3.png) 

(Figures 1-3) 

> Developer can select one or more pictures and set the texture type

<span id="2自动图集配置说明"></span>

## 2. Auto atlas configuration description

<span id="21-文件夹与子目录设置"></span>

### 2.1 **Folder & Subdirectories Settings**

 The processing of folders contains two configurations: **Include subfolders** and **Subfolder Processing**.

![](/zh/3.3/ide/assets-atlascfg-2-1.png) 

(Figure 2-1)

- **Include Subfolders (includeSubFolders)**
  - **Not ticked**: Only images under the current folder (automatic atlas configuration directory) are packaged into atlas.
  - **Check**: Recursively scan all subfolders and include their inside pictures in the package.
- **Subfolder Processing (perFolder)**
  - **Share atlas**: Pack the current directory and the images in all subfolders in the same atlas.
  - **Create an atlas for each subdirectories**: Separate atlas for each subfolder, based on the directory structure.

<span id="22-图集最大宽度--高度"></span>

### 2.2 maximum width of atlas / height

To limit the maximum size that a single atlas can reach, default value is **2048 × 2048**.

When the content of an atlas exceeds the size limit, IDE automatically generates a new atlas file (i. e. a directory may be split into several atlas).

<span id="23-单图最大宽度--高度"></span>

### 2.3 Maximum width/ height of single chart

Use to limit whether a single picture is allowed to enter atlas. default value is **512 × 512**.

If a picture is wider or higher than that value, it will not be packed into atlas.

It is not usually recommended that larger maps above 512 × 512 be placed in atlas, and that larger maps be better placed as separate textures.

<span id="24-图集缩放"></span>

### 2.4  atlas  scale

Use to equalize all pictures in scale atlas. Set as, for example, **0.5**，`IDE` You will press 0.5 scale for the original width and then put it in atlas. You will still display it in the original size when rendering.

Scale can significantly reduce the volume of atlas, which is a "lightly compressed" strategy, but it affects the accuracy of the display.

To maintain the clarity of the design-time assets, keep the default value of 1.

<span id="25-二次幂限制"></span>

### 2.5 Secondary limit

If ticked, the image of atlas generated would be full of 2. For example, 753 is 500, and when ticked `二次幂限制`, it would become 1024 and 512. Unless faced with some mandatory 2-string operating environment, there would be no need to check in the conventional context.

<span id="26-过滤模式"></span>

### 2.6 Filter mode

The debris in atlas does not inherit the original texture mode, so the filter mode needs to be set in the automatic atlas configuration, and it will be applied to the end-generated atlas texture.

Filter mode affects the manner in which the texture is sampled in scale, thus affecting clarity and transition smoothness.

For more detailed texture filter principles, reference is made to the document [Texture Resource](/ide/assets/texture/#23-过滤模式-filtermode).

<span id="27-剪裁周边空白"></span>

### 2.7 Clipping Perimeter Space

When enabled, `IDE` automatically edits the transparent space around the original picture to reduce the space occupied by atlas.

This option is opened by default and usually does not have to be closed.

<span id="28-纹理格式"></span>

### 2.8 texture format

Atlas supports three types of texture format:

- **RGBA32（R8G8B8A8）**: Default format, 32 places per pixel, with four channels: red, green, blue, transparent.
- **RGB24（R8G8B8）**: 24 places per pixel, containing only RGB three channels, without transparent access.
- **Compress texture format**: Use of GPU dedicated compression algorithms (e.g. ETC, ASTC etc.) to significantly reduce visible occupancy and apply to items requiring optimization of performance.

For more details, reference may be made to the texture compressed document ["Texture compression"](/ide/uieditor/texturecompress/).

<span id="3如何使用图集"></span>

## 3. How to use atlas

<span id="31-图集资源介绍"></span>

### 3.1 atlas resource presentation

When packaged, each atlas generates two types of documents: the `.atlas` data file with the `.png` texture file with the same name.

The following rules exist for the wildshot and atlas names:

- **Scroll is in the directory where the Auto atlas configuration is located** Atlas name is the same as the automatic atlas profile name.
- **The isps are located in their subdirectories.** Atlas name corresponds to the subdirectorate name.

Whatever subdirectories are located, the resulting atlas files (`.png` and `.atlas`) are produced uniformly to **Auto atlas configuration directory**. As shown in Figure 3-1.

![](/zh/3.3/ide/assets-atlascfg-3-1.png) 

(Figure 3-1)

As can be seen, the texture of the small picture has been merged in the resulting png-form picture. The data file `.atlas` is an atlas file that stores bulk map filenames, location, and width information.

<span id="32-如何使用图集的小图"></span>

### 3.2 How to use small graphs of atlas

<span id="321-无感使用自动图集"></span>

#### 3.2.1 Insensitive use of automatic

The atlas generated by auto atlas configuration is "no sense" for developer.

In IDE and in code, the developer always has access to the resource with **The original relative path of the small picture**. Atlas ' s build, load, and parsing are automatically done by IDE and the engine.

The engine automatically loads the entire atlas where the small map is used. Therefore, atlas is just a tool for optimisation provided by the engine, which does not require extra processing.

<span id="322-使用手动制作的图集"></span>

#### 3.2.2 Manually produced atlas

You can also use a manual atlas file, in addition to autoatlas.

Yes. LayaAir3 IDE I don't know.`.atlas` The file supports the extension of the small drawings contained in the atlas.

When actually used, you can direct a small diagram from the resource panel drag to the complete version of the resource profile. As shown in figure 3-2.

![](/zh/3.3/ide/assets-atlascfg-3-2.png) 

(Figures 3-2)

<span id="323-预加载图集"></span>

#### 3.2.3 Preloading atlas

Resource loads are off-the-shelf, so sometimes logic starts to run, but resources are not loaded well. Sometimes, for a better experience, some atlas needs to be loaded well in advance and then used.

Especially manual atlas, when accessing code, the file `.atlas` must be loaded first.

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    declare owner: Laya.Image;

    //Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        //Needs to load atlas before using, note that atlas is to be manually added to the resource directory that is always included under the Resources directory or in the build public configuration item
        Laya.loader.load("resources/aaa/test.atlas").then(() => {//Additional resource load to view Resource Loading documents
            this.owner.skin = "resources/aaa/image.png"; //Consider atlas path+name as the resource directory of the small diagram, the original image name in the atlas
        })
    }
}
```
