---
title: "3D point light  PointLight"
description: "PointLight (point light source) is a light source that emits light in all directions, also known as omnidirectional light or spherical light. In reality, point light sources such as light bulbs and candles can feel that point light sources have intensity, color, and attenuation radius attributes."
slug: "ide/component/3dlight/pointlight"
---

> Author : Charley

> For an overview of the type of light, please see [3D Lights and Shadows](/3d/light/), and for a description of the shadow, please see [《3D shadow 》](/ide/component/3dlight/shadow/).

PointLight (point light source) is a light source that emits light in all directions, also known as omnidirectional light or spherical light. In reality, point light sources such as light bulbs and candles can feel that point light sources have intensity, color, and attenuation radius attributes.

As shown in Figure 2-1, in a building surrounded by walls, the point light source created in it can set the light source effect by setting the intensity, color, and radius.

<img src="/zh/3.0/3d/light-2-1.png" alt="image-20221221102723221" style="zoom: 50%;" />

(Figure 2-1)

<span id="一创建点光源"></span>

## i. Create point light

<img src="/zh/3.0/3d/light-2-2.webp" style="zoom:50%;" />

(Animation 2-2)

As shown in the animation 2-2, under Scene3D or any node, right-click the mouse and select Light, then click PointLight to create a point light source in the scene.

<span id="二组件属性"></span>

## II. Conponent production

<span id="21-基础属性"></span>

### 2.1 Basic attributes

As shown in Figure 2-3, after creating a PointLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-2-3.png" alt="image-20221221104220653" style="zoom:55%;" />

(Figures 2-3)

`Color`: point light color

<img src="/zh/3.0/3d/light-2-4.png" alt="image-20221221114439371" style="zoom: 40%;" />

(Figures 2-4)

`Intensity`: Point light strength

<img src="/zh/3.0/3d/light-2-5.png" alt="image-20221221114555840" style="zoom:40%;" />

(Figures 2-5)

`Range`: Set the point light range equal to the point light range. The greater the value, the larger the lighting range.

<img src="/zh/3.0/3d/light-2-6.png" alt="image-20221221114650095" style="zoom:42%;" />

(Figures 2-6)

`Lightmap Bake Type`: light mode

`Mixed`: Mixed light source, combining light time and light timing. You can combine the dynamic shadow with the same light light light from the same lightlight source. You can change the mix light during running. This will update the light time lighting of light time, but it will not update the drying.

`Realtime`: In real time light source, Layair performs a lighting calculation for real time while running. You can change the real time light source during running to create effects such as flash bulbs or torches passing through the dark room.

`Baked`: Bread light source, LayaAir performs calculations for bakel light source and saves the results as lighting data on disk. At running, LayaAir will load drying lighting data to light the scene, reducing the cost of coloring and the cost of rendering shadow while running.

<span id="22-烘焙属性"></span>

### 2.2 Baking

As shown in figure 2-7, when Lightmap Baker Type is selected as Baker, the parameters associated with baking follow.

 <img src="/zh/3.0/3d/light-2-7.png" alt="image-20221221104220653" style="zoom:55%;" />

(Figures 2-7)

`Power`: Boiling lighting intensity

`Radius`: baked lighting radius

`Max Bounces`: Maximum number of refractions in baked lighting

<img src="/zh/3.0/3d/light-2-8.png" alt="image-20221221115124169" style="zoom:50%;" />

(Figures 2-8)

Figure 2-8 shows the baked effect of adding multiple point light sources to an architectural scene.

<span id="三代码示例"></span>

## Examples of codes

```typescript
//Create Point light
let pointLight = new Laya.Sprite3D();
let pointCom = pointLight.addComponent(Laya.PointLightCom);
this.scene.addChild(pointLight);
//Point light color
pointCom.color = new Laya.Color(1.0, 0.5, 0.0, 1);
//Sets the range of point light
pointCom.range = 3.0;
pointLight.transform.position = new Laya.Vector3(0.0, 1, 0.0);
```
