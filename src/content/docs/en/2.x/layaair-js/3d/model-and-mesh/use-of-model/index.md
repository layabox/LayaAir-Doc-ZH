---
title: "Introduction to the Functions of the Model"
description: "LayaAir 2.x tutorial on Introduction to the Functions of the Model."
slug: "layaair-js/3d/model-and-mesh/use-of-model"
draft: true
---

##### *version :2.0.2beta   Update:2019-4-26*

In some cases, 3D models are composed of multiple sub-model objects, such as scene model. ls, which are basically composed of multiple object models and materials. The outer layer is a Sprite 3D container, while the inner part is the real model Mesh Sprite 3D or Skinned Mesh Sprite 3D. There may also be multiple levels of nesting.

#### Getting Subobject Model Grid

When writing game logic, some models need to be modified, either to switch and delete models, or to add components to models, or to obtain animation components on models and modify the material of models. All of these need to get sub-objects from the loaded model, which we can use.**GetChildAt (), getChildByName ()**Method to get sub-objects, which is the same as the method of getting sub-objects by the 2D engine.

Let's load the. LS file of a scene and get its sub objects. Before obtaining child objects, it is recommended to open the. LS file to see the parent-child hierarchy of the model, because when making the model, we can not determine how many child object models the model consists of, and their naming rules.

**Tips**When modeling in 3ds max, it is recommended to name the sub-objects of the model and formulate the resource naming rules of the project, instead of using the default model name.


```typescript

//Initialize 3D scenes
var scene = Laya.stage.addChild(Laya.Loader.getRes("res/threeDimen/scene/ChangeMaterialDemo/Conventional/scene.ls"));
//Get a ball of elves
var sphere = scene.getChildByName("Sphere");
//Get the elf's mesh.
var sphereMesh = sphere.meshFilter.sharedMesh;
//Now we've got the grid of the sphere in the scene.
```




#### Modifying Subobject Model Grid

When acquiring sub-objects, we should also pay attention to the problem that the model and material are not loaded, so it is impossible to acquire sub-objects. Therefore, resource preloading or asynchronous loading are needed to complete event monitoring. Pre-used in this demo`Laya.loader.create`To preload resources.

In the game, we often build role changing systems, sometimes changing models, sometimes changing maps, sometimes changing both. Because the Material Mapping section will be explained in subsequent chapters, we will only introduce the method of replacing the model grid in this chapter.

Model Mesh Sprite 3D or Skinned Mesh Sprite 3D has**MeshFilter**Attribute, which is an instance of a grid filter class, in this attribute**SharedMesh**It is the grid of the model that can be recreated, replaced and destroyed.

In the following example, we add a click event to the button. Each time the index value is added, the model grid obtained from the scene LS is modified according to the index value.


```typescript

//New Four Mesh
var box = Laya.PrimitiveMesh.createBox(0.5, 0.5, 0.5);
var capsule = Laya.PrimitiveMesh.createCapsule(0.25, 1, 10, 20);
var cylinder = Laya.PrimitiveMesh.createCylinder(0.25, 1, 20);
var cone = Laya.PrimitiveMesh.createCone(0.25, 0.75);
var index = 0;

//...button click on the event to listen.
changeMeshButton.on(Laya.Event.CLICK, this, function(){
    index++;
    if (index % 5 === 1 ){
        //Toggle Mesh
        sphere.meshFilter.sharedMesh = box;
    }
    else if (index % 5 === 2){
        //Toggle Mesh
        sphere.meshFilter.sharedMesh = capsule;
    }
    else if(index % 5 === 3){
        //Toggle Mesh
        sphere.meshFilter.sharedMesh = cylinder;
    }
    else if(index % 5 === 3){
        //Toggle Mesh
        sphere.meshFilter.sharedMesh = cone;
    }
    else{
        //Toggle Mesh
        sphere.meshFilter.sharedMesh = sphereMesh;
    }
});
```


The effect is shown in Figure 1:

![](/zh/2.x/layaair-ts/3d-model-and-mesh-use-of-model-1-2e8f9640.gif) <br> (Fig. 1)
