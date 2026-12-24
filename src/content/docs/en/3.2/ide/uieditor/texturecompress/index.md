---
title: "Texture compression"
slug: "ide/uieditor/texturecompress"
---

<span id="一概述"></span>

## 1. Overview

Texture refers to the appearance effects such as the pattern and fineness of the surface of an object. In computer graphics, two-dimensional graphics are often used to describe surface patterns of three-dimensional models.

The image formats we see and use daily are mainly PNG and JPG. Although in some cases of three-dimensional and two-dimensional images, these images are also called textures, they are not texture formats and cannot be directly read by the GPU. and display. Therefore, these image files must first be decoded by the CPU into texture format and then transferred to the GPU for use.

The texture format is naturally a format that can be directly read and displayed by the GPU. Therefore, on the one hand, avoiding CPU decoding can reduce the performance pressure caused by calculations. On the other hand, reading and rendering directly can also avoid the overhead of decompressing the image into memory.

<span id="11-纹理压缩的目的"></span>

<span id="11-the-purpose-of-texture-compression"></span>


### 1.1 Purpose of compression

1. Reducing memory, especially mobile end applications, should not be too large, otherwise low end machines can easily collapse.
2- Lower bandwidth, hand-held applications, with a large number of texture Maps transmitted to GPU at the time of rehearsing, which, if not limited, would not only seriously affect the rendering performance, but also cause a very serious heat.

<span id="12-纹理格式种类"></span>

<span id="12-texture-format-types"></span>


### 1.2 Texture Format Type

#### 1.2.1 ASTC

ASTC (Adaptive Scalable Texture Compression) is the world ' s leading new texture compression format. ASTC was developed jointly by ARM and AMD, 2012 public. It is a block-based, disabling compression algorithm. Its compressed fractions range from 4x4 to 12x12 can eventually compress each pixel to below 1bit, and the ASTC format supports RGBA. As an example, it can be seen that each pixel uses 8bits, or 1 byte. One RGBA image of 1024x1024 is therefore a memory size of 1MB, which is taken after compression according to this format. If your texture is the choice to generate mipmap, then the ultimate resource size will have to be multiplied by 1.333, or about 1.333 MB. If the format of ASTC 8x8 is used as the equivalent, the ultimate texture resource size should be 1024 x 1024 x 2 × 1.333333 ÷ 8 ≈ 341K. So if we want to use a smaller compressed format of 10x10 or 12x12, then the selection of both formats basically means abandoning the basic requirements for the quality of the drawings. We therefore recommend using a compressed format of 6x6.

**Suitable machine type:**

