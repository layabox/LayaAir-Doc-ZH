---
title: "Animation I of LayaAir3D"
description: "LayaAir 2.x tutorial on Animation I of LayaAir3D."
slug: "layaair-ts/3d/beginners/animation1"
draft: true
---

At present, LayaAir3D engine has made a lot of adjustments to the animation part. Although the old version of the animation has been retained, it is recommended that developers use new animation components. The new animation Animator component integrates several types of old animation, and saves development time without classifying. It includes skeleton animation, material animation, rigid animation, camera animation and so on.

Animator animation component supports animation exported by unit. After importing unit, skeleton animation model can be integrated edited. Material animation and rigid animation can be edited directly in unit, and then exported and used.

### Character skeleton animation

Skeletal animation of character skins is widely used in 3D games. The animation model of character can be imported into unit to edit, and then exported to LayaAir for use.

#### Animation Editing Steps in Unity

1. Import model. In Unity Explorer, right-click Import New Assets FBX format model resources, mapping resources, and drag the model to the scene, adjust the texture map and save it. In this case, save the scene named "monkey".

2. Create an animation controller. In Unity Explorer, right-click Create Animator Controller and name it according to the animation. In this case, it is called monkey Action.

3. Edit animation controller. Double-click to open the animation controller, the view area will appear animation controller editing interface; click on the right side of the imported model "triangle", where the "playback flag" file is the animation file of the model, the default name is "Take 001", drag it to the animation controller editing interface (Figure 1), and save it.

![1](/zh/2.x/layaair-ts/3d-beginners-animation1-1-612d6aa1.png)(Fig. 1) </br>

4. Binding animation controller. Select the role model in the scene and assign the role animation controller to the animation component of the selected model (Figure 2). If there is no animation component, it needs to be added, otherwise the derived animation cannot be played.

![2](/zh/2.x/layaair-ts/3d-beginners-animation1-2-bb3eb198.png)(Fig. 2) </br>

After the above steps, we finished editing the character animation in unit, click the button to run in unit, then we can see the animation playing. If there is no problem with animation playback, you can export the resources required by LayaAir according to the previous "Unity Plug-in Tools Use" tutorial method.

**Tips: Other animations are processed in the same way in Unity. The following steps are needed: adding animation components to scene models - creating animation controllers - adding animation controllers to animation controllers - adding animation controllers to animation components of models.**

#### Realization of Character Animation in LayaAir

The exported resources are copied into the project bin directory, and the role resources are loaded through the code. After creation, the animation is automatically played and looped (Figure 3). The reference code is as follows:


```typescript

// Program entrance
class Main {
    constructor() {
        //Initialize Engine
        Laya3D.init(0, 0);

        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Enable statistical information
        Laya.Stat.show();

        //Add 3D scene
        var scene: Laya.Scene3D = Laya.stage.addChild(new Laya.Scene3D()) as Laya.Scene3D;

        //Add Camera
        var camera: Laya.Camera = (scene.addChild(new Laya.Camera(0, 0.1, 100))) as Laya.Camera;
        camera.transform.translate(new Laya.Vector3(0, 3, 3));
        camera.transform.rotate(new Laya.Vector3(-30, 0, 0), true, false);
        camera.clearColor = null;

        //Add Direction Light
        var directionLight: Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
        directionLight.color = new Laya.Vector3(0.6, 0.6, 0.6);
        directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));

        //Add Custom Model
        Laya.Sprite3D.load("h5/LayaScene_monkey/ACG_man.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
            //Add scene after loading sprite3d
            var hero:Laya.Sprite3D = scene.addChild(sp) as Laya.Sprite3D;
            //Camera point to character
            camera.transform.lookAt(hero.transform.position,new Laya.Vector3(0,1,0));

        }));
    }
}
new Main();
```


![3](/zh/2.x/layaair-ts/3d-beginners-animation1-3-9c448341.gif)(Fig. 3) </br>



#### Control and Decomposition of Character Animation

**Getting animation components**

Through the example above, we can see that the animation is automatically played. The animation includes several actions. So how to control the animation playing? First, we need to get the animation components on the model, then we can control the playback, stop and so on.

The Sprite3D class of the 3D model of the LayaAir 3D engine provides a getComponent () method to obtain components on the model. Animator animation component is given by default by the engine when the animated model is loaded and created, so we can get it, refer to the following code.

Open the. LH file to see that the animation component is bound to the sub-object of the model, so "getChildAt (0)" is used to get the sub-object model through it. Then get the animation component through the getComponent (Laya. Animator) method


```typescript

//Get role animated components
var ani:Laya.Animator = hero.getChildAt(0).getComponent(Laya.Animator);
```


**Tips: Sometimes in. LH or. LS files, there are multiple parent-child hierarchies. It's impossible for animation components to be on the first level, maybe every two levels, maybe the third level. Therefore, before acquiring animation components, you can open. LS or. LH to see the hierarchical relationship of animation component models, and then get the models through getChildAt (), or getChildByName (), etc., before acquiring animation components. Otherwise, the program will report errors!!**

**Playback control**

With animation components, how can you play only one action? There are two ways to control and switch actions.

#### 1. Code Definition Animation Clip Play

In the example above, the animation is not split in Unity. We use the default animation Take 001 of the model. The plug-in only exports an animation parsing file in. LaNi format.

