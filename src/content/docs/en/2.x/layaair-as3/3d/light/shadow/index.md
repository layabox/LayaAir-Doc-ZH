---
title: "How to add shadows to lights"
description: "LayaAir 2.x tutorial on How to add shadows to lights."
slug: "layaair-as3/3d/light/shadow"
draft: true
---

##### *version :2.6.1beta   Update:2020-4-30*

The projection is an immediate shadow created by the light irradiation model, which can change with the light angle, light intensity, model position, etc. Projection is one of the most important factors in the 3D world, producing a stronger stereoscopic sense.

Intimacy is very low and cannot be used too much, especially in the game scene, where models are large, and where we do not usually use instantaneous projection, we use static light tabs.

To project the scene, we need to understand the following attributes of the light:

**ShadowMode：**Shadow mode, divided into four models:

			     None: No shadow

			     Hard: Hard shadow, low performance requirements

SoftLow: Low-intensity soft shadow, requiring average performance

SoftHigh: High intensity soft shadow, high performance requirement

**shadowDistance：**The range of the light that creates the shadow is the distance from the camera to the model, and models beyond this range will not generate the shadow and accept the shadow, and the developers can set it according to the size of the scene.

**shadowResolution：**The shadow peg resolution is related to the quality of the shadow, and the higher the value, the higher the quality of the shadow, and the higher the loss of performance. The shadow piping resolution is based on two Ns, default is 2048, which can be set to 512, 1024...., etc.

**shadowCascadesMode：**The larger the number of the shadow cascades, the more the visual cone will be divided by the cone, the more the corresponding shadow patches will be, the better the quality of the shadow.

**shadowTwoCascadeSplits：**The shadow partition ratio of the secondary cascade.

**shadowFourCascadeSplits：**The four-level cascades have a shadow partition ratio of X, Y and Z, which must be larger than Y and more than X.

**shadowDepthBias：**The shadow patch is based on a deep deviation, which can effectively solve the shadow acne ("shadow acne"). But it should be recalled that when the shadow DepthBias is too big, the shadow will be removed from the object, that is, the "Peter Panning" phenomenon.

**shadowNormalBias：**A shadow placard is based on a shift in the French line, shifting the surface of the shadow Caster in the opposite direction in the direction of the line to prevent the appearance of its shadow ("shadow acne"). Large values can better prevent shadow acne, but at the expense of the shadow shapes smaller than the actual object.

**shadowStrength：**The greater the shadow strength, the more visible it is.

**shadowNearPlane：**The shadow looks at the cone's nearer side, and it can be set up for the cone's nearer side.

We can use it in more detail. [View API](/docs/en/2.x/api/LightSprite.html)。

In addition to this, project properties need to be set on the model.

**receiveShadow：**Whether to accept a shadow, the calculated shadow will be shown on the model when the model attribute is True. In the game, we can set the model cast Shadow properties in the landscape and in the walking area of the scene to True.

**castShadow：**Whether a shadow is created, and when the model is True, the light is calculated by the shadow based on the position of the model that produces the shadow, the size of the grid shape, the angle of the light, etc., and then a shadow is created on the model that accepts the shadow. The active game elements such as the role in the scene, the NPC, etc. can open this attribute.

Demo address to display effects here:

Lighting settings:

```typescript
// Use soft shadow.
directionLight.shadowMode = Laya.ShadowMode.SoftLow;
// Set shadow max distance from camera.
directionLight.shadowDistance = 3;
// Set shadow resolution.
directionLight.shadowResolution = 1024;
// Set shadow cascade mode.
directionLight.shadowCascadesMode = Laya.ShadowCascadesMode.NoCascades;
```

Turns on the ground to receive shadows and models to create shadows:

```typescript
// A plane receive shadow.
var grid: Sprite3D = scene.addChild(Loader.getRes("res/threeDimen/staticModel/grid/plane.lh"));
grid.getChildAt(0).meshRenderer.receiveShadow = true;
.......
// A sphere cast/receive shadow.
var sphereSprite: MeshSprite3D = this.addPBRSphere(PrimitiveMesh.createSphere(0.1), new Vector3(0, 0.2, 0.5), scene);
sphereSprite.meshRenderer.castShadow = true;
sphereSprite.meshRenderer.receiveShadow = true;
```

And then look at the effect.

![](/zh/2.x/layaair-ts/3d-light-shadow-1-4a9960fe.png)<br>(Figure 1)
