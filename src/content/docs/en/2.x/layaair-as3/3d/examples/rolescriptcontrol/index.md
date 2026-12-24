---
title: "3D character script control and collision detection"
description: "LayaAir 2.x tutorial on 3D character script control and collision detection."
slug: "layaair-as3/3d/examples/rolescriptcontrol"
draft: true
---

### requirement analysis

This chapter mainly explains the comprehensive application of 3D engine to beginners, including the processing and loading of 3D scenes, role collision detection and animation control switching, etc. It shows developers a basic development example similar to RPG game level.

The basic needs are:

1. The rocker controller controls the role to move back and forth in the scene. When the rocker controller is released, the role stops moving and standby.
2. Attack button can be switched to character attack animation by pressing the button all the time. At least once a button is clicked to play a complete attack animation. After playing the animation before, the priority of attack button is higher than that of rocker. If rocker is still pressed, mobile animation will be played and displaced after the attack stops.
3. The scene needs to be blocked. In some places, the characters can not walk. When the characters walk to the blocking area, they stop moving.
4. Clone a same role, two roles are controlled at the same time. If one of them encounters blocking stop, the other role will not be affected.

The reference effect is shown in Figure 1 below.

![Figure 1](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-1-5a079665.gif)<br>(Figure 1)







### Analysis of Engine Technical Scheme Required

1. Rocker: Using 2D engine mouse monitoring mode, 2D engine mouse events support multi-touch, to adapt to the complex operation of mobile phones.

2. Role control: LayaAir3D engine supports component-based development model, so role control uses script component to effectively separate control from display.

3. Scene: When the document is written, the advanced type of 3D engine is being perfected, so the obstruction in the scene is judged by walking area Collider and ray detection temporarily.

Art can create a separate model of the walkable area of a character in a 3D scene, as shown in Figure 2. When the character is exported, it is not rendered, but a grid collider is added to the code. A ray is generated from the forward position of the character to detect the collision with the collider. If there is no collision information, the character can not walk, and the role with collision information can walk. Of course, you can also make a model in the non-walkable area.

When the advanced terrain function is improved, the technical documentation will be introduced in detail, and developers are recommended to use the advanced terrain for better performance.

![Figure 2](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-2-cd7441a2.png)<br> (Figure 2)



### Rocker Controller and Attack Button

The loading progress page is basically the same as the interface and code in the "Technical Document - 3D Role Switching and Animation" example, which is not explained much here.

The interface between rocker controller and attack button is commonly used in 2D and 3D games. Developers can use it for reference. Create two interfaces in LayaAir IDE, named Rocker. UI and Attack. ui. Rocker. UI is composed of touch point pictures and background pictures. Attack. UI is composed of an attack button, which can be extended by adding other skill buttons. The interface is shown in Figures 3 and 4 below.

![Figure 3](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-3-0d674bbc.png)<br> (Figure 3)

![Figure 4](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-4-220ed97a.png)<br> (Figure 4)



After IDE publishes the export resources, RockerUI. as and AttackUI. as classes will be generated in the project UI folder. We build the view folder and create RockerView and AttackView classes to inherit it. We write rocker control and attack logic code in it. The examples are as follows:


```java

package view
{
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.maths.Point;
	import laya.maths.Rectangle;
	import laya.utils.Browser;	
	import ui.RockerUI;	
	/**
	 * Roller controller.
	 */	
	public class RockerView extends RockerUI
	{
		/*** Touch area****/
		private var touchRect:Sprite;
		/*** Control central point****/
		private var originPiont:Point;
		/***Rock pole x axis distance from centre ****/
		private var deltaX:Number;
		/*** Rolling poles at the center of the y-axis****/
		private var deltaY:Number;
		
		/*** Current multitouch id****/
		private var curTouchId:int=0;
		/***Does your fingers press ****/
		private var isDown:Boolean=false;
		
		/*♪ The angle of the pole ♪*/
		public var angle:int=-1;		
		/*♪ Rocking pole's radians****/
		public var radians:int=-1;
		/*** Whether the left hand is remote ****/
		public var isleftControl:Boolean=true;		
		/**
		 * Roller controller.
		 * @param touchSp Touch Area
		 */		
		public function RockerView(touchSp:Sprite)
		{
			touchRect = touchSp;
			//Mouse to listen to events
			touchRect.on(Event.MOUSE_DOWN, this, onMouseDown);
			//Mouse lift event listening
			touchRect.on(Event.MOUSE_UP,this,onMouseUp);
			//Whether or not to move mouse out of screen event listening
//			touchRect.on(Event.MOUSE_OUT,this,onBlur);
			
			//Initialization of the central point of the controller
			originPiont=new Point(this.width/2,this.height/2);
			//Default not to display the controller
			this.visible=false;
		}		
		/**
		 *Mouse to Event Resume
		 * @param e Press events
		 */
		private function onMouseDown(e:Event):void 
		{
			//Left and right hands remote.
			if(isleftControl)
			{
				//Returns if the position on the right screen is pressed or the mouse is pressed
				if(e.stageX>Laya.stage.width/2 || isDown) return;
			}else
			{
				//Returns if the position on the left screen is pressed or the mouse is pressed
				if(e.stageX<Laya.stage.width/2 || isDown) return;
			}

			//Record current id
			curTouchId=e.touchId;
			//Pressed
			isDown=true;
			
			//Update rocker to the bottom of screen
			this.pos(Laya.stage.mouseX-(this.width/2),Laya.stage.mouseY-(this.height/2));
			//Initialization of rock pole control point position
			this.knob.pos(this.width/2,this.height/2);
			//Press to show the rocker.
			this.visible=true;
			
			//Roller mobile control bug.
			touchRect.on(Event.MOUSE_MOVE,this,onMove)
		}		
		/**
		 *Mouse Lift Event Back
		 * @param e lift events
		 */		
		private function onMouseUp(e:Event):void
		{
			//If not last click on id, return (avoids more lifts, whichever is lower for the first time)
			if(e.touchId!=curTouchId) return;
			isDown=false;
			this.visible=false;
			//Remove Rolling Incident Listening
			touchRect.off(Event.MOUSE_MOVE,this,onMove);
			//Change rock pole angle to 1 radian (no angle)
			radians=angle=-1;
		}
		/**
		 * Mouse Move Event Back
		 * @param e Move Events
		 */		
		private function onMove(e:Event):void
		{
			//Returns if not last click on id (avoids multiple moves, subject to the first move below)
			if(e.touchId!=curTouchId) return;
			
			//Converts the mouse screen coordinates when moving to the rock rod local coordinates
			var locationPos:Point = this.globalToLocal(new Point(Laya.stage.mouseX,Laya.stage.mouseY),false);
			//Update rock pole control point position
			this.knob.pos(locationPos.x,locationPos.y);
			
			//Update the distance between the control point and the center of the pole
			deltaX = locationPos.x - originPiont.x;
			deltaY = locationPos.y - originPiont.y;
			
			//Calculate the angle of the control point in the rock pole
			var dx:Number=deltaX*deltaX;
			var dy:Number=deltaY*deltaY;
			angle = Math.atan2(deltaX, deltaY) * 180 / Math.PI;
			if (angle < 0) angle += 360;
			//Angle Integer
			angle=Math.round(angle) ;
			//Calculates the radians of the control point in the cradle
			radians= Math.PI / 180 * angle;
			
			//Force control point not to exceed 80 pixels
			if (dx + dy >= 80 * 80)
			{
				//Position of control point at radius of 80 pixels (changed by radians)
				var x:int = Math.floor(Math.sin(radians) * 80 + originPiont.x);
				var y:int = Math.floor(Math.cos(radians) * 80 + originPiont.y);
				this.knob.pos(x, y);
			}else
			{
				//No more than 80 pixels to take the original coordinates
				this.knob.pos(locationPos.x, locationPos.y);
			}
		}
	}
}
```



