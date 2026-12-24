---
title: "Physical trigger"
description: "LayaAir 2.x tutorial on Physical trigger."
slug: "layaair-as3/3d/physics3d/trigger"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

The collider is the carrier of the trigger, and the trigger is only an attribute of the collider.

Flip-flops are not controlled by physical engines, but they emit three unique trigger messages when collisions occur. It should be noted that two triggers collide with each other, one of which must contain a rigid body. A trigger collides with an ordinary collider, one of which must be attached to a rigid body.

There is also no physical feedback when the object with trigger is collided.

The method of setting triggers for objects without rigid bodies is as follows:


```typescript

//Create Box MeshSprite3D
var box:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createBox(sX, sY, sZ))) as MeshSprite3D;
//Create Physical Collider
var staticCollider:PhysicsCollider = box.addComponent(PhysicsCollider);
//Mark as trigger. Cancel physical feedback.
staticCollider.isTrigger = true;
```


The method of setting trigger for objects with rigid body is as follows:


```typescript

//Create a Sphere
var sphere:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(radius))) as MeshSprite3D;
//Add a harden to the sphere
var rigidBody:Rigidbody3D = sphere.addComponent(Rigidbody3D);
//Set rigid as trigger
rigidBody.isTrigger = true;
```


**Tip: when the rigid body istrigger = false, collision with other triggers will trigger their own trigger methods.**
