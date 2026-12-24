---
title: "Animation Status"
description: "LayaAir 2.x tutorial on Animation Status."
slug: "layaair-ts/3d/animator/animation-state"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

In the front**Play animation**In this section, we simply use AnimatorState animation status. He can specify the animation to play a frame to a frame, and can create additional animation clips (fragments) on the basis of the original animation. In this section, we explain the animation state in detail.

![](/zh/2.x/layaair-ts/3d-animator-animation-state-1-9d0abe0e.png)<br> (Figure 1)

After looking at the API, we can look at the previous code to understand better. Animation status can also be added to scripts, which will be introduced separately in a later section.


```typescript

//Get the elves.
var monkey = Laya.Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh") as Laya.Sprite3D;

this.scene.addChild(monkey);
//Get role animated components
var ani = monkey.getChildAt(0).getComponent(Laya.Animator) as Laya.Animator;
//Create animated action state
var state1 = new Laya.AnimatorState();
//Set the name of the action state
state1.name = "hello";
//Sets the starting time of the action state play (the starting time and the end time are set at a percentage value of 0-1) the time point/ total animated time to intercept
state1.clipStart = 10/40;
//Set the end time for action status play
state1.clipEnd = 20/40;
//Get the default animated value to Clip (the default animated image of Unity's array below 0)
state1.clip = ani.getDefaultState().clip;
//Whether animated playbacks are looped
state1.clip.islooping = true;
//Add Animation Status to Animation Component
this.ani.addState(state1);
//Play Animation
this.ani.play("hello");
```
