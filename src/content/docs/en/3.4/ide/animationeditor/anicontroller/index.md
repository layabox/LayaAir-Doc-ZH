---
title: "Detailed explanation of animation state machine"
description: "LayaAir IDE's animation state machine, suitable for 2D and 3D."
slug: "ide/animationeditor/anicontroller"
---

LayaAir IDE's animation state machine, suitable for 2D and 3D.

For the function introduction in this article, if it is a common operation between 2D and 3D, 3D will be used as an example by default. If there are differences between 2D and 3D, additional explanations will be given for the differences.

> With the upgrade of the version, some details of the screenshots in the document may vary slightly, depending on the actual version of IDE, and if the changes are significant, we will adjust in time to provide feedback on the official customer service.



<span id="一概述"></span>

## 1. Overview

Let’s first understand what an animation state machine is and its components, and then we’ll learn more about each part later.

First, Animator Contractor `Animator` allows us to define animated state, and the transition conditions between animated state, to drive 3D objects to display different animations and display different behaviors. The following parts of Animator Controller are made up:

- Animator Contractor component `Animator Component`: is a component on Sprite3D to control the interface between Animator Controller.
- Animator Contractor file `Animator Controller`: is a file that executes the whole state machine logic, drives animated state run, executes state switch. The driver parameters are also defined and can be driven by code logic, and then by these parameters.
- Animated state `Animator State`: is an animated state of the state machine that performs the animated logic, defines the animated version of the animation that can change the playing position of a single animated image, the time, the hierarchy, etc.
- Animated switch `Animator Transition`: consists of parameters and comparative conditions, which are changed to the same animation state when the condition is met. Each state, you can create multiple to other status changes.

Through the following figure, you can clearly understand the relationship between these four parts, as shown in Figure 1-1:

![1-1](/zh/3.0/ide/animationeditor-anicontroller-1-1.png)

(Figures 1-1)



<span id="二动画状态机组件"></span>

## 2. Animation state machine component

We need to play animators and objects that use Animator Controller to add `Animator` Compont, which is an interface to control Animator Controller, and we will see below `Animator` Compont.



<span id="21-场景中的节点添加"></span>

#### 2.1 Node addition in the scene

Any node added to the scene can be added to Animator Contractor component. The following introductions take Cube as an example. After first creating a cube node, **Select Cube none**.00] the editor 's `Add Component` panel can be added to the `Animator` component. As figure 2-1 shows: 

![2-1](/zh/3.0/ide/animationeditor-anicontroller-2-1.gif)

(Animation 2-1)



<span id="22-预制体中添加"></span>

#### 2.2 Added to prefab

We can not only add animation state machine components to nodes in the scene, but also create them in prefabs.

> If you do not understand prefab, please consult the prefab document [< prefab module >](/ide/assets/prefab/).

From an operational point of view, there is no essential difference between creating on the scene and creating in a prefab.

The main differences are:

- Node is created in the scene. It applies to an animation only once.
- Created in prefab, applies to situations where multiple animations are required.



<span id="23-默认添加"></span>

#### 2.3 Added by default

In some cases, the component `Animator` automatically adds to node, as shown in figure 2-2, and when we import a FBX model file into the scene, the default adds `Animator` component.

![2-2](/zh/3.0/ide/animationeditor-anicontroller-2-2.png)

(Figures 2-2)



<span id="24-组件属性"></span>

#### 2.4 Component properties

`Animator` Component's property as shown in Figure 2-3:

![2-3](/zh/3.0/ide/animationeditor-anicontroller-2-3.png)

(Figures 2-3)

`Controller` : used `Animator Controller ` I've got it. `Animator` Component, still cannot open Animator Contractor, we need to create the Animator Contractor file, which will be described in the next chapter.

`Culling Mode`: Discreet mode,`Always Animate ` The video shows an animated image of the video, which shows that the camera is not visible.`Cull Completely ` This means that all updates of the animation are stopped when the camera is not visible.

`Sleep`: Whether the animation has been finished or not to stop the update. Because in LayaAir, the last of the loops that will continue after the animation has been played, Sleep can be checked to stop the update. For example, adding an animation to a cube in the scene, as shown in animation 2-4, finally seeing that the cube is no longer moving.

![2-4](/zh/3.0/ide/animationeditor-anicontroller-2-4.gif)

(Animation 2-4)

At this time, uncheck the Sleep option and add an animation script to the CubeAnimation animation node. The added code is as follows:

```typescript
...
import Vector3 = Laya.Vector3;
...

export class AnimationScript extends Laya.AnimatorStateScript {
    ...
    private model: Laya.Sprite3D;
    
    /**@internal */
    setPlayScriptInfo(animator: Laya.Animator, layerindex: number, playstate: Laya.AnimatorState) {
        ...
        this.model = animator.owner as Laya.Sprite3D;//Get Cube node
    }

    ...
    
	/**
    * Execute on animated status exit.
    */
    onStateExit(): void {
        console.log("动画退出了");
        //Move Operations
        let position = new Vector3(1, 1, 1);
        this.model.transform.translate(position);
    }
}
```

In the script, when the animation ends, the model is translated. However, since the Sleep option is not checked, the last frame will still be looped continuously after the animation is played, which is the final still state of animation 2-4. Therefore, it is impossible to control the position of the Cube to achieve the translation effect. When Sleep is checked, after the animation is completed, the panning effect can be displayed.



