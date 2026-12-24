---
title: "Visual mask Layer"
description: "LayaAir 2.x tutorial on Visual mask Layer."
slug: "layaair-as3/3d/camera/camera-layer"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

When we make games, we may want to make some objects in the scene invisible to achieve the effect of "stealth". And then we can use it.**Layer layer**This property. We can set the layer of the object and the visual layer of the camera to achieve the desired effect.

**Tip**In LayaAir, the camera can see all the layers at the beginning, so it needs to be called before it can be used.**RemoveAll Layers**Method to remove all layers.

Let's take a look at the scene we've set up.

![](/zh/2.x/layaair-ts/3d-camera-camera-layer-1-99a6a9a3.png)<br> (Figure 1)


```typescript

......
//Set Layer
staticLayaMonkey.layer = 1;//The native monkey.
layaMonkey_clone1.layer = 2;
layaMonkey_clone2.layer = 3;
layaMonkey_clone3.layer = 4;
......
//Remove all layers
camera.removeAllLayers();
//Add display layer (add a mask for the camera)
camera.addLayer(5);
//Show Counts
layerIndex = 0
//Add an event to the "Change Layer" button
changeActionButton.on(Event.CLICK, this, function():void {
    //Clear All Layers
    camera.removeAllLayers();
    //Counted to one.
    layerIndex ++;
    //Set Viewable Layer
    camera.addLayer(layerIndex%4 + 1);
    //Add floor floor floors to the event
    camera.addLayer(5);
});
```


The added effect (Figure 2):

! [] (IMG / 2. GIF) < br > (Figure 2)

This example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=CameraLayer));
