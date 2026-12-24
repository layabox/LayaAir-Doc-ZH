---
title: "Layer of Sprite3D"
description: "LayaAir 2.x tutorial on Layer of Sprite3D."
slug: "layaair-js/3d/sprite3d/sprite3d-layer"
draft: true
---

##### *version :2.0.1beta   Update:2019-4-13*

Sprite3D also has Layer mask properties. This property settings can be used in the case of using camera visible mask layer, ray detection and so on. The following excerpted example of Camera Mask layer（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=CameraLayer)):


```typescript

//Add display layer (add a mask for the camera)
this.camera.addLayer(5);
//Setup Mask (of Layers)
layaMonkey_clone1.layer = 2;
layaMonkey_clone2.layer = 3;
layaMonkey_clone3.layer = 4;

......
//Toggle Layer Button Incident Listening
this.changeActionButton.on(Laya.Event.CLICK, this, function():void {
    this.camera.removeAllLayers();
    this.layerIndex ++;
    this.camera.addLayer(this.layerIndex%4 +1);
    this.camera.addLayer(5);
});
```


![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-layer-1-f58684b0.gif) <br> (Fig. 1)
