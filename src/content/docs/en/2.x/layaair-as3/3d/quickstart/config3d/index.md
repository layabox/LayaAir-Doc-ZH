---
title: "Introduction to Config3D"
description: "LayaAir 2.x tutorial on Introduction to Config3D."
slug: "layaair-as3/3d/quickstart/config3d"
draft: true
---

##### *version :2.2.0  Update:2019-8-24*

### Introduction to Config3D

This class is used to create 3D initialization settings

| Property | | Data Type | Default Value|
| -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| isAntialias | Whether to turn on anti-aliasing | Boolean | true|
| isAlpha | Canvas Transparency | Boolean | false|
| premultiplied Alpha | Sets whether the canvas is pre-multiplied | Boolean | true|
|Isstencil | set whether to enable template buffering on canvas | Boolean | true|
| octreeCulling | Open Octree Cutting | Boolean | false|
| octree Initial Size | Octree Initial Size | Number | 64.0|
|Octreeinitialcenter | octree initialization center | vector3 | (0,0,0)|
| octreeMinNodeSize | Octree Minimum Size | Number | 2.0|
| octree Looseness | Octree Looseness | Number | 1.25|
| debug Frustum Culling | Open Cone Cutting Debugging | Boolean | false|

**Attention should be paid to the tailoring and debugging of cones:**

If you turn on octree clipping, a high-level octree node bounding box is drawn with red pixels. If the cone contains all octree nodes, the octree node bounding box and the spiritual bounding box become blue. Pixel lines of octree nodes that are not fully included will calculate a color based on the depth value. The color of the Elvish bounding box is the same as that of the octree node bounding box, but the pixel line of the octree node bounding box is translucent.

![](/zh/2.x/layaair-ts/3d-quickstart-config3d-1-da0cc835.png)<br> (Figure 1) uses octree pruning

If the octree clipping is not turned on, the wizard bounding box will be drawn using green pixel lines.

![](/zh/2.x/layaair-ts/3d-quickstart-config3d-2-a3dcc704.png)<br> (Figure 2) No octree pruning was used.

> Method Detail


 `defaultPhysicsMemory`Physical function initialization memory, unit: M.

Note: Memory must be greater than 16M

**Implementation**

Public function set defaultPhysics Memory (value: int): void

Public function get defaultPhysics Memory (): int



### How to Set Config3D

Firstly, a config3D is created. After setting the required parameters, it is used in Laya3D initialization.


```typescript

//Create aconfig3D
var _config:Config3D = new Config3D();
//Set not to turn on anti-saw teeth
_config.isAntialias = false;
//Set the canvas to be opaque
_config.isAlpha = false;
//Use createdconfig3d
Laya3D.init(0, 0, _config);
```


**Note: Config3D can't be modified once it's set up. It must be set up at the beginning.**
