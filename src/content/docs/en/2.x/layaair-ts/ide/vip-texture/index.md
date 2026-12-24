---
title: "Texture compression feature description and usage description"
description: "LayaAir 2.x tutorial on Texture compression feature description and usage description."
slug: "layaair-ts/ide/vip-texture"
---

> *Author：charley    Update：2020-09-29*  

## I. Initial tactile compression

Textures refer to the appearance of the shapes of the body ' s surface, such as the twilight style and nuance. In computer graphics, it is often used to describe two-dimensional graphics that describe the 3D model surface pattern.

The pictures that we see and use on a daily basis, mainly PNG and JPG, although in some cases they are called textures in three-dimensional and two-dimensional situations, they are not texture formats and cannot be read and displayed directly by GPU. Therefore, they are sent to GPU for use after CPU decoding.

Texture format, of course, is the format that GPU can read and display directly. So, on the one hand, avoiding CPU decoding reduces the performance pressure of the operation. On the other hand, reading and rendering directly, and also avoiding the cost of unpluggling the image to memory.

What are the texture formats? On the mobile end, the mainstream texture format of the Android platform is the ETC (Ericsson Textture Commission) and the mainstream texture format of the iOS platform is the PVRTC (PowerVR Textture Commission).

In particular, ETS1 does not support transparent access, and PVRTC supports transparent access, although at ETC2 it was completed with transparent access that ETC1 did not support, but ETC2 needs to be in the OpenGL ES 3.0 (comparable WebGL 2.0) environment, and is not yet fully available, so the LayaAir engine and tools support only the texture of ETC1. In the future, when most of the small game platforms support WebGL 2.0, we will follow up with ETC2. 

## II. Some issues to be noticed with texture compression

While the benefits of texture compression are described above, we are not prepared to be fully aware. It may not be possible to achieve the desired results.

### 2.1. Source-charted width norm

Since the wide pixels required for texture formats vary from system platforms, the texture compressed source map (PNG\JPG) is also designed in accordance with the norm, otherwise it may lead to stretching deformation.

Here, let's take a look at the wrong example.

Figure 1 Left is a wide one.`512*313`, the PVRTC-form image is exported to the right by the texture compression tool provided by the LayaAir engine.

![Figure 1](/zh/3.0/basics/performanceoptimization-vip_texture-1.png) 

(Figure 1)

Clearly, after running, the texture compressed image is stretched out. This is because, under the iOS system, the texture compressed format has to be wide and equal to two. Even if the texture and width of the Android system do not need to be equal, the width must be two.

### #2.2 Difference between LayaairIDE and LayaAir Unity plugins

The texture compression tool in LayaAirIDE is different from the texture compression tool in the LayaAir Unity plugin when it is used.

#### #2.2.1 LayaAir Unity plugin texture compression

In the LayaAir Unity plugin, each option is exported to a complete and independent directory, as shown in figure 2. Each directory contains a complete export resource, but only a texture difference from the information on the relevant path.

![Figure 2](/zh/3.0/basics/performanceoptimization-vip_texture-2.png) 

(Figure 2) 

### `Conventional`

This option for a Conventional in Figure 2 is a conventional way of exporting, and there will be no texture compressed file formats in the corresponding directory, either JPG or JPG, or PNG or PNG. The debugging effect is used to release the web version and the PC browser.

The parameter set for JPG mass is the highest compression ratio when exporting the JPG formatting. If the original map has been processed and does not want to change the quality, set 100.

### `Android`

The Android option is a texture compression for Android platform, which will be converted to JPG and PNG without transparent access`.ktx`. A PNG map with a transparent channel will directly export the original PNG, without texture compression formatting.

### `iOS`

iOS options are texture compressions for iOS platforms, and either JPG or PNG will be converted to`.pvr`PVRTC texture for the suffix.

There are some developers who do not understand the usefulness and effect of iOS quality. There are five volumes, with the values 1-5. The higher the number, the higher the quality of the image, the greater the loss of the image with the lower number. In addition to the impact of the quality of the image, the higher the number, the longer the texture compression.

