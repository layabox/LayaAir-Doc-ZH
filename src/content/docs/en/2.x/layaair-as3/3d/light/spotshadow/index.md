---
title: "The spotlight is a real-time shadow."
description: "LayaAir 2.x tutorial on The spotlight is a real-time shadow.."
slug: "layaair-as3/3d/light/spotshadow"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-06*

In the 2.7.0beta LayaAir engine, a real-time shadow of the spotlight is added, and the real-time shadow of the spotlight is used in the same way as the real-time shadow of the parallel light is used.

The following are examples and effects showing only the real-time shadow of the official net spotlight:

```typescript
 receaveRealShadow(scene3d:Scene3D):void
 {
   var childLength:number = scene3d.numChildren;
   for(var i:number = 0;i<childLength;i++)
   {
     var childSprite:Node = scene3d.getChildAt(i);
     if(childSprite instanceof MeshSprite3D)
     {
       //Set the elves to receive the shadows
       childSprite.meshRenderer.receiveShadow = true;
       //Set elves to project shadows.
       childSprite.meshRenderer.castShadow = true;
     }
     else if(childSprite instanceof SpotLight)
     {
       //Set the shadow mode for real-time shadows
       childSprite.shadowMode = ShadowMode.Hard;
       //Set the range where the light creates the shadow
       childSprite.shadowDistance = 3;
       //Set the resolution of the shadow picture
       childSprite.shadowResolution = 512;
       //Set the shaded tabs for depth deviation
       childSprite.shadowDepthBias = 1.0;
     }
   }
 }
```



The real-time shadow effects of the spotlight are shown in the following graphs:

![](/zh/2.x/layaair-ts/3d-light-spotshadow-spotlightshadow-e850d53e.jpg)
