---
title: "Project resource panel description"
description: "After opening the project in LayaAir IDE, it consists of five parts. The effect is shown in Figure 1-1."
slug: "basics/ide/assets"
---

<span id="一资源目录"></span>

## 1. Resource directory

After opening the project in LayaAir IDE, it consists of five parts. The effect is shown in Figure 1-1.

<img src="/zh/3.0/basics/ide-assets-1-1.png" style="zoom:50%;" /> 

(Figures 1-1)

- Project Resource Directory
- Project Source Directory
- `+` Quick Create
- Search Panel
- Directory Settings Button

First, we can briefly understand the project resource directory and project source code directory, and then give a detailed introduction to the other three functions.



<span id="11-项目资源目录assets"></span>

## 1.1 Project resource directory assets

The assets directory is a relatively important project directory. All our scenes and resources are in the assets directory. The IDE's management of project resources comes from this directory.

The effect is shown in Figure 1-2:

<img src="/zh/3.0/basics/ide-assets-1-2.png" style="zoom: 50%;" /> 

(Figures 1-2)

This catalog is closely linked to the final release,

For example, resources introduced in assets in the scene will be automatically copied to the publishing directory.

The resources referenced in the code must be placed in the resources directory before they will be copied to the release directory.



<span id="12-项目源码目录src"></span>

## 1.2 Project source code directory src

The source code directory in src is shown in Figure 1-3.

<img src="/zh/3.0/basics/ide-assets-1-3.png" style="zoom:50%;" /> 

(Figures 1-3)

The source code directory is relatively easy to understand. Usually after installing the code editor, you can double-click the source code to open the code editor.



<span id="13-右键菜单"></span>

## 1.3 Right-click menu

By right-clicking any directory or file, you can open the menu, as shown in Figure 1-4

 <img src="/zh/3.0/basics/ide-assets-1-4.png" style="zoom:80%;" /> 

(Figures 1-4)

By clicking "Create", a "Lightmap Baking Settings" file is created in the assets directory in animation 1-5.

<img src="/zh/3.0/basics/ide-assets-1-5.webp" style="zoom: 80%;" />  

(Animation 1-5)

In the second section, we will explain the types that can be created in the menu. Next, we will introduce other options:

**Open in File Manager**: The file manager can be quickly opened to view the file.

**Search for references in the scene**: You can search the conponent where the resource is cited, and see section 2.2 of the document [Hierarchy Panel Notes](/basics/ide/hierarchy/).

**Rename, delete, copy, paste**: Basic operation of the document will not be repeated.

**Generate copy**: A copy can be generated, which retains the original file 's propty.

**Re-import**: Usually used for import failure, or for some external dependence changes, such as the model where there is an external texture map, but initially the texture map is not in, and then it is in, and it can be used.

**Open Item in Code Editor**: You can directly open the code editor to view file information.



<span id="14-2d图片编辑成精灵纹理"></span>

## 1.4 Edit 2D pictures into sprite textures

2D image resources, in the assets directory, will be used as the texture format of the 3D model by default. In 2D interface development, it usually needs to be changed to a 2D image format, which needs to be edited by the developer.

As shown in Figure 1-6, this is a png picture with a transparent channel

<img src="/zh/3.0/basics/ide-assets-1-6.png" style="zoom:50%;" /> 

(Figures 1-6)

Click on the picture to see the property settings, as shown in Figure 1-7

<img src="/zh/3.0/basics/ide-assets-1-7.png"  /> 

(Figures 1-7)

`Default`: By default, the picture is used only on the material as a 3D model Texture texture map file.

`SpriteTexture`: Picture texture format for a two-D Sprite object, usually used in 2D development. This profile automatically calls the image resource "sprite texture " when it is named according to official naming rules, otherwise it is "default value ", which leads to resource abnormality.

Without changing the image type, use and run this image as a 2D image in the Image component. The page background is blue, as shown in Figure 1-8.

