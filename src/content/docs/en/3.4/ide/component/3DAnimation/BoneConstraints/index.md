---
title: "Skeletal restraint."
description: "Skeletal restraint is a mechanism for controlling and limiting the behavior of the bones. It is like adding a \"rule\" to the bones, allowing the bones to move automatically according to a particular logic and avoiding unnatural gestures. In the engine, the bone restraint needs to be used in conjunction with the IK system."
slug: "ide/component/3danimation/boneconstraints"
---

<span id="一前言"></span>

## 1. Preface

Skeletal restraint is a mechanism for controlling and limiting the behavior of the bones. It is like adding a "rule" to the bones, allowing the bones to move automatically according to a particular logic and avoiding unnatural gestures. In the engine, the bone restraint needs to be used in conjunction with the IK system.

![1-1](/zh/3.4/ide/component-3danimation-boneconstraints-1-1.png)

Before reading this paper, it is suggested that developer should know first.[IK chain.](/ide/component/3danimation/chainsik/)。



<span id="二创建骨骼约束"></span>

## II. Creating Bones Constraint

Bones restraint needs to be added to the node that has been added to Ik component in order to be properly effective.

In Inspira, click to add component to the animation option to find bone binding.

![2-1](/zh/3.4/ide/component-3danimation-boneconstraints-2-1.gif)



After adding a good component, you also need to create a bone constraint, click plus to create:

![2-2](/zh/3.4/ide/component-3danimation-boneconstraints-2-2.png)



<span id="三骨骼约束的属性"></span>

## III. PROPERTY OF THE BUSINESS CONTROL

Bones are bound by the following elements:

![3-1](/zh/3.4/ide/component-3danimation-boneconstraints-3-1.png)

`Enabled`: Whether to activate the constraint.

`骨骼`: The bones to bind node.

`Type`: Type of constraint. There are `hinge`, `euler`, `swingtwist`

`hinge`: The simplest constraint is a structure similar to a page-rolling one, which allows only the bone to rotate around a fixed axis.

`euler`: Limit the rotation range of the three axes X, Y and Z respectively, applicable to the joints that require independent control of the three axis rotations.

`swingtwist`: Distribute rotation to swing and reverse two separate fractions, swing (swing) to form a conical binding area, twist (reverse) to rotate the bone around the axis, which is generally used to simulate the human ball nest joints (e.g. shoulders).

`Space`: Constraint space, defining the reference to restraint, influences the direction and behaviour of the restraint. When `space` is null, the restraint space is aligned to the skeletal bone, but the current skeletal position is shifted.

`约束骨骼`: Whether to bind the bone direction.

`X axis`: X rotation angle range.

`Y axis`: Y axis rotation angle range.

`Z axis`: Z axis rotation angle range.

`Visual Offset`: Visual height under mode `swingtwist`.



<span id="四编辑工具"></span>

## IV. Editorial tools

Click on the display editing tool button to bind the bone so that the bone is displayed in the scene and the contents of the editing tool are different depending on the type of bone restraint selected.

Hinge mode:

![4-1](/zh/3.4/ide/component-3danimation-boneconstraints-4-1.gif)

Only the X-axis rotation angle is set in this mode, so the editing tool shows only a set of angles, and the upper and lower limits of the rotation range can be adjusted by clicking and drag white balls.



Euler mode:

![4-2](/zh/3.4/ide/component-3danimation-boneconstraints-4-2.gif)

This mode allows rotation ranges to be set for each of the three axes, so the editing tool also shows three angles, and click on the ball of the color of the drag to change the rotation range of the axis.



Swingtwist mode

![4-3](/zh/3.4/ide/component-3danimation-boneconstraints-4-3.png)

This mode does not allow the scope to be changed by clicking and drawing, and the editing tool provides only the effect of the preview range.



