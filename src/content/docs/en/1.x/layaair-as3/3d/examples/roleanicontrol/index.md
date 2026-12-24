---
title: "3D character switching and animation"
description: "LayaAir 1.x documentation for 3D character switching and animation."
slug: "layaair-as3/3d/examples/roleanicontrol"
draft: true
---

### 3D instance analysis and resource preparation

Through the study of technical documents, we basically mastered the basic knowledge of 3D game development. Below we will explain the comprehensive use of 3D technology through examples.

Look at the following example effect (Figure 1), which is similar to the 3D character selection interface in the game. First, let's analyze the 3D game world component in the example.

 ![Figure 1](/zh/2.x/layaair-ts/3d-examples-roleanicontrol-1-4032ddcc.gif)<br>（Picture 1）



#### 2D interface and 3D combined

3D scenes are often mixed with the 2D interface. In this example, the interface UI part is edited by LayaAir IDE, including the resource loading progress page and the control UI page in the game. The methods of making them are exactly the same as those of 2D games. If you are not familiar with the editing interface of IDE, you can refer to  “technical documents LayaAir IDE”.



#### 3D scene

In the example, the scene model is exported from 3ds Max to FBX, and then imported into the untiy editor. There are two main tasks:

Creating scene light maps for editors, which can produce static shadows, light colors, and atmosphere between the models, so it's important to enhance the quality of the game's art.

UV animation for editing advertisement moving material. It's important to note that the material UV animation in 3ds Max does not support untiy, so it needs to be made in unity.

Material UV animation unity production methods see “Technical Documentation - LayaAir 3D Engine - LayaAir3D Animation II”



#### 3D character and skeleton animation

3D character models and skeletal animation are all edited and exported in 3ds max, and then imported into unity to process animation clips and animation components.

When the skeleton animation of the character is made in Max, it is better to edit many actions on the time axis at once, and the animation can be easily generated after the unity is imported.

In this case, a number of animation connection method, the animation after the connection has been a lot of problems, the occurrence of jitter, model intersection phenomenon, took a long time to achieve the above results.

Editing methods in skeletal animation unity “Technical document - LayaAir 3D engine - LayaAir3D animation 1”



#### 3D effects

Halo effects for animation (Animation: rigid body transform displacement, rotation, zoom), in the 3ds Max editor into unity, but only on 3DS MAX production model, animation in unity, because the untiy can make material and rigid combination of animation, the effect is better.
  

The unity animation of halo effect is similar to the process and material animation.



After the above 3D resources are finished in unity, they are exported to four resource folders by LayaAir export tools, which are scene resource LayaScene_scene02, two role resources LayaScene_girl and LayaScene_boy, and halo special effect resource LayaScene_effect. And copy the resources to the project H5 directory for use.



### Code implementation of 3D instance function

#### Implementation of UI interface function

Edit the interface in IDE, and set the VaR and name attributes of the elements in the interface for the code call, such as (Figure 2) (Figure 3).

Note that the size of the interface resolution is the same as the resolution set in Laya.init (), and the screen adaptation is correct.

ProgressBar.ui analysis of resource loading progress interface

 ![Figure 2](/zh/2.x/layaair-ts/3d-examples-roleanicontrol-2-6560c074.png)<br>（Picture 2）

Control.ui analysis of role control button interface

 ![Figure 3](/zh/2.x/layaair-ts/3d-examples-roleanicontrol-3-8271f3ae.png)<br>（Picture 3）

After editing the above interface, the resources are exported in IDE, and the corresponding packing resources and UI class are generated in the project folder. We set up two UI display control classes that inherit them separately. The code follows:

The progress UI shows the control class ProgressView, and we use the false progress bar in the class (otherwise, if the initial resource is small, the interface will flash)

```java
package view
{
	import ui.ProgressUI;
	
  	//UI class that follows from IDE export
	public class ProgressView extends ProgressUI
	{
		private var progress:int=0;		
		public function ProgressView()
		{
			//Frame cycle of increased progress
			Laya.timer.loop(30,this,onLoop);
		}		
		/**
		 * Resource Load Progress Simulation (Fake Progress)
		 */		
		private function onLoop():void
		{
			//Increased progress
			progress++;
			//Up to 100% Progress
			if(progress>100)
			{
				progress=100;
				this.tips.text="游戏加载完毕，即将进入游戏..."
                //Clear all event listening, including frame loops
				Laya.timer.clearAll(this);
                //Automatically remove interface after 100% progress
				this.removeSelf();				
			}else
			{
                //Update Component Show Progress
				this.pro.value=progress/100;
				this.tips.text="游戏正在加载中，当前进度为："+progress+"%!"
			}
		}
	}
}
```