<img src="/zh/3.0/basics/ide-assets-1-8.png" style="zoom:50%;" /> 

(Figures 1-8)

You can see that there are white burrs in the green area in the picture, so the settings need to be changed, as shown in Figure 1-9

<img src="/zh/3.0/basics/ide-assets-1-9.png"  /> 

(Figures 1-9)

Let’s take a look at the running effect, as shown in Figure 1-10

<img src="/zh/3.0/basics/ide-assets-1-10.png" style="zoom:50%;" /> 

(Figures 1-10)

There are some other property settings for pictures:

`Wrap Mode`: Select the way to level the texture when the default option is Clamp.

`过滤模式`: Select how the filter is filtered when stretching through 3D variants, default being a two-linear filter.

`纹理翻转`: Flip the picture.

`纹理旋转`: Rotate pictures.

`非2次幂缩放`: Texture is not a mode of operation for 2 scale to 2 stints.

`可读写`: When turned on, texture pixels can be read using the script dynamic.

Skin-related settings:

`九宫格`: Nine-Millimeter information.

`按钮皮肤状态`: Number of button skins.

For texture format, please refer to the document ["Texture compression"](/ide/uieditor/texturecompress/).



<span id="二快速创建文件"></span>

## II. Quick creation of documents

There are two quick ways to create files quickly.

- **Click `+` Quick Create**
- **Click Space to Create Quick**

1 Quick creation is a convenient way to create a special type of file quickly, as shown in figure 2-1 of the figure.

<img src="/zh/3.0/basics/ide-assets-2-1.webp" style="zoom:50%;" /> 

(Animation 2-1)

2. Click a blank space in Assets panel, choose to create it, and it can also be created quickly, as shown in figure 2-2 of the figure.

<img src="/zh/3.0/basics/ide-assets-2-2.webp" style="zoom:50%;" /> 

(Animation 2-2)

3 The quick-created files here are only available under thesets directory, and if you want to be placed in a directory, you can drag them in, as shown in figure 2-3.

<img src="/zh/3.0/basics/ide-assets-2-3.webp" style="zoom:50%;" /> 

(Animation 2-3)



<span id="21-创建文件夹"></span>

## 2.1 Create folder

As shown in Figure 2-3, in the quick creation menu, click "Folder" to create a folder under assets, and you can modify the folder name.

<img src="/zh/3.0/basics/ide-assets-2-3.png" style="zoom:50%;" /> 

(Figures 2-3)



<span id="22-创建预制体"></span>

## 2.2 Create prefab

In the quick creation menu, click "Prefab 2D" and "Prefab 3D" to create prefab files.

<span id="221-预制体2d"></span>

### 2.2.1 Prefab 2D

As shown in Figure 2-4, after creating the 2D prefab, click to open it. The prefab has only one Box root node, which is used for 2D development.

<img src="/zh/3.0/basics/ide-assets-2-4.png" style="zoom:50%;" /> 

(Figures 2-4)

At the same time, we can also change the Box component to a Dialog component, as shown in animation 2-5

<img src="/zh/3.0/basics/ide-assets-2-5.webp" style="zoom:50%;" /> 

(Animation 2-5)

Dialog is a pop-up window panel that can be set to achieve a pop-up window effect.



<span id="222-预制体3d"></span>

### 2.2.2 Prefab 3D

As shown in Figure 2-6, after creating the 3D prefab, click to open it. The prefab only includes Sprite3D objects and is used for 3D object development.

<img src="/zh/3.0/basics/ide-assets-2-6.png" style="zoom:50%;" /> 

(Figures 2-6)

Usually 3D prefabs are used to create 3D node objects that can be reused, such as the protagonist, enemies, etc. in the scene.



<span id="23-创建场景scene"></span>

## 2.3 Create scene (scene)

As shown in Figure 2-7, in the quick creation menu, click "scene" to quickly create a scene under assets.

<img src="/zh/3.0/basics/ide-assets-2-7.png" style="zoom:50%;" /> 

(Figures 2-7)



