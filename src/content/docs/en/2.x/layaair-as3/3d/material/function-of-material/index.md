---
title: "Introduction of Material Function"
description: "LayaAir 2.x tutorial on Introduction of Material Function."
slug: "layaair-as3/3d/material/function-of-material"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

### 1. Obtaining materials from models

When using the derived model, the engine automatically loads the material on the model, and many times there are multiple standard materials on a model, which saves us a lot of development time. But in this case, what if we need to change and change the material? We first need to get the current material on the model.

The layaair 3D engine provides us with mesh renderer meshrenderer class and skin animation mesh renderer skinnedmeshrenderer, and provides their instances on the visual model, through which we can get the materials on the model.

**Tips**: meshrenderer in meshsprite3d model, skinnedmeshrenderer in skinnedmeshsprite3d model.

###### These two classes are mostly common interfaces inherited from the'parent class'. You can see the'parent class'.**BaseRenderer**API ([API Address](/docs/en/2.x/api/BaseRender.html))

Material acquired can be divided into two types:

Self Material**Material**If the material is modified, only the model is displayed to change.

Shared Material**Shared Material**Because the material is relatively independent, multiple models can use the same material. If you get a shared material and modify it, the display of your model will change, and the parts of other models that use this material will also change.

! [] (img/1.png) < br >! [] (img/2.png) < br >

How to use it, developers need to choose according to specific needs.

Here are the excerpts for demodemo（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Material&name=MaterialDemo))

![](/zh/2.x/layaair-ts/3d-material-function-of-material-3-1ef3d28b.png) < br > (fig. 3)

>Get the material on the model through the mesh renderer


```typescript

//Initialize 3D scenes
var scene:Scene3D = Laya.stage.addChild(Loader.getRes("res/threeDimen/scene/ChangeMaterialDemo/Conventional/scene.ls")) as Scene3D;
//Get the ball-smurder from the scene.
sphere = scene.getChildByName("Sphere") as MeshSprite3D;
//Get the blinnPhong material that the elves carry.
billinMaterial = sphere.meshRenderer.material;
```


> After we get the material, we can modify the material or use it for other models. Here we add the material above to the newly created ball:
>


```typescript

//Code creates a sphere
var sphere2:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(0.5))) as MeshSprite3D;
//Place the created ball at the same point as the exported ball
sphere2.transform.position =  sphere.transform.position;
//Move the created ball horizontally
sphere2.transform.translate(new Vector3(0, 1.3, 0),false);
//The material that will be taken from the exported ball will be passed on to the ball that the code created.
sphere2.meshRenderer.material = billinMaterial;
```


Then you can see the effect, as shown in Figure 4.

![](/zh/2.x/layaair-ts/3d-material-function-of-material-4-0b4e18c4.png)<br> (Figure 4)

### 2. Modify the material on the model

Since we can get the material, we can also change the material.

The same goes for the grid wizard.`meshRenderer`The mesh renderer is modified.


```typescript

......
//Create a new PBRRStandard material
pbrStandardMaterial = new PBRStandardMaterial();
//Get New Texture
pbrTexture = Loader.getRes("res/threeDimen/texture/earth.png") as Texture2D;
//Set up a hyper-reflection tab for PBRRStandard materials
pbrStandardMaterial.albedoTexture = pbrTexture;
//Modify the material to export the ball
sphere.meshRenderer.material = pbrStandardMaterial;
```


![](/zh/2.x/layaair-ts/3d-material-function-of-material-5-fce55e48.png)<br> (Fig. 5)

### 3. Can we accept shadows?

Shadows in front**Lighting chapter**Of**How to add shadows to lights**Section has introduction（[Address](/layaair-as3/3d/light/shadow/)) Only the corresponding properties that need to be set in the material are explained here.

In the renderer class`castShadow`Whether it can produce shadow and`receiveShadow`Whether the shadow can be accepted.

> The following code comes from an example of Shadows


```typescript

//When the lights are set in front, the monkey model and the floor model are obtained and the settings are set separately to create shadows and accept shadows.
//Ground receives shadows.
var grid:Sprite3D = scene.addChild(Loader.getRes("res/threeDimen/staticModel/grid/plane.lh")) as Sprite3D;
//Set the floor to accept the shadow
(grid.getChildAt(0) as MeshSprite3D).meshRenderer.receiveShadow = true;

//Get a static mesh monkey.
var staticLayaMonkey:MeshSprite3D = scene.addChild(new MeshSprite3D(Loader.getRes("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/LayaMonkey-LayaMonkey.lm"))) as MeshSprite3D;

//We're gonna drop the monkey code and...

//Set a static grid monkey to cast a shadow.
staticLayaMonkey.meshRenderer.castShadow = true;

//Get the moly-net monkeys.
var layaMonkey:Sprite3D = scene.addChild(Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh")) as Sprite3D;

//A masked net monkey can create a shadow.
(layaMonkey.getChildAt(0).getChildAt(0) as SkinnedMeshSprite3D).skinnedMeshRenderer.castShadow = true;
```


![](/zh/2.x/layaair-ts/3d-material-function-of-material-6-efd9dca5.png)<br> (fig. 6)

### 4. Material optimization

The engine will merge the objects when loading the scene, which can greatly improve the scene performance. The merging principle is the same material model, so developers try to use the same material when editing the scene model, and the fewer the better. In this way, the most basic conditions for future performance optimization can be achieved. More specifically, it will be explained in the performance optimization section in the future.
