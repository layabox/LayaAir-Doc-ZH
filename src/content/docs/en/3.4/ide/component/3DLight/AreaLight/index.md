---
title: "3D area light AreaLight"
description: "AreaLight (area light) can define a regional light by one of two shapes in space: a rectangular or a disc. The area light is launched from the side of the shape. The fired light is spread uniformly in all directions of the surface area of the shape. The intensity of the light is reduced by a rate determined by the square inverse ratio of the area light to the distance of light source (see the law of the square inverse). As this light calculation is a very occupied processor, the area light is not operational..."
slug: "ide/component/3dlight/arealight"
---

> Author : Charley

> For an overview of the type of light, please see [3D Lights and Shadows](/3d/light/).

AreaLight Area lights can be defined by one of two shapes in space: a rectangle or a disk. An area light emits light from one side of the shape. The emitted light spreads evenly in all directions over the surface area of ​​the shape. The intensity of illumination provided by an area light decreases at a rate determined by the inverse square of the distance from the light source (see the inverse square law). Because this lighting calculation is very processor intensive, area lights are not available at runtime and can only be baked into lightmaps.

Because area lights illuminate objects from several different directions at once, shadows tend to be softer and more detailed than other light types. You can use this light source to create a realistic street light or a row of lights close to the player. Small area lights can simulate smaller light sources (such as indoor lighting), but the effect is more realistic than point lights.

As shown in Figure 5-1, in a scene, the lighting effect of the scene can be adjusted by adjusting the size and diffusion of the area light.

<img src="/zh/3.0/3d/light-5-1.gif" style="zoom: 50%;" />

(Animation 5-1)

<span id="一创建区域光"></span>

## I. Creating a regional light

<img src="/zh/3.0/3d/light-5-2.gif" style="zoom:50%;" />

(Animation 5-2)

As shown in the animation 5-2, under Scene3D or any node, right-click the mouse and select Light, then click AreaLight to create an area light in the scene.

<span id="二组件属性"></span>

## II. Conponent production

As shown in Figure 5-3, after creating an AreaLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-5-3.png" alt="image-20221221104220653" style="zoom:50%;" />

(Figures 5-3)

`Color`: Color of the regional light

`Intensity`: The intensity of the regional light

`Shape`: shape of regional light

`rectangle`: Rectangular

`ellipse`: Circle

`Size`: Size of area light, type Vector2, controls width and height (rectectural) or radius (Circulation), respectively.

`Power`: Boiling lighting intensity

`Spread`: Proliferation

`Max Bounces`: Maximum number of rebounds in baking
