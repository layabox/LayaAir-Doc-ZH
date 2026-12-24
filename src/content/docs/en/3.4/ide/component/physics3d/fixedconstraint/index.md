---
title: "Fixed constraint FixedConstraint"
description: "Fixed restraints (FixedConstraint) bind the two objects together, limiting all relative smoothing and rotation movements, as if welded together as a whole. They are often used to fix weapons to the hands of the players, parts to the machines, etc."
slug: "ide/component/physics3d/fixedconstraint"
---

> Author : Charley

Fixed restraints (FixedConstraint) bind the two objects together, limiting all relative smoothing and rotation movements, as if welded together as a whole. They are often used to fix weapons to the hands of the players, parts to the machines, etc.

Fixed restraints are not proprietary, all of them are from the binding subcategory ConstraintComponent. This document is also used as a detailed reference for the binding generic subcategory, as other binding types also inherit these subcategories.

After adding a fixed constraint to node in IDE, after the component, as shown in Figure 1-1:

<img src="/zh/3.4/ide/component-physics3d-fixedconstraint-1-1.png" style="zoom:80%;" />

(Figures 1-1)

<span id="一刚体与连接刚体connectedbody"></span>

## I. Rigid body and connection `connectedBody`

Constraint is required to be mounted on a node with a physical collator (Rigidbody 3D or PhysicsCollider), which is bound **rigid body**.

**Connected** `connectedBody` is used to specify another target for the binding connection. The binding relationship is established between the rigid body and the connection. If the connection is not specified, the object is bound to a fixed position in world space.

<span id="二锚点anchor与连接锚点connectanchor"></span>

## II. ancor `anchor` and connect ancor `connectAnchor`

**Anchor point** is the point of influence that binds itself to its object, **Connect anchor** is the point of influence that binds itself to the link of the rigid body, using the Vector 3 value of the local coordinates. Both ancor define the connecting position that binds both ends.

<span id="三最大承受力breakforce与最大扭矩breaktorque"></span>

## III. Maximum tolerance `breakForce` and maximum torque `breakTorque`

**Maximum tolerance.**Set the maximum force that can be held,**Maximum torque**Sets the maximum toll of restraint. When the pressure or toleration exceeds the threshold, the constraint breaks and the two objects are separated.

Both default value (extreme) `Number.MAX_VALUE`), indicating that the constraint does not break. If you need to simulate a damaged connection (e.g. a door is broken, parts are broken), you can set them to a reasonable value.

<span id="四应用碰撞enablecollison"></span>

## IV. APPLICATION CORRECTIONS `enableCollison`

By default, there is no collosion between the two objects bound to be connected. After ticking **Apply collisions**, a collision response can also be generated between the objects bound to be connected.

<span id="五其它基类方法"></span>

## V. OTHER METHODOLOGICAL APPROACH

The binding subcategory also provides the following available property methods in the code:

- `currentForce`: Obtaining the current weight (Vector 3) which can be used to determine whether the constraint is close to a break.
- `currentTorque`: Obtaining the current tolerable torque (Vector3).
- `setConstraintEnabled(enable)`: Set the constraint on or off.
- `setOverrideNumSolverIterations(iterations)`: Set the number of solver overlaps, the higher the accuracy, but the greater the loss of performance.

<span id="六运行效果"></span>

## VI. Operational effectiveness

Motion charts 1-2 demonstrate the effects of the fixed constraints, with two objects being completely bound together until they break apart:

<img src="/zh/3.4/ide/component-physics3d-fixedconstraint-2-1.gif" style="zoom:50%;" />

(Animation 1-2)

<span id="七代码示例"></span>

## VII. Example of codes

The following examples illustrate how to configure fixed restraints through codes:

```typescript
const { regClass, property } = Laya;

@regClass()
export default class FixedConstraintDemo extends Laya.Script {
    declare owner: Laya.Sprite3D;

    onAwake(): void {
        // Get Fixed Constraint
        let constraint = this.owner.getComponent(Laya.FixedConstraint);

        // Set maximum tolerance and maximum torque (more than break)
        constraint.breakForce = 1000;
        constraint.breakTorque = 500;

        // Allows collisions between two objects bound to connect
        constraint.enableCollison = true;
    }
}
```

<span id="八关联文档"></span>

## VIII. CONCLUSION DOCUMENTS

- [3D Physics System](/ide/physicseditor/physics3d/)
