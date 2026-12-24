---
title: "Mada joint MotorJoint"
description: "The motor joint allows for the relative position and angle between two rigid body to be specified, then attempts to achieve these objectives by force and torque, and tries to maintain this configuration."
slug: "ide/component/physics2d/motorjoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

The motor joint allows for the relative position and angle between two rigid body to be specified, then attempts to achieve these objectives by force and torque, and tries to maintain this configuration.

<span id="一线性偏移-linearoffset"></span>

## I. linear deviation `linearOffset`

Linear deviation is an attempt to keep the link to another rigid body relative to its own, which is based on its own rigid body ancor bias. The default deviation is 0, which means that the location of the other rigid body will coincide with its own rigid body, and by adjusting its linear deviation, we can bring one of the rigid body to the desired target position, for example, to achieve the effects of the automatic door, as shown in figure 1:

<img src="/zh/3.1/ide/physicseditor-physics2d-23-1.webp" alt="Displays the contrast of linear deviations and non-sets, for example, with automatic door effects" style="zoom:80%;" />

(Moved figure 1)

> If a linear deviation is required and one of the joints is static, it is suggested that the motor joint be added to static rigid body so that the end of the other rigid body anchor directly coincides with the static rigid body 's linear deflection point and looks more visible. Otherwise the dynamic regress of rigid body will coincide with static rigid body anchor ' s active regression, which results in a linear deviation that is not consistent with the position of the editor when it is running (without prejudice to the result, the same operational effects can be achieved).

<span id="二角度偏移-angularoffset"></span>

## II. EXPLOITATION `angularOffset`

An angle deviation defines the desired angle difference between two rigid body units, and the motor joint tries to rotate the rigid body to the target angle by force and torque, and to maintain the angle as far as possible.

An angle shift starts with the direct direction of the x-axis and calculates the angle with a clockwise. This function can be applied to the realization of the effects of a revolving door in a level or of a ping-bridge opening, as shown in figure 2 below:

![Shows the effects of the offset settings and settings, and destroys the angles to the point where they can be restored](/zh/3.1/ide/physicseditor-physics2d-23-2.webp)

(Animation 2)

Here's a detail to note that when power is working on itself, the angle is a clockwise direction. If the power of the power is static, the power is working on the power of the power against the other, and the power is working against the timewise angle with the power of the power. The effect is as shown in figure 3:

<img src="/zh/3.1/ide/physicseditor-physics2d-23-3.webp" alt="The difference between a static, rigid body and a dynamic rigid body" style="zoom:80%;" />

(Moved figure 3)

:::tip

Because an angle deviation involves the calculation of power and mass. Sets the object of an angle deviation: the object of an angle deviation must be added to the collision shape, otherwise the angle is not effective.
:::

<span id="三最大力-maxforce"></span>

## III. MAJOR STRENGTHEN `maxForce`

The most powerful is the size of the maximum force that is applied to the rigid body in motor joints. The most powerful is designed to limit the strength of the rigid body in motor joints to prevent excessive force from destabilizing or causing uncontrolled behavior. When the force is greater than the maximum, the engine automatically pulls off the force, so that it does not exceed the maximum value set.

But if the most robust is too small, it may also lead to other forces not being able to achieve the desired function. The most rational is helping to maintain stability and control over motor bindings.

The effects are shown in figure 4 below.

<img src="/zh/3.1/ide/physicseditor-physics2d-23-4.webp" alt="Compared to the small force with the normal maximum force setting effect" style="zoom:80%;" />

(Model figure 4)

<span id="四最大扭矩-maxtorque"></span>

## IV. MAJOR TRUCK `maxTorque`

The force of the motor joint is linear (pull or pull), whereas torque is the angular force of the rotation of the axis, which rotates the rigid body.

Similar to the strongest, the maximum torque is used to automatically sever the size of the torque when the torque imposed by motor joints exceeds the maximum torque value to ensure that it does not exceed the maximum value set.

The size of the torque affects the speed of rotation, the smallest torque value, and may even lead to a deviation from the angle of the motor. Thus, in order to achieve an angle deviation, it is necessary both to maintain the stability of the rigid body and to allow the torque to rotate.

The effects are shown in figure 5 below.

<img src="/zh/3.1/ide/physicseditor-physics2d-23-5.webp" alt="Compare small to normal maximum torque settings" style="zoom:80%;" />

(Moved figure 5)

<span id="五修正系数-correctionfactor"></span>

## V. AMENDED COSTS `correctionFactor`

When the rigid body connected to the motor joints has a position deviation (not on the designated deflection position), the correction factor affects how fast the deviation is corrected, bringing the object back to the desired position.

The range of correction coefficients is between 0-1, which affects the speed of correction of deviations in motor joints, which can be understood as a parameter that controls the speed of response in motor joints. The larger correction factor leads to faster deviations, but causes oscillation. The smaller correction factor leads to slower offsets, but more stable ones.

It allows developer to set a balance of responsiveness to the joints so that the rigid body can move in the desired way without being unstable by excessive correction.

The effects are shown in figure 6.

<img src="/zh/3.1/ide/physicseditor-physics2d-23-6.webp" alt="Comparison of coefficients for no oscillation and coefficient settings for oscillation" style="zoom:80%;" />

(Model figure 6)
