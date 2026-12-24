---
title: "Overview of LayaAir3D Material"
description: "LayaAir 2.x tutorial on Overview of LayaAir3D Material."
slug: "layaair-js/3d/beginners/materials-overview"
draft: true
---

### Material overview

Material quality is the material quality of an object. For example, wood, metal, glass, hair, water and so on, their roughness, gloss, reflection, transparency, color, texture and other material properties are different.

Most 3D engines have independent material classes for program code control. Material processing is also one of the most important parts of 3D production software. Game art developers often have a saying that in the production of 3D game scenes, three points look at the model, seven points depend on the material.

There are many kinds of materials, including standard materials, multi-dimensional materials, synthetic materials, double-sided materials, ray tracing materials and so on. The standard material PBRStandard Matrial is currently supported in the LayaAir3D engine.



### Creating Standard Materials

If the model in the code is not endowed with material, the texture and texture of the model can not be displayed in the 3D view, only the default is pure white.

In the code for Quick Open 3D Travel, we created a texture image using standard materials, added a texture image to the diffuse reflection map, and assigned it to the model.


```typescript

//Create Materials
var material = new Laya.PBRStandardMaterial();
//Loading of Combine Reflective Tab
Laya.Texture2D.load("../../../../res/threeDimen/texture/earth.png", Laya.Handler.create(null, function(texture){
// 	// Set up a two-dimensional recyclable patch
material.albedoTexture = texture;
// 	// for box models
box.meshRenderer.material = material;
}));
```


Of course, this is only a simple use. We only use the most important diffuse mapping for the time being. In order to achieve a better artistic effect, developers need to understand the light and color of the material and the properties of the mapping.



### Material loading

In the document "Model of LayaAir3D", we introduce that the model includes two parts: model grid and material. When loading. LS and. LH data, the material corresponding to the model will be automatically loaded.

In the latest engine version, the model grid is separated from the material. Unity export plug-in tool no longer binds the material to the exported. LM model file. So if you load. LM format resources, you need to re-endow them with material to display them completely, otherwise they will only be displayed in white mode.

At this time, you can use the. lmat material file generated after export to load and create standard material and assign it to the model in a way similar to model loading.


```typescript

//Astral load material file creation standard material (also preloaded)
box .meshRenderer.material = Laya.BlinnPhongMaterial.load("truck/Assets/Materials/t0200.lmat");
```




### Getting material from the loaded model

In the above example, we created the standard material, but in the actual project application, we seldom use code to give material to the model, but directly create material in the 3D software or unit, and then export the LayaAir format through the tool and use it.

When used, the engine will automatically load materials on the model, and many times there will be more than one standard material on a model. The automatic way saves us a lot of development time. But in this case, what if we need to change and change the material? We first need to get the current material on the model.

LayaAir3D engine provides us with mesh renderer MeshRenderer class and skinned animation mesh renderer Skinned MeshRenderer class, and provides examples of them on visual models through which we can obtain the material on the model.

Tips: Mesh Sprite 3D model is Mesh Renderer, Skinned Mesh Sprite 3D model is Skinned Mesh Renderer.

There are two types of materials to be obtained, one is Material of its own material, if its own material is modified, only its model display changes; the other is PBRSharedMaterial of shared material, because the material is relatively independent, multiple models can use the same material, if it is acquired and modified, its model display will change, and other models will use this material. The material will also change. Therefore, developers need to choose according to the situation.



### Obtain and modify material


```typescript

......
//Loading of exported truck models
Laya.Sprite3D.load("LayaScene_test_Light/test_Light.lh",Laya.Handler.create(this,function(sprite){
  var hero = scene.addChild(sprite);
  //Get the body model. lt's the same body in two objects, head and body.
  var materials = hero.getChildAt(1).getChildAt(0) ;
  //Get your body from the model.
  var material = materials.meshRenderer.material;
  //Modify the reflection color of the material to make the model red
  material.albedoColor = new Laya.Vector4(1,0,0,1)
}));
```


Compiled and run as follows, although the body and the front model are all made of the same material, only the body's own material is modified to be red, without affecting the front (Fig. 1).

![1](/zh/2.x/layaair-ts/3d-beginners-materials-overview-1-b271c699.png)(Fig. 1) </br>



### Get and modify shared materials


```typescript

Laya.Sprite3D.load("LayaScene_test_Light/test_Light.lh",Laya.Handler.create(this,function(sprite){
  var hero = scene.addChild(sprite);
  //Get the body model. lt's the same body in two objects, head and body.
  var materials = hero.getChildAt(1).getChildAt(0) ;
  //Retrieve shared material from models
  var material = meshSprite3D.meshRenderer.sharedMaterial;
  //Modify the reflection color of the material to make the model red
  material.albedoColor = new Laya.Vector4(1,0,0,1); 
 }));
```


The effect of compiling and running is as follows. After modifying the shared material, because the material is used in both the front and body models, their material is changed (Figure 2).

![2](/zh/2.x/layaair-ts/3d-beginners-materials-overview-2-f5b421af.png)(Fig. 2) </br>



### Get and modify the Material List

In 3D production software, there is often a model with multiple materials, which we call multi-dimensional materials. However, after loading the data exported by the tool, the engine will automatically create the material list array or sharedMaterials of the model, so when modifying the material, it can be done in a for loop or recursive way.

The following code provides a way to get and modify the material for the model or model container subobjects. We directly modify the material for all scene subobjects.


```typescript

......
//Load scenes
 Laya.Sprite3D.load("LayaScene_01/loveScene.ls",Laya.Handler.create(this,function(scene){
   var model = scene.addChild(scene);
  	setModelMaterial(model)
 }));
//Modify model material (scenario or model)
function setModelMaterial(model){
  //If model grid displays objects
  if(model instanceof Laya.MeshSprite3D){
      //Fetch Model Grid Object
      var meshSprite3D = model;
      //Modify all materials in the grid of the model
      for(var m = 0;m < materials.meshRenderer.sharedMaterials.length;m++){
        //Retrieve shared material
        var mat =  materials.meshRenderer.sharedMaterials[m];
        //Modify Material Reflection Colours
        material.albedoColor = new Laya.Vector4(0.5,0.5,1,1);
      }
  }
  //If the masked grid shows objects,
  if(model instanceof Laya.SkinnedMeshSprite3D){
    //Get a molybdenum grid to display objects
    var skinnedMeshSprite3D = model;
    //Fetch material list arrays
    var materials1 = skinnedMeshSprite3D.skinnedMeshRenderer.materials;
    //Modify all material in the moly grid
    for(var n = 0;n < materials1.length;n++){
      //Retrieve shared material
      var mat1 = materials1[n];
      //Modify Material Reflection Colours
      mat1.albedoColor = new Laya.Vector4(0.5,0.5,1,1);
    }
  }
  //Recursive method to get sub-objects
  for(var i = 0;i < model._childs.length;i++){
    setModelMaterial(model._childs[i]);
  }
}
```


After compiling and running, the effect is as follows (Figure 3). All the model materials in the scene are added a layer of blue.

![3](/zh/2.x/layaair-ts/3d-beginners-materials-overview-3-e85f8ac4.png)(Fig. 3) </br>
