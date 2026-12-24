---
title: "Introduction to Direction Light"
description: "LayaAir 2.x tutorial on Introduction to Direction Light."
slug: "layaair-as3/3d/light/directionlight"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-30*

DirectionLight (parallel light) differs greatly from point light in that it has a fixed direction, can be set by radian value, and has no attenuation and illumination range. It can illuminate all models in the whole scene. In the 3D world, it is often used to simulate sunlight in a fixed direction.


```typescript

//Create Direction Light
var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
//Color of the direction light
directionLight.color = new Vector3(1, 1, 1);
//Set parallel light direction
var mat:Matrix4x4 = directionLight.transform.worldMatrix;
mat.setForward(new Vector3(-1.0, -1.0, -1.0));
directionLight.transform.worldMatrix=mat;
```


**SetForward**The direction of parallel light represents the direction of x, y and Z axes respectively. Negative axes are negative axes, positive axes are positive axes. The range of values is -1-0-1. Beginners can set values in this range to observe the change of direction.

![](/zh/2.x/layaair-ts/3d-light-directionlight-1-eb54dbab.png)<br> (Figure 1)
