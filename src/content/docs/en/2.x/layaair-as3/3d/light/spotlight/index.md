---
title: "Introduction to SpotLight"
description: "LayaAir 2.x tutorial on Introduction to SpotLight."
slug: "layaair-as3/3d/light/spotlight"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-30*

Focusing light refers to light emitted from a specific light source direction, such as flashlight, stage lamp, etc. The illumination area is enlarged gradually according to the distance factor, and the edge of the illumination area is also attenuated.


```typescript

//The spotlight.
var spotLight:SpotLight = scene.addChild(new SpotLight()) as SpotLight;
//Set the spotlight color
spotLight.color = new Vector3(1, 1, 0);
//Set the spotlight position
spotLight.transform.position = new Vector3(0.0, 1.2, 0.0);
//Set the direction of the spotlight
var mat:Matrix4x4 = spotLight.transform.worldMatrix;
mat.setForward(new Vector3(0.15, -1.0, 0.0));
directionLight.transform.worldMatrix=mat;
//Set the spotlight range
spotLight.range = 6.0;
//Set the conical angle of the spotlight
spotLight.spotAngle = 32;
```


**Range**The range of illumination for focusing light is similar to that of point light, except that the focusing light has a direction, while the point light has no direction.

**SpotAngle**For the conical angle of the spotlight, the smaller the value set, the smaller the focusing aperture, and vice versa.

![](/zh/2.x/layaair-ts/3d-light-spotlight-1-60636562.png)<br> (Figure 1)
