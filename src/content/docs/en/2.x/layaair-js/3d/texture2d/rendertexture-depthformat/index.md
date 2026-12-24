---
title: "Deep Format of RenderTexture"
description: "LayaAir 2.x tutorial on Deep Format of RenderTexture."
slug: "layaair-js/3d/texture2d/rendertexture-depthformat"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

In computer graphics,**Depth buffer**It is a process of processing image depth coordinates in three-dimensional graphics. This process is usually completed in hardware, it can also be completed in software. It is a solution to the visibility problem.

The depth buffer formats supported in layaair3d are:

`FORMAT_DEPTH_16`

`FORMAT_STENCIL_8`

`FORMAT_DEPTHSTENCIL_16_8`

#### Depth formatting in code


```typescript

......
//Select Rendering Targets as Textures
renderTargetCamera.renderTarget = new Laya.RenderTexture(2048, 2048);
//Set depth format
renderTargetCamera.renderTarget.depthStencilFormat = Laya.BaseTexture.FORMAT_DEPTH_16;
......
```


(Demo address)