```java

package view
{
	import laya.events.Event;	
	import ui.attackUI;
	
	public class attackView extends attackUI
	{
		/**** Whether to press the attack button****/
		public var isAttack:Boolean=false;
		/**** Pressing multiple touch ID****/
		private var touchId:int;
		
		public function attackView()
		{
			//Buttons to listen to events and lift them
			this.btn_attack.on(Event.MOUSE_DOWN,this,onAttack);
			this.stage.on(Event.MOUSE_UP,this,onUp);
		}	
      	/****Step up the attack button echo ****/
		private function onUp(e:Event):void
		{
			//If the ID is the same as when you lift it, you don't attack it.
			if(e.touchId==touchId) isAttack=false;
		}		
		/**** Press Attack Button Rebuttal****/
		private function onAttack(e:Event):void
		{
			//Get id on press
			touchId=e.touchId;
			//Fetching EventMessage
			isAttack=true;
		}
	}
}
```




### Sample main class

In the main class of the example, there is basically no logic of control, and the same is to create scenes, cameras, and roles. In the example, no lighting will be used, and light mapping will be enough. It is suggested that developers can use transparent mapping model for role shadows if there is no dynamic light in the scene and no lighting is added.

In a scenario, we need to get the moving area model from the scenario model, which can be set as non-rendering and coded as`moveArea.meshRender.enable=false`And add Mesh Collider to it. Mesh Collider is more accurate and consistent with the model itself. The hollow area will not be detected. Of course, performance overhead will be high.

Rocker, attack button and camera movement are set to static to facilitate the use and control of role control scripts.

The main class code is as follows:


```java

package
{
	import laya.d3.component.Script;
	import laya.d3.component.physics.MeshCollider;
	import laya.d3.core.Camera;
	import laya.d3.core.MeshSprite3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.utils.Handler;
	import laya.webgl.WebGL;	
	import view.ProgressView;
	import view.RockerView;
	import view.attackView;
	
	 /**Examples of 3D role control and collision detection****/
	public class Example_roleControl 
	{
		/*** 3D scene***/
		private var scene:Scene;
		/*** 3D role***/
		private var role:Sprite3D;
		/**** 3D camera***/
		public var camera:Camera;		
		/** Roller controller****/
		public static var rocker:RockerView;
		/**Attack button controller****/
		public static var attack:attackView;
		/** Camera moving vector****/
		public static var cameraTranslate:Vector3=new Vector3();		
		
		public function Example_roleControl() 
		{
			//Initialize Engine
			Laya3D.init(1334, 750 ,true);
			//Draw canvass to centre vertically
			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			//Draw canvas horizontally centred
			Laya.stage.alignH = Stage.ALIGN_CENTER;
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_FIXED_AUTO;
			//Auto-screen, the horizontal direction of the game remains vertical with the short edge of the browser screen
			Laya.stage.screenMode = "horizontal";		
			//Load 2D resources
			Laya.loader.load("res/atlas/myAssets.atlas",Handler.create(this,on2DComplete));
		}		
		/**
		 * Loading 2D resources to complete recall
		 */	
		private function on2DComplete():void
		{
			//Example Roller Controler
			rocker=new RockerView(Laya.stage);
			Laya.stage.addChild(rocker);			
			//Example Attack Button
			attack=new attackView();
			Laya.stage.addChild(attack);			
			//Exampleally Load Progress Page
			var progress:ProgressView=new ProgressView();
			Laya.stage.addChild(progress);			
			//Load 3D resources
			Laya.loader.create([{url:"LayaScene_scene03/scene03.ls"},
							    {url:"LayaScene_girl/girl.lh"}
							   ],Handler.create(this,on3DComplete));
		}
		/**
		 * Loading 3D resources to complete return
		 */		
		private function on3DComplete():void
		{
			//Create 3D scenes
			createScene();
			//Create 3D cameras
			createCamera();
			//Create a 3D role
			createRole();
			//Frame Cycle
			Laya.timer.frameLoop(1,this,onFrameLoop);
		}
		/**
		 * Create 3D scenes
		 */		
		private function createScene():void
		{
			//Example scene
			scene=Laya.loader.getRes("LayaScene_scene03/scene03.ls");;
			Laya.stage.addChild(scene);
			//Move scenario level to minimum (behind UI interface)
			Laya.stage.setChildIndex(scene,0);
			//Retrieve role-mobile impact zone models in scene models
			var moveArea:MeshSprite3D=scene.getChildAt(0).getChildByName("MoveArea") as MeshSprite3D;
			//Set as No Rendering
			moveArea.meshRender.enable=false;
			//Loading grid collator components
			moveArea.addComponent(MeshCollider);
		}		
		/**
		 * Create 3D cameras
		 */	
		private function createCamera():void
		{
			//Example camera
			camera=new Camera();
			//Move the camera position.
			camera.transform.translate(new Vector3(0, 4.5, 12));
			//Set camera range (angle)
			camera.fieldOfView=25;			
			scene.addChild(camera);
		}		
		/**
		 * Create a 3D role
		 */	
		private function createRole():void
		{
			//Example Roles
			role=Laya.loader.getRes("LayaScene_girl/girl.lh");
			scene.addChild(role);
			//Role Position
			role.transform.position=new Vector3(0,0,1);
			//Add role controller script
			role.addComponent(RoleControlScript);			
			//The camera is right around the role model.
			camera.transform.lookAt(new Vector3(0,0.5,1),new Vector3(0,0,0));			
			//Cloning a character (cloning includes sub-objects, components, scripts, etc.). Note: This method is problematic for the clone of Sprite 3D succession category)
			var role1:Sprite3D=Sprite3D.instantiate(role);
			scene.addChild(role1);
          	//Role Position
			role.transform.position=new Vector3(-1,0,1);
		}		
		/**
		 * Frame Cycle
		 */		
		private function onFrameLoop():void
		{
			//Camera position change (data for role control script change)
			camera.transform.translate(cameraTranslate,false);
		}
	}
}
```




