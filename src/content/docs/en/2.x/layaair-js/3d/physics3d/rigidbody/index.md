---
title: "Physical rigid body"
description: "LayaAir 2.x tutorial on Physical rigid body."
slug: "layaair-js/3d/physics3d/rigidbody"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*


 **Rigidbody3D**Rigid bodies are dynamic colliders. Any object that wants to be affected by gravity, by forces imposed by scripts, or to interact with other objects through a physical engine must contain a rigid body component. More detailed usage can be seen in the rigid body documentation:[Address](/docs/en/2.x/api/Rigidbody3D.html);

#### (1) Using code to create and add rigid bodies

In case of need, we can add rigid bodies to objects by creating code.

In the following example code, we simply create a ball and add Collider and rigid body to the ball.


```typescript

//Create a new sphere model and add it to the stage
var sphere = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createSphere(1)));
//New a spherical crash box
var sphereShape = new Laya.SphereColliderShape(1);
//Make it hard.
var sphereRigid = sphere.addComponent(Laya.Rigidbody3D);
//Add Collision Box to the Body
sphereRigid.colliderShape = sphereShape;
```


Different models just need to create different Mesh grids and Collider Shape collision boxes.

#### (2) Obtaining Rigid Bodies on the Derived Model

After the model is derived, the physical effect of the rigid body may need to be modified. At this time, the rigid body needs to be obtained from the object.

The following example code is to modify the parameters of the rigid body after obtaining the rigid body.


```typescript

//Load Model
Laya.Sprite3D.load("Conventional/shoot.lh",Laya.Handler.create(this,function(sp){
    //Fetch Meshsprite3d
    var cube = scene.addChild（sp.getChildAt(0);
    //Get a harden
    var cubeRigid = cube.getComponent(Laya.Rigidbody3D);
}));
```