<span id="三动画状态机文件"></span>

## 3. Animation state machine file

`Animator Controller` is a file used to execute the whole state machine logic, drive animated state run, execute state switch.



<span id="31-创建动画状态机文件"></span>

#### 3.1 Create animation state machine file

In the Project panel, an animation state machine file can be created in any directory. As shown in animation 3-1:  

![3-1](/zh/3.0/ide/animationeditor-anicontroller-3-1.gif)

(Animation 3-1)



<span id="32-自动创建动画状态机文件"></span>

#### 3.2 Automatically create animation state machine files

For a Fbx model file with mesh and animated information, as shown in figure 3-2, the Fbx file was imported, LayaAir The 3.0 editor has identified this Fbx file as having `Animator` Property, and you can set whether you can turn on the compression.

![3-2](/zh/3.0/ide/animationeditor-anicontroller-3-2.png)

 (Figures 3-2)

When we drag the Fbx model into the scene, the Animator Contractor will automatically be added. Open`Animation` panels will automatically create the Animator Contractor file, as shown in Figure 3-3:

![3-3](/zh/3.0/ide/animationeditor-anicontroller-3-3.gif)

(Figures 3-3)

In this case, the LayaAir 3.0 has automatically created the `Animator Controller` file for us, and the next step is to edit the Animator Contractor.



<span id="33-打开动画状态机"></span>

#### 3.3 Open animation state machine

When we click on the Animator Controller file, we can click on the `Animator Controller` panel to open the Animator Controller, as shown in figure 3-4.

![3-4](/zh/3.0/ide/animationeditor-anicontroller-3-4.png)

(Figures 3-4)

LayaAir Sprite 3D of the 3D engine. `getComponent()` The method to get a component on the model. The model that led the drawing was given by the engine by default when the image was loaded.`Animator` Animation component, so we can get:

```typescript
//Acquire state machine
this.animator = this.target.getComponent<Laya.Animator>(Laya.Animator);
```

> Note: This code is derived from the "Animator" scene of "3D getting started starting example".



<span id="34-编辑动画状态机"></span>

#### 3.4 Edit animation state machine

 `Animator Controller` In the panel, some routine operations can be performed, as shown in the moving figure 3-5, and in the following chapter we will introduce animated presentation and operation. 

![3-5](/zh/3.0/ide/animationeditor-anicontroller-3-5.webp)

(Animation 3-5) 



<span id="35-动画状态机分层"></span>

#### 3.5 Animation state machine layering

By default, there is only one default layer of an Animator Contractor file `BaseLayer`, as shown in figures 3-6, for example, a routine action of a role model (stand by, run, attack), and we just need one default layer.

<img src="/zh/3.0/ide/animationeditor-anicontroller-3-6.png" alt="image-20221205162952720" style="zoom: 80%;" /> 

(Figures 3-6)

But we can also create more layers. What kind of problems can multiple layers be used to solve? Just imagine if you want to develop a third-person shooting game, then you definitely want the animation of the body to be divided into upper and lower parts. The upper part will animate based on the aiming position and whether to shoot, and the lower part will animate based on movement. Therefore, more complex requirements can be solved by layering. As shown in Figure 3-7, we added another layer and named it Layer1.

<img src="/zh/3.0/ide/animationeditor-anicontroller-3-7.png" alt="image-20221205164319707" style="zoom: 80%;" /> 

(Figures 3-7)

<span id="351-图层的属性"></span>

##### 3.5.1 Layer properties

Each layer has some parameter attributes, as shown in Figure 3-8:

<img src="/zh/3.0/ide/animationeditor-anicontroller-3-8.png" alt="image-20221205164500506" style="zoom: 80%;" /> 

(Figures 3-8)

**1.** `Name`: name of layer.

**2.** `Play On Wake`: Whether the level of animation is played by default.

**3.** `Blending Mode`: Animation mix:

- `Override`: Overwrite, indicating that the animation of the current layer covers other levels of animation, such as the fact that the right hand is unable to play other animations at the time of the firing;
- `Additive`: Add that the amount of animation on the current level is added to the other layers, such as when shooting is played, the swings on the hands or standing are also retained.

**4.** `Default Weight`: The weight of the animation layer must be the default Base Layer 1. If set at 0, the animation of the current layer will not be shown, 1 will be played, and an animation will be shown between 0-1 using a similar combination, such as the previously mentioned mobile side shooting, and if set at 0.5, the firing animation will be carried only near the neck.

Through the code, we can obtain the desired layer, using the Animator method of `animator.getControllerLayer(layerIndex)`, defined as follows:

```typescript
    /**
     * Get the control layer.
     */
    getControllerLayer(layerIndex: number = 0): AnimatorControllerLayer {
        return this._controllerLayers[layerIndex];
    }    
```

To give an example of using this method:

```typescript
//Get BaseLayer Level Animator Corntroller Layer
let animatorControllerLayer : Laya.AnimatorControllerLayer = this.animator.getControllerLayer(0);
//Get the default animated state of the current BaseLayer layer
let defaultState = animatorControllerLayer.defaultState;
```

**5.**`Avatar Mask`: Action mask, after doing mask, the selected upper action will block the lower level action.

