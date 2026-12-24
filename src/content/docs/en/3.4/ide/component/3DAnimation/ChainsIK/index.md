---
title: "Reverse kinetics"
description: "For general animations, the engine reads the data in the animated file and then sets them on the joint corresponding to the skeletal skeleton, in which the position of the joints changes according to the position and rotation of the parent joint, which is a process from the root to the end. We generally call it a positive dynamics (FK)."
slug: "ide/component/3danimation/chainsik"
---

<span id="一前言"></span>

## 1. Preface

For general animations, the engine reads the data in the animated file and then sets them on the joint corresponding to the skeletal skeletal skeletal, in which the position of the hyphens changes according to the position and rotation of the parent joint, which is a process from the root to the end.`正向动力学(FK)`。

The reverse is true of `反向动力学(IK)`, where the develpper simply sets the last node position, and the engine calculates the rotation and position of the other node automatically.

Compare to `正向动力学(FK)`，`反向动力学(IK)` More flexible, for example, a role moves its arms, uses `正向动力学(FK)` An animated file is required, and if you want to move your arm to another location, an animated file is required, and if the arm of the character is to reach random location, use `正向动力学(FK)` It's hard because developer can't make endless animations; instead, it's used.`反向动力学(IK)` There is no such question, regardless of where the arm of the role is going, the developer just needs to set the hand position, and the engine automatically calculates the position of the arm, the big arm, node, etc.

> As you can see, after moving Cube node, the role's arm follows Cube.

![1-1](/zh/3.4/ide/component-3danimation-chainsik-1-1.gif)



<span id="二创建chainsik"></span>

## II. Creating ChainsIK

Select a node, click on the Inspect to add the component, and the ChainsIK can be found in the animation option.

![2-1](/zh/3.4/ide/component-3danimation-chainsik-2-1.gif)

ChainsIK component can be added to any 3D node, with no special requirements for node hierarchy. The ease of use of the developer is fine. Add a good component as shown in the graph.

![2-2](/zh/3.4/ide/component-3danimation-chainsik-2-2.png)



<span id="三chainsik的属性"></span>

## III. PROPERTY OF ChainsIK

<span id="31-创建chain-datas"></span>

### 3.1 Creation of Chain Datas

Click the plus sign for Chain Datas right side to create a Chain Datas example.

![3-1-1](/zh/3.4/ide/component-3danimation-chainsik-3-1-1.png)

The creation is illustrated in the figure:

![3-1-2](/zh/3.4/ide/component-3danimation-chainsik-3-1-2.png)

`Name`: The name of the bone data is defined by the developer itself. The name is set by the IK component method of `getChain(name: string)`. If it is not set, the name of `end` node is used by default.

`Type`: Type. There are `position` and `lookAt`.

`position`: Position mode. In this mode, node at the end of the chain reaches as much space coordinates as possible.

`lookAt`: Watch the pattern, under which node at the end of the chain no longer reaches the target space as far as possible, but the bone x axis always points to the target point.

`End`: The last node in the IK chain is also the direct controlled part.

`Root`: The most senior father in the IK chain.

`BoneDatas`: Bones data. After setting `End` and `Root`, the component automatically retrieves node between the two nodes to generate bone data. IK calculations are performed only after ticking.

![3-1-3](/zh/3.4/ide/component-3danimation-chainsik-3-1-3.png)

`FixEnd`: Whether to fix the parent joint at the end. The penultimate joint does not participate in the calculation after ticking.

`alignTarget`: End-to-end towards its mode.

`no`: Unmatched, forward position followed.

`y`: Y axis alignment, often used in hand direction.

`all`: Complete alignment, location and rotation match target.

`Target`: Target audience. The IK chain will follow the location/direction of the object.`Target` Could not close temporary folder: %s `BoneDatas` On node or its son node, otherwise it will cause mistakes.

`enablePoleTarget`: Whether to activate the hint target.

`PoleTarget`: prompt target. For the IK chain, there may be a number of joint configurations for the same target position.`Target` The joints can bend to the left, or to the right, in setting, if the position remains unchanged.`PoleTarget` The joints then try to move towards this object, which can be used to prevent an unnatural bending of the elbow/knee.

