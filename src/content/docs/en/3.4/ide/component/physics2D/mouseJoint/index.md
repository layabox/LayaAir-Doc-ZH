---
title: "Mouse joint MouseJoint"
description: "Mouse joints are physical constraints used to simulate the user dragging objects with the mouse. It usually allows a rigid body to follow the movement of the mouse, but it can also be affected by other physical effects such as collision, gravity, etc."
slug: "ide/component/physics2d/mousejoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

Mouse joints are physical constraints used to simulate the user dragging objects with the mouse. It usually allows a rigid body to follow the movement of the mouse, but it can also be affected by other physical effects such as collision, gravity, etc.

<span id="一锚点"></span>

## I. ancor

The anchor points of mouse joints are somewhat special, so in addition to the introduction of common properties, they are explained here again.

Other joints need to manually specify another rigid body, and the other rigid body anchor point of the mouse joint will automatically point to the position of the mouse. In other words, the mouse joint is a joint in which the mouse point and the rigid body anchor point form a motion constraint.

In addition, other joint anchor points are offset based on the position of node 00, while the mouse anchor point is offset based on the rigid body position in the mouse point.

When the vibration frequency is low, it is easier to see the link between the mouse anchor and the joint itself, the effects of which are shown in figure 1.

![](/zh/3.1/ide/physicseditor-physics2d-20-1.webp)

(Moved figure 1)

<span id="二最大力-maxforce"></span>

## II. Most powerful `maxForce`

In mouse joints, the core property is the maximum force `maxForce`, which is used to limit the maximum force that the mouse joint can exert when trying to move the object to the mouse position, avoiding abnormal and unnatural effects caused by over-powering.

For example, 10 Newton objects that can barely be lifted can quickly move the mouse joint's rigid body with 100 Newton force. The effect is shown in figure 2.

![Comparison of the effects of different pulls](/zh/3.1/ide/physicseditor-physics2d-20-2.webp)

(Animation 2)

The greater the value of the property, the greater the pull of the joint, the more gravity it pulls to the mouse position, the faster it moves. The too small value does not even overcome the power of other objects (e.g. gravity).
