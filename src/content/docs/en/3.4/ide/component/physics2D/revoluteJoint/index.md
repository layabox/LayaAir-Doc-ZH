---
title: "Rotation joint RevoluteJoint"
description: "Rotation joints allow arigid body to rotate around itself. This joint can configure motors, impose torque to achieve continuous rotations, such as simulation of wheel rotation effects; it can also set angle limits to achieve chain action effects, allowing only a rigid body to rotate within a given range."
slug: "ide/component/physics2d/revolutejoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

Rotation joints allow arigid body to rotate around itself. This joint can configure motors, impose torque to achieve continuous rotations, such as simulation of wheel rotation effects; it can also set angle limits to achieve chain action effects, allowing only a rigid body to rotate within a given range.

<span id="一启用马达-enablemotor"></span>

## I. OPENING THE MADA `enableMotor`

After the check **Enable motors**, there are two associated property, motor velocity `motorSpeed` and maximum torque `maxMotorTorque`, as shown in figure 1:

![](/zh/3.1/ide/physicseditor-physics2d-24-1.png)

(Figure 1)

The maximum torque is usually not set, it is sufficient to use the default value, which is the same function as the motor joint in the previous text.

Key function is motor speed, which directly affects the speed and direction of rotation. This value, combined with torque, allows the spinal joints to generate a continuous rotation.

In addition, positive and negative values of motor speed affect the direction of rotation, which is reversed when negative values are rotated if motor speed is positive, rotation is rounded to clockwise.

The effect of the different speeds and directions is compared in figure 2:

<img src="/zh/3.1/ide/physicseditor-physics2d-24-2.webp" alt="Three examples, two different positive and one negative." style="zoom:80%;" />

(Animation 2)

<span id="二角度限制enablelimit"></span>

## II. OBLIGATIONS LIMITED `enableLimit`

After the check **Angle Limit**, there are also two associated properties, the lower limit of angle `lowerAngle` and the upper limit of angles `upperAngle`, as shown in figure 3:

![](/zh/3.1/ide/physicseditor-physics2d-24-3.png)

(Figure 3)

An angle limit consists of a floor and a ceiling from an angle, the floor being the smallest range of perspectives and the ceiling being the largest range of perspectives.

When motors are enabled or external force is applied, the joint 's rigid body 'is free to rotate within that angle. The effect is as shown in figure 4 of the movement chart;

![Demonstrating the limit effect with motor and gravity without motors](/zh/3.1/ide/physicseditor-physics2d-24-4.webp)

(Model figure 4)
