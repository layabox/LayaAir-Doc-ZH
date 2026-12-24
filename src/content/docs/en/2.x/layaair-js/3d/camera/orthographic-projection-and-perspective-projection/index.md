---
title: "Orthogonal Projection and Perspective Projection of Camera"
description: "LayaAir 2.x tutorial on Orthogonal Projection and Perspective Projection of Camera."
slug: "layaair-js/3d/camera/orthographic-projection-and-perspective-projection"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

When we look at the world, we see the world with "near big, far small" perspective effect. In the 3D engine, in order to better simulate the world seen by the human eye, the default camera has the effect of "perspective projection".

![](/zh/2.x/layaair-ts/3d-beginners-camera-1-c098b66b.png)<br> (Fig. 1) Effect map of default projection

But there are a large number of games, especially the mixed games of 2D and 3D with 45-degree angle of view. The game picture can not bring perspective effect. At this time, we need to set the camera as "orthogonal projection" so that it does not produce near-large-far perspective effect.


```typescript

//Current Projection Properties Settings
camera.orthographicProjection = true;
//Orthographic vertical array distance to control 3D objects' proximity and display size
camera.orthographicVerticalSize = 7;
//Move the camera position.
camera.transform.translate(new Laya.Vector3(0, 26.5, 45));
//Rotate camera angle.
camera.transform.rotate(new Laya.Vector3( -30, 0, 0), true, false);
```


![](/zh/2.x/layaair-ts/3d-beginners-camera-2-d200e882.png) < br > (fig. 2) Orthogonal projection effect map
