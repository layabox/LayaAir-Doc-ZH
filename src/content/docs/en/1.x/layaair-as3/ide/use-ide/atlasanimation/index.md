---
title: "Animation of the Atlas with LayaAirIDE"
description: "LayaAir 1.x documentation for Animation of the Atlas with LayaAirIDE."
slug: "layaair-as3/ide/use-ide/atlasanimation"
draft: true
---

> Before you read this, you need to read an animation of the 2D animation base, details of the Aimation component properties, and other IDE basic documents. The basic concepts and operations are not discussed in detail.

## 1. Production targets

![Motion chart 1](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-1-af579d2f.gif) 

(Moved figure 1) 

As Animation 1 shows. This article makes an Animated Atlas in LayaAirIDE, and makes a simple UI panel and control button.

## #2. Preparation of material

Copys the used animation panel background and button components, and the animation sequence resource to the IDE resource manager. The UI component of this document is in the comp directory, and the animation resource is in the file directory. As shown in figure 2.

![Figure 2](/zh/1.x/layaair-as3/ide-use-ide-atlasanimation-2-19254ce1.png) 

(Figure 2)

## 3. Production of UI background

3.1 Setup of Nine Houses

Creates a View-type UI page first (*This is an event.ui.*. Then drag into the background map component to the scene editor, set the nine-mode grid and stretch to the effect of figure 3.









### #3.2 Creation and application of animated templates

Based on the overview of the animation model, we modify the code and add the animation model creation method Animation.createFrames() which requires two parameters: the image sequence of the action, the url address, and the name of the action, which is coded as follows:

```java
package
{
	import laya.debug.DebugPanel;
	import laya.display.Animation;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.maths.Rectangle;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	import ui.PlayControlUI;

	public class AtlasAnimation
	{
		/****角色动画****/
		private var roleAni:Animation
		
		public function AtlasAnimation()
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(1280,720, WebGL);
			//Draw canvass to centre vertically
			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			//Draw canvas horizontally centred
			Laya.stage.alignH = Stage.ALIGN_CENTER;
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Background Colour
			Laya.stage.bgColor = "#1b2436";
			
			
			//Loading role atlas resources
			Laya.loader.load(["res/atlas/role.atlas"], Handler.create(this, createAni));
		}
		
		private function createAni():void 
		{
			
			//Example role animation
			roleAni = new Animation();
			// Loading Atlas Animations
			roleAni.loadAtlas("res/atlas/role.atlas");	
			// Sets the interval between animated frames (ms)
			roleAni.interval = 100;
			//Role Animation Zooming
			roleAni.scale(1.4,1.4);			
			
			//Create animated template for action switch controls
			Animation.createFrames(actionUrls("stand",7),"stand");    	//站立动画
			Animation.createFrames(actionUrls("move",8),"move");		//移动动画
			Animation.createFrames(actionUrls("die",8),"die");			//死亡动画
			Animation.createFrames(actionUrls("attack",7),"attack");	//攻击动画
			
			//Play some cached animated template
			roleAni.play(0,true,"attack");	
			
			//Animated examples are not wide and are required to be obtained by GetGraphicBounds() or GetBounds()
			//Get Animated Border Information
			var bounds:Rectangle = roleAni.getGraphicBounds();
			//Set Animated Axis Point
			roleAni.pivot(bounds.width / 2, bounds.height / 2);
			//Set animated position at the center of the stage
			roleAni.pos(Laya.stage.width / 2-200, Laya.stage.height / 2);
			//Load to stage.
			Laya.stage.addChild(roleAni);

		}
		
		/**
		 * A group of url arrays of action resources (artistic resource addresses array)
		 * Name of the action @param aniName to generate url
		 * Number of frames for animated @param Length
		 */		
		private function actionUrls(aniName:String,length:int):Array
		{
			var urls:Array=[];
			for(var i:int=0;i<length;i++)
			{
				urls.push("role/" + aniName + i + ".png")
			}
			return urls;
		}
	}
}
```

Compiling to run the code above, we can see that the default is not to play all the animation sequences, but only the character attack action. `roleAni.play(0,true,"attack");`is the second parameter, "attack ", which is the effect observed by the name of the other animation template and whether the other animation template is played correctly.



## 4. Animation control

In order to better observe the animated effects created, toggle animated templates of different actions and to make more sense of animation control. We have created control UI in IDE and set button name to control test role actions. The UI effect diagram and description are as follows (figure 8):

[Image sustainable in source: picture 8.png]<br/>(figure 8)

Loads UI resources in the program and exaggerates the PlayControlUI class, adding the UI listening role switch and play control code.

Animated playback controls use the animation stop() method, and the animation index, the total length properties of the animation, and the animation index.

Tips: Indexes for playing are the frames where the animation (or animated template) is currently played. If animated model is currently played, indexes switch to the frame index position of animated model, not to the frame index of the entire animated picture. At the same time, the count attribute changes from the total length of the animation to the total length of animated model (total frame number).

The code is referenced below:

```java
package
{
	import laya.debug.DebugPanel;
	import laya.display.Animation;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.maths.Rectangle;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	import ui.PlayControlUI;

	public class AtlasAnimation
	{
		/****角色动画****/
		private var roleAni:Animation
		/***IDE制作的角色动画控制UI***/
		private var control:PlayControlUI
		
		public function AtlasAnimation()
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(1280,720, WebGL);
			//Draw canvass to centre vertically
			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			//Draw canvas horizontally centred
			Laya.stage.alignH = Stage.ALIGN_CENTER;
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Background Colour
			Laya.stage.bgColor = "#1b2436";
			
			//Loading role atlas resources
			Laya.loader.load(["res/atlas/role.atlas","res/atlas/comp.atlas"], Handler.create(this, createAni));
		}
		
		private function createAni():void 
		{
			//Example Control UI and load to stage
			control=new PlayControlUI();
			Laya.stage.addChild(control);
			
			
			//Example role animation
			roleAni = new Animation();
			// Loading Atlas Animations
			roleAni.loadAtlas("res/atlas/role.atlas");	
			// Sets the interval between animated frames (ms)
			roleAni.interval = 100;
			//Role Animation Zooming
			roleAni.scale(1.4,1.4)
			//Default to play all animations
			roleAni.play();	
			
			//Animated examples are not wide and need to be obtained from GetGraphicBounds() or GetBounds
			//Get Animated Border Information
			var bounds:Rectangle = roleAni.getGraphicBounds();
			//Set Animated Axis Point
			roleAni.pivot(bounds.width / 2, bounds.height / 2);
			//Set animated position at the center of the stage
			roleAni.pos(Laya.stage.width / 2-120, Laya.stage.height / 2);
			//Load to stage.
			Laya.stage.addChild(roleAni);
			
			
			//Create animated template for animation switch control
			Animation.createFrames(actionUrls("stand",7),"stand");    	//站立动画
			Animation.createFrames(actionUrls("move",8),"move");		//移动动画
			Animation.createFrames(actionUrls("die",8),"die");			//死亡动画
			Animation.createFrames(actionUrls("attack",7),"attack");	//攻击动画
			
			//Animated playback control button group bugging
			control.box_control.on(Event.MOUSE_DOWN,this,onControl);
			//Action to Switch Button Group Incident Listening
			control.box_frames.on(Event.MOUSE_DOWN,this,onChangeFrames);
		}
		
		/****角色动画切换****/
		private function onChangeFrames(e:Event):void
		{
			//Play animated templates by name (button name in IDE is the same as animated model name)
			roleAni.play(0,true,e.target.name);
			//Change Title
			control.title.text="当前播放动画为："+e.target.name
		}
		
		/****角色动画播放控制****/
		private function onControl(e:Event):void
		{
			//Get button name (button name set in IDE)
			var names:String=e.target.name;
			if(names=="stop")
			{
				//Animation Stop
				roleAni.stop();	
				control.title.text="停止动画";
			}else if(names=="play")
			{
				//Play Animation
				roleAni.play();	
				control.title.text="播放动画";
				
			}else if(names=="up")//动画的上一帧
			{
				//Animation Stop
				roleAni.stop();	
				//The current animation frame position is reduced by 1 (e.g., if animated model is played, index, count will switch to animated model frame position and total frame number)
				roleAni.index--;
				//If the frame position is less than 0, the frame position is equal to the total number of frames-1 of the current animation
				if(roleAni.index<0) roleAni.index=roleAni.count-1;
				control.title.text="当前帧位置为："+roleAni.index;
				
			}else if(names=="next")//动画的下一帧
			{
				//Animation Stop
				roleAni.stop();	
				//The current animated frame position plus 1 (e.g., animated model, index, count will switch to an animated model frame position and total frame number)
				roleAni.index++;
				//If the frame position is greater than the total number of frames animated-1, the frame position is equal to zero.
				if(roleAni.index>roleAni.count-1) roleAni.index=0;
				control.title.text="当前帧位置为："+roleAni.index;
			}

		}
		
		/**
		 * Animated resource url array (artistic resource address array)
		 * Name of the action @param aniName to generate url
		 * Number of frames for animated @param Length
		 */		
		private function actionUrls(aniName:String,length:int):Array
		{
			var urls:Array=[];
			for(var i:int=0;i<length;i++)
			{
				urls.push("role/"+aniName+i+".png")
			}
			return urls;
		}
	}
}
```

Composes the running code, and the effect is also shown in figure 1. We can play different animations and the stop and frame switch by clicking on different buttons.
