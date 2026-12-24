---
title: "Physical rigid body"
description: "LayaAir 2.x tutorial on Physical rigid body."
slug: "layaair-as3/3d/physics3d/rigidbody"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*


 **Rigidbody3D** The rigid is a dynamic collider. Any object that wants to be affected by gravity, by the force exerted by scripts, or by interacting with other objects through physical engines must contain a rigid component. More detailed use can be made of the solid document:[Address](/docs/en/2.x/api/Rigidbody3D.html);

#### (1) Using code to create and add rigid bodies

In case of need, we can add rigid bodies to objects by creating code.

In the following example code, we simply create a ball and add a collider and a rigid body to the ball.


```typescript

//Create a new sphere model and add it to the stage
var sphere:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(1))) as MeshSprite3D;
//New a spherical crash box
var sphereShape:SphereColliderShape = new SphereColliderShape(1);
//Make it hard.
var sphereRigid:Rigidbody3D = sphere.addComponent(Rigidbody3D);
//Add Collision Box to the Body
sphereRigid.colliderShape = sphereShape;
```


Different models just need to create different mesh meshes and collidershape collision boxes.

#### (2) Obtaining Rigid Bodies on the Derived Model

After the model is exported, you may want to modify the physical effect of the rigid body. In this case, you need to get the rigid body from the object.

The following example code is to modify the parameters of the rigid body after obtaining the rigid body.


```typescript

//Load Model
Sprite3D.load("Conventional/shoot.lh",Handler.create(this,function(sp:Sprite3D):void{
    //Fetch Meshsprite3d
    var cube:MeshSprite3D = scene.addChild（sp.getChildAt(0)） as MeshSprite3D;
    //Get a harden
    var cubeRigid:Rigidbody3D = cube.getComponent(Rigidbody3D);
}));
```
