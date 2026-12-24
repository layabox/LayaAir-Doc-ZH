---
title: "Static Collider"
description: "In the Layaair3 engine, the static collider class is PhysicsCollider, inherited from PhysicsColliderComponent. This document describes the exclusive propriety of the static collator. For a conceptual description of the static collator, please refer to the 3D Physics summary."
slug: "ide/component/physics3d/physicscollider"
---

> Author : Charley

In the Layaair3 engine, the static collator class is **PhysicsCollider**, inherited from PhysicsColliderComponent. This document describes the proprietary properties of the static collator.

<span id="1碰撞器基类属性"></span>

## 1\. Collider Base Class Properties

The static collator (PhysicsCollider) inherits the physical collator base PhysicsColliderComponent and thus has the same collator base type as the 3D rigid body (Rigidbody3D), including collision shapes, collision groupings, recovery coefficients, friction, etc.

For a detailed description of the crasher base class, please refer to [3D rigid body base class of crasher](/ide/component/physics3d/rigidbody3d/#1碰撞器基类属性).

<span id="2静态碰撞器属性"></span>

<span id="2-static-collider-properties"></span>


## 2. Static Collider

<span id="21-是否为触发器-istrigger"></span>

<span id="21-is-trigger"></span>


### 2.1 Whether it is trigger isTrigger

Trigger is a special type of collider, which is not involved in normal physical collision calculations, but is used to detect whether an object enters, leaves or has contact with other objects. Trigger is often used to trigger physical collision events, to perform specific logics such as triggering events in a game, activation areas, detection of entry into an area, etc.

When we tick`是否为触发器`, the collisioner, as a Trigger, only triggers an event but does not have a physical block effect, as shown in the figure 7-1, setting the slopes to trigger, and the blocks go straight through the slopes and fall on the floors that are not trigger.

![](/zh/3.3/ide/component-physics3d-7-1.gif)  

(Model figure 7-1)

<span id="22-允许休眠-allowsleep"></span>

### 2.2 Rest allowed allowSleep

Allows hibernation applications to set whether static crashers can enter into hibernation. When physics engine determines that the collisionrs have not been involved in collision interactions for a long time, they can be marked as hibernation to save computational resources.

<span id="3关联文档"></span>

<span id="3-related-documentation"></span>


## 3. Associated documents

<span id="3d物理系统"></span>

### [3D Physics System](/ide/physicseditor/physics3d/)
