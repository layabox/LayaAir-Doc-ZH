---
title: "Skyboxmaterial material details"
description: "LayaAir 2.x tutorial on Skyboxmaterial material details."
slug: "layaair-ts/3d/sky-material/skyboxmaterial"
---

##### *version :2.1.0beta   Update:2019-5-14*

SkyBox Material Sky Box is a six-sided cube that surrounds the whole scene and looks like the sky.

#### Main attributes and methods

> attribute

`tintColor：Vector4`Color.

`exposure：Number`Exposure intensity.

`textureCube:TextureCube`Sky box texture.

#### Create and use materials

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Sky&name=Sky_SkyBox))`SkyBox.instance`It is a sky box mesh built in layaair3d.


```typescript

//Set camera clean marking to the sky box (this parameter must be set to CLEAFLAG_SKY, otherwise the sky box cannot be used)
camera.clearFlag = Laya.BaseCamera.CLEARFLAG_SKY;
//Sky Box
Laya.BaseMaterial.load("res/threeDimen/skyBox/DawnDusk/SkyBox.lmat", Laya.Handler.create(this, function(mat) {
    //A Sky Renderer to get the camera
    var skyRenderer = camera.skyRenderer;
    //Creates the mesh of the sky box
    skyRenderer.mesh = Laya.SkyBox.instance;
    //Set the sky box material
    skyRenderer.material = mat;
    //Use to record exposure intensity
    var exposureNumber = 0;
    Laya.timer.frameLoop(1, this, function() {
        //Set exposure intensity
        mat.exposure = Math.sin(exposureNumber += 0.01) + 1;
        mat.rotation += 0.01;
    });
}));
```


! [] (IMG / 1. GIF) < br > (Figure 1)
