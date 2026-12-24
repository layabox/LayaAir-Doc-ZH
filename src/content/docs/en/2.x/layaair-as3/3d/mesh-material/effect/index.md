---
title: "Explanation of Effect Material"
description: "LayaAir 2.x tutorial on Explanation of Effect Material."
slug: "layaair-as3/3d/mesh-material/effect"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

Effect Materail special effect material, which produces light effect by mixing mode, is commonly used for special effect production.

#### Main attributes and methods

> attribute

`color:Vector4`Color.

`renderMode:int`[write-only] Sets the rendering mode.

`texture:BaseTexture`Map.

`tilingOffset:Vector4`Texture tiling and migration.

#### Create and use Effect materials

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Material&name=EffectMaterialDemo)):


```typescript

var earth:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere())) as MeshSprite3D;

earth.transform.position = new Vector3(0, 0, 0);
//Create EffectMaterial Materials
var material:EffectMaterial = new EffectMaterial();
//Loading of Earth patches
Texture2D.load("res/threeDimen/texture/earth.png", Handler.create(this, function(texture:Texture2D):void {
//Set Texture
material.texture = texture;
    
}));
earth.meshRenderer.material = material;
```


![](/zh/2.x/layaair-ts/3d-mesh-material-effect-1-e11fe29c.gif) < br > (fig. 12)
