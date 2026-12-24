---
title: "Introduction to Point Light"
description: "LayaAir 2.x tutorial on Introduction to Point Light."
slug: "layaair-as3/3d/light/pointlight"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-30*


PointLight is a source of light that emits light to all sides, also known as full- or spherical light. In reality, point sources such as light bulbs and candles can be sensed to be strong, color and decay in half the diameter.


```javascript

//Create Point Light Source
var pointLight:PointLight = scene.addChild(new PointLight()) as PointLight;
//Set point light source position
pointLight.transform.position = new Vector3(0.4, 0.4, 0.0);
//Sets the range of the point light source
pointLight.range = 6.0;
```


**Range**In order to set the range of point light source, which is equivalent to the irradiation range of point light, the larger the value, the larger the illumination range.

In Figure 1, because the illumination range is not large and the location of the point light source is problematic, the area not illuminated is black.

![](/zh/2.x/layaair-ts/3d-light-pointlight-1-a6628ed3.png)<br> (Figure 1)