`MaxError`: The maximum error allowed. The IK function approaches the target by an iterative algorithm, and the maximum error is set to save the number of calculations and improve performance.

`blendWeight`: IK mixed weights. Controls the mix of IK resolution results and animation data. IK is completely disabled at 0, and IK fully takes over the animation at 1.

`smoothBlendWeight`: Smooth mix weights. When `blendWeight` changes, smooth transitions to new values. The smaller the value, the smoother the transition, to prevent jumps due to a mutation of weights.

`Enable`: Whether this data chain is enabled.



<span id="32-显示编辑工具"></span>

### 3.2 Display editing tools

When you click to display the editing tool, the corresponding property will be shown in the Infoctor.

![3-2-3](/zh/3.4/ide/component-3danimation-chainsik-3-2-3.png)

![3-2-1](/zh/3.4/ide/component-3danimation-chainsik-3-2-1.png)

`ShowBoneNames`: The name of the bone is shown and the name of the bone is shown at the beginning of the bone after the ticking.

​	`BoneNameScale` Skeletal name. Check `ShowBoneNames` Then it will be shown, which is used to resize the name of the bone.

![3-2-4](/zh/3.4/ide/component-3danimation-chainsik-3-2-4.png)

`DebugScale`: Scale. Controls the size of the skeletal chain, adjusted to the needs.



The skeletal chain is shown on the basis of node hierarchy, and the normal skeletal chain is shown in white, so that the skeletal chain contained in ChainDatas is shown in yellow.

![3-2-2](/zh/3.4/ide/component-3danimation-chainsik-3-2-2.png)

`ShowBoneNames`: The name of the bone is shown and the name of the bone is shown at the beginning of the bone after the ticking.

`DebugScale`: Scale. Controls the size of the skeletal chain, adjusted to the needs.



<span id="33-其它属性"></span>

### 3.3 Other

In addition to the various property on Chain Datas, IK component has some property.

![3-3-1](/zh/3.4/ide/component-3danimation-chainsik-3-3-1.png)

`SolverIteration `: The number of times the solver has been overtaken. This program controls the maximum number of IK solvers to balance the accuracy and performance of the solver.

`DirSolverIteration `: Maximum number of IK chains under mode `lookAt`.

`DampingFactor `: The more the value, the smoother the pace of the search, the slower the movement is smoother and the greater the value, the faster the response, but potentially the shaking.

`RunInEditor`: Whether to run in the editor.



<span id="四chainsik的使用"></span>

## IV. USE OF ChainsIK

Here we can use a simple example to demonstrate the basic Ik usage process.

Add a basic role model to the scene.

![4-1](/zh/3.4/ide/component-3danimation-chainsik-4-1.png)



Let us then define our goal: to control the movement of the left arm of the character through the IK function.

First IK component is added to the root of the role and a ChainDatas is created:

![4-2](/zh/3.4/ide/component-3danimation-chainsik-4-2.png)



The node hierarchy of the role and the node of the left arm of the role were found, and the root of the left arm was set on `Root`, where we did not control the finger node, so the end of the skeletal chain was the palm of node.

![4-3](/zh/3.4/ide/component-3danimation-chainsik-4-3.png)



Add a node to the scene to target node and move this node to the character:

![4-4](/zh/3.4/ide/component-3danimation-chainsik-4-4.png)



Here it can be seen that the arm of the role is already moving, but the hands are not moving:

![4-5](/zh/3.4/ide/component-3danimation-chainsik-4-5.png)

This is the palm node, which is not rotated at the end, and we can solve this by adding an empty node. Find a node that corresponds to the left hand palm, add a sub node to this node, and adjust this node to the point of the finger:

![4-6](/zh/3.4/ide/component-3danimation-chainsik-4-6.png)



Then set this node to Ik `End` node ：

![4-7](/zh/3.4/ide/component-3danimation-chainsik-4-7.png)

Now you can see that the palms are working back to normal.







