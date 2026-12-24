---
title: "Material overview of LayaAir3D"
description: "LayaAir 1.x documentation for Material overview of LayaAir3D."
slug: "layaair-ts/3d/beginners/materials-overview"
---

### Material Overview

Material is the material texture of objects, such as wood, metal, glass, hair, water, etc., their roughness, gloss, reflection, transparency, color, texture and other material attributes are different.

Most 3D engines have separate material classes for program code control, and material processing is also one of the most important parts of 3D production software. Game developers often have a word, in the 3D game scene production, three points to see the model, seven by the material.

There are many kinds of materials, and there are standard materials, multi-dimensional materials, synthetic materials, double-sided materials, ray tracing materials and so on in 3D production software. In the LayaAir 3D engine, the main support is the standard material StandardMatrial.



### Create standard materials

If the model in the code does not assign material, the texture and texture of the model can not be displayed in the 3D view, only the default is pure white.

In the code from the “ quickStart guide for 3D project” article, we created the standard material, added a texture image to the diffuse map, and assigned it to the model.

```typescript
//Create Standard Materials
var material:Laya.StandardMaterial = new Laya.StandardMaterial();
//Create a two-dimensional recognizance barbature diagram
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
//A material for the box model.
box.meshRender.material = material;
```

Of course, this is just a simple usage, we just use the most important diffuse reflectance map, to achieve better artistic effect, developers need to know the color of the material and mapping properties.



### Material loading

In “LayaAir3D Model”, we introduce the model, which includes two parts: mesh and material. When loading .ls and.lh data, the model will automatically load the corresponding material.

In the latest engine version, the model grid is separated from the material, and the unity export plug-in tool no longer binds the material to the exported.Lm model file. So if the loading .lm format resources, you will need to give the material to display or display only for white mold.

At this point, you can use the exported .lmat material file, load the creation of standard material and assigned to the model, the way similar to the model load.

```typescript
//Astral load material file creation standard material (also preloaded)
var material:Laya.StandardMaterial = Laya.StandardMaterial.load("truck/Assets/Materials/t0200.lmat");
//A material for the box model.
box.meshRender.material = material;
```



### Get material from the loaded model

In the above example, we created the standard material, but in the actual project use, we rarely use code to model the material, but directly in the 3D software production or creation of materials in unity, and then use the tool export LayaAir format after use.

When used, the engine will automatically load the material on the model, and many times, a model will have more than the standard material, automatic way for us to save a lot of development time. But in this case, what if we need to change and change the material? We first need to get the current material on the model.

The LayaAir 3D engine gives us the MeshRender class for mesh renderers and SkinnedMeshRender, the skinned animated grid renderer that provides their instances on the visual model, which we can use to get the material on the model.

Tips: MeshRender in MeshSprite3D model, SkinnedMeshRender in SkinnedMeshSprite3D model.

The material is divided into two types, one is the material of Material, if the material is changed, only their own models show changes; one is to share SharedMaterial material, because the material is relatively independent, multiple models can use the same material, if the acquisition is to share and modify the material itself, the model display will change, the other part of the model used in this material will change. Therefore, developers need to choose according to the situation.



#### Get and modify your own material

```typescript
......
//Loading of exported truck models
this.role3D = Laya.Sprite3D.load("LayaScene_truck/truck.lh");
//Model and material load complete listening and echoing
this.role3D.on(Laya.Event.HIERARCHY_LOADED,this,this.onLoadComplete);
this.scene.addChild(this.role3D);
//Rewind when model and material loads are complete
private onLoadComplete():void{
  //Retrieve body models (see.hh files, two objects in the model, head head and body, all of which are in the same material)
  var meshSprite3D:Laya.MeshSprite3D = this.role3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
  //Get your body from the model.
  var material:Laya.StandardMaterial = meshSprite3D.meshRender.material as Laya.StandardMaterial;
  //Modify the reflection color of the material to make the model red
  material.albedo = new Laya.Vector4(1,0,1,1);
}
```

