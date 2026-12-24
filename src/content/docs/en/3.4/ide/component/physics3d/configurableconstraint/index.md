---
title: "Configureable constraint ConfigurableConstraint"
description: "Configureable restraints (ConfigurableConstraint) are the most powerful and flexible types of restraints. It allows developer to control the horizontal and rotational freedom of each axis separately and to configure parameters such as limits, springs, resistance and drive separately for each freedom."
slug: "ide/component/physics3d/configurableconstraint"
---

> Author : Charley

> For a general description (rigid body, connect to rigid body, ancor, connect to ancor, maximum tolerance, maximum torque, apply collision) see the binding base category section in [Fixed Constraints](/ide/component/physics3d/fixedconstraint/).

Configureable restraints (ConfigurableConstraint) are the most powerful and flexible types of restraints. It allows developer to control the horizontal and rotational freedom of each axis separately and to configure parameters such as limits, springs, resistance and drive separately for each freedom.

The full functionality of other types of constraints can be achieved by configuration, and more complex binding effects can be created, such as joints in the doll system, multi-liberal joints in mechanical arms, elastic slides, etc.

After adding configrable constraints to IDE, Inspector, as shown in figures 1-1 and 1-2:

<img src="/zh/3.4/ide/component-physics3d-configurableconstraint-1-2.png" style="zoom:80%;" />

(Figures 1-1)

<img src="/zh/3.4/ide/component-physics3d-configurableconstraint-1-3.png" style="zoom:80%;" />

(Figures 1-2)

<span id="一轴设置"></span>

## I. Axis Settings

Configures the coordinate system that can be bound by defining the coordinate system through the main and subaxis, and all movement restrictions and drivers are based on the coordinate system.

**Rotation Axis**`axis` Defines the X axis of constraint for coordinate system, default value `(1, 0, 0)`。**Sub-rotation Axis**`secondaryAxis` Defines the y-axis direction, the third axis (Z-axis) is automatically calculated by the main axis and the subaxis through the fork.

<span id="二运动模式"></span>

## II. MODEL OF MOVEMENT

The motion mode is used to set the movement constraints of the object on each axis. The movement mode and rotation mode of the three axes of X/Y/Z can be set independently to either of the following three:

- **eFREE (freedom)**: The object is unbound on the direction of the axis and is free to move.
- **eLOCKED (locking)**: The object is completely locked on the axis and no movement is permitted.
- **eLIMITED (limitation)**: The object is restricted on the direction of the axis and can only move within the specified range.

| Attributes | API Name | illustrate |
| --- | --- | --- |
| X/Y/Z Axis Offset Mode | `XMotion` / `YMotion` / `ZMotion` | Control the shift along the corresponding axis |
| X/Y/Z axis rotation mode | `angularXMotion` / `angularYMotion` / `angularZMotion` | Controls rotation around the axis |

> The corresponding limitation parameters will only be effective if the mode of movement is set at eLIMITED.

<span id="三距离限制"></span>

## Distance limits

When the displacement mode is set at eLIMITED, the following property controls the range of movement and boundary behaviour of the object:

| Attributes | API Name | illustrate |
| --- | --- | --- |
| Fixed distance limit | `distanceLimit` | Maximum moving distance allowed |
| Fixed range ballistics | `distanceSpring` | Spring recovery on arrival at the border |
| Fixed range ballistics | `distanceBounciness` | The resilience of the border. |
| Spring distance limit | `distanceBounceThreshold` | The minimum speed required to trigger a rebound. |
| The spring is a drag. | `distanceDamper` | Barrier factor for distance limits |

<span id="四角度限制"></span>

## IV. ASPECTS LIMITATION

When the rotation mode is set at eLIMITED, the following program controls the rotation range. The X axis uses the upper and lower limit range, and the Y/Z axis uses the positive and negative symmetric range.

**X Axis limit:**

| Attributes | API Name | illustrate |
| --- | --- | --- |
| X-axis angle ceiling | `angularXMaxLimit` | Maximum angle around X rotation |
| X-axis lower angle | `angularXMinLimit` | Minimum angle to rotate around the X axis |
| X-axis ballistics value | `AngleXLimitBounceness` | Reverse of the X Axis Border |
| X-axis | `AngleXLimitBounceThreshold` | The minimum speed required to trigger a rebound. |
| X-axis spring distance limit | `AngleXLimitSpring` | Spring rigidity for X Axis Limit |
| X-axis spring blocker. | `AngleXLimitDamp` | X-axis-limited blockback |