Suppose there are two layers, as shown in Figure 3-9, fight and congratulate,

![3-9](/zh/3.0/ide/animationeditor-anicontroller-3-9.png)

(Figures 3-9)

After setting the Blending Mode attribute to overwrite, the action of the congratulate layer will overwrite the action of the fight layer. The congratulate effect is shown in Figure 3-10.

![3-10](/zh/3.0/ide/animationeditor-anicontroller-3-10.webp)

(Animation 3-10)

The coverage at this time is to cover all the fight actions. If you want the upper body to be in fight action and the lower body to be in congratulate action, then action masking is needed. First, let’s take a look at the fight action in Figure 3-11 for easy comparison. .

![3-11](/zh/3.0/ide/animationeditor-anicontroller-3-11.webp)

(Animation 3-11)

In Assets panel, after adding `AvatarMask`, as shown in figures 3-12, prefab or model resources can be added, selecting prefab and then clicking on the `Import Skeleton` button.

![3-12](/zh/3.0/ide/animationeditor-anicontroller-3-12.png)

(Figures 3-12)

After importing the skeleton, the selected part is the place to be masked. As shown in Figure 3-13, the skeleton of the lower body is checked here, so the movement of the lower body needs to be blocked.

<img src="/zh/3.0/ide/animationeditor-anicontroller-3-13.png" alt="3-13" style="zoom: 80%;" />

(Figures 3-13)

Originally, the action of the congratulate layer would block the action of the fight layer, and all would be blocked. Now, add AvatarMask to the congratulate layer. According to the settings just made, the congratulate layer only blocks the lower body movements of the fight layer. That is, the upper body is still the movements of the fight layer and is not covered, and the movements of the lower body are blocked and become the movements of the congratulate layer. The effect is shown in the animation 3-14.

![3-14](/zh/3.0/ide/animationeditor-anicontroller-3-14.webp)

(Animation 3-14)

As you can see, the upper body is in fight action and the lower body is in congratulate action. This is how action masking is used.

> This is only the most basic of the uses, and if there is only one animation layer, such as an animated mask for the lower half of the light animated layer, then only the lower half is shown.



<span id="352-图层的参数"></span>

##### 3.5.2 Layer parameters

Each layer can add some parameters, as shown in Figure 3-15. These parameters are specifically used in animation switching. We will introduce them in Chapter 5 Animation Switching.

<img src="/zh/3.0/ide/animationeditor-anicontroller-3-15.webp" style="zoom:50%;" /> 

(Animation 3-15)

Currently in LayaAir, we can add these three parameters:

- `Float`: Floats
- `Bool`: Boolean
- `Trigger`： trigger



<span id="四动画状态"></span>

## 4. Animation status

Animated state `Animator State` is an animation state in Animator Controller, which corresponds to an animated state for each state, so it is called animated state. The logic used to execute animated drawings, defining animated playable property, changes the playing position, time, etc.



<span id="41-系统状态"></span>

#### 4.1 System status

When the animation state machine is created, 2 system states will be created by default, as shown in Figure 4-1:

<img src="/zh/3.0/ide/animationeditor-anicontroller-4-1.png" alt="image-20221205174722419" style="zoom:33%;" /> 

(Figure 4-1)

Any state `AnyState`: When we have to perform a switch when the condition is met, regardless of the current state, the switch can be defined as starting from that state.

Enter `Entry`: Enter the state where the switch from that state to the default state is performed first when entering an Animator Contractor.

When creating **Substate Machine**, an additional exit state will be created by default, as shown in figure 4-2: 

![4-2](/zh/3.0/ide/animationeditor-anicontroller-4-2.png)

(Figures 4-2)

> See chapter VII for the content of the sub-state machine.

Quit`Exit`: An switch to that state can be performed when it is necessary to exit the sub-state machine.



<span id="42-创建动画状态"></span>

#### 4.2 Create animation state

<span id="421-新建动画状态"></span>

##### 4.2.1 Create new animation state

In the animation state machine panel, right-click on a blank space and click Create Empty Node. As shown in animation 4-3:

![4-3](/zh/3.0/ide/animationeditor-anicontroller-4-3.webp)

(Animation 4-3)

<span id="422-拖入一个动画状态"></span>

##### 4.2.2 Drag into an animation state

In the Project panel, you can drag an action file under Fbx to the Animator panel, as shown in animation 4-4:

![4-4](/zh/3.0/ide/animationeditor-anicontroller-4-4.webp)

(Animation 4-4)

At this point, we can already play an animation automatically. This is the most basic and simple usage. No additional work is required to make LayaMonkey move!

<img src="/zh/3.0/ide/animationeditor-anicontroller-4-5.webp" style="zoom:50%;" /> 

(Animation 4-5)



<span id="43-动画状态属性"></span>

#### 4.3 Animation state attributes

As each animation state in the animation state machine, we can make separate settings for this state, as shown in Figure 4-6:

![4-6](/zh/3.0/ide/animationeditor-anicontroller-4-6.png)

(Figures 4-6)

<span id="431-基础属性"></span>

##### 4.3.1 Basic attributes

`Name`: Animated state name, which can be used to play animation in code.

`Is Looping`: Whether to play in loop.

`Speed`: Animation speed.

