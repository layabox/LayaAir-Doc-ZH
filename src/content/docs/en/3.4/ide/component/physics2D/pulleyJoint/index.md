---
title: "Slider joint PulleyJoint"
description: "Slider joints are linked to two rigid body, simulate the movement and behaviour of the current rope or chain-connected slider system, the transfer of force and the change of direction, and limit the relative movement of the link between the richid body. When one rigid body rises, the other rigid body falls. The effect is as shown in figure 1:"
slug: "ide/component/physics2d/pulleyjoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

Slider joints are linked to two rigid body, simulate the movement and behaviour of the current rope or chain-connected slider system, the transfer of force and the change of direction, and limit the relative movement of the link between the richid body. When one rigid body rises, the other rigid body falls. The effect is as shown in figure 1:

![](/zh/3.0/ide/physicseditor-physics2d-18-1.webp)

(Moved figure 1)

> In moving figure 1, take a triangle and drag not the functions of the slider joint itself, but the mouse joints are superimposed

<span id="一自身地面点selfgroundpoint另一地面点othergroundpoint"></span>

## i. Self-ground site `selfGroundPoint`, another ground point `otherGroundPoint`

The ground point is a direct translation of the words used in the Box2D engine, not the Chinese word for "ground" and is used to indicate a static fixed point. It is equivalent to a slider support in the slider system.

In the slider joint, there are two slider staircases, one that connects itself to the rigid body ancor and the other that connects to the other.

When the rigid body on one side moves in place, the rigid body on the other side moves in association based on the connected "line" and the movement limits are the ground points. The effect is shown in figure 2.

![Demonstrate the effect of shifting sides on another rigid body](/zh/3.1/ide/physicseditor-physics2d-22-2.webp)

(Animation 2)

The initial ground point is aligned with ancor, and the object of the same mass is static in the state of default value. If we adjust the position of the ground point to make it no longer aligned with ancor, the rigid body is moving by gravity. As shown in figure 3.

![Demonstrate visualization of two ground points and differential effects for alignment and disequilibrium](/zh/3.1/ide/physicseditor-physics2d-22-3.webp)

(Moved figure 3)

<span id="二传动比率ratio"></span>

## ii. Rates of motion `ratio`

The motion ratio simulates the movement of the wheel group in reality, and it defines the ratio of the length of the rope between the two links to the rigid body. That is, there is a fixed multiplier relationship between the distance of your own rigid body and the distance of another rigid body.

For example, if the ratio of motion is set at 2, it means that when your own rigid body rises by 1 metre in its wheel, the other rigid body slides down by 2 metres. Similarly, when the other rigid body rises by 2 metres, your own rigid body falls by 1 metre.

So, at the same time,`另一刚体移动的距离   =   自身刚体移动的距离 *  传动比率` or,`自身刚体移动的距离    =   另一刚体移动的距离 / 传动比率`

The effects are shown in figure 4 below.

 <img src="/zh/3.1/ide/physicseditor-physics2d-22-4.webp" alt="Default ratio, ratio less than 1 and ratio larger than 1, relative to effect of 3" style="zoom:80%;" />

(Model figure 4)
