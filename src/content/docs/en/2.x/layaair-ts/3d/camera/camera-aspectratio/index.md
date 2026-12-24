---
title: "The aspect ratio of the camera"
description: "LayaAir 2.x tutorial on The aspect ratio of the camera."
slug: "layaair-ts/3d/camera/camera-aspectratio"
---

##### *version :2.0.1beta   Update:2019-3-19*


We do not usually set the vertical ratio manually, and the vertical ratio is automatically set by calculation during the operation. But in some special cases, you can set it manually when you need to set the vertical ratio manually. If you need to reset the horizontal ratio, you change the vertical ratio automatically, just set it to zero.


```typescript

//Manual set horizontal ratio
camera.aspectRatio = 2;
```



```typescript

//Reset
camera.aspectRatio = 0;
```