`Cycle Offset`: Cycle deviation, based on deviations from the start of play, only works for the first time (between 0-1 and 0-1) of animated.

`Clip Start`: The origin of animated files (between 0-1).

`Clip End`: The position where animation files are stopped (between 0-1).

`Clip`: Animation file (.lani).

> Note: Parameter "Cycle Offfest" does not affect the integrity of animated play, for example, "Clip Start" is set to 0, "Clip End" is set to 1, and "Cycle Offset" is set to 0.8, so that animated play starts at 0.8, and then returns to 0.8 for a loop.

Usually the animation files contained in the Fbx file will be automatically associated by dragging them into Animator, as shown in Figure 4-7:

![4-7](/zh/3.0/ide/animationeditor-anicontroller-4-7.png)

(Figures 4-7)

<span id="432-切换列表"></span>

##### 4.3.2 Switch list

`AnimatorTransition`: All animations linking to other animation status are listed, as shown in figure 4-8: 

![4-8](/zh/3.0/ide/animationeditor-anicontroller-4-8.png)

(Figures 4-8)

The single machine `New State -> New State 0` can open the detailed panel of AnimatorTransition, double-click ` New State -> New State 0`, with a change of name, as shown in figure 4-9 of the figure:

![4-9](/zh/3.0/ide/animationeditor-anicontroller-4-9.webp)

(Animation 4-9) 

<span id="433-solo与mute"></span>

##### 4.3.3 Solo and mute

Solo and mute: Two check boxes. Solo means that only this switch is effective. Mute is equivalent to disabling this animation switch, as shown in Figure 4-10:

![4-10](/zh/3.0/ide/animationeditor-anicontroller-4-10.png)

(Figures 4-10)

**Notice:**

> Solo and mute can both be selected in multiples, but the priority is in the order of addition and will be explained in the 5.5 switch priority.

> Conditions are satisfied over Solo/Mute and there will be no transition if conditions are not met, which will be explained in the 5.5 shift of priority.



<span id="五动画切换"></span>

## 5. Animation switching

The process of transitioning from one state to another is animation switching, which consists of parameters and comparison conditions. When the conditions are met, it will switch to the corresponding animation state. For each state, multiple transitions to other states can be created.



<span id="51-创建动画切换"></span>

#### 5.1 Create animated transitions

After we create the animation state, by right-clicking the mouse on the previous state and selecting Connection, a point of connection will be created. Drag the mouse to the subsequent animation state and lift the mouse to create an animation switch. Click When this connection is established, click the delete key on the keyboard to delete the connection. As shown in animation 5-1:

<img src="/zh/3.0/ide/animationeditor-anicontroller-5-1.webp" style="zoom:50%;" /> 

(Animation 5-1)

When we connect New State 0, New State 1, and New State 2 from New State, New State will continue to switch to New State 0 without adding any conditions, because New State 0 is the first to connect.



<span id="52-设置为默认"></span>

#### 5.2 Set as default

When we create multiple animation states, if we want to set a certain animation state as the entry state, we can right-click the animation state and select Set as Default, as shown in Figure 5-2:

<img src="/zh/3.0/ide/animationeditor-anicontroller-5-2.webp" style="zoom:50%;" /> 

(Animation 5-2)

> Note: When we create the first animated state, this state will be set by default as default, of course, we can change to another animated state as default at any time.



<span id="53-动画切换属性"></span>

#### 5.3 Animation switching properties

When you click on a connection, you can see the properties of animation switching, as shown in Figure 5-3, which are used to handle the animation adjustment effect of animation switching.

![5-3](/zh/3.0/ide/animationeditor-anicontroller-5-3.png)

(Figures 5-3)

`Exit Time`: A normalized time from 0 to 1, specifying the percentage of animation playback at which a transition starts. For example, 0.85 means the transition begins at 85%. Exit Time behaves like a float parameter, but cannot itself be set as a parameter.

`Transstartoffset`: This time is a 0-1 statization time, the time shift of the target state, i.e., from which point the target state animated is played. For example 0.5, the target state is shown as an animated from 50%.

`Transduration`: This time is a 0-1 homogenization time to define the percentage of time the latter animated state continues to be played when the state is switched to the target state. For example 0.15, when the animation is shown to the target animated 15%, stop the animation.

**Notice:**

> - Animated 1 and animated 2 are shown simultaneously during transition. When transition time ends, animated 1 stops playing completely, while animated 2 enters the next transition judgement.
>
> - When the transition time is 0, animated 1 will be changed directly to animated 2.
>

`Exit By Time`: Whether Exit Time is valid or if not ticked, the animation is directly switched to the next animation.

Animation 5-3-1 and Animation 5-3-2 are the comparison effects of checking Exit Time and not checking it respectively. Obviously, if not checking, the animation will not be connected.

<img src="/zh/3.0/ide/animationeditor-anicontroller-5-3-1.webp" style="zoom:40%;" /> <img src="/zh/3.0/ide/animationeditor-anicontroller-5-3-2.webp" style="zoom:40%;" /> 

(Animation 5-3-1) (Animation 5-3-2)



<span id="54-动画切换条件"></span>

#### 5.4 Animation switching conditions

