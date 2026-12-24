---
title: "Physical trigger"
description: "LayaAir 2.x tutorial on Physical trigger."
slug: "layaair-ts/3d/physics3d/trigger"
---

##### *version :2.1.1   Update:2019-7-19*

The collider is the carrier of the trigger, and the trigger is only an attribute of the collider.

Flip-flops are not controlled by physical engines, but they emit three unique trigger messages when collisions occur. It should be noted that two triggers collide with each other, one of which must contain a rigid body. A trigger collides with a normal Collider, one of which must have a rigid body attached.

There is also no physical feedback when collisions occur between objects with triggers.

The method of setting triggers for objects without rigid bodies is as follows:


```typescript

//Create Box MeshSprite3D
var box = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(sX, sY, sZ))) as Laya.MeshSprite3D;
//Create Physical Collider
var staticCollider:Laya.PhysicsCollider = box.addComponent(Laya.PhysicsCollider);
//Mark as trigger. Cancel physical feedback.
staticCollider.isTrigger = true;
```


The method of setting flip-flops for rigid objects is as follows:


```typescript

//Create a Sphere
var sphere = scene.addChild(new Laya.MeshSprite3D(PrimitiveMesh.createSphere(radius))) as Laya.MeshSprite3D;
//Add a harden to the sphere
var rigidBody:Laya.Rigidbody3D = sphere.addComponent(Laya.Rigidbody3D);
//Set rigid as trigger
rigidBody.isTrigger = true;
```


**Tip: In the case of rigid body isTrigger = false, collision with other triggers also triggers its own trigger method.**
