---
title: "Use of Laya 2.0 model animation"
description: "LayaAir 2.x tutorial on Use of Laya 2.0 model animation."
slug: "layaair-as3/3d/beginners/animator3d"
draft: true
---

In Laya 2.0, the 3D model animation has been deeply modified and optimized, resulting in some functions different from the use of 1.0 or adding deletion interfaces, etc. This document is a summary of the problems of suspension of monitoring events in the playback of 3D model animation, which has received more feedback from developers recently.

### I. The pause of animation

In 1.0, our 3D system's active pause for animation playback is based on skinani. Player. Stop (); this stop method directly pauses animation. In 2.0, we modified the playback speed parameters of 3D animation to optimize! Developers can use the playback speed of animation directly to control the pause and playback of animation, so we canceled the stop method in 1.0.

2.0 3D animation pause changed to Animator. speed = 0; Figure 1


```javascript

//Add a masked animated role model
Sprite3D.load("h5/LayaScene_monkey/ACG_man.lh",Handler.create(this,function(sp:Sprite3D):void{
//Load to scene
var hero:Sprite3D = scene.addChild(sp)as Sprite3D;
//Let the camera point to the character.
camera.transform.lookAt(hero.transform.position,new Vector3(0,1,0))
//Get role animated components
var ani:Animator = hero.getChildAt(0).getComponent(Animator);
ani.speed = 0;//Pause Animation Play
}));
```


(Fig. 1)

### Second, the broadcast of animation listening events!

In the use of 3D character animation, we often monitor the animation playing status of a character to achieve the desired attack or walking effect! In 2.0, we present two new ways to monitor animation.

##### 1. Percentage of current animation play

![1](/zh/2.x/layaair-as3/3d-beginners-animator3d-1-559facbe.png)  


(Fig. 2)

##### When the animation is non-circular

If the comment is the same as the animation is**Non circulation**When playing, the normalized Time will return a number of 0.0-1, which means that the current animation has been played to 100% or has been played. This number can be understood as the percentage of the current animation playing, and 0.1 is the current 10%.

#### **When the animation is played in a loop**

This value will be + 1 after each playback, that is, how many times has the integer bit finished playing the current playback animation, and the decimal bit is the percentage of the current playback animation. For example, if the circular animation is played three times, the number should be 3.0. When the fourth time is played half, the number should be 3.5.

After understanding the meaning of the return value, we can animate the status monitoring example based on the return value: Figure 3

The animation I monitor is a circular animation. When the animation reaches 60% to 50%, I make the character generate a box.


```javascript

	public class LayaAir3D {
		public var box :MeshSprite3D;
		public var scene:Scene3D;
		public var weaponIsClone:Boolean = false;
		public var heroAni:Animator;
		public function LayaAir3D() {

			//Initialize Engine
			Laya3D.init(0, 0);
			
			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_FULL;
			Laya.stage.screenMode = Stage.SCREEN_NONE;

			//Enable statistical information
			Stat.show();
			
			//Add 3D scene
			scene = Laya.stage.addChild(new Scene3D()) as Scene3D;
			
			//Add Camera
			var camera:Camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;
			camera.transform.translate(new Vector3(0, 3, 3));
			camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
			camera.clearColor = null;

			//Add Direction Light
			var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
			directionLight.color = new Vector3(0.6, 0.6, 0.6);
			directionLight.transform.worldMatrix.setForward(new Vector3(1, -1, 0));

			box = new MeshSprite3D(new BoxMesh(0.3,0.3,0.3));

			Sprite3D.load("h5/LayaScene_monkey/ACG_man.lh",Handler.create(this,function(sp:Sprite3D):void{
				var hero:Sprite3D = scene.addChild(sp)as Sprite3D;
				hero.getChildAt(0).addChild(box);
				heroAni = hero.getChildAt(0).getComponent(Animator)
				heroAni.linkSprite3DToAvatarNode("Dummy002",box);
				
				Laya.timer.frameLoop(1,this,onFrame)
			}));
		}
		private function onFrame():void{ 
		trace(heroAni.getCurrentAnimatorPlayState(0).normalizedTime);
		//Cloning when animated to between 50 and 60 percent.
		if (0.6>(heroAni.getCurrentAnimatorPlayState(0).normalizedTime-Math.floor(heroAni.getCurrentAnimatorPlayState(0).normalizedTime))>0.5)
			{
				if(weaponIsClone)return;
				trace("sssssss")
				//Cloning models (location, matrix, etc.)
				var weaponClone:Sprite3D = Sprite3D.instantiate(this.box);
				//Adding Scripts to Models
				weaponClone.addComponent(WeaponScript);		
				//Put the cloned weapons on the scene.
				scene.addChild(weaponClone);
				weaponIsClone = true;
			}
			else if ((heroAni.getCurrentAnimatorPlayState(0)._normalizedTime-Math.floor(heroAni.getCurrentAnimatorPlayState(0)._normalizedTime))>0.98)
			{
				weaponIsClone = false;
			}
			
		}
	}
```


(Fig. 3)

### 3. Setting Animation Events in Unity

In Unity's animator, we can add the animation trigger event AAA as shown in Figure 4.

This event means that when the animation is played to this location, it will trigger the method of our AAA name.

Set up the event in Unity, Apply it, and finally export the animation model.

![2](/zh/2.x/layaair-as3/3d-beginners-animator3d-2-a6d43f9f.png) 


(Fig. 4)

In laya, we can create a script to receive this event method.

First, we create a script in laya. The script name does not affect the trigger of the event, so we name it randomly. In the script, we create a method named AAA. The method name should be the same as the event name set in unit, as shown in Figure 5.

![3](/zh/2.x/layaair-as3/3d-beginners-animator3d-3-44426fb8.png) 


(Fig. 5)

Then we just need to add the script to the animation node (* must be the animation node, which is the object node where you hang the animator component in the unit *) as shown in Figure 6.

![4](/zh/2.x/layaair-as3/3d-beginners-animator3d-4-b9459372.png) 


(Fig. 6)
