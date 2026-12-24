---
title: "3D directional light  DirectionLight"
description: "Direction Light (directional light / light) is much different from dotlight, which has a fixed direction, can be set by radians and has no decaying and lighting scope, and will light up all models of the whole landscape. Sunlights, which are often used to simulate fixed directions in the 3D world, are often used."
slug: "ide/component/3dlight/directionlight"
---

> Author : Charley

> For an overview of the type of light, please see [3D Lights and Shadows](/3d/light/), and for a description of the shadow, please see [《3D shadow 》](/ide/component/3dlight/shadow/).

Direction Light (directional light / light) is much different from dotlight, which has a fixed direction, can be set by radians and has no decaying and lighting scope, and will light up all models of the whole landscape. Sunlights, which are often used to simulate fixed directions in the 3D world, are often used.

When a 3D scene is created, DirectactionLight is by default self-carried.

As shown in Figure 3-1, in a scene, by adjusting the angle of parallel light, the lighting effect of the scene can be adjusted.

<img src="/zh/3.0/3d/light-3-1.gif" style="zoom: 50%;" />

(Animation 3-1)

<span id="一创建方向光"></span>

## i. Create direct light

<img src="/zh/3.0/3d/light-3-2.gif" style="zoom:50%;" />

(Animation 3-2)

As shown in figure 3-2, right-click selects Light and clicks Directlight to create a directlight in the scene under Scene3D or any node.

<span id="二组件属性"></span>

## II. Conponent production

<span id="21-基础属性"></span>

### 2.1 Basic attributes

As shown in Figure 3-3, after creating a DirectionLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-3-3.png" alt="image-20221221104220653" style="zoom:50%;" />

(Figures 3-3)

`Color`: color of direct light

<img src="/zh/3.0/3d/light-3-4.png" alt="image-20221221114439371" style="zoom: 40%;" />

(Figures 3-4)

`Intensity`: intensity of directlight

<img src="/zh/3.0/3d/light-3-5.png" alt="image-20221221114555840" style="zoom:40%;" />

(Figures 3-5)

`Lightmap Bake Type`: Light mode, like point light, supports three modes: Mixed, Realtime, Baker.

`Shadow Mode`: Shaow model, for details [《3D shadow 》](/ide/component/3dlight/shadow/).

`Shadow Cascades Mode`: Shaow's cascade mode

<img src="/zh/3.0/3d/light-3-6.gif" style="zoom:50%;" />

(Animation 3-6)

The effect of the shadow mode can be turned on, as shown in figure 3-6, and the angle of the direct light can be adjusted to see the shadow as it changes.

<span id="22-烘焙属性"></span>

### 2.2 Baking

When Lightmap Baker Type is selected as Baker, as shown in Figure 3-7, the parameters for baking follow.

 <img src="/zh/3.0/3d/light-3-7.png" alt="image-20221221104220653" style="zoom:55%;" />

(Figures 3-7)

`Power`: Boiling lighting intensity

`Radius`: baked lighting angle

`Max Bounces`: Maximum number of refractions in baked lighting

<span id="三代码示例"></span>

## Examples of codes

```typescript
//Create Directional light
let directlightSprite = new Laya.Sprite3D();
let dircom = directlightSprite.addComponent(Laya.DirectionLightCom);
this.scene.addChild(directlightSprite);
//Color of directactional light
dircom.color.setValue(1.0, 0.5, 0.0, 1);
//Sets the direction of the directactional light
var mat: Laya.Matrix4x4 = directlightSprite.transform.worldMatrix;
mat.setForward(new Laya.Vector3(-1.0, -1.0, -1.0));
directlightSprite.transform.worldMatrix = mat;
```

 **setForward** The direction of the direct action light represents the direction of the x, y, z axis, respectively, negative, positive, positive, range -1 ~0 ~ 1, above range -1 or 1, within which the beginners can set a value to observe the change of direction.

<img src="/zh/3.0/3d/light-3-8.webp" style="zoom:50%;" />

(Animation 3-8)

As shown in the animated picture 3-8, set the parallel light rotation to see the effect.
