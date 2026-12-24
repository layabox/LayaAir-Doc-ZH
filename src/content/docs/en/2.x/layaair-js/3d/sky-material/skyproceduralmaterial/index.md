---
title: "SkyProcedural Material Material Material Details"
description: "LayaAir 2.x tutorial on SkyProcedural Material Material Material Details."
slug: "layaair-js/3d/sky-material/skyproceduralmaterial"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

SkyProcedural Material programmed sky, this material can achieve atmospheric reflection, simulate sunlight, this material uses vertex shading to render the sky.

#### Main attributes and methods

> attribute

`sunDisk:int`Set the state of the sun.

`sunSize:Number`The size of the sun ranges from 0 to 1.

`sunSizeConvergence:Number`The size of the sun shrinks from 0 to 20.

`atmosphereThickness:Number`The atmospheric thickness ranges from 0 to 5.

`skyTint:Vector4 `Sky color.

`groundTint:Vector4`Ground color.

`exposure:Number`Exposure intensity, ranging from 0 to 8.

#### Create and use materials

The following code is for the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Sky&name=Sky_Procedural)) After setting the Skybox effect, the lighting position is updated to show the effect of sunrise and sunset.`SkyDome.instance`It is a circular sky box grid built in LayaAir3D.


```typescript

//Initialize Sky Renderer
var skyRenderer = scene.skyRenderer;
//Create Sky Box Mesh
skyRenderer.mesh = Laya.SkyDome.instance;
//Use the program skybox
var pro_sky = new Laya.SkyProceduralMaterial();
//Set Sun Size
pro_sky.sunSize = 0.5;
//Set Sun Status to High Quality
pro_sky.sunDisk = Laya.SkyProceduralMaterial.SUN_HIGH_QUALITY;
//Set sky color
pro_sky.skyTint = new Laya.Vector4(1, 1, 1, 1);
//Set ground color
pro_sky.groundTint = new Laya.Vector4(0, 0, 0, 1);

skyRenderer.material = pro_sky;

......
//Set camera clean marking to the sky box (this parameter must be set to CLEAFLAG_SKY, otherwise the sky box cannot be used)
camera.clearFlag = Laya.BaseCamera.CLEARFLAG_SKY;
......
```


![](/zh/2.x/layaair-ts/3d-sky-material-skyproceduralmaterial-1-cfc53114.gif) <br> (Fig. 1)
