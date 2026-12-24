---
title: "3D spot light  SpotLight"
description: "SpotLight (spot light) refers to light emitted from specific light source directions, such as flashlights, stage lamps, etc. Lighting area is increasing according to distance factor, while lighting area edges are also declining."
slug: "ide/component/3dlight/spotlight"
---

> Author : Charley

> For an overview of the type of light, please see [3D Lights and Shadows](/3d/light/), and for a description of the shadow, please see [《3D shadow 》](/ide/component/3dlight/shadow/).

SpotLight (spot light) refers to light emitted from specific light source directions, such as flashlights, stage lamps, etc. Lighting area is increasing according to distance factor, while lighting area edges are also declining.

As shown in Figure 4-1, in a scene, by adjusting the cone angle of the spotlight, the lighting effect of the scene can be adjusted.

<img src="/zh/3.0/3d/light-4-1.webp" style="zoom: 50%;" />

(Animation 4-1)

<span id="一创建聚光灯"></span>

## I. Create spot light

<img src="/zh/3.0/3d/light-4-2.gif" style="zoom:50%;" />

(Animation 4-2)

As shown in figure 4-2, right-click selects Light and clicks SpotLight to create a spot light in the scene under Scene3D or any node.

<span id="二组件属性"></span>

## II. Conponent production

<span id="21-基础属性"></span>

### 2.1 Basic attributes

As shown in Figure 4-3, after creating a SpotLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-4-3.png" alt="image-20221221104220653" style="zoom:50%;" />

(Figures 4-3)

`Color`: spot light color

<img src="/zh/3.0/3d/light-4-4.png" alt="image-20221221114439371" style="zoom: 40%;" />

(Figures 4-4)

`Intensity` Strength of the spot light

`Range`: spot light range, similar to dot light, the difference is that the spotlight has direction and the dot has no direction.

<img src="/zh/3.0/3d/light-4-5.png" alt="image-20221221114439371" style="zoom: 40%;" />

(Figures 4-5)

`Spot Angle` The smaller the value, the smaller the conglomerate, the larger the inverse.

<img src="/zh/3.0/3d/light-4-6.png" alt="image-20221221114439371" style="zoom: 40%;" />

(Figures 4-6)

`Lightmap Bake Type`: Light mode, like point light, supports three modes: Mixed, Realtime, Baker.

<span id="22-烘焙属性"></span>

### 2.2 Baking

As shown in figure 4-7, when Lightmap Baker Type is selected as Bakerd, the parameters for baking follow.

 <img src="/zh/3.0/3d/light-4-7.png" alt="image-20221221104220653" style="zoom:55%;" />

(Figures 4-7)

`Power`: Boiling lighting intensity

`Radius`: baked lighting radius

`Max Bounces`: Maximum number of refractions in baked lighting

`Spot Size`: Size of the spotlight

`Blend`: Mixed ratio, between 0-1

<span id="三代码示例"></span>

## Examples of codes

```typescript
//spot light
let spotlightSprite = new Laya.Sprite3D();
let spotcom = spotlightSprite.addComponent(Laya.SpotLightCom);
this.scene.addChild(spotlightSprite);
//Set spot light color
spotcom.color = new Laya.Color(1, 1, 0, 1);
spotlightSprite.transform.position = new Laya.Vector3(0.0, 1.2, 0.0);
//Set the spot light direction
var mat: Laya.Matrix4x4 = spotlightSprite.transform.worldMatrix;
mat.setForward(new Laya.Vector3(0.15, -1.0, 0.0));
spotlightSprite.transform.worldMatrix = mat;
//Set spot light range
spotcom.range = 1.6;
spotcom.intensity = 8.0;
//Set the spot light cone angle
spotcom.spotAngle = 32;
```

<img src="/zh/3.0/3d/light-4-8.webp" style="zoom:50%;" />

(Animation 4-8)

As shown in the animation in Figure 4-8, set the spotlight to rotate to see the effect.
