---
title: "The Use of GPU Texture Compression in Texture2D"
description: "LayaAir 2.x tutorial on The Use of GPU Texture Compression in Texture2D."
slug: "layaair-js/3d/texture2d/use-of-texture-compression"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

Texture is already supported in the 2.0 official version. When Unity is exported, the platform corresponding to the platform can be selected in the tool panel.

![](/zh/2.x/layaair-ts/3d-texture2d-use-of-texture-compression-1-e05d0853.png)<br> (Figure 1)

**IOS and Android**Support texture compression function, because Android and IOS texture compression pictures are completely different, so resources must be divided into three parts.

**Conventional**Universal platform, just ordinary JPG and PNG.

Let's look at the list of exported resources:

![](/zh/2.x/layaair-ts/3d-texture2d-use-of-texture-compression-2-5728a994.png)<br> (Figure 2)

After exporting, it is divided into three different folders, and the corresponding resources can be used by three platforms.

Examples of texture compression usage（[Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Texture&name=TextureGPUCompression))

It is used here.`URL.basePath`Method, to set the loading path, and different platforms load different resources to use compressed texture


```javascript

if (Laya.Browser.onAndroid)
    Laya.URL.basePath = "res/threeDimen/scene/LayaScene_TextureGPUCompression/Android/";
else if (Laya.Browser.onIOS)
    Laya.URL.basePath = "res/threeDimen/scene/LayaScene_TextureGPUCompression/IOS/";
else
    Laya.URL.basePath = "res/threeDimen/scene/LayaScene_TextureGPUCompression/Conventional/";

Laya.Scene3D.load("scene.ls", Laya.Handler.create(.......));
```
