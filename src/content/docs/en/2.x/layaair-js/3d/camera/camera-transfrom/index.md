---
title: "Camera movement and rotation"
description: "LayaAir 2.x tutorial on Camera movement and rotation."
slug: "layaair-js/3d/camera/camera-transfrom"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

Camera is inherited from Sprite3D, which can also be transformed into 3D. Through its transformation attribute, it can move and rotate in the 3D scene and view from multiple angles, so that the audience or the player can get a more real space experience.

Mobile cameras:


```typescript

//Examples a camera with a vertical ratio of 0 to automatically match. 0.1 nearest range, 100 most distant distance.
var camera = new Laya.Camera(0, 0.1, 100)
//Move the camera, set the camera to move 3 metres towards the z axis. True represents the local coordinates and false is the relative world coordinates.
camera.transform.translate(new Laya.Vector3(0, 0, 3),false);
//Load to scene
scene.addChild(camera);
```


Rotary camera:


```typescript

//Rotate the camera. Local coordinates, radians (false angle).
camera.transform.rotate(new Laya.Vector3(0, 0, 3), true, true);
```