After compiling and running, as follows, although the body and the front model are used the same material, but only modify the body's own material is red, does not affect the front (Figure 1).

![Picture 1](/zh/2.x/layaair-ts/3d-beginners-materials-overview-1-b271c699.png)<br>（Picture 1）



#### Get and modify shared material

```typescript
//Loading of exported truck models
this.role3D = Laya.Sprite3D.load("LayaScene_truck/truck.lh");
//Model and material load complete listening and echoing
this.role3D.on(Laya.Event.HIERARCHY_LOADED,this,this.onLoadComplete);
this.scene.addChild(this.role3D);
//Rewind when model and material loads are complete
private onLoadComplete():void{
  //Retrieve body models (see.hh files, two objects in the model, head head and body, all of which are in the same material)
  var meshSprite3D:Laya.MeshSprite3D = this.role3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
  //Retrieving shared material from models
  var shareMaterial:Laya.StandardMaterial = meshSprite3D.meshRender.material as Laya.StandardMaterial;
  //Modify the reflection color of the material to make the model red
  shareMaterial.albedo = new Laya.Vector4(1,0,0,1);
}
```
The compiling and running effect is as follows: after modifying the shared material, the material is changed because the front and body models are used (Figure 2).

![Picture 2](/zh/2.x/layaair-ts/3d-beginners-materials-overview-2-f5b421af.png)<br>（Picture 2）



#### Get and modify the list of materials

In 3D production software, there is often a model with multiple materials, which we call multidimensional materials. However, after the tool export data is loaded, the engine will automatically create a model of the material list array materials or sharedMaterials, so when modifying the material, you can use the for cycle or recursive way.

The following code provides methods to obtain and modify material for model or model container sub objects. We directly modify the material for all scene sub objects.

```typescript
......
//Load scenes
this.scene = Laya.Scene.load("LayaScene_loveScene/loveScene.ls");
Laya.stage.addChild(this.scene);
//Scene model and material load complete listening and echoing
this.scene.on(Laya.Event.HIERARCHY_LOADED,this,function():void{
	this.setModelMaterial(this.scene);
});
//Modify model material (scenario or model)
private setModelMaterial(model:any):void{
  //If model grid displays objects
  if(model instanceof Laya.MeshSprite3D){
  //Fetch Model Grid Object
  var meshSprite3D:Laya.MeshSprite3D = model as Laya.MeshSprite3D;
  //Fetch material list arrays
  var materials:Array<any> = meshSprite3D.meshRender.materials;
  //Modify all materials in the grid of the model
  for(var m:number = 0;m < materials.length;m++){
  //Retrieve shared material
  var mat:Laya.StandardMaterial = materials[m] as Laya.StandardMaterial;
  //Modify Material Reflection Colours
  mat.albedo = new Laya.Vector4(0.5,0.5,1,1);
  }
  }
  //If the masked grid shows objects,
  if(model instanceof Laya.SkinnedMeshSprite3D){
  //Get a molybdenum grid to display objects
  var skinnedMeshSprite3D:Laya.SkinnedMeshSprite3D = model as Laya.SkinnedMeshSprite3D;
  //Fetch material list arrays
  var materials1:Array<any> = skinnedMeshSprite3D.skinnedMeshRender.materials;
  //Modify all material in the moly grid
  for(var n:number = 0;n < materials1.length;n++){
  //Retrieve shared material
  var mat1:Laya.StandardMaterial = materials1[n] as Laya.StandardMaterial;
  //Modify Material Reflection Colours
  mat1.albedo = new Laya.Vector4(0.5,0.5,1,1);
  }
  }
  //Recursive method to get sub-objects
  for(var i:number = 0;i < model._childs.length;i++){
  	this.setModelMaterial(model._childs[i]);
  }
}
```

After compiling and running, the effect is as follows (Figure 3), and all the model materials in the scene are added with a layer of blue.

![Picture 3](/zh/2.x/layaair-ts/3d-beginners-materials-overview-3-e85f8ac4.png)<br>（Picture 3）
