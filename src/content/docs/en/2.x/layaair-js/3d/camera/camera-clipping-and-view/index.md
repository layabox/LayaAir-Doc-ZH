---
title: "Cutting and Vision of Camera"
description: "LayaAir 2.x tutorial on Cutting and Vision of Camera."
slug: "layaair-js/3d/camera/camera-clipping-and-view"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

#### Close and far tailoring

The camera can also be tailored to show only the scene models between the distance and the distance, and the other models are not rendered. Its greatest advantage is to improve the performance of the game.

When a camera is created, the camera constructor will be clipped by default to a distance of 0.3 meters and 1000 meters. Developers can set it in constructors or through camera properties.

![](/zh/2.x/layaair-ts/3d-camera-camera-clipping-and-view-1-88c562af.png)<br> (Figure 1)


```typescript

    //Initial tailoring at camera creation (Wrote ratio, close cut, remote cut)
    var camera = new Laya.Camera( 0, 0.1, 100);
    //Close Crop
    camera.nearPlane=0;
    //Remote Crop
    camera.farPlane=100;
```


**Tips**In general, in the game, we will use fog effect and camera cutting at the same time. The fog effect can not be seen beyond the distance. At this time, we can set up long-distance cutting to improve the rendering performance of the game.

#### Camera vision

Camera field of view is similar to focal length. By adjusting the parameters of field of view, we can see the changes of scene range and perspective. It is adjusted by the angle value. The larger the angle, the larger the field of view, the developers can set it according to their own needs.


```typescript

//Set the camera's horizon 90 degrees
camera.fieldOfView = 90;
```
