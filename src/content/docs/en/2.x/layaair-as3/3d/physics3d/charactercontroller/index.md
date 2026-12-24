---
title: "Role Collider"
description: "LayaAir 2.x tutorial on Role Collider."
slug: "layaair-as3/3d/physics3d/charactercontroller"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

If you want to create a human-like character, the role controller can be used in the collision. This kind of collider is mainly used to control the characters of the third person game and the first person game.

The role Collider in LayaAir3D has rigid physical properties, and also combines the characteristics of the character controller, such as:

1. Characters can't fall, that is, there is one.`upAxisUp`(Up vector).

2. Characters have an ability to "cross" while walking.`stepHeight`(Maximum height).

So generally speaking, all human like roles can be controlled by role controller.

> The term "not falling" here refers to the fact that a person's collider does not fall. Up vector determines the rotation axis of the controller, which stipulates that the controller can only rotate according to the axis.

**Tip**Character colliders usually use capsule collision boxes.

![](/zh/2.x/layaair-ts/3d-physics3d-charactercontroller-1-39903d29.png)<br> (Figure 1)

There are also some very useful ways to use character colliders: like moving and jumping.

! [] (IMG / 2. PNG) < br > (Figure 2)

There are more ways to use character colliders available from the API（[Address](/docs/en/2.x/api/CharacterController.html))

#### (1) Use code to create role Colliders

**The plug-in currently does not support role collider export and needs to be created using code.**

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_Character))


```typescript

//Add a character controller for elves
var character:CharacterController = monkey.addComponent(CharacterController);
//Create a capsule crasher
var sphereShape:CapsuleColliderShape = new CapsuleColliderShape(1.0, 3.4);
//Set Shape Local Offset
sphereShape.localOffset = new Vector3(0, 1.7, 0);
//Set the collision shape of the role controller
character.colliderShape = sphereShape;
```


![](/zh/2.x/layaair-ts/3d-physics3d-charactercontroller-3-f2199015.png) < br > (fig. 3)