Role control UI display control class ControlView, we send the current click button name to the main class through the event.

```java
package view
{
	import laya.events.Event;
	
	import ui.ControlUI;
	
	public class ControlView extends ControlUI
	{
		public function ControlView()
		{
			//Listen to the UI click event
			this.on(Event.MOUSE_DOWN,this,onClick);
		}		
		private function onClick(e:Event):void
		{
			//Sends the component name of the click (the name of the component needs to be set in IDE)
			this.event("btn_action",e.target.name);
		}
	}
}
```



#### Combination of 2D and 3D

3D scene Scene class is inherited from the 2D display object Sprite class, so it can be as 2D display object loaded to the stage, and through the setChildIndex () method to adjust its hierarchy, processing it and the background, the interface of the upper and lower occlusion relationship.

In this case, the resource loading progress interface and the role control interface need to be set to the upper level of the 3D scene. We can use the above method to implement the code Laya.stage.setChildIndex (scene, 0). The code for loading the interface and scene in the main class is as follows:

```java
	public class Example_roleChange
	{
		/*****3D场景******/
		private var scene:Scene;
		/*****角色控制界面******/
		private var control:ControlView;
      	/*****角色资源名数组******/
		private var roleArray:Array=["LayaScene_girl/girl.lh","LayaScene_boy/boy.lh"];

		public function Example_roleChange()
		{
			//Initialize Engine
			Laya3D.init(1280, 720,true);
			
			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
			Laya.stage.screenMode = Stage.SCREEN_NONE;
			
			//Load 2D interface resources
			Laya.loader.load("res/atlas/comp.atlas",Handler.create(this,onUIComplete));
		}		
		/**
		 * When interface resources are loaded
		 */		
		private function onUIComplete():void
		{
          	//Load 3D scenes and role resources (which create the default 3D object type based on the resource suffix)
			Laya.loader.create([{url:"LayaScene_scene02/scene02.ls"},
								{url:roleArray[0]},	{url:roleArray[1]},	
                                {url:"LayaScene_effect/effect.lh"}
							   ],Handler.create(this,onSceneOK));
          
			//Create a role control interface
			control=new ControlView();
			Laya.stage.addChild(control);
			
			//Create Resource Load Interface
			var assetLoad:ProgressView=new ProgressView();
			Laya.stage.addChild(assetLoad); 
		}

		/**
		 * Recall when the scene role is loaded
		 */	
		private function onSceneOK():void
		{
			//Create Load Scene
			scene=Laya.loader.getRes("LayaScene_scene02/scene02.ls");
			Laya.stage.addChild(scene);
			//Set scene at the end of 2D interface (bottom floor zero)
			Laya.stage.setChildIndex(scene,0);
          
          	//Create a camera (Wide Ratio, Close Cut, Remote Cut)
			var camera:Camera = new Camera( 0, 0.1, 1000); 
			//Load to scene
			scene.addChild(camera);
			//Move the camera position.
			camera.transform.position=new Vector3(-3, 1.5, 6);
			//Rotate camera angle.
			camera.transform.rotate(new Vector3( -6, 0, 0), true, false);
			//Set camera range (angle)
			camera.fieldOfView=33;
		}
	}
```

Compiling and running the above code, we can see that after the resource interface is finished, the 3D scene appears, and the control interface is above the 3D scene.

3D scene has material UV animation, after loading.Ls, animation will be automatically loaded and play out, if you need to control animation, you can according to the following role of animation control method, first access to animation components, and then through animation components to control.



#### 3D Role creation and control

The most important thing in character animation control is the need to obtain animation components, because the pre loading is used in this example, so the role can be obtained directly from the role model.
Tips：If you do not use pre loading, directly use Sprite.load () asynchronous loading, you need to add monitoring resources to complete the completion of the event after the animation component, otherwise it will be wrong.

**Create roles**

Add the role related global attributes to the main class, including the current role resource, the current role animation component, the current role action name, etc., and add the method of creating roles. The code is as follows:

