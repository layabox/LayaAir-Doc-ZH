---
title: "Cyclic pattern of texture"
description: "LayaAir 2.x tutorial on Cyclic pattern of texture."
slug: "layaair-js/3d/texture2d/texture2d-wrapmode"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

The cyclic pattern of texture (repetition or clamping). LayaAir3D support`WARPMODE_CLAMP`Texture edge stretching and`WARPMODE_REPEAT`Texture repeat tiling mode. In LayaAir3D, the default is to use`Repeat`Pattern.

Note that the cube model in the example uses its own rewritten method of creating box mesh.

Effects before setting the loop mode:

![](/zh/2.x/layaair-ts/3d-texture2d-texture2d-wrapmode-1-49703488.png)<br> (Figure 1)


```typescript

//Use WARPMODE_CLAMP in U-direction
texture.wrapModeU = Laya.BaseTexture.WARPMODE_CLAMP;
//Use WARPMODE_REPEAT in V
texture.wrapModeV = Laya.BaseTexture.WARPMODE_REPEAT;
```


After setting up (Figure 2):

![](/zh/2.x/layaair-ts/3d-texture2d-anisotropic-filtering-1-4f0b79e8.png)<br> (Figure 2)
