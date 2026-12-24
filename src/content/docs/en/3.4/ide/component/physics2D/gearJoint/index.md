---
title: "Roar joint GearJoint"
description: "The gear joint is a type of joint that simulates the effect of the two gear connections and can be used to connect the movement of the two joints through a proportional relationship."
slug: "ide/component/physics2d/gearjoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

The gear joint is a type of joint that simulates the effect of the two gear connections and can be used to connect the movement of the two joints through a proportional relationship.

<span id="一绑定关节joint1与joint2"></span>

## I. Blinking joints `joint1` and `joint2`

Unlike other joints, gear joints are not tied by a link to a rigid body, but by two joints, as shown in figure 1. And the type of joints can only be rotational (RevoluteJoint) or transposition (PrismaticJoint).

![](/zh/3.1/ide/physicseditor-physics2d-26-1.png)

(Figure 1)

<span id="齿轮关节应该添加在哪个节点上"></span>

### Where should the gear joint be added to?

For gear joints, it is not directly connected to any rigid body, but rather to the movement and restraint by connecting to two other joints (1 and 2 joints). So it doesn't matter which node is added to the gear joint, which is the key point is which joints 1 and 2 are affected by which node objects are affected. Normally, it is suggested to be added to a joint 1 or 2 object, or to their father.

<span id="被连接的关节有什么要注意的"></span>

### What's to be noticed about the joints that are connected?

- The choice of a joint between joints 1 and 2 has no sequential effect, as long as it is either a rotating joint or a moving joint, and the other joint types should not be applied to the gear joint.
- Because neither spin nor move joints can set a connection to other rigid body, the connection between joint 1 and joint 2 is dependent on the actual need.
- If Madali is needed, and although a Madali can be set up for both joints, normally **Only one joint has a Madali.** is a better option. This is because of the potential conflict between the two margaritas, which can destabilize the movement of the gear joints.

The base flow for gear joint settings is shown in moving figure 2:

![In order to reduce the size of the motion map, add joints and set motors to the core, and then run the base process to demonstrate it.](/zh/3.1/ide/physicseditor-physics2d-26-2.gif)

(Moved figure 2)

<span id="二齿轮比率-ratio"></span>

## II. gear ratio `ratio`

The gear ratio is the coefficient that determines the mode of movement between two joints connected by gear joints. When you set a gear ratio, it is equivalent to a "exchange rate" that defines a rotation or a shift. For example, a rotational joint is connected to a flat movement joint and a specific gear ratio is set. This ratio determines how far each degree of rotation of a rotor joint will lead to a smooth movement of the joint, and vice versa.

- **Positive**: If the gear ratio is positive, this means that two joints will be rotated or moved in the same direction (i.e. a clockwise rotation of one joint would result in a corresponding movement or rotation of another joint at a positive rate).

- **Negative**: If the gear ratio is negative, this means that two joints will rotate or move in the opposite direction (i.e. a clockwise rotation of one joint would result in a corresponding negative ratio of the other joint moving or rotating in reverse).

The effects are shown in figure 3 below.

![Ratio of positive to negative, effect](/zh/3.1/ide/physicseditor-physics2d-26-3.webp)

(Moved figure 3)
