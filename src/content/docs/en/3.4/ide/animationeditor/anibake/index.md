---
title: "Detailed explanation of animation baking"
description: "The last two documents describe how the time axis animations and Animator Contractorr are used in LayaAir, which will present a special animation optimization program, animated bake. What is animated bake? Animated bakers calculate all animations in advance; all skeletal node projections are stored in memory; GPU directly retrieves the value of the matrix corresponding to node through in-sourcing; and the way in which the paints are rendered. By using animated bakes, the CPU can be reduced in consumption..."
slug: "ide/animationeditor/anibake"
---

The last two documents describe how the time-axis animation and Animator Controller are used in LayaAir, and this article will describe a special animation optimization programme, animated bake. What is animated bake? Animated bake is an advance calculation of all animations; all skeletal node projections are put into memory; the GPU directly uses in-sourcing to extract the matrix values corresponding to node; and the mode of rendering. The use of animated bakes reduces CPU consumption because the GPU animation is more efficient than the CPU animation and can significantly improve performance for the extensive use of skelent animation.

<span id="一从资源商店中导入插件"></span>

## i. Import plugins from Asset Store

Starting with Laya Air3.1, animated bakes by developer can be made [Asset Store](https://store.layaair.com/) Imports the 3D Bones Action Boiling Plugin into LayaAir IDE.

<img src="/zh/3.0/ide/animationeditor-anibake-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

> Refer to document [3D Bones Action Boiling Plugin](/ide/layapackage/layabox/bakeanimation/).



<span id="二使用动作烘焙"></span>

## II. Action baking

Since all the animated objects in the LayaAir project need to be added to Animator Component, we first prepare an animated object with Animator, as shown in figure 2-1

<img src="/zh/3.0/ide/animationeditor-anibake-2-1.png" alt="2-1" style="zoom:50%;" />

(Figure 2-1)

Configure animated state and animated footage in Animator Controller, as shown in figure 2-2

<img src="/zh/3.1/ide/animationeditor-anibake-2-2.png" alt="2-2" style="zoom:50%;" />

(Figures 2-2)

You can see people making animations at this time, as shown in animations 2-3.

<img src="/zh/3.0/ide/animationeditor-anibake-1-3.webp" alt="2-3" style="zoom:50%;" />

(Animation 2-3)

The animation at this time uses the CPU to calculate the skeleton information to play the animation. Next, we will use animation baking and use the GPU to calculate the animation data.

In the menu bar, click on the Panel and select the Action bake, as shown in Figure 2-4

![2-4](/zh/3.1/ide/animationeditor-anibake-2-4.png)

(Figures 2-4)

The action baker plugin can be opened, as shown in Figure 2-5

<img src="/zh/3.1/ide/animationeditor-anibake-2-5.png" alt="2-5" style="zoom:80%;" />

(Figures 2-5)

Parameter Description:

`目标节点`: skelletal animation node;

`忽略骨架`: Ignore bones node when creating animated skins;

`帧数`: how many frames per second (the thiner the larger the number of moves and the more linear the required number of texture Maps);

From the plugin, it is understood that to make animated bakes of the animator on top, node containing Animator component needs to be dragged into the plugin, as shown in figure 2-6.

<img src="/zh/3.1/ide/animationeditor-anibake-2-6.gif" alt="2-6" style="zoom:80%;" />

(Animation 2-6)

After clicking `烘焙动作`, animated baking started.

> Animation bakes animated animated drawings do not support animated integration.

The animation baked data file will be generated in the directory with the node name "DanDing".

> Note: The directory name for generating the data file is the name of node

Let's see what data files have been generated, as shown in figure 2-7.

<img src="/zh/3.0/ide/animationeditor-anibake-1-7.png" alt="2-7" style="zoom: 50%;" />

(Figures 2-7)

Among them, in the Danding directory

- anim directory: animated.lani files (many animated files are available)

- Mesh directory: deposited in model file

- DanDing.ktx: Data files after baking, in the format of ktx texture pictures, used to store calculated animation data

- DanDing.controller: 3D Animator Contractor file renamed as node

- DanDing.lh: Saves prefab after baking, which can be used directly. Click on prefab, you can see it in the back of figure 2-7. SimplifiedSkinned MeshRenderer component is configured on model node, with baked data files.

  

We can then use the code directly or drag prefab directly into the scene. In the LayaAir example, we can see a large number of baking animations and a significant increase in efficiency, as shown in figures 2-8.

<img src="/zh/3.0/ide/animationeditor-anibake-1-8.png" alt="2-8" style="zoom: 50%;" />

> Pre-baked skeletal animation example: [Engine API Examples](/3.x/demo/?category=3D&group=8&name=6)



Sometimes, when baked by developer, the weapon is lost on the hand of the model. This is because the hand of the model is not tied to the weapon. It is tied to the arm as the son of the hand.

>"hierarchy structure" is not the only way to check whether or not the weapon is bound. Using the weapon node as the arm node node ensures that the two are tied to prevent re-baking.

For example, in Figure 2-9, two weapons node do not act as a son of two hands node, and it is not certain that the hands are tied to the weapon node (which needs to be determined in the light of the circumstances).

<img src="/zh/3.1/ide/animationeditor-anibake-2-9.png" alt="2-9" style="zoom:80%;" />

(Figures 2-9)

At this point, two weapons node as the son of two hands node node, as shown in figure 2-10, will be bound.

<img src="/zh/3.1/ide/animationeditor-anibake-2-10.png" alt="2-10" style="zoom:80%;" />

(Figure 2-10)



<span id="三烘焙多个动画"></span>

<span id="2-baking-multiple-animations"></span>


## iii. Breading multiple animations

Usually, the Animator has a lot of animations, so you can bake all animations once and for all, as shown in figure 3-1.

<img src="/zh/3.0/ide/animationeditor-anibake-2-1.png" alt="3-1" style="zoom:50%;" />

(Figure 3-1)

When DanDing node is re-painted, several animations are baked, as shown in figure 3-2.

<img src="/zh/3.0/ide/animationeditor-anibake-2-3.png" alt="3-3" style="zoom:50%;" />

(Figures 3-2)

Multiple animation lani files are generated in the anim directory.

After opening the controller file, you can see that all animation states have been created, and you can just use the prefab directly later.



