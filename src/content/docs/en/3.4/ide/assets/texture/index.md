---
title: "Texture Resource Settings Description"
description: "Texture is an important resource used to show graphic details in game development, and in the LayaAir engine, texture can be applied to 2D objects (e. g. Sprite, Image, etc.) and 3D objects (e. g. Sprite3D 's mathematical) to present images, colours and details."
slug: "ide/assets/texture"
---

> Author: Charley

Texture is an important resource used to show graphic details in game development, and in the LayaAir engine, texture can be applied to 2D objects (e. g. Sprite, Image, etc.) and 3D objects (e. g. Sprite3D 's mathematical) to present images, colours and details.

<span id="1纹理资源基础"></span>

## 1. Texture Resource Base

<span id="11-纹理资源的类型"></span>

<span id="11-pitfalls-in-2d-texture-import"></span>


### 1.1 Type of resources
The LayaAir engine supports a variety of types of texture resources:

- Normal texture resources: the type of resources for conventional images, such as png, jpg, webp etc.;
- Compress texture resource: A resource that can be read directly by GPU is called to compress texture, such as PVRTC(iOS), KTX (Android);
- Render texture resource: a texture resource that is off-screen and that allows 3D scenes to be rendered on 2D texture;
- Cube texture Map resource: a texture resource for 3D effects such as environment texture map and skybox;
- Wait...

**This document highlights the general texture resources.**Follow-up reference**Texture resource, which refers exclusively to normal texture resource**. The other type of texture allows us to see the corresponding document separately.

<span id="12-纹理资源的设置"></span>

<span id="12-manually-set-texture-type"></span>


<span id="12-textture-resource-settings"></span>

### 1.2 Texture Resource Settings

From the conversion of " Picture → texture ", multiple processing processes involving format conversion, compression encoding, sampling methods, cache strategies, etc. are closely related to the command execution and visible upload parameters of the bottom-card.

Because of the different requirements of texture in different use scenarios (e.g. `2DUI`, model texture Map, lightmap etc.), the developmenter needs to be reasonably configured according to the specific use to achieve the desired recitation effect.

The texture resource compliance setting is the exact way the engine should be treated when loading and rendering the texture.

In `LayaAir3 IDE`, when a texture resource is selected, the Infoctor shows the parameters configuration area, large map preview window, and basic information on dimensions, formats, etc., as shown in Figure 1-1.

![](/zh/3.3/ide/assets-texture-1-1.png) 

(Figures 1-1)

<span id="13-普通纹理资源的后缀类型"></span>

<span id="13-set-texture-attributes-in-batches"></span>


### 1.3 Type of suffix for normal texture resources

`LayaAir3` Supported normal texture resource suffix includes: "`tga`", "`tif`", "`tiff`", "`png`", "`jpg`", "`jpeg`", "`webp`",  

The most common of them is `png` Resources in the pipeline.

<span id="2纹理资源的通用属性"></span>

## 2. Universality of resources

<span id="21-纹理类型-texturetype"></span>

### 2.1 Type of texture `textureType`

<span id="211-纹理类型概念"></span>

#### 2.1.1 Texture Type Concept

**texture （Texture）** is a `GPU` resource for the storage of image data - including colours, lines, lighting information, etc.

**"Texture type"** refers to how the engine understands, manages, uses this texture for use and characteristics.

It is important to note that "**Texture Type**" is different from "**Texture Resource Type**".

The former is concerned with texture in the rendering process **Use**, while the latter is concerned with texture at the `GPU` level **Data structure and storage methods**.

In `LayaAir3` engines, the type of texture is divided into:

- default value （default）
- lightmap （`lightmap`）
- sprite  texture （`spriteTexture`）

<span id="212-默认值--default"></span>

#### 2.1.2  default value   `default`

Select**default value** to include almost all generic texture compliance settings. The default value is biased towards the typical texture Map application in the `3D` scenario, as shown in Figure 2-1.

![](/zh/3.3/ide/assets-texture-2-1.png) 

(Figure 2-1)

<span id="213-光照贴图-lightmap"></span>

#### 2.1.3  lightmap  `lightmap`

When selecting **lightmap**, indicate that the texture is used only for lightmap. `IDE` Only shows the configuration relative to lightmap, and the rest is hidden, as shown in figure 2-2.

![](/zh/3.3/ide/assets-texture-2-2.png) 

(Figures 2-2)

<span id="214-精灵纹理-spritetexture"></span>

#### 2.1.4  sprite  texture  `spriteTexture`

When selecting **sprite  texture**, indicate that the texture is used in the `2D` scene, such as the sprite or `UI`. The texture production that has nothing to do with the rendering of `2D` will not be shown, as shown in figure 2-3.

![](/zh/3.3/ide/assets-texture-2-3.png) 

(figures 2-3)

If applied to pictures in `2D`, the texture type does not use the prime texture, which may lead to problems such as an anomaly in the colour of the texture and opacity in the transparent area.

<span id="215-如何设置纹理导入时的类型"></span>

#### 2.1.5 How to set the type of texture import

In `LayaAir3-IDE`, **default value** is the default type of the texture resource after it is imported into `IDE`.

If the projecter is developing Project `2D`, the settings of `3D` texture are not fully usable, the default import settings of the texture type may be modified by **Project Settings → preset value** to **sprite  texture**.

In the `3D` project, it is generally recommended to maintain the import settings for the default value. If simultaneous use of `2D UI` resources is required, there are two options:

- First, the resource is given an advance name on [UI Resource Naming Rules](/ide/uieditor/uicomponent/namingrule/), so that when importing `IDE`, it is automatically recognized as the priority texture by name.
- Second, to centralize the `2D UI` resources under the same directory, and then to select the whole batch of texture resources for this directory and set them uniformly to the Sprite texture type.

<span id="22-环绕模式-wrapmode"></span>

### 2.2 AROUND MODEL `wrapMode`

**Wrap Mode** Use to control when texture coordinates (UV (over) `[0,1]` It's not a good idea. GPU How to sample texture border pixels.

Because the coordinates of the model UV can exceed the unicoded zone of the texture `[0,1]`, the rounding mode determines the way the area is displayed beyond.

`LayaAir3` Support three round-the-clock modes: repeat (`repeat`), edge stretching (`clamp`), mirroring (`mirrored`;

<span id="221-重复repeat"></span>

#### 2.2.1 Duplication (`repeat`)

When selecting **Repeat**, when the coordinates of UV exceed `[0,1]`, the texture repeats the sampling from the beginning. This mode produces continuous, circular texture effects on the surface of the model. As shown in figure 2-4 of the moving picture.

![](/zh/3.3/ide/assets-texture-2-4.webp) 

(Mobile 2-4)

<span id="222-边缘拉伸clamp"></span>

#### 2.2.2 Margin stretching (`clamp`)

When selecting **Edge stretching**, when UV exceeds `[0,1]`, texture repeats the colour of its outer edge pixels. This excess looks like it's being pulled out of the edge. As shown in moving figure 2-5.

 ![](/zh/3.3/ide/assets-texture-2-5.webp) 

(Model Charts 2-5)

<span id="223-镜像mirrored"></span>

#### 2.2.3 Mirrors `mirrored`

When you select **Mirror**, the texture will be repeated in mirror form. The first compartment `[0,1]` normally shows that the second compartment `[1,2]` is reversed horizontally, and the third block `[2,3]` is restored to normal, in turn. As figure 2-6 shows.

![](/zh/3.3/ide/assets-texture-2-6.webp) 

(Models 2-6)

<span id="224-应用场景说明"></span>

#### 2.2.4 Description of the application scenario

Wrap mode, which is primarily applied to the demand for texture in `3D` technical. No setting is required for the sprite of `2D` and `UI` texture.

Face.`2D` It can also be used when developing needs `2D` Shader and supports the setting of texture offsets `2D` rendering component (e. g.`2D` I'm sorry, I'm sorry.

<span id="23-过滤模式-filtermode"></span>

### 2.3 Filter mode `filterMode`

**Filter Mode (Filter Mode)** For control when texture is scale (magnified or narrowed),`GPU` How to calculate the colour values with the interpolation pixels to influence the clarity and smoothness of the texture.

When the texture on the surface of the model is stretched or compressed, a screen pixel is often matched to multiple texture pixels (`Texel`), which requires different filtering strategies for sampling.

<span id="231-点过滤-point"></span>

#### 2.3.1 Point filter `point`

Every texture pixel has a "centre," which is representative of the pixel colour.

A point filter is also called a nearby point filter, which is the simplest filter mode. It does not perform an interpolation calculation, but chooses directly **Center of pixels closest to sample coordinates** and uses the pixel colour as the final sampling result.

For example, as shown in figure 2-7, left side is a four-colour pixel point, and the top left corner plus sign represents the texture sampling coordinates. When you sample, it selects the nearest pixel centre (right side blue) from the sampling point as the output colour.

![](/zh/3.0/ide/assets-cubemap-9-1.png) 

(Figures 2-7)

This filtering pattern is very efficient when it is scaled up, but there is a clear case of Masaiq.

This filter mode is highly efficient in calculating the effects of a clear pixel block when zooming in to texture. However, when you narrow or move, multiple screen pixels are likely to create **Moor.** or flash phenomena, as shown in figure 2-8.

![](/zh/3.3/ide/assets-texture-2-8.webp) 

(Animation 2-8)

This is due to the sampling problem of multiple pixels falling into the same texture pixel area, which requires a two-linear combination of multilevel textures.

So, point filter mode, often used for pixel style games or low-resolution texture Map effects that require sharp edges.

<span id="232-双线性过滤-bilinear"></span>

#### 2.3.2 Dual-linear filtering `bilinear`

Double-linear filtering is an improved sampling method for the calculation of an interpolation based on point filters that effectively reduces the serrated and massive senses of enlargement of the texture.

The rationale is that when the sampling site falls between four texture pixels, GPU The colours of the four pixels around them will be read and conducted according to the location between the sampling points.**Bilinear**, calculates the colour value of the smooth transition. The effect is as shown in Figure 2-9:

![Figure 2-9](/zh/3.0/ide/assets-cubemap-9-2.png)  

(Figures 2-9)

Double-linear filters produce softness and transitions on the edge of pixels, thus significantly reducing scavenging. However, when texture is significantly scaled up, the process of interpolation can lead to a slightly blurred picture. The contrast effect is shown in figure 2-10.

![](/zh/3.0/ide/assets-cubemap-9-3.png) 

(Figure 2-10)

Double-linear filters are very effective when processing to magnify texture, but when a texture is reduced (i. e. a pixel covers more than one texture area) there are problems with scintillation and molar tattoos. This is because dual-linear filters work only within a single Mipmap hierarchy and do not consider cross-layer sampling.

Therefore, the appropriate sample selection is often dynamically selected in the various resolution hierarchy in conjunction with **Multilevel texture (Mipmap)** to eliminate the pattern of scaling down.

The effects of a two-linear filter combined with a multilevel texture are shown in figure 2-11.

![](/zh/3.3/ide/assets-texture-2-11.webp) 

(Animation 2-11)

<span id="233-三线性过滤trilinear"></span>

#### 2.3.3 Trilinear filters `trilinear`

Although the effect of bilinear filtering is better than point filtering, the problem of long-distance noise still exists, so bilinear filtering usually needs to be combined with multi-level textures to solve the noise and moiré problems.

However, when processing different levels of textures, a jump phenomenon may occur. This blurred to clear dividing line will be more obvious during movement.

Therefore, a three-linear filter is repeated between the adjacent two tiers of texture (`MipMap`) and linearisation (i.e. "two linearisations") so that a smooth transition can be achieved during the hierarchy switch, which is no longer abrupt. The effect is as shown in figure 2-12.

![](/zh/3.0/ide/assets-cubemap-9-4.png)  

(Figure 2-12)

> From a small to a large scale, from performance consumption: point filter → double-linear filter → three-linear filter

<span id="234-应用场景说明"></span>

#### 2.3.4 Application scenario description

Filter mode in `3D` It's more widely used in rendering, but... `2D` The scene also plays an important role, especially when it comes to scale or camera motion.

Yes. `2D` Rendering usually selects a fixed sample mode (point filter or double-linear filter) and then `3D` It's more common to combine in the scene. `MipMap` , or adjust the filter mode to the dynamic distance.

In the `2D` scene, filter mode is often used for surface texture of **Spine Animation** and **Tile Map**.

For example, when the role camera moves or scale in the `2D` scene, if point filters are used, the texture sample may not be accurately aligned to the screen pixels, resulting in a slight vibration or twilight. Double-lined filters can then be used to achieve a more smooth visual effect.

<span id="24-纹理翻转-flip"></span>

<span id="24-textture-flip-flip"></span>

### 2.4 Texture Flip `flip`

**Texture Flip **The most commonly used means of reversing problems where the texture coordinates are inconsistent with the image data storage direction.

- **Flip X Axis (Helster)**: Reverse texture along the X axis, often used for mirror effects or role-right or right-and-right animations.

- **Y Axis (vertical) Flip**: Reverse texture along the Y axis to correct the upside down of the picture;

> The flip of the texture does not affect the data of the texture itself, but only adjusts the map direction of the coordinates UV.

<span id="25-纹理旋转-rotate"></span>

<span id="25-textture-rotation-rotate"></span>

### 2.5 texture rotation `rotate`

**Texture** is used to change the direction of the texture on the face of the face, in 90° for timewise (left) or counterclockwise (right) adjustments.

- **Left (clockwise)**: Rotate timewise texture 90°.
- **Right (anticlockwise)**: Rotate counterclockwise texture 90°.

> The rotation of the texture does not affect the data of the texture itself, but only adjusts the direction of the coordinates UV during sampling.

:::tip

It is important to note that the setting of texture flips and rotates are not supported for brevaries in 2D atlas.

In IDE, as texture is pre-processed, set texture compliance to see the texture settings in the IDE editing mode immediately.

But when running the preview, the engine was loaded with **texture data for atlas**, not the original single map, so the texture production will not be effective, resulting in **The editor preview does not match the actual run effects**.

It is recommended that the develpper, **Do not view images in autoatlas** set-up flip or rotate the property to avoid a situation that does not match expectations when running.
:::

<span id="26-非2次幂缩放-npot"></span>

### 2.6 Not 2 scale `npot`

Graphical hardware when processing texture,**The ideal size is a second size of two.**, for example, `128×128`、`512×256` Wait. This kind of texture is called **POT（Power Of Two） texture**。

When the size of the texture is not a secondary dimension of 2 (known as **`NPOT`，Non-Power Of Two**. Some `GPU` or old platforms can be treated with reduced performance or sampling abnormalities, so that the engine is usually automatically scale or completed.

In `LayaAir3`, the option "not 2 subscale" can be set, and the control engine is treated in `NPOT` texture:

- **None**: Maintenance of original dimensions (non-two thongs may reduce performance in some environments and in some cases automatically use the **Recent** parameter settings);
- **Nearest**: to move texture scale to the nearest 2 sub-skin dimensions; e. g. 300×500 → 256×512;
- **Large (larger)**: Always up to the nearest 2 sub-skin size (e.g. 300×500 → 512×512]);
- **Smaller (smaller)**: Downward to the nearest 2 sub-skin dimensions (e.g. 300×500 → 256×256).

> In the modern world. `GPU` I don't know.`NPOT` Support is universally achieved, but automatic scale can still enhance performance and compatibility, especially on the moving end or on the moving end `WebGL` Environment.

<span id="27-可读写-readwrite"></span>

### 2.7 Readable and written `readWrite`

The **Readable and written** option determines whether the texture will remain a copy of the accessable CPU after being uploaded by `GPU`.

By default, when texture data is uploaded to the visible memory, pixel data at the CPU end will be released to save memory, and then texture is **Non-reading and writing**.

If **Enable Read-write**, the engine will keep a accessible texture data in its memory to perform the following operations at the time of operation:

- Get pixel colour values (e.g. pick-up, sampling analysis);
- Dynamically modify pixels (e.g. draw brushes, texture blends).

When turned on, the texture memory user will roughly double and reduce loading performance.

The recommendation is only to use the script dynamic reading pixel data or CPU Enables access to a context such as editor mode, debugger tool or special effects generation system.

<span id="28-纹理格式-format"></span>

<span id="28-textture-format-format"></span>

### 2.8 texture format `format`

**Texture Format** means the way the pixel data are stored in `GPU`.

It determines the colour accuracy of each pixel, whether it has a transparent channel, whether it has been compressed, and whether it is visible and rendering.

In `LayaAir3`, support for **RGBA32** (R8G8B8A8), **RGB24** (R8G8B8), **Compress texture format**, these three types. The selection of different texture formats has a direct impact on memory consumption, loading speed and graphic performance.

#### 2.8.1 `RGBA32` / `R8G8B8A8`

- **Description**: Each pixel takes 32 bits (4 bytes) and contains four channels: red, green, blue, and transparent.
- **Characteristics**: Color restoration is accurate, opacity supports completeness, most common standard texture format.
- **Apply scenes**: UI elements, character texture map, special texture with transparent channels, etc.

#### 2.8.2 `RGB24` / `R8G8B8`

- **Description**: 24 bits (3 bytes) per pixel, no transparent access.
- **Characteristics**: Savings are visible, but transparency is not supported.
- **Apply scenes**: Background map, surface, sky box etc. do not need opacity scenes.

<span id="283-压缩纹理格式"></span>

#### 2.8.3 Compressed texture format

- **Description**: Use the `GPU` special compression algorithm (e.g. `ETC`, `ASTC` etc.) to efficiently store pixel data in visible memory.
- **Characteristics**: Significant reduction of memory usage and performance consumption, but may result in a distorted picture.
- **Apply scenes**: a scene where quality requirements are low or sports are not required,`UI` The compressed texture is not usually applicable.

> Compress texture needs to be converted from a tool to a format supported by the corresponding platform at the time you build it. It cannot be changed directly at the time you run it.
> The selection of a suitable format not only affects image quality, but also the overall performance of the game and the loading experience.

For compressed texture, there's a special introduction document, please jump to '[Compress texture format](/ide/uieditor/texturecompress/) Look.

<span id="3精灵纹理的专有属性"></span>

## Proprite texture proprietary

After selecting the standard texture type, there are two exclusive texture settings, namely, Nine Mts, Button Skin State, in addition to the generic texture resource compliance settings.

<span id="31-九宫格-sizegrid"></span>

### 3.1 Nine Mts `sizeGrid`

**Nine Mts SizeGrid** is a layout technology for **Pull out. UI texture**.

By dividing texture into nine areas, you can stretch it out. UI When the size of the control,**Keep four angles constant and only the center and edge are smoothed out.**。

This is often used for buttons, panels, input frames, bubble frames, etc., to fit their dimensions. UI Elements.

The nine-mode parameter format is: upper, right, lower, left, whether to repeat. As shown in Figure 3-1.

![](/zh/3.3/ide/assets-texture-3-1.png) 

(Figure 3-1) 

Normally, the nine-mode grid will be set directly in UI component.

But for buttons, background etc. **Repeated frequently**, if you do not want to set them manually in every component `sizeGrid`,

The option is to set it in uniform on **Texture Resource**.

In this way, all UI elements that quote this texture automatically inherit the Nine-Mode Property to avoid duplication of settings and to improve efficiency and consistency.

<span id="32-按钮皮肤状态--statenum"></span>

### 3.2 Button Skin State `stateNum`

**Button Skin Status** Defines the number and order of textures corresponding to buttons in different interactive situations.

Yes. LayaAir A classic. UI system, the buttons are usually based on a skin texture map with multiple frame states. These states are arranged from top to bottom in a fixed order.`stateNum` is used to specify the number of states contained in the skin of the button.

The skin order of the button state includes:

- **Move Out**: default appearance when the mouse is not on the button;
- **Suspend**: Appearance when the mouse is suspended on the button;
- **Press**: Buttons are pressed for appearance;

When `stateNum = 3` the button texture Map is slated into three segments and automatically changes the texture of the corresponding area according to the button status (exit, suspension, click) when running.

If the button contains only two states (e.g. the moving end does not require a " suspense " state), then `stateNum` can be set to `2`, and the button texture map is cut in two equal parts, showing only the skin appearances of " move out " and " press down ".

When set to `1`, the button will use only a single state texture Map, will not cut skin resources, will not change in interaction, and will apply to static decorative or non-interactive buttons.

**What needs to be noted is that** If the skin state is set in the texture resource property (`stateNum`), the setting will be automatically inherited by the button component. **Button component will no longer show skin state options**.

If you want to configure the skin state separately in the button component, please insert the button skin state of the resource `stateNum` Property set as **"No set"**。

:::tip
It is suggested that an artist resource make a multi-state button skin,**In order of top to bottom**Arrange different state images to ensure consistent skin sizes and seamless bridging of the edges.

If the button state texture Map is made of multiple separate pictures, then the Layaair3-IDE navigation menu → tool → can also be used to make button skins that combine multiple single-state skins into a multi-status button skin. But this tool can only be converted to a multiple-state button skin, often for a small number of button skin conversion needs.
:::

<span id="4其它纹理属性"></span>

## 4. Other texture property

The default texture resource profile is comprehensive and contains the configuration required for lightmap, so this section no longer presents the lightmap configuration parameters separately.

The following will focus on the texture profile in addition to the generic version.

<span id="41-纹理形状-textureshape"></span>

### 4.1 Texture shape `textureShape`

**Texture Shape** Specifies the dimension type of the texture in GPU, the different shapes of which determine the sampling and application of the texture.

In LayaAir3, two types of texture shape settings are provided: **Plane (2D)** and **Cube**. The former is used for most of the mathematical and texture map, and the latter for spatially oriented renderings such as reflective and sky box.

<span id="411-平面纹理2d"></span>

<span id="411-flat-textture-2d"></span>

#### 4.1.1 Flat texture (2D)

**Flat texture** is the most common type of texture used to sample pixel colours on 2D plane.

It applies not only to the 2D game or UI element, but also to the most basic texture form in the 3D rendering. For example, the diffuse map, nomal map, metal scale map, etc. on the model surface.

Even the panorama sky exists in the form of **Flat texture**.

Yes. GPU I don't know.**Flat texture**Shape, in 2D coordinate system `UV（u,v）` Samples are performed. The coordinates are usually in range. `[0,1]` Between.

<span id="412-立方体cube"></span>

#### 4.1.2 Cube

Cube texture for the rendering effect of the Sky Box: material texture and reflective texture Map.

There are two ways to make up **Cube**, one of which is a stereo version of six square images.

The other is a single panoramic image that is automatically converted from IDE to a cube by setting texture shapes to a cube. As shown in figure 4-1.

![](/zh/3.3/ide/assets-texture-4-1.png) 

(Figure 4-1)

:::tip

It is important to note that if the original size of the texture is less than 2, it does not match the requirements of the panorama sky, and even if the setting is applied, it will result in a failure to generate **Cube**. It cannot be used as a cube.
:::

In Layaair3-IDE, when the texture shape is set to a cube, there are also two associated settings: the cube texture Map size `cubemapSize`, the cube texture map data mode `cubemapFileMode`.

<span id="4121-立方体贴图尺寸cubemapsize"></span>

##### 4.1.2.1 Cube size `cubemapSize`

This parameter represents the resolution of the cube texture, which supports the automatic mode with several fixed values (minimum 2, maximum 2048) set-up items with a tumbled value of 2. As shown in figure 4-2.

![](/zh/3.3/ide/assets-texture-4-2.png) 

(Figures 4-2)

option value is the height size of the cube texture, which is twice the width of the height.

For example, select 256, which means a Cube texture with a height size of 256 and a width size of 512.

If the developer chooses the "**Auto** " mode, the system calculates the appropriate size automatically based on the **Not 2 scale (npot)** profile.

For example, the primary resource with a width of 300 x 600:

- **Not 2 scale**value is**None**, the system automatically selects `最近的（nearest）` mode, scale texture is: 256 × 512.
- The value **Not 2 scale** is **Large**, and the scale texture is: 512 × 1024.

<span id="4122-立方体贴图数据模式cubemapfilemode"></span>

##### 4.1.2.2 Cubic texture Map data mode `cubemapFileMode`

This parameter is used to set the texture map of a cube**Pixels data format**, i. e. the depth and composition of the colour channel (red, green, blue, transparent) used for each pixel. Different data patterns affect texture Map**Memory user, rendering accuracy and performance**。

In most cases, the default mode `R8G8B8` already meets the conventional sky box and reflective map needs. If you need a higher precision or a higher depth with transparent channels, you can select a higher depth based on project requirements.

| Options value       | illustrate                                                         |
| ------------ | ------------------------------------------------------------ |
| R8G8B8       | 8-bit accuracy per pixel, 24-bit depth, does not contain Alpha channel. A standard sky box or environment texture map applies. |
| R8G8B8A8     | 8-bit accuracy per pixel, 32-bit depth, containing Alpha Channels. A cube often used with transparent effect texture map. |
| R16G16B16    | 16-bit accuracy per pixel, 48-bit depth, not including Alpha channel. Higher colour layers and transition smoothness, suitable for HDR texture map. |
| R16G16B16A16 | 16-bit accuracy per pixel, 64-bit depth, with Alpha channel. For high-precision environmental reflection or lighting cache. |
| R32G32B32    | 32-bit accuracy per pixel, 96-bit depth, which does not include Alpha Channels. |
| R32G32B32A32 | A 32-bit accuracy per pixel, 128-bit depth, including Alpha Channel. The highest accuracy, used for reflection at the physical level (e.g., PBR , the maximum cost of memory. |

<span id="42-srgb颜色空间srgb"></span>

### 4.2 SRG colour space `sRGB`

<span id="421--srgb-定义"></span>

#### 4.2.1 sRGB Definitions

**sRGB（Standard RGB）** is a standardized **HP and Microsoft co-sponsored in 1996** **RGB (Red green blue) color space**, all referred to as *Standard Red Green Blue*. Aimed at **Different devices (monitors, printers, network images) provide a uniform colour performance baseline**.

It defines a standard Gamma correction curve, which is similar to 2.2 non-linear gamma, to map linear RGB values to non-linear brightness. This map corresponds to the way people perceive brightness, making colours more natural and balanced in different brightness ranges.

Because sRGB The design takes into account the perception properties of the human eye, which are relatively small in colour fields, but covers most common areas. SDR Display, which ensures consistency of colour across devices.

It is important to note that sRGB has limitations: the colour range is limited to cover all visible colours; contrasts are limited to the brightest and darkest differences are smaller; high dynamic range HDR content is not suitable; and there may be color distortions or transition anomalies in online workflows.

<span id="422-什么时候使用-srgb"></span>

#### 4.2.2 When is it to be used sRGB?

If texture is used to store colour information (e. g. diffuse reflection/ general colour texture), the option is ticked sRGB;

For a texture that stores physical or non-coloured data (e.g. nomal map, metal size, roughness, AO etc.), the option sRGB shall not be ticked and linear space shall be maintained to ensure the correctness of physical calculations.

<span id="43-透明通道alphachannel"></span>

### 4.3 Transparent access `alphaChannel`

**Transparency Channel (Alpha Channel)** is the core parameter used to control the transparency and mixing effect of the texture.

It determines the visibility of pixels when rendering, thus achieving effects such as **Semi-transparent material, supermixed, glass, smoke, leaves, UI elemental transparent edge**.

In LayaAir3, the program is used to control whether the current texture contains alpha channel data and to advise render pipeline how to interpret and use the channel.

- If ticking `alphaChannel`, this texture contains alpha channel data, which is retained and processed by the system at the import and coding stages.
- If not ticked, texture is considered **Opaque texture** and even if alpha information is available in the image source file, it is ignored, thus saving visible storage and increasing sampling efficiency.

<span id="44-生成多级纹理generatemipmap"></span>

### 4.4 Generation of multilevel texture `generateMipmap`

<span id="441-什么是多级纹理"></span>

#### 4.4.1 What is a multilevel texture

Multilevel texture (Mipmap) is a set of same-source texture images, which are reduced in scale 1/2. Level 0 is the original texture, and each further level is reduced to half the size of the upper layer. This hierarchy relationship can be reduced until the 1 × 1 pixels.

For example, if the original texture size is 256 x 256 pixels, there are nine levels of texture, 0 being the original size 256, it will generate eight extra levels (1-8) textures of 128 x 128, 64 x 64, 32 x 32, 16 x 16, 8 x 8, 4 x 4, 2 x 2, 1 x 1 pixels. The indicative effect is shown in Figure 4-3:

![](/zh/3.0/ide/assets-cubemap-6.jpg) 

(Figures 4-3) 

In LayaAir3- IDE, these reduction maps will not be generated directly for general texture resources such as PNG, but will be automatically created in memory by GPU at the time of operation.

Common texture size level:

| Original Size    | Total Mipmap level | Mipmap Level Size Decrement Order (from Level 0 to Final Level)             |
| ----------- | -------------- | ----------------------------------------------------------- |
| 2048 × 2048 | 12             | 2048 → 1024 → 512 →256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1 |
| 1024 × 1024 | 11             | 1024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1       |
| 512 × 512   | 10             | 512 → 256 →128 → 64 → 32 → 16 → 8 → 4 → 2 → 1               |
| 256 × 256   | 9              | 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1                    |
| 128 × 128   | 8              | 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1                          |

<span id="442-生成多级纹理-generatemipmap"></span>

####  4.4.2 Generation of multilevel texture `generateMipmap`

In the section on filtering mode 2.3, we have already mentioned that when texture is downsized, using only double-linear filters, it produces a serious mooring, as shown in the diagram 4-4.

![](/zh/3.3/ide/assets-texture-4-4.png) 

(Figures 4-4)

And check to generate multilevel texture `generateMipmap` After that, GPU It automatically creates a series of reduced versions, which are then filtered in a two-linear way, that can effectively eliminate the mooring. The effects are shown in Figure 4-5.

![](/zh/3.3/ide/assets-texture-4-5.png) 

(Figures 4-5)

In addition to repairing visual defects, Mipmap has the following performance advantages:

- **Reduce visible bandwidth readings**: For example, when an object is far away from the camera, theoretically only a small part of the texture is needed. Without Mipmap, GPU, the full high-resolution texture needs to be read. With Mipmap, GPU direct access to the smaller and more compatible distance texture hierarchy is possible, resulting in significant bandwidth savings.
- **Yes. PBR Reproduce Mipmap in rendering**: for example, in physical-based rendering (PBR, renderer can read roughness at different Mipmap levels to simulate**Reflection Fuzzy**. When the surface of an object is very smooth, it reads high resolution Mipmap; when the surface is very rough, it can read lower and more vague Mipmap levels, so that**More realistic simulation of the distant reflection light blurs.**, and saves on the calculation.

Of course, there are costs to multilevel texture: it requires additional presence (about 33% to 50% of the extra texture volume) and, at the time it is generated, costs. Whether or not to enable it needs to be weighed against the needs of the project.

<span id="443-多级纹理过滤-mipmapfilter"></span>

<span id="443-multilevel-textture-filter-mipmapfilter"></span>

#### 4.4.3 Multilevel texture filter `mipmapFilter`

Multilevel texture filter `mipmapFilter` is an additional filter setting for **Compress texture** after the " Generate multilevel texture" is enabled.

Why does normal texture (such as PNG, JPG) not need to set it?

micmap data from normal texture GPU Auto-generated while running, compressed texture (e.g., KTX、ASTC、ETC Yes. GPU **Read its stored data directly**, does not generate a reduction map when running.

Therefore:

- No configuration is required for normal texture: `mipmapFilter`.
- For compressed texture: `mipmapFilter` needs to be enabled and a filter to generate Mipmap at all levels is selected so that complete Mipmap data can be generated at the time you build it.

Filters are used in the same way as filters in the previous text, except for objects.

<span id="444-最大mip层数-maxmiplevels"></span>

#### 4.4.4 Maximum number of MIP layers `maxMipLevels`

As described above, by default, multilevel textures will be scaled down from the original size to the generation of 1 x 1 pixels.

In practice, however, not all MIP layers provide visual benefits.

For many textures, when size is reduced to a certain degree, the continued production of lower resolution levels MIP does not improve image quality, but rather:

- Allow compressed formats to produce visible colours in very small sizes (in particular PVRTC, ETC etc.)
- Increase texture file volume (compress texture only)
- Increase visible occupancy
- Add Build Time

Therefore, unnecessary data could be reduced by limiting the amount of MIP.

The effect of `maxMipLevels` is to control the maximum number of layers of the chain of MIPMAP to reduce the amount of **Compress texture file volume** and **Visible occupancy**.

For example, a texture 64×64 can theoretically generate:

64 → 32 → 16 → 8 ~ 4 ~ 2 ~ 1 (7 floors),

But the smallest 2x2 and 1x1 layers tend to mean little, and may even be PVRTC or ETC There is a marked colour bias when compressed.

At this point, `maxMipLevels` can be set to 5, which means generating:

@Live0 @Live4 (Five Floors)

Name: 64 → 32 → 16 → 8 → 4

This reduces storage and visible storage consumption from the additional MIP layer without compromising the long-range rendering effect.

The only thing that needs to be noted is that this setting is designed only for people. GPU Compress texture (e. g. PVR、KTX、DDS）。

Normal PNG / JPG The source chart format does not contain itself MIPMAP and therefore will not be affected, nor will the settings be effective.

<span id="445-各向异性过滤等级anisolevel"></span>

#### 4.4.5 Levels of filtering to the opposite sex `anisoLevel`

Traditional texture filtering is difficult when the surface of the 3D model is tilted to a distance (e.g. ground, road, wall).

In order to prevent the hyper-detailing of pixels (i.e., the "mortal" phenomenon) from leading to a jump phenomenon, multilevel texture techniques are commonly used in combination with three-linear filters.

The problem is that the three-linear filters assume the same scale in all directions (i.e. **Homosexuality by sex**).

But on the surface of the tilt, this is not the case, and when the surface is tilted, the projection of the texture on the screen tends to be long-coated, and the ratio of scale in horizontal and vertical directions varies greatly.

As a result, three-line filters wrongly use the Mipmap level of **Overambitious**, resulting in a tilted texture of **Nearer** that looks fine. **Far away** tilted texture (e.g. horizon) becomes **It's a blur.** and details are completely lost. As shown in Figure 4-6:

![](/zh/3.3/ide/assets-texture-4-6.png) 

(Figures 4-6)

And... **Filters to heterosexuals** It is the best sampling technique that was created to solve the above problems.

It analyzes the projection shape of the screen based on the angle of view and the angle of the surface line (inclined direction), automatically identifies the long axis (inclined direction) and the short axis (vertical direction) of the screen projection.

For example, the normal Mipmap level continues to be used in **Short Axis (vertical)** (staying clear and avoiding scintillation).

**Long Axis (inclined)** Without increasing ambiguity, proceed in an inclined direction **Additional, stretched texture sampling**. This would effectively reduce the blurring and sawing of distant or tilted surfaces, keeping the ground, walls, roads, etc. sharp from the perspective. As shown in figure 4-7:

![](/zh/3.3/ide/assets-texture-4-7.png) 

(Figures 4-7)

The higher the values used to control the intensity of the "additional sampling" in the direction of tilting, the higher the filter can handle the extreme **Tilt Angle** and the higher the quality of the image, the better the details are kept. But the greater the bandwidth and sampling performance will be consumed.

- **`anisoLevel = 1`**: Turn off all transverse filters, using only basic bilinear or trilineal filters.
- **`anisoLevel > 1`**: Enables the filtering of all opposites, with commonly selected values 2, 4, 8, 16, corresponding to different clarity and performance consumption.

Recommendations:

- Yeah. **Ground texture Map, wall topure map, road** A higher level (e.g. 8~16) can be opened when the tilted texture is displayed.
- Yeah. **Noormal map, volume** When resources are not dependent on perceptive clarity, the use of default value 1.

<span id="45-预乘alpha-premultiplyalpha"></span>

### 4.5 Preload Alpha `premultiplyAlpha`

In transparent texture rendering, the Alpha channel determines not only the opacity of pixels, but also whether colours can be correctly blended with background. When the texture is not used, the edges appear to be distinctly "white edges", "black edges", "light edges", especially in UI, particles, semi-transparent systems.

To solve the problem of mixing errors on the edge of transparency, the Rendering System often uses the **Preloaded Alpha (Premultiplied Alpha)** technology.

<span id="451-什么是预乘-alpha"></span>

#### 4.5.1 What's pre-arrival Alpha?

Normal texture storage colour is: `(R, G, B, A)`.

Preload Alpha will multiply the colour before storage: `(R*A, G*A, B*A, A)`,

This means:

- Transparent area (A=0) → Colours are also pressured to 0 (full transparency, no residual colours)
- Semi-transparent area (A= 0.5) → colours will become half
- Opaque area (A=1) → Colours remain as they are

The immediate benefit of this is: **The transparency edge does not contain the original colour of a "map" or a "white edge" and is more naturally correct when mixed.**

<span id="452-为什么透明纹理会出现白边或黑边"></span>

#### 4.5.2 Why does transparency appear to be white or black?

A lot of transparency. PNG The borderline regions are all with "bleeding" and "bleeding" and "blacking" and "blacking" and "blacking" and "blacking" and "blacking" and "blacking" and "blacking."RGB The edges are filled in bright or white, but Alpha is still close to zero.

When GPU sample transparent texture (especially under a bilinear / three-linear filter), it mixs multiple pixels around it. If the alpha of the border pixels is small but RGB is bright, then these colors are brought into the final result, forming white or bright edges.

**Start pre-arrival after Alpha** In the transparent area RGB has been multiplied close to 0. Even if the GPU multiple sampling mix does not pull the "marginal colour" into the final picture. So the edge becomes clean and natural.

<span id="453-什么时候应用和设置"></span>

#### 4.5.3 When do you apply and set it?

The following scenes **It's highly recommended that the pre-suppliers be opened, Alpha.**:

- UI Icons, buttons, round-angle panels
- Particle system, smoke, light, magic effects
- Decal, transparency cap, leaves, figure hair
- Texture using bilinear, trilineal filters
- Transparent texture using Mipmap (no pre-rotten white side)

In these cases, pre-arrival Alpha can effectively avoid:

- "White, Black"
- Bright border on semi-transparent edges
- Filtered "contamination" when magnified or reduced
- UI Elements are folded with gray or glowing

**When texture is completely opaque** (A=1 or non-transparent), **Shutting down pre-rottens doesn't cause any problems.**. For example:

- Metal, stone, ground
- Non-colour texture for nomal map, metal
- A completely opaque model

These textures do not involve a mix of transparency, and naturally do not require pre-occupancy.

<span id="5设置服务器纹理资源"></span>

<span id="5-setup-server-textture-resources"></span>

## 5. Setup server texture resources

Texture resource in local project