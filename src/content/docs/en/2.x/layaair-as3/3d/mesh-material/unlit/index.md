---
title: "Unlit Material Details"
description: "LayaAir 2.x tutorial on Unlit Material Details."
slug: "layaair-as3/3d/mesh-material/unlit"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

**Unlit is not exposed to light**Texture of material. The greatest feature of this material is that it is not affected by light and saves most performance. This material is a direct display of the original texture style.

#### Main attributes and methods

> attribute

`albedoColor:Vector4`Albedo color.

`albedoIntensity:Number`Albedo intensity.

`albedoTexture:BaseTexture`Albedo mapping.

`enableVertexColor:Boolean`Supports vertex color.

`renderMode:int`[write-only] Sets the rendering mode.

`tilingOffset:Vector4`Texture tiling and migration.

#### Create and use materials

In Figure 1, the BlinnPhong material is used on the left and the Unlit material is used on the right. Two one-to-one comparisons can more reflect the characteristics of Unlit. Details can be viewed as follows:（[Deco Address](http://localhost/LayaAir2_Auto/%3Chttps://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Material&name=UnlitMaterialDemo%3E));


```typescript

//Create Unlit material
var material2:UnlitMaterial = new UnlitMaterial();
//Load Textures
Texture2D.load("res/threeDimen/texture/earth.png", Handler.create(this, function(texture:Texture2D):void {
    //Set the albino sticker
    material2.albedoTexture = texture;
}));
earth2.meshRenderer.material = material2;
```


![](/zh/2.x/layaair-ts/3d-mesh-material-unlit-1-15e49915.png)<br> (Figure 1)
