---
title: "Collider filtration"
description: "LayaAir 2.x tutorial on Collider filtration."
slug: "layaair-ts/3d/physics3d/collisionfiflter"
---

##### *version :2.1.1   Update:2019-7-19*

Collider filtering is a property of both rigid and physical colliders. In the actual development process, it is impossible for all objects to collide with any other objects, such as the bullet launched by the protagonist himself and not allowed to collide with himself, or the bullet itself does not harm the teammates. This requires a filter to set up which bullets can collide with those objects and which cannot.

For Collider filtering, you need to use Physics Collider and Rigid Body3D:

One`collisionGroup:int`The collision group belongs to.

Two`canCollideWith:int`- Collision groups that produce collisions, these two properties.

For setting up Collider groups, you can see:[Physics3DUTILS class](/docs/en/2.x/api/Physics3DUtils.html)The collision grouping of an object at the same time is unique.

As for the property of collision group that can produce collision, if only collision with a single group, then using Physics3D Utils'group assignment will do.

If you need to collide with multiple groups, you need to use bit operations.

The following code is an excerpt from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_CollisionFiflter)) In the example, we only set the canCollideWith property for the red sphere. Other collider groups are different.


```typescript

//Red Sphere Settings
//Create a rigid collator
var rigidBody = sphere.addComponent(Laya.Rigidbody3D);
//Create a spherical collider
rigidBody.isKinematic = true;
//Set up a collision group with which you can collide
rigidBody.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1 | Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER3 | Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER5;//Collision with custom group 135 only (if multi-group with bit operation)
.......
//Add a rigid component to the cone
var rigidBody:Laya.Rigidbody3D = cone.addComponent(Laya.Rigidbody3D);
//To divide a collision group for the genus.
rigidBody.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER3;//Custom group 3
......
//Add a harden to the capsule.
var rigidBody:Laya.Rigidbody3D = capsule.addComponent(Laya.Rigidbody3D);
//Set Collision Clusters for capsules
rigidBody.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;//Custom group 2 will skip the collision
......
```


> Group Information: Box-Custom Group 1, Capsule-Custom Group 2, Cone-Custom Group 3, Cylinder-Custom Group 4, Ball-Custom Group 5

![](/zh/2.x/layaair-ts/3d-physics3d-collisionfiflter-1-a0f7e625.gif) <br> (Fig. 1)

In Figure 2, it is obvious that the red ball passes through the cylinder and capsule, and collides with the sphere and the box at the same time. Other geometries collide with each other.

With regard to the canCollideWith attribute, in addition to this way of adding multiple collision groups, exclusion can also be used. For example, collisions occur with groups other than the customized group 1 or 2.


```typescript

//Method of exclusion
rigidBody.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1 ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
```
