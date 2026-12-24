---
title: "Create a simple Mesh through Primitive Mesh"
description: "LayaAir 2.x tutorial on Create a simple Mesh through Primitive Mesh."
slug: "layaair-as3/3d/model-and-mesh/create-mesh-by-primitivemesh"
draft: true
---

##### *version :2.0.2beta   Update:2019-4-26*

In the course of fast start 3D tour, we have used**Primitive Mesh**Of**CreateBox**Method Create a box model, which is introduced in this lesson to create other basic models, and use transform to adjust the position. More detailed usage can be[View API](/docs/en/2.x/api/PrimitiveMesh.html)。

When creating, it should be noted that the engine loaded into the scene has its own model, and the pivot point is in the center of the model. Therefore, we use the center point of the model as the reference to move, rotate and scale. When loaded into a scene, the model is placed at the origin of the world coordinate of the scene by default.


```typescript

//Create an empty node to prevent models
sprite3D = scene.addChild(new Sprite3D()) as Sprite3D;

//Square
var box:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(PrimitiveMesh.createBox(0.5, 0.5, 0.5))) as MeshSprite3D;
box.transform.position = new Vector3(2.0, 0.25, 0.6);
box.transform.rotate(new Vector3(0, 45, 0), false, false);

//Sphere
var sphere:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(0.25, 20, 20))) as MeshSprite3D;
sphere.transform.position = new Vector3(1.0, 0.25, 0.6);

//Cylinder
var cylinder:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(PrimitiveMesh.createCylinder(0.25, 1, 20))) as MeshSprite3D;
cylinder.transform.position = new Vector3(0, 0.5, 0.6);

//Capsules
var capsule:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(PrimitiveMesh.createCapsule(0.25, 1, 10, 20))) as MeshSprite3D;
capsule.transform.position = new Vector3(-1.0, 0.5, 0.6);

//Cone
var cone:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(PrimitiveMesh.createCone(0.25, 0.75))) as MeshSprite3D;
cone.transform.position = new Vector3(-2.0, 0.375, 0.6);

//Plane
var plane:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(PrimitiveMesh.createPlane(6, 6, 10, 10))) as MeshSprite3D;
```


The effect is shown in Figure 1:

! [] (IMG / 1. PNG) < br > (Figure 1)