But what needs to be noted is that no matter which file the quality of the image is selected, the visible occupancy is the same. This quality value is only an effect on the effect and the length of the conversion. So, if lower numbers can be used at the development stage, it is recommended that free time be selected for high-quality values.

### Attention, please

Finally, there is a question to be noted. In the texture compression function of the LayaAir Unity plugin, either Android or iOS options, when the conversion conditions have been met, all conversions are exported, for example, if a texture cannot be designed as a sub-dimension of two, but if not processed, it will also be converted and exported and stretched out. So, if you do not want to be deactivated, the model will not be activated in the setting, so that it will not be exported at the time of export.

### #2.2.2 LayaAirIDE texture compression

In LayaAirIDE, click in turn on the menu ->tools ->> texture image conversion to open the interface shown in figure 3.

![Figure 3](/zh/3.0/basics/performanceoptimization-vip_texture-3.png) 

(Figure 3)

Since the texture compression function in LayaAirIDE is designed for 2D, it drags the texture sheet directly, or clicks to browse, selects a directory to be converted, then selects the platform to be converted, clicks to be determined, and starts conversion.

### `Use the platform`

Unlike the LayaAir Unity plugin, when the Android platform is selected, it will only convert JPG images, and the current tool will not convert even if there is no transparent access to PNG images.

Select the iOS platform, and the JPG and PNG in the directory will be converted as in the plugin.

### `Quality`

Quality options, Android does not need, so as to leave ash optional.

The iOS are the same.`pvrtcfastest\pvrtcfast\pvrtcnormal\pvrtchigh\pvrtcbest`This is the same quality as the 1-5 quality in the LayaAir Unity plugin, which is also associated with the time of conversion, with the highest quality of pvrtctest and the highest time required for texture compression (used when sufficient time is needed, otherwise your patience will be tested). The occupancy is the same.

### Please note:

#### The problem of the 2D atlas

For the 2D atlas, the current version does not have a good texture compatibility, because we do not quite recommend the conversion of the texture compressed format. But, given recent developers ' feedback and the need for the conversion of the Atlas, we have decided to support it from an official version of 2.8.0. If the old version is used, we can contact the Q-group administrator or the business contact of the network, and ask for an upgrade to the function.

While engines and tools decide to support the texture conversion of the Atlas, the following questions remain to be understood:

1. Texture compression is detrimental to compression. If the UI mass is more demanding, it is recommended that the static 2D UI do not convert to the texture compression format.

2. Even if a post-conversion mass loss is accepted, it can only be used by iOS platforms, and the current ETC1 texture compression format does not support the Atlas with transparent channels in Android.

3. Atlas defaults to be generated in a non-synchronous dimension, iOS platform not only needs to be wide, but also squarely equivalent. The Atlas tool is ticked`Limit 2 to the sub-set`The resulting atlas also does not guarantee that it is square, this one is careful of dimensions. If it is necessary to use it, when it is not enough, put it in a patch.

#### Bug on the transparent channel

Since the texture compressed file does not require pre-scaling Alpha in 3D, the 2D texture conversion tool omitted this parameter, resulting in 2D having a transparent channel texture, and lost a transparent channel in iOS. The version before the official version of 2.8.0 also requires contact with the QQ Group Administrator or the official network business contact, and an upgrade patch for the function.

## Three: How's the optimisation going?

Since the texture compressed format does not require CPU decoding, the instantaneous performance pressure resulting from the decoding is eliminated, although if not for a particularly large number of treatments, the process is not continuous and is therefore not obvious.

The more remarkable optimism is still visible. We still give an example.

Or the picture I.D.I.E. had before. We'll change it wide.`512*512`After that,

When there is nothing on the stage, the initial visible occupancy is 2.31M, using a texture compressed format, with an increase of only 170K, with an initial size of 2.48M. The original figure is 1024K, which is 3.31M. As figure 4 shows, the impact of the visible optimality is still significant, a decrease of about 83 per cent.

![Figure 4](/zh/3.0/ide/uieditor-texturecompress-4-1.png) 

(Figure 4)