```java
		/*****3D场景******/
		private var scene:Scene;
		/*****3D角色******/
		private var role3D:Sprite3D;
		/*****角色控制界面******/
		private var control:ControlView;
		/*****角色资源名数组******/
		private var roleArray:Array=["LayaScene_girl/girl.lh","LayaScene_boy/boy.lh"];
		/*****当前场景中角色资源******/
		private var currentRole:String="LayaScene_girl/girl.lh";
		/*****当前角色动画组件******/
		private var roleAni:Animator;
		/*****当前角色动作名******/
		private var currentAction:String="stand";
		/*****3D特效******/
		private var effect3D:Sprite3D;

		......
        /**
		 * Recall when the scene role is loaded
		 */		
		private function onSceneOK():void
		{
            ......
              
			//Create Role
			createRole3D();
		}
		/**
		 * Create role and get animation components
		 */
		private function createRole3D():void
		{
			//Create Role
			role3D=Laya.loader.getRes(currentRole);
			//Retrieve role animation components (.lh formats export secen as a layer of Sprite3D, so components are on sub-objects)
			roleAni=Sprite3D(role3D.getChildAt(0)).getComponentByType(Animator) as Animator;
			//Listen to Animation Finish
			roleAni.on(Event.COMPLETE,this,onAniComplete);
			//Plays the current action of the last role
			roleAni.play(currentAction);
			//Role Position
			role3D.transform.position=new Vector3(-3,0,1);
			scene.addChild(role3D);
		}
		/**
		 * Recall when the animation is finished
		 */		
		private function onAniComplete():void
		{
			//If the currently finished animated clip is called Play Strike
			if(roleAni.currentPlayClip.name=="play")
			{
				//Play action animated after hitting.
				roleAni.play("ready");
				currentAction="ready";
			}
		}
		......
```

In the code above, we also added the animation playback callback `roleAni.on(Event.COMPLETE,this,onAniComplete)`. It is basically the same as 2D animation, which refers to the scheduling after the completion of an animation clip, which can be judged by the current animation clip name currentPlayClip.name, which is convenient for developers to edit game logic.



**Role animation control**

Role control is controlled by button clicks in UI. We add a monitor event callback to the main class to add control interfaces `control.on("btn_action",this,onBtnAction)` To control the role.

Role switching method is to replace the role of resources and re create the role, but in the Laya.loader.create() has been loading resources according to the type of create role, into the object pool, so called repeatedly to switch roles to create roles createRole3D() method, do not have to worry about performance problems, it will be created directly from the object pool.

Animation switch mainly through animation components to play, stop, switch action. Code modification is added as follows:

```java
		/**
		 * When interface resources are loaded
		 */		
		private function onUIComplete():void
		{
          	......
			//Create a role control interface
			control=new ControlView();
			//Listening interface button information
			control.on("btn_action",this,onBtnAction);
			Laya.stage.addChild(control);
			......
		}
            
        /**
		 * Control interface action listening back
		 * @param action currently executed control name
		 */		
		private function onBtnAction(action:String):void
		{
			if(action=="change")
			{
				//Toggle Roles
				changeRole();
			}else if(action=="playAni")
			{
				//Play the current action
				roleAni.play(currentAction);
			}else if(action=="stopAni")
			{
				//Stop Animation
				roleAni.stop();
			}else if(action=="stand"||action=="go"||action=="ready"||action=="play")
			{
				//Play Action
				roleAni.play(action);
				currentAction=action;
			}
		}

		/**
		 * Toggle Roles
		 */		
		private function changeRole():void
		{
			//Remove Role
			role3D.removeSelf();
			//Remove all events listening
			roleAni.offAll();
			//Current Role Index
			var index:int=roleArray.indexOf(currentRole);
			//Next role
			index++;
			if(index>roleArray.length-1) index=0;
			currentRole=roleArray[index];
			//Create Role
			createRole3D();
		}
```



#### Creating special effects animation

The special animation call is quite simple. We don't need to control it here, so we can load it directly to the foot of the character. The code is as follows:

```java
		/**
		 * Create special effects
		 */		
		private function createEffect3D():void
		{
			//Create special effects
			effect3D=Laya.loader.getRes("LayaScene_effect/effect.lh");
			scene.addChild(effect3D);
			//Special Effects Location
			effect3D.transform.position=new Vector3(-3,0.01,1.2);
			//Emergence
			effect3D.transform.localScale=new Vector3(0.15,0.15,0.15);
		}
```

The method of creating special effects is added in the callback that is loaded in the scene. After compiling and running, the effect is shown as shown in figure 1.



#### The final code of the main class