State switch can have one condition, multiple conditions, or no conditions. If the switch is not conditional, the animation system will also use Exit Time as the only condition, triggering the switch when it arrives. If there are multiple conditions, the default is a " or " relationship, either condition is satisfied, triggers the switch; only the ticking is done.`Enable And Operation`（`isAndOperEnabled`, the default closes) before all conditions are met to trigger the switch.

Currently in LayaAir, we can add these three parameters:

<span id="541-float浮点数"></span>

##### 5.4.1 Float: Floating point number

As shown in the animated picture 5-4, let's take a look at how to set the Float condition. First, we must define a Float parameter. Secondly, in the condition, you can select the Float parameter. Less or Greater will be selected on the right, and finally you can fill in the value. Then the meaning of animation 5-4 is that when Float is greater than 0.5, switch New State to New State0.

> Note: When defining this float parameter, you can set default value, e. g. 1, then if the Float parameter Greater 0.5 is conditioned, the condition is set and the status is changed directly when running

![5-4](/zh/3.0/ide/animationeditor-anicontroller-5-4.webp)

 (Animation 5-4)

The conditions can be met through code, the code is as follows:

```typescript
//To meet the conditions for switching state by setting the value of the 'Float 'parameter
this.animator.setParamsNumber( "Float" , 2 );
```

The running effect is as shown in Figure 5-5:

<img src="/zh/3.0/ide/animationeditor-anicontroller-5-5.webp" alt="5-5" style="zoom:67%;" />

(Animation 5-5)

<span id="542-bool布尔"></span>

##### 5.4.2 Bool：Boolean

As shown in the animated picture 5-6, let's take a look at how to set the Bool condition. First, we must define a Bool parameter (either true or false). Secondly, in the condition, we can select the Bool parameter, and finally we can check true or false. . Then the meaning of animation 5-6 is that when Bool is true, switch New State to New State0.

> Note: When this Bool parameter is defined, you can set default value, e. g. true, then if the Bool parameter true is conditioned, the condition is set and the status is changed directly when running 

![5-6](/zh/3.0/ide/animationeditor-anicontroller-5-6.webp)

(Animation 5-6)

The conditions can be met through code, as follows:

```typescript
//To meet the conditions for switching state by setting the value of the 'Bool' parameter
this.animator.setParamsBool( "Bool" , true );
```

The running effect is as shown in Figure 5-7:

<img src="/zh/3.0/ide/animationeditor-anicontroller-5-7.webp" alt="5-7" style="zoom:67%;" />

(Animation 5-7)

<span id="543-trigger触发器"></span>

##### 5.4.3 Trigger:

As shown in the animated picture 5-8, let's take a look at how to set the Trigger condition. First, we must define a Trigger parameter (either true or false). Secondly, in the condition, we can select the Trigger parameter. Then we can use triggers through code later to switch New State to New State0.

![5-8](/zh/3.0/ide/animationeditor-anicontroller-5-8.webp)

(Figures 5-8)

The conditions are met through code, as follows:

```typescript
//To meet the conditions for switching state by triggering Trigger
this.animator.setParamsTrigger( "Trigger" );
```

The running effect is as shown in Figure 5-9:

<img src="/zh/3.0/ide/animationeditor-anicontroller-5-9.webp" alt="5-9" style="zoom:67%;" />

(Animation 5-9)

<span id="544-多个参数使用"></span>

##### 5.4.4 Use of multiple parameters

Of course we can define multiple parameters, but in this case it is more efficient to name the parameters. Modify the name as shown in the animation 5-10:

![5-10](/zh/3.0/ide/animationeditor-anicontroller-5-10.webp)

(Animation 5-10)

After modifying the name, you can edit the switching conditions more clearly, as shown in Figure 5-11:

![5-11](/zh/3.0/ide/animationeditor-anicontroller-5-11.png)

(Figures 5-11)

**Caution: One of these conditions can trigger animation, not a relationship.**



<span id="55-切换优先级"></span>

#### 5.5 Switch priority

If there are multiple animation states in one animation state, let's take a look at the priority.

- When there are no conditions, or when they are met, there is no choice between solo and mute, as shown in figures 5-12:

![5-12](/zh/3.0/ide/animationeditor-anicontroller-5-12.png)

(Figures 5-12)

At this time, the Stand animation will be played after the Attack animation is played, because the Stand animation is the first one.



- When there are no conditions, or both, and if a solo is chosen, as in figure 5-13:

![5-13](/zh/3.0/ide/animationeditor-anicontroller-5-13.png)

(Figures 5-13)

At this time, the Run animation will be played after the Attack animation is played, because solo is selected for the Run animation.



- When there are no conditions, or if they are met, if all solo is chosen, as shown in figure 5-14:

![5-14](/zh/3.0/ide/animationeditor-anicontroller-5-14.png)

(Figures 5-14)

At this time, the Stand animation will be played after the Attack animation is played, because even if solo is selected, only one animation switch can be selected, and Stand is the first one in sequence.



- If the conditions of Attack->Stand are not met, Attack->Run conditions are met, but they are still the same as in figure 5-14 above, solo.

At this point, animated by Attack will be played by Run because the conditions of Attack->Stand are not met



- When there are no conditions, or when they are fulfilled, if all are solo, and Attack-> Stand chooses mute, as shown in figure 5-15:

![5-15](/zh/3.0/ide/animationeditor-anicontroller-5-15.png)

(Figures 5-15)

