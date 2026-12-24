---
title: "Create material"
description: "LayaAir 2.x tutorial on Create material."
slug: "layaair-js/3d/material/create-the-material"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

If the model in the code is not endowed with material, the texture and texture of the model can not be displayed in the 3D view, only the default is pure white.

In the code for Quick Open 3D Travel, we created a texture image using standard materials, added a texture image to the diffuse reflection map, and assigned it to the model.


```typescript

//Add Custom Model
var box = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(1, 1, 1)));
box.transform.rotate(new Laya.Vector3(0, 45, 0), false, false);

//Create Materials
var material = new Laya.BlinnPhongMaterial();
Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(null, function(tex){
  	//Add value after texture load is completed
	material.albedoTexture = tex;
}));
//Custom model to attribute material content
box.meshRenderer.material = material;
```


![](/zh/2.x/layaair-ts/3d-material-create-the-material-1-5000e259.png)<br> (Figure 1)

Of course, this is only a simple use. We only use the most important diffuse mapping for the time being. In order to achieve a better artistic effect, developers need to understand the light and color of the material and the properties of the mapping.