```java
package 
{
	import laya.d3.component.Animator;
	import laya.d3.core.Camera;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.light.DirectionLight;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.utils.Handler;
	import laya.utils.Stat;
	
	import view.ProgressView;
	import view.ControlView;
	
	/**
	 *Can not open message
	 */	
	public class Example_roleChange
	{
		/*****3D场景******/
		private var scene:Scene;
		/*****3D角色******/
		private var role3D:Sprite3D;
		/*****角色控制界面******/
		private var control:ControlView;
		/*****角色资源名数组******/
		private var roleArray:Array=["LayaScene_girl/girl.lh","LayaScene_boy/boy.lh"];
		/*****当前场景中角色名******/
		private var currentRole:String="LayaScene_girl/girl.lh";
		/*****当前角色动画组件******/
		private var roleAni:Animator;
		/*****当前角色动作名******/
		private var currentAction:String="stand";
		/*****3D特效******/
		private var effect3D:Sprite3D;
			
		public function Example_roleChange()
		{
			//Initialize Engine
			Laya3D.init(1280, 720,true);
			
			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
			Laya.stage.screenMode = Stage.SCREEN_NONE;
	
			//Load 2D interface resources
			Laya.loader.load("res/atlas/comp.atlas",Handler.create(this,onUIComplete));
		}
		
		/**
		 * When interface resources are loaded
		 */		
		private function onUIComplete():void
		{
            //Load 3D scenes and role resources (which create the default 3D object type based on the resource suffix)
			Laya.loader.create([{url:"LayaScene_scene02/scene02.ls"},
								{url:roleArray[0]},	{url:roleArray[1]},	
                                {url:"LayaScene_effect/effect.lh"}
							   ],Handler.create(this,onSceneOK));
			//Create a role control interface
			control=new ControlView();
			//Listening interface button information
			control.on("btn_action",this,onBtnAction);
			Laya.stage.addChild(control);
			
			//Create Resource Load Interface
			var assetLoad:ProgressView=new ProgressView();
			Laya.stage.addChild(assetLoad); 
		}
		
		/**
		 * Recall when the scene role is loaded
		 */		
		private function onSceneOK():void
		{
			//Create Load Scene
			scene=Laya.loader.getRes("LayaScene_scene02/scene02.ls");
			Laya.stage.addChild(scene);
			//The scene is at the end of 2D.
			Laya.stage.setChildIndex(scene,0);
			
			//Create a camera (Wide Ratio, Close Cut, Remote Cut)
			var camera:Camera = new Camera( 0, 0.1, 1000); 
			//Load to scene
			scene.addChild(camera);
			//Move the camera position.
			camera.transform.position=new Vector3(-3, 1.5, 6);
			//Rotate camera angle.
			camera.transform.rotate(new Vector3( -6, 0, 0), true, false);
			//Set camera range (angle)
			camera.fieldOfView=33;
			
			//Create Role
			createRole3D();
			
			//Create special effects
			createEffect3D();
		}
		
		/**
		 * Control interface action listening back
		 * @param action currently executed control name
		 */		
		private function onBtnAction(action:String):void
		{
			if(action=="change")
			{
				//Toggle Roles
				changeRole();
			}else if(action=="playAni")
			{
				//Play the current action
				roleAni.play(currentAction);

			}else if(action=="stopAni")
			{
				//Stop Animation
				roleAni.stop();
			}else if(action=="stand"||action=="go"||action=="ready"||action=="play")
			{
				//Play Action
				roleAni.play(action);
				currentAction=action;
			}
		}

		/**
		 * Create special effects
		 */
		private function createEffect3D():void
		{
			//Create special effects
			effect3D=Laya.loader.getRes("LayaScene_effect/effect.lh");
			scene.addChild(effect3D);
			//Special Effects Location
			effect3D.transform.position=new Vector3(-3,0.01,1.2);
			//Emergence
			effect3D.transform.localScale=new Vector3(0.15,0.15,0.15);
		}
		
		/**
		 * Create Role
		 */
		private function createRole3D():void
		{
			//Create Role
			role3D=Laya.loader.getRes(currentRole);
			//Get role animated components
			roleAni=Sprite3D(role3D.getChildAt(0)).getComponentByType(Animator) as Animator;
			//Listen to Animation Finish
			roleAni.on(Event.COMPLETE,this,onAniComplete);
			//Plays the current action of the last role
			roleAni.play(currentAction);
			//Role Position
			role3D.transform.position=new Vector3(-3,0,1);
			scene.addChild(role3D);
		}
		/**
		 * Recall when the animation is finished
		 */		
		private function onAniComplete():void
		{
			//If the currently finished animated clip is called "Kicking"
			if(roleAni.currentPlayClip.name=="play")
			{
				//Play action animated after hitting.
				roleAni.play("ready");
				currentAction="ready";
			}
		}
		
		/**
		 * Change roles.
		 */		
		private function changeRole():void
		{
			//Remove Role
			role3D.removeSelf();
			//Remove all events listening
			roleAni.offAll();
			//Current Role Index
			var index:int=roleArray.indexOf(currentRole);
			//Next role
			index++;
			if(index>roleArray.length-1) index=0;
			currentRole=roleArray[index];
			//Create Role
			createRole3D();
		}
	}
}
```
