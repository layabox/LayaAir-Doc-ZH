---
title: "Wheel joint WheelJoint"
description: "Wheel joints are joints that can simulate vehicle wheels and hang systems. They allow an object to move on another object with a fixed axial direction, while also enabling it to bounce back along the axial springs. Wheel joints are widely used to simulate vehicle dynamics, such as motorbikes, cars, etc., in games. The wheel joints can easily achieve complex motor moves such as smoothing, jumping and bending of vehicles."
slug: "ide/component/physics2d/wheeljoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

Wheel joints are joints that can simulate vehicle wheels and hang systems. They allow an object to move on another object with a fixed axial direction, while also enabling it to bounce back along the axial springs. Wheel joints are widely used to simulate vehicle dynamics, such as motorbikes, cars, etc., in games. The wheel joints can easily achieve complex motor moves such as smoothing, jumping and bending of vehicles.

<span id="一启用马达-enablemotor"></span>

## I. OPENING THE MADA `enableMotor`

The use of motors, as described above, is exactly the same as the use of basics, and here we will only mention some of the points that require attention.

Since wheel joints are usually used to simulate vehicles, we usually connect multiple wheels to the same body. For example, the other member of the two wheel joints of the motorcycle is connected to the same body.

It is important to note that we keep at least one wheel running motors to simulate the driving power of vehicles, but we do not need all wheels to enable motors, which is equivalent to whether the motorcycle is a rear-wheel drive or a front-wheel drive. Of course, it is also allowed if you need a full-wheel drive (all wheels running motors).

The effects are shown in figure 1 below.

![A comparison of different wheel-driven effects](/zh/3.1/ide/physicseditor-physics2d-27-1.webp)

(Moved figure 1)

<span id="二弹性方向-angle"></span>

## II. Flexible orientation `angle`

Flexible direction is an angle value that defines the flexible motion direction of the simulator, that is, the direction in which the wheels can be compressed and extended as springs, such as 0 degrees to the right along the X axis and 90 degrees to the lower direction along the Y axis.

> More flexible orientations combined with mobility restrictions

<span id="三移动限制-enablelimit"></span>

## III. Movement restrictions `enableLimit`

Flexible direction settings, which define only the simulating spring direction, and the range of moves in this direction is defined after the movement limits tick. As shown in Figure 2:

![](/zh/3.1/ide/physicseditor-physics2d-27-2.png)

(Figure 2)

This range is a linear range based on flexible direction and anccher position.

When running, if we tick the drawing joints, we can visualize the moving range as shown in figure 3:

![](/zh/3.1/ide/physicseditor-physics2d-27-3.png)

(Figure 3)

With this range, we can climb up and land, and it's more stable when the visual sense of the simulator effect is limited by this range. Otherwise, there may be an unrealistic elastic effect. The contrast effect is shown in figure 4:

<img src="/zh/3.1/ide/physicseditor-physics2d-27-4.webp" alt="Compare the effect of limiting and unrestricted hanging shocks" style="zoom:80%;" />

(Model figure 4)

> The effect of the suspension is also matched by the vibration frequency, which can be affected by both low and high.

If the upper limit of the move is zero and the lower limit of the move is zero, the effect of the suspension cannot be achieved even if it is flexible. The contrast effect is shown in figure 5:

<img src="/zh/3.1/ide/physicseditor-physics2d-27-5.webp" alt="Compare normal limits to upper limit to zero effect" style="zoom:80%;" />

(Moved figure 5)
