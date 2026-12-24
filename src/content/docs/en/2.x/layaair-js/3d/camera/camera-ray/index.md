---
title: "How to create a ray from a camera"
description: "LayaAir 2.x tutorial on How to create a ray from a camera."
slug: "layaair-js/3d/camera/camera-ray"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

In the front**Basic Concept of Graphic System**There is a basic tool for explaining radiation. Here we create a ray from the camera using Camera's.**ViewportPoint ToRay**Method. This ray is generated from a point near the cutting surface of the camera and a point far from the cutting surface. The reverse extension of this ray passes through the origin of the ray machine.

![](/zh/2.x/layaair-ts/3d-camera-camera-ray-1-640765fa.png)<br> (Figure 1)


```typescript

//Create a Point
var point = new Laya.Vector2();
//Create a ray
var ray= new Laya.Ray(new Laya.Vector3(0, 0, 0), new Laya.Vector3(0, 0, 0));
//Use the point of the mouse click as the point of origin
point.x = Laya.stage.mouseX;
point.y = Laya.stage.mouseY;
//Calculate a ray generated from screen space
camera.viewportPointToRay(point, ray);
```


In the example ([Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=CameraRay)) In this method, a cube is created at the collision point between the floor and the ray by the ray created from the camera.