iOS: Apple started supporting ATC from the A8 processor, iPhone6 and iPad mini 4 and above, and the display of the ATC format on iOS devices is much better than the PVTC (PVRTC format has two major problems: first, transparency cap displays are vague and false on iOS; second point is that there is a problem with the colour scale for the color-rich maps, especially UI, where the color transition area is usually split into the Alpha channel. Thus, the current option is to use the entire ASTC format as a texture format for iOS under the current circumstances.

Andre: All the equipment supporting OpenGL ES 3.1 and above in Andre, and most of the equipment supporting OpenGL ES 3.0 supports ASTC. Therefore, the texture compression format needs to be tailored to the circumstances in Andre, and generally if the project continues to consider low-end machine models, it needs to withdraw and use the ETC2 format for a second time.

#### 1.2.2 ETC

ETC (Ericsson Texture Communication) was originally developed for mobile devices and is now a standard compression programme for Andre, supported by ETC1 in OpenGL and OpenGL ES.
RGB ETC1 4 bit: 4 bits/pixel, for RGB:6, not supported by Alpha, most of the Andre equipment.
RGB ETC2 4 bit: 4 bits/pixel, 6:1 for RGB. Alpha, ETC2 compatible ETS1 may not be supported. The compression quality may be higher, but it may also be greater for large colour variations, requiring an OpenGL ES 3.0 and OpenGL 4.3 and above.
RGBA ETC2 8bit:8 bits/pixel, for RGBA compressed to 4:1. Full transparency access is supported, version required.

#### 1.2.3 PVR

PVRTC（PowerVR Texture Communication, designed by Imagination for the PowerVR card core, is generally used only for apple equipment for patent reasons and is supported only by iPhone, iPad and some PowerVR Andre machines.

#### 1.2.4 BC1

DXTC (or BC) is a black texture cap compression format introduced by Microsoft for DX, which uses the principle of color palettes for compression. BC1 is the smallest variant and the highest conversion ratio, which can be used when no high accuracy is required and no aa value is required. It stores 64-bit data for 4x4 pixels as a block (block) and does not contain an alpha channel where two 16bits colours are recorded as baseline colours in each block, and then uses two baseline modifiers to depress as four compressed colours within a block.

#### 1.2.5 BC3

BC3 adds alpha-channel support to BC1. Color storage is the same as BC1 and requires 64 bits. Alpha uses a similar strategy: store two base alpha values in the block, then interpolate six additional values to produce an eight-value alpha palette. Each texel stores a 3-bit index into those eight alpha values.

<span id="13-总结"></span>

### 1.3 Summary

AstC is quite good at compression rates, image quality, and variety, and is gradually replacing ETC and PVR. The biggest disadvantage is that compatibility may not be perfect enough and the coding time is longer, but given the current trend of moving end trends, the ability of the GPU to calculate is increasingly difficult to become a bottleneck and there is a strong expectation that it will become a uniform compression format in the future.

I've got some information on the web:

- Desktop: No transparent access to BC1 and no transparent access to BC3 is required.
- André: There is no problem with ETC2; ASTC supports after Android 5.0/OpenGL ES 3.1, most of the types of machines in the market are supported and options are considered.
- iOS: Support for ASTC above iPhone6 (incl.) is available below 6 option PVRTC2.

LayaAir The situation has also been updated by the 3.0 engine and tools, which are fully supportive of the ASTC standards and still support ETC1 and ETC2_RGB. ETC2_RGBA PVR is no longer supported.

So we have **It is recommended that ASTC 6x6 be used as a uniform compressed texture format for Andre and iOS**, and the two platforms just need a compressed texture file, which also saves the project space.



<span id="二ide中使用纹理压缩"></span>

<span id="2-using-texture-compression-in-ide"></span>


## II. Use of texture compression in IDE

<span id="21-图片纹理压缩"></span>

<span id="21-photo-textture-compression"></span>

### 2.1 Photo texture compression

As shown in Figure 2-1, 3.0 LayaAir can directly operate pictures in IDE and convert texture compressions. 

![2-1](/zh/3.0/ide/uieditor-texturecompress-2-1.png)

(Figure 2-1)

Click on the "layabox.png" picture, you can see in the properties panel on the right that the Default option is used by default, and the texture format selected is "Bitmap with transparent channel (32-bit)". Before texture compression, images used this format on all platforms.

Texture is different on the PC and mobile end, as shown in figure 2-2 of the Motion, and if the "texture compression" (BC1 and ASTC_6x6) is selected in the Default option, then PC defaults on `BC1`, Android and IOS defaults on `ASTC_6×6`.

![2-2](/zh/3.0/ide/uieditor-texturecompress-2-2.webp)

(Animation 2-2)

The Default option here only provides a general setting. If developers have needs, they can also set it separately. The following will introduce the PC and mobile versions respectively.

> Sets the texture compressed format, which does not actually produce the corresponding compressed file under the sets directory. That is, it is not available in preview mode. Only after public can compress texture, public method be used for reference documents [《Web publish 》](/released/web/).

<span id="211-桌面端"></span>

#### 2.1.1 Desktop

Use BC1 at the PC end (the BC3 can also be used, but the APC format is not supported by the PC), as set and ticked as shown in Figure 2-3 `PC平台设置`. If other platforms are to be set separately, just check the corresponding options, which will be described later.

![2-3](/zh/3.0/ide/uieditor-texturecompress-2-3.png)

(Figures 2-3)

As shown in the animation 2-4, after setting up, you can use the image as the skin of the Image component, and then build and publish it.

![2-4](/zh/3.0/ide/uieditor-texturecompress-2-4.gif)

(Animation 2-4)

As shown in figure 2-5, there is one in the directory after public `layabox@0.dds` File, this is a picture of BC1 texture compressed format. There is also a.png image generated because, while the PC platform was set to BC1, Android and iOS set up a "bitmap with a transparent channel (32)" when setting the texture compressed format. layabox.png"is a texture format running in Android and iOS.

![2-5](/zh/3.0/ide/uieditor-texturecompress-2-5.png)

(Figures 2-5)

You can find a "fileconfig.json" file in the release directory. This file records some image attribute setting information, including texture compression information. Open the .json file as follows:

```json
{
    "files": {
        "resources": [
            "layabox.png"
        ]
    },
    "config": [
        {
            "sRGB": true,
            "filterMode": 1,
            "mipmap": true,
            "pma": false,
            "files": [
                {
                    "file": "0",
                    "ext": "dds",
                    "format": 3
                },
                {
                    "file": "",
                    "ext": "png",
                    "format": 1
                }
            ],
            "platforms": {
                "0": 0,
                "1": 1,
                "2": 1
            },
            "t": 0,
            "i": 0
        }
    ]
}
```

> Platforms represent the platform used for the picture, 0 means the PC platform, 1 and 2 point to the Android and iOS platforms, respectively.

Web project after running public (can start local server using Anywhere, reference document) [《Web publish 》](/released/web/)), open the DevTools tool in Chrome Brownser after startup. Click on the Network option, as shown in Figure 2-6, using BC1 texture format.`@0` represents running on the PC platform.