There are some developers who don't understand the connection between the visible occupancy and the file. I'm telling you here a simple calculation. If it's non-texture compressed pictures, like PNG and JPG, you use graphic pixels directly.`Width * High * 4`It's a visible occupation.

So there are games that, in order to reduce the amount of visible occupancy, make the broad pixels of the picture smaller and then zoom in. But this way, while the amount of visible occupancy is small, the quality loss is also significant. Texture compression, while it also undermines the compression, is smaller than the stretching mode, even if it is of similar quality. So texture compression is a more common way for developers to save them.

So how do you calculate the stocking of the texture compression, besides the information on the statistical panel, there is a simpler statistical scheme. You just have to look directly at the size of the texture compression file, like the texture compression file is 170k, which is 170k, as shown in figure 5.

![Figure 5](/zh/3.0/basics/performanceoptimization-vip_texture-5.png) 

## Examples of use of texture compressions

Texture compression, except when used, distinguishes between resources. For 3D textures, 2D textures, 2D atlases, some developers are not well aware of the use and distinction, and examples are provided here separately.

> This example code is available in TS languages and requires the conversion of the syntax by the other languages.

### 1, 3D texture use

Png or jpg format texture loading for 3D is used`Laya.Texture2D.load()`To load texture resources that need to be used if texture compression formats are to be used`Laya.loader.load()`To load the texture resources.

Example code as follows:

```typescript
//Test Andre Platform
if (Laya.Browser.onAndroid) {
    	//Watch the load.
        Laya.loader.load("res/layabox.ktx", Laya.Handler.create(null, function (tex: Laya.Texture2D) {
                material.albedoTexture = tex;
        }));

} else {
    	//Watch the load.
   		Laya.Texture2D.load("res/layabox.jpg", Laya.Handler.create(null, function (tex: Laya.Texture2D) {
                material.albedoTexture = tex;
        }));
}
```

In addition, there is a need for a transparent mix of materials for iOS platforms that require transparent access`RENDERMODE_TRANSPARENT`。

Example code as follows:

```typescript
//Test iOS platforms
if(Laya.Browser.onIOS){
	Laya.loader.load("res/layabox.pvr", Laya.Handler.create(null, function(tex:Laya.Texture2D) {
		material.albedoTexture = tex;
        //Set Transparency Mix
        material.renderMode = Laya.BlinnPhongMaterial.RENDERMODE_TRANSPARENT;
	}));
} else if (Laya.Browser.onAndroid) {//Test Andre Platform
        Laya.loader.load("res/layabox.ktx", Laya.Handler.create(null, function (tex: Laya.Texture2D) {
                material.albedoTexture = tex;
        }));
}else{
    Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(null, function(tex:Laya.Texture2D) {
   	 material.albedoTexture = tex;
    }));
}
```

### 2, 2D texture use

For 2D textures, preloading of textures is required before they can be used directly.

Example code as follows:

```typescript
let textureFile: string = "";

if (Laya.Browser.onIOS) {
	textureFile = "res/layabox.pvr";
} else if (Laya.Browser.onAndroid) {
	textureFile = "res/layabox.ktx";
} else {
	textureFile = "res/layabox.png";
}
//Preload Texture File
Laya.loader.load([textureFile], Laya.Handler.create(this, () => {
	this.aaa.skin = textureFile;
}));
```

### Use of Atlas 3, 2D

For 2D atlases, preloading of Atlas atlas files is sufficient. Since texture compression conversions automatically add texture compression file information to Atlas at the time of conversion, engines, when loading atatlas, detect whether to include texture compression conversion information and, if so, automatically identify the platform and load the corresponding texture compression format file, without the developers being required to determine the platform in the code.

> Note that pvr texture compressed files after Atlas conversion are kept in the same directory as Atlas atlas

Example code as follows:

```typescript
Laya.loader.load(["res/atlas/comp.atlas"], Laya.Handler.create(this, () => {
	this.aaa.skin = "comp/image.png";
}));
```

By way of example, we can see that the texture compressed code of the atlas is insensitive and exactly the same way that the normal atlas is used.



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