Therefore, in order to control the playback of one of the animations, we need to add custom animation clips in the code, and set the start and end frame rates in the animation clips.

Look at the play () method in the Animator animation component. The specific method parameters are as follows:

**Tips: After version 1.7.10, play () method cancels loop, start frame rate and end frame rate parameters. Whether the animation is circular or not, please check the settings in the animation properties of Unity Editor. After export, the engine will follow its settings for animation playback. See loop time selection boxes in Figures 5 and 6!**


```java

/**
* Play animated.
* @paramname Plays default animations if they are null, otherwise you can play animated clips by name.
* @paramplaybackRate
*/
play(name:String=null,playbackRate:Number=1.0)
 
```


**If you want to play a frame of an animation to a frame, you can create an Animation Clip based on the original animation. The latest Animator class provides an example method of addClip (), which allows developers to create an animation clip and define its name, and then play through the play (animation clip name) method.**


```java

/**
* Adds animated footage.
* @paramclip Animation.
* @param playName Animated Segment Plays a name, and if null, use clip.name as the name of the play.
* @param Start Frame Rate.
* @param end frame rate.
*/
public function addClip(clip:AnimationClip, playName:String = null, startFrame:int = 0, endFrame:int = 4294967295
```


The code in the modification example is as follows:


```typescript

 //Add Custom Model
Laya.Sprite3D.load("h5/LayaScene_monkey/ACG_man.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
            //Add scene after loading sprite3d
            var hero:Laya.Sprite3D = scene.addChild(sp) as Laya.Sprite3D;
            //Camera point to character
            camera.transform.lookAt(hero.transform.position,new Laya.Vector3(0,1,0));
            //Get role animated components
            var ani:Laya.Animator = hero.getChildAt(0).getComponent(Laya.Animator);
            //Create animated action state
            var state_1:Laya.AnimatorState = new Laya.AnimatorState();
            //Set Action Status Name
            state_1.name = "hello";
         //Sets the starting time of the action state play (the starting time and the end time are set at a percentage value of 0-1) the time point/ total animated time to intercept
            state_1.clipStart = 10/40;
            //Set the end time for action status play
            state_1.clipEnd = 20/40;
            //Get the default animated value to Clip (the default animated image of Unity's array below 0)
            state_1.clip = ani.getDefaultState().clip;
            //Whether animated playbacks are looped
            state_1.clip.islooping = true;
            //Add Animation Status to Animation Component
            ani.addState(state_1);
            //Play Animation
            ani.play("hello");
        }));
```


After compiling and running, the effect is as follows: only 10-20 frames of Stand stand animation clips are played in a loop.

![Motion chart 4](/zh/2.x/layaair-ts/3d-beginners-animation1-4-c0a26370.gif)<br> (Figure 4)



#### 2. Define animation clip playback in Unity

Unity can segment the animation and name the clip. When the exported resources are controlled, they can be animated by name, which is convenient for developers to use. (This method increases the number of Http accesses by adding animation parsing files when resources are exported. Developers can decide which method to use according to the situation.)

The segmentation method of animation fragments in unit is as follows:

1) Select the model file in "Resource Manager" and select Animations in the inspector interface on the right. The default animation Take 001 appears. You can click to edit the custom name, click the plus sign to add the animation fragment, and modify the start and end frames of the fragment (Fig. 5).

Tips: If you want to play animation in the game, please check the "Loop Time" option in the figure below.

![5](/zh/2.x/layaair-ts/3d-beginners-animation1-5-af4c158c.png)(Figure 5)</br>


In this example, an action is modified to four animation fragments according to the number of animation frames provided by the art (Fig. 6).

![6](/zh/2.x/layaair-ts/3d-beginners-animation1-6-9d4a4bd3.png)(Fig. 6) </br>

2) After the modification, the corresponding animation files will be added to the resource manager model, so the animation controller needs to be modified to add the newly generated animation fragments to the animation controller, otherwise the complete animation resource parsing file can not be exported (Figure 7).

![7](/zh/2.x/layaair-ts/3d-beginners-animation1-7-c02993d7.png)(Fig. 7) </br>

After completing the above steps, re export. Four. Lani animation analysis files are generated in the exported resources.

Modify the sample code and use the way of playing the animation name. The effect is as follows (Figure 8).


```typescript

......
Laya.Sprite3D.load("h5/LayaScene_monkey/ACG_man.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
            //Add scene after loading sprite3d
            var hero:Laya.Sprite3D = scene.addChild(sp) as Laya.Sprite3D;
            //Camera point to character
            camera.transform.lookAt(hero.transform.position,new Laya.Vector3(0,1,0));
 			//Get role animated components
            var ani:Laya.Animator = hero.getChildAt(0).getComponent(Laya.Animator);
            //Play a stand-up animation after listening to default animations
          	ani.on(Laya.Event.COMPLETE,this,this.onAniComplete,[ani]);
         	//Play Attack Animation
         	ani.play("attack");
}));

/*** Recall after the current animated play***/
private onAniComplete(ani:Laya.Animator):void
{
  //Toggle Stand Animation
  this.ani.play("stand");
}
```


![8](/zh/2.x/layaair-ts/3d-beginners-animation1-8-3128c1bd.gif)(Fig. 8) </br>
