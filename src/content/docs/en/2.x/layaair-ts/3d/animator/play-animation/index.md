---
title: "Play animation"
description: "LayaAir 2.x tutorial on Play animation."
slug: "layaair-ts/3d/animator/play-animation"
---

##### *version :2.1.0beta   Update:2019-6-13*

### Get animated components

Copy the exported resource to the project`bin/res`Under the directory, the role resources are loaded through code. If loaded directly into the scene, you will find that the animation will play automatically. How do we control the playback of animation?

The Prite3D class of LayaAir 3D engine provides`getComponent()`Method to get the components on the model. Animator animation component is given by default by the engine when the animated model is loaded and created, so we can get it, refer to the following code.


```typescript

//Get role animated components
var ani= role3D.getChildAt(0).getComponent(Laya.Animator);
```


Open the. LH file to view, and the animation component is bound to the sub-object of the model, so it uses`getChildAt(0)`Get the sub-object model through it. Then pass`getComponent(Laya.Animator)`Method Get the animation component.

**Tips: Sometimes in. LH or. LS files, there are multiple parent-child hierarchies. It's impossible for animation components to be on the first level, maybe on the second level, maybe on the third level. Most of the levels of animation components are agreed with art in advance. After confirming the hierarchy, we can get the model through getChildAt (), or getChildByName (), and then get the animation component.**

Another alternative is to open. LS or. LH to see the hierarchical relationship of the animated component model before acquiring the animated component, and then to get the model and the animated component.

#### Playback control

How can you play only one action when you get the animation component? There are two ways to control and switch actions.

And in this example, the animation is not split in Unity. We use the default animation of the model.**Take 001**The plug-in only exports an animation parsing file in. LaNi format.

Therefore, in order to control the playback of one of the animations, we need to add custom animation clips in the code, and set the start and end frame rates in the animation clips.

View Animator Animation Components`play() `METHODS The specific parameters of the method are as follows:

![](/zh/2.x/layaair-ts/3d-animator-play-animation-1-166690fb.png)<br> (Figure 1)

If you need to play a frame of animation to a frame, you can create additional animation state (fragments) based on the original animation.`AnimatorState`The latest Animator class provides`addState() `Instance method, which allows developers to create animation clips and define names, and then play through the play (animation clip name) method. After that, let's play the animation. The code is as follows:

**Whether the animation cycle can be checked in the animation properties of the Unity editor, and the engine will follow its settings for animation playback after export. See loop time selection boxes in Figures 5 and 6! Or create an AnimatorState animation status setting isliooping property to true**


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


After compiling and running, the effect is as follows: only 10-20 frames of Stand stand animation clips are played in a loop.

![](/zh/2.x/layaair-ts/3d-beginners-animation1-4-c0a26370.gif) <br> (Figure 2)

#### Define animation clip playback in Unity

Unity can segment the animation and name the clip. When the exported resources are controlled, they can be animated by name, which is convenient for developers to use. (in this way, when exporting resources, animation parsing files are added to increase the number of HTTP accesses. Developers can choose which method to use according to the actual situation.)

The segmentation method of animation fragments in unit is as follows:

1) Select the model file in Resource Manager, on the right**Inspector**Selection in Interface**Animations**The default animation appears**Take 001**Click to edit the custom name, click the plus sign to add the animation fragment, and modify the start and end frames of the fragment (Figure 3).

Tips: If you want to play animation in the game, please check the figure below.**Loop Time**Options.

![](/zh/2.x/layaair-ts/3d-beginners-animation1-5-af4c158c.png) < br > (fig. 3)

In this example, a total of four actions, according to the number of animation frames provided by the art, are modified and increased to four animation fragments (Figure 4).

![](/zh/2.x/layaair-ts/3d-beginners-animation1-6-9d4a4bd3.png)<br> (Figure 4)

After the modification, the corresponding animation files will be added to the resource manager model, so the animation controller needs to be modified to add the newly generated animation fragments to the animation controller, otherwise the complete animation resource parsing file can not be exported (Fig. 5).

![](/zh/2.x/layaair-ts/3d-beginners-animation1-7-c02993d7.png)<br> (Fig. 5)

After completing the above steps, we re-export and generate 4. Lani animation parsing files in the exported resources.

Modify the sample code and use the way of playing the animation name. The effect is as follows (Figure 6).


```typescript

onComplete(){
//.................
		var monkey = Laya.Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh") as Laya.Sprite3D;
        //Load to scene
       	scene.addChild(monkey);
        //Let the camera point to the character.
        camera.transform.lookAt(monkey.transform.position,new Laya.Vector3(0,1,0));
    	//Get Animated Component
    	var ani = monkey.getComponent(Laya.Animator) as Laya.Animator;
		//Play Attack Status
        ani.play("attack");
		//Waiting for animation to be played
        Laya.timer.frameLoop(1,this,function(){
            //If the current state played is finished once
            if(ani.getCurrentAnimatorPlayState().normalizedTime >= 1){
                //Back to your standing.
                ani.play("stand");
            } 
        });
}

```


![](/zh/2.x/layaair-ts/3d-beginners-animation1-8-3128c1bd.gif) < br > (fig. 6)
