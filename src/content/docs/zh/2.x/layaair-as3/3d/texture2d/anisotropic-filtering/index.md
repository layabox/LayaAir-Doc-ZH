---
title: "纹理的各向异性过滤"
description: "LayaAir 2.x 开发教程，介绍纹理的各向异性过滤。"
slug: "layaair-as3/3d/texture2d/anisotropic-filtering"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

各向异性过滤 （Anisotropic Filtering ）是用来过滤、处理当视角变化导致3D物体表面倾斜时造成的纹理错误。

这个属性越高效果越明显。还有就是不同的gpu可以接受的最高数值是不同的。下面两张截图是同个视角，不同的`anisoLevel`各向异性等级下的效果。

![](/zh/2.x/layaair-ts/3d-texture2d-anisotropic-filtering-1-4f0b79e8.png)<br>(图2) anisoLevel = 0

![](/zh/2.x/layaair-ts/3d-texture2d-anisotropic-filtering-2-199ba071.png)<br>(图2) anisoLevel =10

设置代码：

```typescript
//设置各向异性等级
texture.anisoLevel = 10;
```