At this point, the Attack animation will be followed by the Run animation, as Attack-> Stand chose the mute.



- When there are no conditions, or if they are met, if both Solo and Mute are selected, as shown in figure 5-16:

![5-16](/zh/3.0/ide/animationeditor-anicontroller-5-16.png)

(Figures 5-16)

At this time, the Attack animation will not switch to any state after playing.



<span id="六动画播放及脚本"></span>

## 6. Animation playback and scripts

In the above chapters, we only need to use simple code to control the state machine to meet the conditions and play the specified animation state. In addition, we can also control the animation playback through code.



<span id="61-播放控制"></span>

#### 6.1 Playback Control

After obtaining the animation state machine component and adding multiple animation states, how to play one of the animations? There are several ways to control and switch actions:

##### 6.1.1 Play()

View`play()` methods in the Animator animation component, with the following methodological parameters:

```typescript
/**
* Play animated.
* @paramname Plays default animations if they are null, otherwise you can play animated clips by name.
* @paramlayerIndex layer index.
* @paramnormalizedTime is the starting time for the normalizing of the play.
*/
play(name: string | null = null, layerIndex: number = 0, normalizedTime: number = Number.NEGATIVE_INFINITY)
```

This is the most basic way to play animation in the animation state machine, through the following code:

```typescript
//Animator Controller, play Run Animation status directly
this.animator.play("Run");
```

Take a look at the running effect, as shown in animation 6-1:

<img src="/zh/3.0/ide/animationeditor-anicontroller-6-1.webp" style="zoom:50%;" /> 

(Animation 6-1) 

The starting position of the animation can also be specified through the parameters of Play():

```typescript
//Animator Controller, directly playing the Stand Animated Status, starting with 50% of the position
this.animator.play("Stand", 0 , 0.5);
```

Take a look at the running effect, as shown in Figure 6-2. Every time the mouse clicks the button, the Stand animation can start playing from the 50% position.

 <img src="/zh/3.0/ide/animationeditor-anicontroller-6-2.webp" style="zoom:50%;" /> 

(Animation 6-2) 

Of course, we can also modify the properties of the animation state through code to play different effects:

```typescript
//Get the BaseLayer layer of Animator Controller, and get the other layer.
let acl: Laya.AnimatorControllerLayer = this.animator.getControllerLayer(0);
//Get animated state
let state = acl.getAnimatorState("Stand");
//Set the name of the action state
state.name = "Stand_new";
//Sets the starting time of the action state play (the starting time and the end time are set at a percentage value of 0-1) the time point/ total animated time to intercept
state.clipStart = 10/40;
//Set the end time for action status play
state.clipEnd = 20/40;
//Whether animated playbacks are looped
state.clip.islooping = true;
//Animator Controller, direct to Stan_new Animation State
this.animator.play("Stand_new");
```

Take a look at the running effect, as shown in Figure 6-3:

<img src="/zh/3.0/ide/animationeditor-anicontroller-6-3.webp" style="zoom:50%;" /> 

(Animation 6-3) 

##### 6.1.2 crossFade()

Animation over blending is used to smoothly transition from one animation state to another within a given amount of time. If one animation jumps to another completely different animation in a short amount of time, the transition usually behaves satisfactorily.

First, look at the method of the Animator animated component `crossFade()` with the following methodological parameters:

```typescript
    /**
     * (a) Integration transition between the current animated state and the target animated state.
     * @paramnameAim Status.
     * @param transitionDuration transition time, the value being the time of the regularization of the current animated state, between 0.0~1.0.
     * @paramlayerIndex layer index.
     * @paramnormalizedTime is the starting time for the normalizing of the play.
     */
    crossFade(name: string, transitionDuration: number, layerIndex: number = 0, normalizedTime: number = Number.NEGATIVE_INFINITY)
```

Called through code as follows:

```typescript
//Animator Controller, transition to Run animation
this.animator.crossFade("Run", 0.3);
```

Take a look at the running effect, as shown in Figure 6-4, mixing the standby animation and running animation.

<img src="/zh/3.0/ide/animationeditor-anicontroller-6-4.webp" style="zoom:50%;" /> 

(Animation 6-4) 

<span id="613-暂停动画"></span>

##### 6.1.3 Pause animation

Now that we’ve talked about playing the animation, let’s talk about the pause animation. You can directly use the playback speed of the animation to control the pause and playback of the animation. You can directly set the playback speed of the animation to be paused to 0. To continue playing, you only need to reset the speed to 1.

```typescript
//Pause animation
this.animator.speed = 0.0;
//Play Animation
this.animator.speed = 1.0;
//Half speed for animation.
this.animator.speed = 0.5;
```

Take a look at the running effect, as shown in the animation 6-5:

 <img src="/zh/3.0/ide/animationeditor-anicontroller-6-5.webp" style="zoom:50%;" /> 

(Animation 6-5) 



<span id="62-获取播放状态"></span>

#### 6.2 Get playback status

To get animated playback status, the Animator method `animator.getControllerLayer(layerIndex)`:

```typescript
    /**
     * Get the control layer.
     */
    getControllerLayer(layerIndex: number = 0): AnimatorControllerLayer {
        return this._controllerLayers[layerIndex];
    }    
```

After acquiring `AnimatorControllerLayer`, use the `getCurrentPlayState()` method:

