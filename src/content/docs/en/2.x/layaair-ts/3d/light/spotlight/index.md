---
title: "Introduction to SpotLight"
description: "LayaAir 2.x tutorial on Introduction to SpotLight."
slug: "layaair-ts/3d/light/spotlight"
---

##### *version :2.0.1beta   Update:2019-3-30*


The concentration of light refers to light coming from a particular light source, such as flashlights, stage lamps, etc. The light zone is gradually enlarged by distance, and there is a decline on the edges of the light.


```typescript

//The spotlight.
var spotLight = scene.addChild(new Laya.SpotLight()) as Laya.SpotLight;
//Set the spotlight color
spotLight.color = new Laya.Vector3(1, 1, 0);
//Set the spotlight position
spotLight.transform.position = new Laya.Vector3(0.0, 1.2, 0.0);
//Set the spotlight direction.
var mat = spotLight.transform.worldMatrix;
mat.setForward(new Laya.Vector3(0.15, -1.0, 0.0));
spotLight.transform.worldMatrix = mat;
//Set the spotlight range
spotLight.range = 6.0;
//Set the conical angle of the spotlight
spotLight.spotAngle = 32;
```


**Range**The range of illumination for focusing light is similar to that of point light, except that the focusing light has a direction, while the point light has no direction.

**SpotAngle**For the conical angle of the spotlight, the smaller the value set, the smaller the focusing aperture, and vice versa.

![](/zh/2.x/layaair-ts/3d-light-spotlight-1-60636562.png)<br> (Figure 1)
