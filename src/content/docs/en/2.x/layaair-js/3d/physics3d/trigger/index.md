---
title: "Physical trigger"
description: "LayaAir 2.x tutorial on Physical trigger."
slug: "layaair-js/3d/physics3d/trigger"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

The collider is the carrier of the trigger, and the trigger is only an attribute of the collider.

Flip-flops are not controlled by physical engines, but they emit three unique trigger messages when collisions occur. It should be noted that two triggers collide with each other, one of which must contain a rigid body. A trigger collides with an ordinary collider, one of which must be attached to a rigid body.

There is also no physical feedback when collisions occur between objects with triggers.

The method of setting triggers for objects without rigid bodies is as follows:


```typescript

//Create Box MeshSprite3D
var box = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(sX, sY, sZ)));
//Create Physical Collider
var staticCollider = box.addComponent(Laya.PhysicsCollider);
//Mark as trigger. Cancel physical feedback.
staticCollider.isTrigger = true;
```


The method of setting flip-flops for rigid objects is as follows:


```typescript

//Create a Sphere
var sphere = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createSphere(radius)));
//Add a harden to the sphere
var rigidBody = sphere.addComponent(Laya.Rigidbody3D);
//Set rigid as trigger
rigidBody.isTrigger = true;
```


**Tip: In the case of rigid body isTrigger = false, collision with other triggers also triggers its own trigger method.**