```typescript
    /**
     * Gets the current playing state.
     * @return animated state.
     */
    getCurrentPlayState(): AnimatorPlayState {
        return this._playStateInfo!;
    }
```

Upon acquisition `AnimatorPlayState`, three commonly used methods were obtained to obtain the following:

```typescript
    /**
    * The time of the re-entry of the play state is the number of loops integers and the decimals are the time of the single play.
    */
    get normalizedTime(): number {
    	return this._normalizedTime;
    }

    /**
    * The duration of the current animation is in seconds.
    */
    get duration(): number {
    	return this._duration;
    }

    /**
    * Animator Controller 。
    */
    get animatorState(): AnimatorState {
    	return this._currentState!;
    }
```

Usually we can use `normalizedTime` to determine whether animated state is finished, for example, the following code:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {
    @property( { type: Laya.Label } )
    private label: Laya.Label;  
    @property( { type: Laya.Sprite3D } )
    private target: Laya.Sprite3D; 

    private animator : Laya.Animator;

    onStart() {
        this.label.on( Laya.Event.CLICK, this, this.test );
        //Acquire state machine
        this.animator = this.target.getComponent<Laya.Animator>(Laya.Animator);
    }

    //Run animation of active state machines, using action blending
    test(e: Laya.Event) 
    {
        //Animator Controller, transition to Run animation
        this.animator.crossFade("Run", 0.1);
        //Waiting for animation to be played
        Laya.timer.frameLoop(1,this,()=>{
            //If the current state played is finished once
            if(this.animator.getControllerLayer(0).getCurrentPlayState().normalizedTime >= 1){
                //Back to your standing.
                this.animator.crossFade("Stand", 0.1);
                Laya.timer.clearAll(this);
            } 
        });        
	}
}
```

Take a look at the running effect, as shown in the animation 6-6:

 <img src="/zh/3.0/ide/animationeditor-anicontroller-6-6.webp" style="zoom:50%;" /> 

(Animation 6-6) 



<span id="63-使用状态脚本"></span>

#### 6.3 Using status scripts

For our development needs, being able to play and switch animation states is not enough. We may also need to implement more requirements in each state. For example, when entering or leaving the next state, playing different sound effects, then by adding animation State scripts can be easily implemented, as shown in Figure 6-7. One or more state scripts can be added to each state.

![6-7](/zh/3.0/ide/animationeditor-anicontroller-6-7.png)

(Figures 6-7)

<span id="631-创建脚本"></span>

##### 6.3.1 Create script

Let's see how to create an animation for a standing state by moving figure 6-8. First, in the first place.`项目资源->src` Creates animated script in the directory and then selects Stan state, in `Scripts` Click `+` button, you can hang on to the previously created animation.

![6-8](/zh/3.0/ide/animationeditor-anicontroller-6-8.webp)

(Animation 6-8)

<span id="632-脚本使用"></span>

##### 6.3.2 Script usage

Let's take a look at the animation script we just created. The initial code is as follows:

```typescript
const { regClass } = Laya;
interface AnimatorPlayScriptInfo {
    animator: Laya.Animator;
    layerindex: number;
    playState: Laya.AnimatorState;
}
/**
 * Inherited from Animator StateScript
 * @author ...
 */
 @regClass()
export class AnimationScript extends Laya.AnimatorStateScript {
    /**Animation status*/
    playStateInfo: AnimatorPlayScriptInfo = { animator: null, layerindex: -1, playState: null };

    /**@internal */
    setPlayScriptInfo(animator: Laya.Animator, layerindex: number, playstate: Laya.AnimatorState) {
        this.playStateInfo.animator = animator;
        this.playStateInfo.layerindex = layerindex;
        this.playStateInfo.playState = playstate;
    }
    constructor() {
        super();

    }


    /**
     * Implementation at the beginning of animated state.
     */
    onStateEnter(): void {
        console.log("动画开始播放了");
    }

    /**
     * Animated status running
     * @paramnormalizeTime 0-1 animated state
     */
    onStateUpdate(normalizeTime: number): void {
        console.log("动画状态更新了");
    }

    /**
    * Execute on animated status exit.
    */
    onStateExit(): void {
        console.log("动画退出了");
    }

}
```

AnimationScript inherits from Laya. AnimatorStateScript,`setPlayScriptInfo` is a life cycle function through which the current Script animations are obtained from Compont, Animator Contractor hierarchy, and Animator Contractorr.

> Note: `Laya.AnimatorStateScript` For 3D animated status Script, the parameters are `Laya.Animator` and `Laya.AnimatorState`. 2D animated status Script requests to inherit separate groups `Laya.AnimatorState2DScript` with parameters such as `Laya.Animator2D` and `Laya.AnimatorState2D`, which are not interchangeable.

```typescript
 /**illustrate
     * SetPlayScriptInfo is a life cycle function that must be called if you want to get information from Animator Contractor.
     * Animated by @param animator the current Script
     * @param playerindex where the current Script is Animator Controller hilarchy
     * @param playState The current Antimator Contractor
     */
     setPlayScriptInfo(animator: Laya.Animator, layerindex: number, playstate: Laya.AnimatorState) {
         this.playStateInfo.animator = animator;
         this.playStateInfo.layerindex = layerindex;
         this.playStateInfo.playState = playstate;
     }
