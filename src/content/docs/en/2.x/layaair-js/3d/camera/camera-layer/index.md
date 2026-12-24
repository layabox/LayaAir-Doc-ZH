---
title: "Visual mask Layer"
description: "LayaAir 2.x tutorial on Visual mask Layer."
slug: "layaair-js/3d/camera/camera-layer"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

When we make games, we may want to make certain objects in the scene invisible to achieve the effect of invisibility. At this point we can use it.**Layer layer**This property. We can set the object layer and the camera visual layer to achieve the desired effect.

**Tip**In LayaAir, the camera can see all the layers at the beginning, so it needs to be called before it can be used.**RemoveAll Layers**Method to remove all layers.

Let's take a look at the scene we've set up.

![](/zh/2.x/layaair-ts/3d-camera-camera-layer-1-99a6a9a3.png)<br> (Figure 1)


```javascript

......
//Set Layer
staticLayaMonkey.layer = 1;//The native monkey.
layaMonkey_clone1.layer = 2;
layaMonkey_clone2.layer = 3;
layaMonkey_clone3.layer = 4;
......
//Remove all layers
this.camera.removeAllLayers();
//Add display layer (add a mask for the camera)
this.camera.addLayer(5);
//Show Counts
this.layerIndex = 0
//Add an event to the "Change Layer" button
this.changeActionButton.on(Laya.Event.CLICK, this, function(){
    //Clear All Layers
    this.camera.removeAllLayers();
    //Counted to one.
    this.layerIndex ++;
    //Set Viewable Layer
    this.camera.addLayer(this.layerIndex%4 + 1);
    //Add floor floor floors to the event
    this.camera.addLayer(5);
});
```


The added effect (Figure 2):

![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-layer-1-f58684b0.gif) <br> (Figure 2)

This example address（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=CameraLayer));