![2-6](/zh/3.0/ide/uieditor-texturecompress-2-6.png)

(Figures 2-6)

<span id="212-手机端"></span>

#### 2.1.2 Mobile version

If we want to use ASTC_6x6 for Android and iOS platforms, the setting method is as shown in animation 2-7: 

<img src="/zh/3.0/ide/uieditor-texturecompress-2-7.gif" alt="2-7" style="zoom:67%;" />

(Animation 2-7)

>The ASTC format sets the quality of the texture, sometimes less quality than higher quality.

Select the ASTC_6x6 texture compression format for Android and iOS respectively, and click Apply. Then use the set image as the skin of the Image component, and then build and publish it. By publishing the web platform, as shown in Figure 2-8, look at the published files: 

![2-8](/zh/3.0/ide/uieditor-texturecompress-2-8.png)

(Figures 2-8)

Publish two files "layabox.png" and "layabox@1.ktx". Among them, "layabox@1.ktx" is the texture compression file generated by the above operation. Because ASTC_6x6 is used, only one compressed texture file is generated. If the Android and iOS platforms are configured for different formats, two different files will be generated. There is also a .png image generated at the same time, because when setting the texture compression format, the default setting of the PC platform is "Bitmap with transparent channel (32-bit)", which has not changed.

The "fileconfig.json" file in the release directory records some image attribute setting information, including texture compression information. Open the .json file as follows:

```json
{
    "files": {
        "resources": [
            "layabox.png"
        ]
    },
    "config": [
        {
            "sRGB": true,
            "filterMode": 1,
            "mipmap": true,
            "pma": false,
            "files": [
                {
                    "file": "",
                    "ext": "png",
                    "format": 1
                },
                {
                    "file": "1",
                    "ext": "ktx",
                    "format": 19
                }
            ],
            "platforms": {
                "0": 0,
                "1": 1,
                "2": 1
            },
            "t": 0,
            "i": 0
        }
    ]
}
```

> Platforms represent the platforms used for the picture, 1 and 2 point to Android and iOS platforms, respectively, both using ktx in file information as a texture compressed file.

Run the Web project after public, and then start using Android's phone as an example of the actual operation. Enter the Web project site that started in the Chrhome Brownser on the mobile phone, then connect to the USB data line, open the cell phone's developer mode, and enter it in the PC Chrome Brownser `chrome://inspect/#devices`, and click `inspect`。

> Input `chrome://inspect/#devices` The operation is similar.[Xiaomi Quick Game](/released/minigame/xiaomi/) The debugging method.

After clicking, it will appear as shown below:

![2-9](/zh/3.0/ide/uieditor-texturecompress-2-9.png)

(Figures 2-9)

You can see that "layabox@1.ktx" is being used, where `@1` means running on Android platform.

> Note: **The phone is debuggered with a real machine.**. The cellular mode (e.g. figure 2-10) is not available in the texture compressed format if the real machine is not used, but only in Chrome on the PC platform. Because, although mobile phone mode is used, the LayaAir engine will judge that the platform currently in operation is still win32.  

![2-10](/zh/3.0/ide/uieditor-texturecompress-2-10.png)

(Figure 2-10)



<span id="22-图集纹理压缩"></span>

<span id="21-image-texture-compression"></span>


### 2.2 Atlas texture compression

Not only can images be texture compressed, but the atlases we usually use in 2D development can also use texture compression formats, as shown in Figure 2-11: 

![2-11](/zh/3.0/ide/uieditor-texturecompress-2-11.png)

(Figure 2-11)

> Use auto-generated atlas for reference [《Web publish 》](/released/web/)。

Take the Android platform, for example, in LayaAir IDE, a texture configuration is used for autoatlas settings, and the image is used as the skin of the Image component in the scene. Post-publish can see that atlas can also use the texture compression format, as shown in figure 2-12.`@1.ktx` is the texture compression format of the Android platform. Atlas is an atlas file.png is the default texture format for other platforms.

![2-12](/zh/3.0/ide/uieditor-texturecompress-2-12.png)

(Figure 2-12)

Then use the Android phone to see the running situation. The atlas texture compressed file "@1.ktx" is successfully used, as shown in Figure 2-13: 

![2-13](/zh/3.0/ide/uieditor-texturecompress-2-13.png)

(Figure 2-13)

At this point, the introduction to configuring image texture compression and atlas texture compression in the IDE is complete. Developers can give it a try themselves!



<span id="三代码加载纹理压缩"></span>

## 3. Code loading texture compression

After configuring texture compression through the IDE, the LayaAir engine itself can automatically identify the running platform and use the corresponding compressed texture. This improvement is very convenient for developers. The same is true if the developer wants to use code to load dynamically.

<span id="31-图片纹理压缩的加载"></span>

### 3.1 Loading of image texture compression

Just like normal image loading, just use the path of the image directly in the code. Take adding a skin to the Image component as an example. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {

    onAwake(): void {
        let img = new Laya.Image;
        Laya.stage.addChild(img);
        img.pos(500,100);
        img.skin = "resources/layabox.png"; //Path to a compressed picture
    }

    onStart() {
        Laya.Stat.show(0, 0); //Performance Panel
    }
}
```

> After public, the picture used is the compressed picture.



<span id="32-图集纹理压缩的加载"></span>

### 3.2 Loading of Atlas Texture Compression

For the 2D atlas, just preload the atlas file. When the engine loads the atlas, it will detect whether the texture compression conversion information is included. If it is included, it will automatically identify the platform and load the corresponding texture compression format file. No. Developers need to determine the platform in the code.

Sample code looks like this:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {

    onAwake(): void {
        Laya.loader.load(["resource/AtlasConfig.atlas"], Laya.Handler.create(this, () => {
            let img = new Laya.Image;
            Laya.stage.addChild(img);
            img.pos(500, 100);
            img.skin = "resources/img_bg.png"; //Pictures in atlas
        }));
    }

    onStart() {
        Laya.Stat.show(0, 0);
    }
}
```

Through the sample code, we can see that the texture compression code of the atlas is insensitive and exactly the same as the ordinary atlas.



<span id="四优化效果到底怎么样"></span>

## 4. What is the optimization effect?

Since the texture compression format does not require CPU decoding, the instantaneous performance pressure caused by decoding is gone. However, if there is not a lot of processing, this process is not continuous, so it is not obvious.

The more significant optimization is still in the video memory. Let us still give an example to illustrate.

Using the map Image component brought in from IDE, we changed the width to `512*512`,

When there is nothing displayed on the stage, the initial video memory occupation is 2.31M. Using the texture compression format, only 170K is added, and the final size is 2.48M after adding the initial size. The original image increased by 1024K to 3.31M. As shown in Figure 4-1. Therefore, the effect of video memory optimization is still very obvious, with a reduction of about 83%.

