---
title: "Spring binding SpringConstraint"
description: "Spring restraints (SpringConstraint) are used to simulate spring connections between the two objects. When the distance between the objects deviates from the balanced position, the spring creates a resilience to pull back or push away the object, allowing it to elasticize within a range. They are often used to simulate scenarios such as the hanger system (e.g. vehicle hanging), flex-lines, booms, bouncing platforms, etc."
slug: "ide/component/physics3d/springconstraint"
---

> Author : Charley

> For a general description (rigid body, connect to rigid body, ancor, connect to ancor, maximum tolerance, maximum torque, apply collision) see the binding base category section in [Fixed Constraints](/ide/component/physics3d/fixedconstraint/).

Spring restraints (SpringConstraint) are used to simulate spring connections between the two objects. When the distance between the objects deviates from the balanced position, the spring creates a resilience to pull back or push away the object, allowing it to elasticize within a range. They are often used to simulate scenarios such as the hanger system (e.g. vehicle hanging), flex-lines, booms, bouncing platforms, etc.

After adding spring binding in IDE, as shown in Figure 1-1, after the component:

<img src="/zh/3.4/ide/component-physics3d-springconstraint-1-1.png" style="zoom:100%;" />

(Figures 1-1)

<span id="一弹簧强度spring与弹簧阻尼damping"></span>

## I. Spring strength `spring` and spring resistance `damping`

**Spring strength** `spring` is used to set the rigidity of springs (a factor of strength). The bigger the springs, the more resilient they are, the faster they bounce; the smaller the springs, the slower they bounce. The springs are calculated according to the law of Hook: F = spring× x, where x is the distance from the balance position.

**♪ The springs are blocking ♪** `damping` is used to simulate energy losses, which slows down spring oscillations until they stop. The more the countervailing values, the faster the oscillation; at 0, the springs will sway indefinitely.

<span id="二弹簧最小距离mindistance与弹簧最大距离maxdistance"></span>

## ii. Minimum distance of springs `minDistance` Maximum distance of springs `maxDistance`

**Minimum distance of spring** Set the minimum distance allowed by the spring. When the distance between two anchor is less than that, the spring creates an exclusionary force to push the object away.

**Maximum distance from spring** Set the maximum distance allowed for springs. When the distance between two anchors is greater, the springs create pulls to pull the object back.

By setting the minimum and maximum distance reasonably, you can control the working range of the springs. `Number.MAX_VALUE`, indicating no limit to maximum distance.

<span id="三弹簧最大最小tolerance"></span>

## iii. Maximum springs `tolerance`

**Minimum springs** `tolerance` is used to set the fault tolerance limit for springs. Within the tolerance range, springs do not produce resilience, which can be understood as "dead zones" of springs. The springs can avoid a small shake near the balance position and increase the stability of physical simulations.

<span id="四运行效果"></span>

## IV. Operational effectiveness

The effects of spring constraints are illustrated in figure 2-1 of the Motion, where the object produces a elastic oscillation with spring force:

<img src="/zh/3.4/ide/component-physics3d-springconstraint-2-1.gif" style="zoom:50%;" />

(Animation 2-1)

<span id="五代码示例"></span>

## Examples of codes

The following example illustrates how spring binding is done through code configuration:

```typescript
const { regClass, property } = Laya;

@regClass()
export default class SpringConstraintDemo extends Laya.Script {
    declare owner: Laya.Sprite3D;

    onAwake(): void {
        let spring = this.owner.getComponent(Laya.SpringConstraint);

        // Set spring strength and blockage
        spring.spring = 50;
        spring.damping = 5;

        // Set spring range
        spring.minDistance = 0.5;
        spring.maxDistance = 3.0;

        // Set the tolerance difference
        spring.tolerance = 0.1;
    }
}
```

<span id="六关联文档"></span>

## VI. CONCLUSION DOCUMENTS

- [Fixed Constraints](/ide/component/physics3d/fixedconstraint/)
- [3D Physics System](/ide/physicseditor/physics3d/)
