---
title: "3D shadow"
description: "The shadow is the instant shadow produced when the light shines on the model, which can change with the change of light angle, light intensity, model position, etc. Projection is one of the most important factors in the 3D world, which can produce a stronger three-dimensional sense."
slug: "ide/component/3dlight/shadow"
---

> Author : Charley

> For an overview of the type of light, please see [3D Lights and Shadows](/3d/light/).

The shadow is the instant shadow produced when the light shines on the model, which can change with the change of light angle, light intensity, model position, etc. Projection is one of the most important factors in the 3D world, which can produce a stronger three-dimensional sense.

Real-time shadowing consumes very much performance and cannot be used too much, especially in game scenes where the model volume is large. Generally, we do not use real-time projection, but use static light maps.

<span id="一阴影模式"></span>

## I. Shadow mode

<img src="/zh/3.0/3d/light-6-1.png" style="zoom:60%;" />

(Figure 6-1)

`ShadowMode`: Shaow model, divided into four models:

`None`: no shadow

`Hard`: Hard shadow, low performance requirements

<img src="/zh/3.0/3d/light-6-1-1.png" alt="image-20221221175204586" style="zoom: 50%;" />

(Figure 6-1-1)

`SoftLow`: Low intensity soft shadow, normal performance requirements

<img src="/zh/3.0/3d/light-6-1-2.png" alt="image-20221221175737980" style="zoom:50%;" />

(figures 6-1-2)

`SoftHigh`: High intensity soft shadow, high performance requirements

<img src="/zh/3.0/3d/light-6-1-3.png" alt="image-20221221175849308" style="zoom:50%;" />

(Figure 6-1-3) The best effect

The distinction between hard shadow and soft shadow: hard shadow (hard shadow) means a shadow of darkness and a clear boundary from ideal power light source, which contains only the body's original image (umbra). Soft shadow is a soft border of line, face, or body light source, etc., with a certain amount of overt shadow, which includes the body's own image and half (penumbra).

<span id="二阴影属性"></span>

## II. shadow protocol

When we select a shadow mode, we can see the properties for setting the shadow

<img src="/zh/3.0/3d/light-6-2.png" style="zoom:60%;" />

(figures 6-2)

`shadowStrength`: Shaow strength, the greater the value, the more obvious the shadow.

<img src="/zh/3.0/3d/light-6-2-1.gif" style="zoom:50%;" />

(Animation 6-2-1)

`shadowDistance`: The range of the shadow of light generation is the distance from the camera to the model, and the model beyond this range will not produce the shadow and acceptance shadow, and the developmenter can be set up according to the size of the scene.

<img src="/zh/3.0/3d/light-6-2-2.png" alt="image-20221221201246233" style="zoom:50%;" />

(figures 6-2-2)

`shadowDepthBias`: Shaw texture map is based on a deep deviation, and a deep deviation can be effective in solving the shadow hemorrhoid. `shadowDepthBias` When too big, it will lead to a shadow separation from the object, the "Peter Panning" phenomenon.

`shadowNormalBias`: Shaow texture map is based on a shift in the French line, shifting the surface of the shadow Caster in the opposite direction along the French line in order to prevent its own shadow. Large values can better prevent shadow acne, but at the expense of a shadow shape smaller than the actual object.

`shadowNearPlane`: shadow viewing cone nearer.

`shadowResolution`: Shaow texture Map resolution, the greater the value, the clearer the shadow, the greater the performance consumption. Common values are 512, 1024, 2048, etc.

<span id="三阴影级联模式"></span>

## III. Shadow cascade model

 <img src="/zh/3.0/3d/light-6-3.png" style="zoom:60%;" />

(Figures 6-3)

`shadowCascadesMode`: The greater the number of cascades in shadow, the better the mass of the sub-obsolete cone that divides the cones.

`TwoCascades`: Second cascade shadow split ratio.

<img src="/zh/3.0/3d/light-6-3-1.png" alt="image-20221221201556335" style="zoom:50%;" />

(Figures 6-3-1)

`FourCascades`: The four-level cascade Shaow split, with X, Y and Z divided in descending proportions, Z must be greater than Y and Y must be greater than X.

<img src="/zh/3.0/3d/light-6-3-2.png" alt="image-20221221201744907" style="zoom:50%;" />

(Figures 6-3-2)

<span id="四模型的投影属性"></span>

## Projection of models

In addition to the shadow settings of the light source, the projection properties need to be set on the model: as shown in Figure 6-4

<img src="/zh/3.0/3d/light-6-4.png" style="zoom: 50%;" />

(Figures 6-4)

`receiveShadow`: Accepts the shadow, and when this model is true, the calculated shadow will be shown on the model.

`castShadow`: Whether a shadow is produced, and when this model is true, the light is calculated by a shadow based on the model position where the shadow is produced, the size of the model mesh shape, the angle of the light, etc., and then produces a shadow on the model that accepts the shadow.

As shown in the animation 6-5, it shows the effect of real-time shadows of parallel light.

<img src="/zh/3.0/3d/light-6-5.webp" style="zoom: 33%;" />

(Animation 6-5)

As shown in the animation 6-6, it shows the effect of real-time shadows of spotlights.

<img src="/zh/3.0/3d/light-6-6.webp" style="zoom: 33%;" />

(Animation 6-6)

<span id="五代码示例"></span>

## Examples of codes

```typescript
// Use soft shadow.
dircom.shadowMode = Laya.ShadowMode.SoftLow;
// Set shadow max distance from camera.
dircom.shadowDistance = 50;
// Set shadow resolution.
dircom.shadowResolution = 1024;
// Set shadow cascade mode.
dircom.shadowCascadesMode = Laya.ShadowCascadesMode.NoCascades;
// Set shadow normal bias.
dircom.shadowNormalBias = 1;
```

> Note: Receivable shadow and model creation need to be enabled.