![4-1](/zh/3.0/ide/uieditor-texturecompress-4-1.png)

(Figure 4-1)

> Performance displays the panel introduction document [Performance statistics and optimization](/basics/common/stat/).

There's some developer, and there's a little bit of a relationship between the visible occupancy and the file. I'm telling you here a simple calculation. If it's not a texture compressed picture, like PNG and JPG, it's directly in the photo pixels.`宽*高*4` It's a visible occupation.

Therefore, some games, in order to reduce the usage of video memory, make the width and height pixels of the picture smaller, and then use scaling to enlarge the display. However, in this way, although the memory usage is small, the quality loss is also large. Although texture compression is also lossy compression, it occupies less video memory for the same quality. Even when the quality is similar to the original image, it occupies less memory than stretching. Therefore, texture compression is a commonly used solution by developers to save video memory.

How to calculate the video memory usage of texture compression? In addition to the information on the statistics panel, there is also a relatively simple statistical solution. Just check the size of the texture compressed file directly. For example, if the texture compressed file is 170k, then the video memory occupied is also 170k.

<span id="五各平台纹理压缩支持情况"></span>

## V. TEXTure Support for Platforms

<span id="51-测试设备及版本"></span>

### 5.1 Test equipment and versions

The test usage equipment is as follows:

* IPhone12、IOS 15.7.1
* OPPO R17、ColorOS 7.1、Android 10
* IQOO Z3、OriginOS 3、Android 13
* The test engine version is LayaAir 3.2.1.

<span id="52-各平台支持情况"></span>

### 5.2 Platform support

In the case of the Douyin Mini Game platform, for example:

|  Douyin Mini Game Platform   | ASTC format                                                     | ETC1 format | ETC2 format                                                     | PVR format                                                      | DXT format                                   |
| :-----------------: | ------------------------------------------------------------ | -------- | ------------------------------------------------------------ | ------------------------------------------------------------ | ----------------------------------------- |
| Douyin Mini Game  developer IDE | Unsupported                                                       | Unsupported   | Unsupported                                                       | Unsupported                                                       | RGB_DXT1、RGBA_DXT1、RGBA_DXT3、RGBA_DXT5 |
|   Douyin Mini Game IOS   | RGBA_ASTC4x4、RGBA_ASTC6x6、RGBA_ASTC8x8、RGBA_ASTC10x10、RGBA_ASTC12x12、SRGB8_A8_ASTC4x4、SRGB8_A8_ASTC6x6、SRGB8_A8_ASTC8x8、SRGB8_A8_ASTC10x10、SRGB8_A8_ASTC12x12、 | RGB_ETC1 | COMPRESSED_RGBA8_ETC2_EAC、COMPRESSED_RGB8_ETC2、COMPRESSED_SRGB8_ETC2、COMPRESSED_SRGB8_ALPHA8_ETC2_EAC、COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2、COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 | WEBGL_compressed_texture_pvrtc objects available, but values of the pvr type not available (more than IOS15 is no longer supported) | Unsupported                                    |
| Douyin Mini Game Android | RGBA_ASTC4x4、RGBA_ASTC6x6、RGBA_ASTC8x8、RGBA_ASTC10x10、RGBA_ASTC12x12、SRGB8_A8_ASTC4x4、SRGB8_A8_ASTC6x6、SRGB8_A8_ASTC8x8、SRGB8_A8_ASTC10x10、SRGB8_A8_ASTC12x12、 | RGB_ETC1 | COMPRESSED_RGBA8_ETC2_EAC、COMPRESSED_RGB8_ETC2、COMPRESSED_SRGB8_ETC2、COMPRESSED_SRGB8_ALPHA8_ETC2_EAC、COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2、COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 | Unsupported                                                       | Unsupported                                    |

The test version is:

* Quieter IDE v4.2.1

* IOS endv31.8.0, mini game v3.5.1.1
* Android ends v27.3.0 and v31.6.0, mini game v3.5.1.1
