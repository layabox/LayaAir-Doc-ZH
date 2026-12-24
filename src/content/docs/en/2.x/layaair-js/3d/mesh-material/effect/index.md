---
title: "Explanation of Effect Material"
description: "LayaAir 2.x tutorial on Explanation of Effect Material."
slug: "layaair-js/3d/mesh-material/effect"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

The effectmaterial special effect material, which produces light effect by mixing mode, is often used to make special effects.

#### Main attributes and methods

> attribute

`color:Vector4`Color.

`renderMode:int`[write-only] Sets the rendering mode.

`texture:BaseTexture`Map.

`tilingOffset:Vector4`Texture tiling and migration.

#### Create and use Effect materials

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Material&name=EffectMaterialDemo)):


```typescript

var earth = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createSphere()));

earth.transform.position = new Laya.Vector3(0, 0, 0);
//Create EffectMaterial Materials
var material = new Laya.EffectMaterial();
//Loading of Earth patches
Laya.Texture2D.load("res/threeDimen/texture/earth.png", Laya.Handler.create(this, function(texture) {
    //Set Texture
    material.texture = texture;
}));
earth.meshRenderer.material = material;
```


![](/zh/2.x/layaair-ts/3d-mesh-material-effect-1-e11fe29c.gif) <br> (Fig. 1)
