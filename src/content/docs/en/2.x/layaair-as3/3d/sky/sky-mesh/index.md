---
title: "Sky grid"
description: "LayaAir 2.x tutorial on Sky grid."
slug: "layaair-as3/3d/sky/sky-mesh"
draft: true
---

##### *version :2.2.0beta   Update:2019-8-5*


There are two built-in skybox grids in Laya Air3D:`SkyBox`Box grid and`SkyDome`Spherical mesh.

You only need to use the two grid's`instance`Property.

> Using box grids


```typescript

//Initialize Sky Renderer
var skyRenderer:SkyRenderer = scene.skyRenderer;
//Create Sky Box Mesh
skyRenderer.mesh = SkyBox.instance;
```


> Using Spherical Mesh


```typescript

//Initialize Sky Renderer
var skyRenderer:SkyRenderer = scene.skyRenderer;
//Create Sky Box Mesh
skyRenderer.mesh = SkyDome.instance;
```


**Be careful!**When using Sky Box`Camera`(camera)`clearFlag`Attribute point should be set to`CLEARFLAG_SKY`;


```typescript

//Set camera clean marking to sky box
camera.clearFlag = BaseCamera.CLEARFLAG_SKY;
```