### Role Control Script Component

Components are powerful, and scripts inherit from components. For the important attributes and methods, please refer to "Technical Documents - LayaAir3D Scripting Components"

The script component development mode provides us with another way of thinking. Unlike inheritance, it is more flexible and changeable. It can add, remove and combine components at any time to achieve the desired effect, and it can also achieve complete separation of control and display. Developers can try this method for more money.

In this case, we use the script component approach to role control. In the script, we mainly perform the following functions.

1. Get the character animation component of the script for controlling the animation. Get the animation component in the override component _start() method.

2. Character animation, separation of walking, standby and attack methods, role animation to complete event monitoring.

3. Role collision detection. In the script updating method _update(), the role position ray collides with the walking area to determine whether the role is blocked.

4. Character updating. In the script updating method _update(), the rocker angle, attack button and character animation switching are acquired and controlled according to their attributes.

5. The displacement of the camera following the role movement is updated synchronously.

The script code is as follows:


```java

package 
{
	import laya.d3.component.Animator;
	import laya.d3.component.Script;
	import laya.d3.core.Camera;
	import laya.d3.core.PhasorSpriter3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.render.RenderState;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Ray;
	import laya.d3.math.Vector3;
	import laya.d3.math.Vector4;
	import laya.d3.utils.Physics;
	import laya.d3.utils.RaycastHit;
	import laya.events.Event;
	import laya.webgl.WebGLContext;
	
	import view.RockerView;
	import view.attackView;
	
	/**
	 *Role controller script component (role 3D object angle switch, state animation switch, walking area test, etc.)
	 */	
	public class RoleControlScript extends Script
	{
		/**** Role model***/
		public var roleModel:Sprite3D;
		/**** Role Animation Component***/
		public var roleAni:Animator;		
		/**** Current action for the role***/
		public var currentAction:String="stand";
		/**** Whether the role animated is complete***/
		public var aniComplete:Boolean=true;
		/**** Role move speed***/
		public var speed:Number=0.04;		
		/**** 3D camera***/
		public var camera:Camera;
		/** Roller controller****/
		private var rocker:RockerView;
		/**Attack button controller****/
		private var attack:attackView;		
		/*♪ The angle of a rocking pole ♪*/
		private var lastAngle:int=0;
		/**Ray detection of the impactors in the mobile zone****/
		private var ray:Ray=new Ray(new Vector3(0,0,0),new Vector3(0,-2,0));
		/**Cash detection information****/
		private var outHitInfo:RaycastHit=new RaycastHit(); 
		
		public function RoleControlScript()
		{			
		}		
		/**
		 * Overwrite 3D component method, which is implemented when a 3D object is loaded on component
		 * @paramowner 3D object for this component
		 */		
		override public function _load(owner:Sprite3D):void 
		{
			//Get controller UI
			rocker=Example_roleControl.rocker;
			attack=Example_roleControl.attack;
		}		
		/**
		 * Implementation on first update after 3D objects overlaying the load component have been exaggerated
		 */		
		override public function _start(state:RenderState):void 
		{
			//Retrieving the model of the bound script awaits the exemplarization of roles
			//Acquisition of inner layer models with animated components (.lh resources wrapping up the skin layer of the role when exported)
			roleModel=owner.getChildByName("girl1") as Sprite3D;
			//Model Scale
			roleModel.transform.localScale=new Vector3(0.8,0.8,0.8);			
			//Get role animated components
			roleAni=roleModel.getComponentByType(Animator) as Animator;
			//Animation completes event listening
			roleAni.on(Event.COMPLETE,this,onComplete);
		}		
		/**
		 * Overwrite 3D component update method (equivalent to frame loop)
		 * @param state render state
		 */		
		override public function _update(state:RenderState):void 
		{
			//If it's an animated strike in an attack state (prefer to an animated strike)
			if(attack.isAttack)
			{
				if(currentAction!="play")
				{
					play();
					//Camera moving vector
					Example_roleControl.cameraTranslate=new Vector3(0,0,0);
				}
			}
			//Do not execute the following code if the last game of animated drawing is not finished
			if(!aniComplete) return;

			//If the rock pole has an angle of direction,
			if(rocker.angle!=-1)
			{
				//Roller controls the spinal direction of the role (the angle of this frame-the angle of the previous frame = the angle of this frame should rotate)
				roleModel.transform.rotate(new Vector3(0,rocker.angle-lastAngle,0),false,false);
				
				//Calculate the amount of movement of the role on the x-z axis by radians and speeds
				var speedX:Number =Math.sin(rocker.radians)*speed;  
				var speedZ:Number =Math.cos(rocker.radians)*speed;
				//Record the angle of the role frame
				lastAngle=rocker.angle;
				
				//Walking Area Collision Test and not moving if not colliding with the walking area model
				//Ray Point
				var rayOrigin:Vector3=new Vector3(0,0,0);
				//Calculation of the ray origin by role position
				Vector3.add(owner.transform.position,new Vector3(speedX,2,speedZ),rayOrigin);
				//Update of ray point position
				ray.origin=rayOrigin;
				
				//Physics rays and collider detection
				Physics.rayCast(ray,outHitInfo,5);
				//Returns if no collision
				if(outHitInfo.distance<0)  	speedX=speedZ=0;
				
				//Update Role Position
				owner.transform.translate(new Vector3(speedX,0,speedZ),false);

				//Play Walk Animation
				if(currentAction!="go") go();				
			}else 
			{
				//If a rocker doesn't have an angle, play the animation.
				if(currentAction!="stand") stand();
			}
			
			//Camera moving vector
            //Note: As a result of cloning requirements, mobile vectors are provided to the main class, updated by the master control camera.
            //If there is only a single lead, the camera can be controlled directly in the script.
			Example_roleControl.cameraTranslate=new Vector3(speedX,0,speedZ);
		}		
		/**
		 * Animated playback complete
		 */		
		private function onComplete():void
		{
          	//Role Animation Completed
			aniComplete=true;
          	//Play stand-to-motion if animated clip ends with a play
			if(roleAni.currentPlayClip.name=="play")	stand();
		}		
		/**
		 * Activate Animation
		 */	
		public function go():void
		{
			roleAni.play("go",1.4);
			currentAction="go";
		}		
		/**
		 * Roles to Motion
		 */	
		public function stand():void
		{
			roleAni.play("stand"); 
			currentAction="stand";
		}		
		/**
		 * Activate Ball Animation
		 */	
		public function play():void
		{
			roleAni.play("play");
			currentAction="play";
			aniComplete=false;
		}
	}
}
```


For example, characters such as walking go, standing stand, attack play animation, when the script is added to the object, it can be controlled as the protagonist. That's the flexibility of the script.

Compile and run the code to get the demonstration effect of Figure 1.
