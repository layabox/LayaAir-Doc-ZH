---
title: "Anisotropic filtering of texture"
description: "LayaAir 2.x tutorial on Anisotropic filtering of texture."
slug: "layaair-as3/3d/texture2d/anisotropic-filtering"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*


The various heterogeneous filters (Anisotropic Filtering) are used to filter and process texture errors when the perspective changes leading to tilting of the surface of the 3D object.

The more efficient this attribute is, the more obvious it is. Also, the highest acceptable values for different GPUs are different. The following two screenshots are from the same perspective, different`anisoLevel`Effect under anisotropy level.

! [] (IMG / 1. PNG) < br > (Figure 2) anisolevel = 0

![](/zh/2.x/layaair-ts/3d-texture2d-anisotropic-filtering-2-199ba071.png) < br > (fig. 2) anisoLevel = 10

Setup code:


```typescript

//Set the level of heterogeneousity
texture.anisoLevel = 10;
```
