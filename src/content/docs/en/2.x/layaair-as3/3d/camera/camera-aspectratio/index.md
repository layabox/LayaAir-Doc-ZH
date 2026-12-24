---
title: "The aspect ratio of the camera"
description: "LayaAir 2.x tutorial on The aspect ratio of the camera."
slug: "layaair-as3/3d/camera/camera-aspectratio"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

In general, we do not manually set the aspect ratio of the screen, but automatically set the aspect ratio by calculating during operation. However, in some special cases, when it is necessary to set the aspect ratio manually, you can set it manually by yourself. If you need to reset the aspect ratio, change back to automatically change the aspect ratio, just set this value to 0.


```typescript

//Manual set horizontal ratio
camera.aspectRatio = 2;
```



```typescript

//Reset
camera.aspectRatio = 0;
```
