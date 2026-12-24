---
title: "Sky grid"
description: "LayaAir 2.x tutorial on Sky grid."
slug: "layaair-js/3d/sky/sky-mesh"
draft: true
---

##### *version :2.2.0beta   Update:2019-8-5*

There are two built-in sky box grids in LayaAir3D:`SkyBox`Box grid and`SkyDome`Spherical mesh.

You only need to use the`instance`Property will do.

> Using box grids


```typescript

//Initialize Sky Renderer
var skyRenderer = scene.skyRenderer;
//Create Sky Box Mesh
skyRenderer.mesh = Laya.SkyBox.instance;
```


> Using Spherical Mesh


```typescript

//Initialize Sky Renderer
var skyRenderer = scene.skyRenderer;
//Create Sky Box Mesh
skyRenderer.mesh = Laya.SkyDome.instance;
```


**Be careful!**When using Sky Box`Camera`(camera)`clearFlag`Attribute point should be set to`CLEARFLAG_SKY`;


```typescript

//Set camera clean marking to sky box
camera.clearFlag = Laya.BaseCamera.CLEARFLAG_SKY;
```