<span id="24-创建着色器"></span>

## 2.4 Create shader

<span id="241-着色器"></span>

### 2.4.1 Shaders

As shown in Figure 2-8, in the quick creation menu, click on "shader" will choose to create 12 types of shadow files

<img src="/zh/3.0/basics/ide-assets-2-8.png" style="zoom:50%;" /> 

(Figures 2-8)

By creating a shader, developers can modify the shader to use a custom shader, as shown in Figure 2-9

<img src="/zh/3.0/basics/ide-assets-2-9.png" style="zoom:50%;" /> 

(Figures 2-9)



<span id="242-着色器蓝图"></span>

### 2.4.2 Shader Blueprint

As shown in Figure 2-10, in the quick creation menu, click "Shader Blueprint" to quickly create a shader blueprint file under assets.

<img src="/zh/3.0/basics/ide-assets-2-10.png" style="zoom:50%;" /> 

(Figure 2-10)

Double-click the blueprint file to edit it through the visual window

<img src="/zh/3.0/basics/ide-assets-2-11.png" style="zoom:50%;" /> 

(Figure 2-11)



<span id="243-着色器蓝图函数"></span>

### 2.4.3 Shader Blueprint Function

As shown in Figure 2-12, in the quick creation menu, click "Shader Blueprint Function" to quickly create a shader blueprint function file under assets.

<img src="/zh/3.0/basics/ide-assets-2-12.png" style="zoom:50%;" /> 

(Figure 2-12)

Double-click the blueprint function file to edit it through the visual window

<img src="/zh/3.0/basics/ide-assets-2-13.png" style="zoom:50%;" /> 

(Figure 2-13)



<span id="25-创建材质及配置"></span>

## 2.5 Create materials and configurations

<span id="251-材质文件"></span>

### 2.5.1 Material file

In the quick creation menu, clicking on "Material " will create 14 types of material files, as shown in figures 2-14

<img src="/zh/3.0/basics/ide-assets-2-14.png" style="zoom:50%;" /> 

(Figures 2-14)

By creating Material, developers can modify the material for easy and quick use. 



<span id="252-立方体纹理"></span>

### 2.5.2 Cube texture

As shown in Figure 2-15, in the quick creation menu, click "TextureCube" to quickly create a TextureCube file under assets.

<img src="/zh/3.0/basics/ide-assets-2-15.png" style="zoom:50%;" /> 

(Figures 2-15)

Click on the Cubemap file to configure

<img src="/zh/3.0/basics/ide-assets-2-16.png" style="zoom:50%;" />  

(Figures 2-16)

Usually Cubemap file is used to configure the texture of the sky box, as shown in Figure 2-17

<img src="/zh/3.0/basics/ide-assets-2-17.png" style="zoom:50%;" />

(Figures 2-17)

For details on how to use TextureCube, developer, please refer to the sky box in [3D Environment Settings](/ide/sceneeditor/environment/).



<span id="253-渲染纹理"></span>

### 2.5.3 Rendering texture

As shown in Figure 2-18, in the quick creation menu, click "RenderTexture" to quickly create a RenderTexture file under assets.

<img src="/zh/3.0/basics/ide-assets-2-18.png" style="zoom:50%;" /> 

(Figures 2-18)

RenderTexture rendering texture is used to render 3D scenes into 2D textures and is used in mixed 2D development, as shown in animation 2-19

<img src="/zh/3.0/basics/ide-assets-2-19.webp" style="zoom:50%;" /> 

(Figures 2-19)

For details on how to use RederTexture, developer, please refer to the details in [Mixed Use 3D](/ide/uieditor/use3d/)



<span id="254-动画遮罩"></span>

### 2.5.4 Animation mask

As shown in Figure 2-20, in the quick creation menu, click "AvatarMask" to create an AvatarMask file.

<img src="/zh/3.0/basics/ide-assets-2-20.png" style="zoom:50%;" /> 

(Figures 2-20)

