---
title: "纹理的循环模式"
description: "LayaAir 2.x 开发教程，介绍纹理的循环模式。"
slug: "layaair-js/3d/texture2d/texture2d-wrapmode"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

纹理的循环模式（重复或钳制）。LayaAir3D支持`WARPMODE_CLAMP` 纹理的边缘拉伸和`WARPMODE_REPEAT` 纹理重复平铺两种模式。在LayaAir3D中默认是使用 `Repeat` 模式 。

注意示例中的cube模型使用的是自己重写的创建盒子mesh方法。

设置循环模式前的效果图：

![](/zh/2.x/layaair-ts/3d-texture2d-texture2d-wrapmode-1-49703488.png)<br>(图1)

```typescript
//在U方向上使用WARPMODE_CLAMP
texture.wrapModeU = Laya.BaseTexture.WARPMODE_CLAMP;
//在V方向使用WARPMODE_REPEAT
texture.wrapModeV = Laya.BaseTexture.WARPMODE_REPEAT;
```

设置后（图2）:

![](/zh/2.x/layaair-ts/3d-texture2d-anisotropic-filtering-1-4f0b79e8.png)<br>(图2)
