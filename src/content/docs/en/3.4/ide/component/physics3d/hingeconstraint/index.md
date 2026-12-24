---
title: "Serial constraints HingeConstraint"
description: "The chain of constraints (HingeConstraint) allows two objects to rotate around one common axis, similar to the actual door chain, wheel bearing, etc. The two objects connected by the chain of constraints can only rotate relatively around the assigned rotation axis, and the rest of the direction is smoothed and rotated."
slug: "ide/component/physics3d/hingeconstraint"
---

> Author : Charley

> For a general description (rigid body, connect to rigid body, ancor, connect to ancor, maximum tolerance, maximum torque, apply collision) see the binding base category section in [Fixed Constraints](/ide/component/physics3d/fixedconstraint/).

The chain of constraints (HingeConstraint) allows two objects to rotate around one common axis, similar to the actual door chain, wheel bearing, etc. The two objects connected by the chain of constraints can only rotate relatively around the assigned rotation axis, and the rest of the direction is smoothed and rotated.

After adding a chain of constraints in IDE, after the component, Inspector, as shown in Figure 1-1:

<img src="/zh/3.4/ide/component-physics3d-hingeconstraint-1-2.png" style="zoom:100%;" />

(Figures 1-1)

<span id="一约束轴axis"></span>

## I. CONTROL ASPECTS `Axis`

**Constraint Axis** The rotation axis direction used to set the chain is the Vector 3 type, which represents the local coordinates direction of your own rigid body.

For example, set as `(0, 1, 0)` is a rotation round the Y axis (like the chain of doors) set as `(1, 0, 0)` is the rotation around the X axis (like a flip).

<span id="二是否开启限制limit"></span>

## II. OPENING LIMITATIONS `limit`

Check**Whether or not to open limits** to limit rotation angles to prevent objects from rotating beyond the specified range.

**Angle Bottom** `lowerLimit` and **Angle Top** `uperLimit` define the permitted range of rotation in radians. The object can only rotate between the lower and upper limits.

> Notice:API Name `uperLimit` (non) upperLimit), use the spell.

**When the limit is reached** `bounceness` Sets the size of the rebound when reaching the boundary limit from an angle, the greater the impact of the rebound, the greater the value, the 0 value, which means no rebound.

**Minimum velocity of the force.** `bouncenMinVelocity` Sets the minimum speed required to trigger a rebound, which only occurs if the speed exceeds that value.

**Exposure distance limit** `contactDistance` Sets the distance to limit the boundary so far that the larger values make the limitation more smooth.

<span id="三是否开启驱动motor"></span>

## III. Whether to turn on the driver `motor`

Check**Whether to turn on the drive**, the tether chain is capable of driving the object to the same continuous rotation as an electric machine and applies to mechanical structures such as simulating windmills and gears.

**Set drive speed** `targetVelocity` For setting the target angle speed of motors, physics engine drives the object to rotate towards that speed.

**Allowing freedom** `freeSpin` Controls whether motors are freely rotated. After ticking, motors only exert force in the direction of the target and do not reverse the brakes; if not, motors are active to strike to achieve the target speed.

<span id="四运行时方法"></span>

## IV. OPERATIONAL METHODS

The chains also provide two operating hours:

- `getAngle()`: Get the rotation angle of the current joint relative to the initial position.
- `getVelocity()`: Gets the angle speed of the current joint, returns the value of Vector3 type.

<span id="五运行效果"></span>

## V. Operational effectiveness

Motion diagram 2-1 shows the effects of chain constraints, whereby objects rotate around the axis of the chain:

<img src="/zh/3.4/ide/component-physics3d-hingeconstraint-2-1.gif" style="zoom:50%;" />

(Animation 2-1)

<span id="六代码示例"></span>

## Examples of codes

The following examples illustrate how to configure the chain of restraints and simulate a door that can be pushed open:

```typescript
const { regClass, property } = Laya;

@regClass()
export default class HingeConstraintDemo extends Laya.Script {
    declare owner: Laya.Sprite3D;

    onAwake(): void {
        let hinge = this.owner.getComponent(Laya.HingeConstraint);

        // Set the rotation axis to Y-axis.
        hinge.Axis = new Laya.Vector3(0, 1, 0);

        // Enable angle limit (in radians)
        hinge.limit = true;
        hinge.lowerLimit = -Math.PI / 2;  // -90 degrees
        hinge.uperLimit = Math.PI / 2;    // 90 degrees
        hinge.bounceness = 0.3;

        // Enable motor drive
        hinge.motor = true;
        hinge.targetVelocity = 5;
        hinge.freeSpin = false;
    }
}
```

<span id="七关联文档"></span>

## VII. CONCLUSION DOCUMENTS

- [Fixed Constraints](/ide/component/physics3d/fixedconstraint/)
- [3D Physics System](/ide/physicseditor/physics3d/)