By creating Avatar Mask, the developer can be used to describe the animation layer mask, with a detailed reference to section ["Animator Controller"](/ide/animationeditor/anicontroller/) 3.5.1.



<span id="26-创建图片类型"></span>

## 2.6 Create image type

<span id="261-光照贴图烘焙设置"></span>

### 2.6.1 Lightmap baking settings

As shown in Figure 2-21, in the quick creation menu, click "Lightmap Baking Settings" to create a LightingSettings file.

<img src="/zh/3.0/basics/ide-assets-2-21.png" style="zoom:50%;" /> 

(Figure 2-21)

By creating LightingSettings, developers can set lighting properties for baking light maps

<img src="/zh/3.0/basics/ide-assets-2-22.png" style="zoom:50%;" />

(Figure 2-22)

How to use the light settings, developer, please refer.[3D Environment Settings](/ide/sceneeditor/environment/) More details about baking lightmap



<span id="262-自动图集设置"></span>

### 2.6.2 Automatic album setting

As shown in Figure 2-23, in the quick creation menu, click "Automatic Atlas Settings" to create the AtlasConfig file.

<img src="/zh/3.0/basics/ide-assets-2-23.png" style="zoom:50%;" /> 

(Figures 2-23)

By creating an AtlasConfig, developers can use it to automatically package atlases

How to use auto-packaging atlas, developer [Universal Public Settings](/released/generalsetting/) The details of the atlas packing.



<span id="27-创建动画状态机"></span>

## 2.7 Create animation state machine

In the quick creation menu, click "Animation State Machine 2D" and "Animation State Machine 3D" to create an animation state machine.

<span id="271-2d动画状态机"></span>

### 2.7.1 2D animation state machine

As shown in Figure 2-24, after creating the animation state machine 2D, click to open it

<img src="/zh/3.0/basics/ide-assets-2-24.png" style="zoom:50%;" /> 

(Figures 2-24)



<span id="272-3d动画状态机"></span>

### 2.7.2 3D animation state machine

As shown in Figure 2-25, after creating the animation state machine 3D, click to open it

<img src="/zh/3.0/basics/ide-assets-2-25.png" style="zoom:50%;" /> 

(Figures 2-25)

The animation state machine defines animation states and switching conditions between animation states to drive objects to play different animations and show different behaviors.

For details on how to use Animator Controller, developer, please refer to the details in ["Animator Controller"](/ide/animationeditor/anicontroller/)



<span id="三搜索面板"></span>

## 3. Search panel

Since there are many resources under assets, the most common way is to search through them.

<span id="31-文字搜索"></span>

### 3.1 Text search

By entering "button" in the search box, you can quickly retrieve the Button component and quickly drag it into the 2D scene, as shown in animation 3-1

<img src="/zh/3.0/basics/ide-assets-3-1.webp" style="zoom:50%;" /> 

(Animation 3-1)



<span id="32-类型搜索"></span>

### 3.2 Type search

By clicking the type search button and selecting the file type, for example, selecting "LightingSettings", you can quickly retrieve all lighting settings files, as shown in animation 3-2

<img src="/zh/3.0/basics/ide-assets-3-2.webp" style="zoom:50%;" /> 

(Animation 3-2)



<span id="四目录设置面板"></span>

## 4. Directory Settings Panel

<span id="41-两栏显示"></span>

### 4.1 Two-column display

During the development process, there are often too many files in the directory, and repeated browsing of the directory will be cumbersome. This can be solved by clicking the "Two Column Display" button, as shown in Figure 4-1.

<img src="/zh/3.0/basics/ide-assets-4-1.webp" style="zoom:50%;" /> 

(Animation 4-1)



<span id="42-全部折叠"></span>

### 4.2 Collapse all

If there are too many open directories, developers can click "Collapse All" to close all directories and restore only the assets and src directories, as shown in animation 4-2.

<img src="/zh/3.0/basics/ide-assets-4-2.webp" style="zoom:50%;" /> 

(Animation 4-2)