```

There are also five methods available to this script:

- onStateEnter: Implementation at the beginning of animated state;

- onStateUpdate: The length of time during which the current state can be implemented in animated state running method normalizeTime;

- onStateExit: perform on animated status exit;

- onStateSwitch: Implementation on switch to new state, where the method can be changed currentState;

- onStateLoop: If animated is set to loop, it is carried out at the end of each cycle;

We can override these methods to execute our own logic when the animation state changes. Simply add some code to see the effect:

```typescript
const { regClass } = Laya;
interface AnimatorPlayScriptInfo {
    animator: Laya.Animator;
    layerindex: number;
    playState: Laya.AnimatorState;
}

/**
 * Inherited from Animator StateScript
 * @author ...
 */
@regClass()
export class AnimationScript extends Laya.AnimatorStateScript {
    /**Animation status*/
    playStateInfo: AnimatorPlayScriptInfo = { animator: null, layerindex: -1, playState: null };

    private isShow: boolean = false;
    private _label: Laya.Label;
    /**@internal */
    setPlayScriptInfo(animator: Laya.Animator, layerindex: number, playstate: Laya.AnimatorState) {
        this.playStateInfo.animator = animator;
        this.playStateInfo.layerindex = layerindex;
        this.playStateInfo.playState = playstate;
        this._label = animator.owner.scene.scene2D.getChildByName("Label");
    }
    constructor() {
        super();
    }

    /**
     * Implementation at the beginning of animated state.
     */
    onStateEnter(): void {
        console.log("动画开始播放了");
        this._label.text = "开始跑动画";
    }

    /**
     * Animated status running
     * @paramnormalizeTime 0-1 animated state
     */
    onStateUpdate(normalizeTime: number): void {
        console.log("动画状态更新了：" + normalizeTime);
        if (normalizeTime > 0.5 && !this.isShow) {
            this.isShow = true;
            this._label.text = "跑动画一半";
        }
    }

    /**
    * Execute on animated status exit.
    */
    onStateExit(): void {
        console.log("动画退出了");
        this._label.text = "退出跑动画";
    }

}
```

The actual operation effect is as shown in the animation 6-9.

<img src="/zh/3.0/ide/animationeditor-anicontroller-6-9.gif" style="zoom:40%;" /> 

(Animation 6-9)



<span id="七子状态机"></span>

## 7. Sub-state machine

A sub-state machine is to create a new state machine inside the state machine. This new state machine is called a sub-state machine.

The function of this state machine is to create another set of states to facilitate the management of complex animation states. For example, the character in the game has standby/run/attack/defense when standing, and another set of standby/run/attack/defense when crouching. Then squatting is a sub-state, because squatting, running, squatting and attacking are all based on the squatting state, so they can independently become a sub-state machine.



<span id="71-创建子状态机"></span>

#### 7.1 Create sub-state machine

As shown in the animation in Figure 7-1, right-click the blank position of the state machine and select Create Node Directory. A node named "New StateMachine" will be generated, which is the sub-state machine. Double-click the sub-state machine to enter the sub-state machine panel. In this panel, you can see three states: enter, any state and exit. These three states belong to the sub-state machine, not the parent state machine. The parent state machine only has entry and any states. 

![7-1](/zh/3.0/ide/animationeditor-anicontroller-7-1.webp)

(Animation 7-1)

Similarly, we can rename the sub-state machine, as shown in Figure 7-2:

![7-2](/zh/3.0/ide/animationeditor-anicontroller-7-2.webp)

(Animation 7-2)



<span id="72-编辑子状态机"></span>

#### 7.2 Edit sub-state machine

For example, we want to put all the character's attack and skill animations into the child state machine and classify them into one category as the character's attack state, while the parent state machine is only used to handle states such as standby, running, dizziness, death, and victory. Then we enter the child state machine, drag in animations such as attacks and skills and connect them, the same as the previous parent state machine. As shown in animation 7-3:

<img src="/zh/3.0/ide/animationeditor-anicontroller-7-3.webp" style="zoom:50%;" /> 

(Animation 7-3)



<span id="73-进入子状态机"></span>

#### 7.3 Entering the sub-state machine

Drag into an animated Attack (Take 001) `enter` State links to this animation, indicating that the default state of the substate machine is Attack. As shown in Figure 7-4:

<img src="/zh/3.0/ide/animationeditor-anicontroller-7-4.png" alt="image-20221222153958334" style="zoom:45%;" /> 

(Figures 7-4)

Then go back to the parent state machine and connect Idle to the substate machine, which actually corresponds to the status of `enter` in the substate machine.

<img src="/zh/3.0/ide/animationeditor-anicontroller-7-5.webp" style="zoom:50%;" /> 

(Animation 7-5)



<span id="74-退出子状态机"></span>

#### 7.4 Exit sub-state machine

If we hope that after the Attack animation ends, the function of the child state machine is completed, and the child state machine exits, returns to the parent state machine, and returns to the Idle state, this process belongs to exiting the child state machine.

In the parent state machine, after returning to the state of the child state machine, you need to continue connecting to other states to make the animation continuous, as shown in animation 7-6:

![7-6](/zh/3.0/ide/animationeditor-anicontroller-7-6.webp)

(Animation 7-6)