**Y/Z axis angle limit (positive or negative symmetry):**

| Attributes | API Name | illustrate |
| --- | --- | --- |
| Y-axis angle limit | `AngleYLimit` | Maximum rotation angle around the Y axis |
| Z axis angle limit | `AngleZLimit` | Maximum rotation angle around Z axis |

> Y/Z Axes shared springs and resistance parameters: `AngleYZLimitSpring`, `AngleYZLimitDamping`, `AngleYZLimitBounciness`, `AngleYZLimitBounceThreshold`.

<span id="五目标设置"></span>

## V. Objective setting

Objective is used to specify the target state of the drive system, which pushes the object towards these target values:

| Attributes | API Name | illustrate |
| --- | --- | --- |
| Target position | `targetPosition` | Linear driven target position (local coordinates) |
| Target angle | `targetRotation` | Angle-driven target rotation (Eura Point) |
| Target speed | `targetPositionVelocity` | Line driven target speed |
| Target angle speed | `targetAngularVelocity` | Angle-driven target angle speed |

<span id="六线性驱动"></span>

## Linear drivers

Linear drivers are used to drive objects in an active direction of transport, similar to spring-blocking systems that push objects to target positions. The drivers of the three axes of X/Y/Z are in the same format:

| Parameters | X Axis | Y Axis | Z Axis |
| --- | --- | --- | --- |
| Spring Drive | `XDriveSpring` | `YDriveSpring` | `ZDriveSpring` |
| Block value | `XDriveDamp` | `YDriveDamp` | `ZDriveDamp` |
| Strength restrictions | `XDriveForceLimit` | `YDriveForceLimit` | `ZDriveForceLimit` |

<span id="七角度驱动"></span>

## VII. Angle-driven

An angle drive is used to drive the object actively in the rotation direction. You can drive the object separately by the axis, or you can use Slerp for a single drive:

| Parameters | X Axis | YZ Plane | Angle International (Slerp) |
| --- | --- | --- | --- |
| Driver | `angularXDriveForce` | `angularYZDriveForce` | `angularSlerpDriveForce` |
| Stop it! | `angularXDriveDamp` | `angularYZDriveDamp` | `angularSlerpDriveDamp` |
| Strength restrictions | `angularXDriveForceLimit` | `angularYZDriveForceLimit` | `angularSlerpDriveForceLimit` |

<span id="八运行效果"></span>

## VIII. Operational effectiveness

The operational effects of the configurable constraints are illustrated in figure 1-3:

<img src="/zh/3.4/ide/component-physics3d-configurableconstraint-2-1.gif" style="zoom:50%;" />

(Animation 1-3)

<span id="九代码示例"></span>

## IX. Example of codes

The following examples demonstrate how to configure a slide-bound Y axis to simulate the impact of the lift-and-drop platform:

```typescript
const { regClass, property } = Laya;

@regClass()
export default class ConfigurableConstraintDemo extends Laya.Script {
    declare owner: Laya.Sprite3D;

    onAwake(): void {
        let constraint = this.owner.getComponent(Laya.ConfigurableConstraint);

        // Lock X and Z for shifting direction, Y for restricted motion
        constraint.XMotion = Laya.D6Axis.eLOCKED;
        constraint.ZMotion = Laya.D6Axis.eLOCKED;
        constraint.YMotion = Laya.D6Axis.eLIMITED;

        // Set the distance limit for the Y orientation
        constraint.distanceLimit = 5;
        constraint.distanceSpring = 100;
        constraint.distanceDamper = 10;

        // Lock all rotations
        constraint.angularXMotion = Laya.D6Axis.eLOCKED;
        constraint.angularYMotion = Laya.D6Axis.eLOCKED;
        constraint.angularZMotion = Laya.D6Axis.eLOCKED;
    }
}
```

<span id="十关联文档"></span>

## X. CONCLUSION DOCUMENTS

- [Fixed Constraints](/ide/component/physics3d/fixedconstraint/)
- [3D Physics System](/ide/physicseditor/physics3d/)
