---
title: "Static Collider StaticCollider"
description: "Engines provide the component class StaticCollider (static collator) dedicated to the processing of static physical objects (e.g. non-movable objects such as the ground, walls, etc.)."
slug: "ide/component/physics2d/staticcollider"
---

> Author : Charley

Engines provide the component class `StaticCollider` (static collator) dedicated to the processing of static physical objects (e.g. non-movable objects such as the ground, walls, etc.).

`StaticCollider` From succession `ColliderBase`, the type always is `static`. Keep absolutely static in position, not subject to gravity, impulses or other external forces.

<span id="一静态碰撞器的作用"></span>

## I. The role of static collator

The main function of a static collisioner is to provide physical boundaries and barriers to the scene. When a dynamic rigid body is in contact with a static collator, a dynamic rigid body can react accordingly according to physical rules (e.g., rebound, slide or stop), while the static collator itself remains intact.

From a performance point of view, a static collider is more efficient than a dynamic rigid body, because it does not need to calculate dynamic dynamics such as position, speed, acceleration, etc.

Creation of static collator as shown in moving figure 1-1

![](/zh/3.4/ide/component-physics2d-staticcollider-1-1.webp)

<span id="二碰撞形状"></span>

## Collision shapes

`StaticCollider` Possess`shapes` compliance (type `Physics2DShapeBase[]`), which can contain multiple collision shapes, using the same collision shape system as `RigidBody`.

For a detailed description of the collision shape, please refer to the collision shape section in [2D Physical Edition Summary](/ide/physicseditor/physics2d/).

<span id="三与刚体类型的对比"></span>

<span id="iii-comparison-with-the-rich-body-type"></span>

## III. Comparison with the rigid body type

|                  | Static Collider `StaticCollider`  | Dynamic body `dynamic` | Sports. `kinematic` |
| ---------------- | ---------------------------- | ------------------- | ---------------------- |
| Is it influenced by external forces? | Stay still and not subject to external force.   | **Subject to external forces**    | Not affected by external forces         |
| Is it affected by gravity?   | Not affected by gravity.                 | **It's affected by gravity.**      | Not affected by gravity.           |
| Whether speed can be set   | Zero speed and **Cannot Set**     | Set speed          | Set speed             |
