---
title: "3D character script control and collision detection"
description: "LayaAir 1.x documentation for 3D character script control and collision detection."
slug: "layaair-as3/3d/examples/rolescriptcontrol"
draft: true
---

### requirement analysis

This course focuses on beginners' comprehensive application of 3D engine, including 3D scene processing and loading, character collision detection and animation control switching, etc., to show developers a basic development example similar to RPG game level .

basic needs are:

1、The joystick controls the character to move back and forth in the scene. After the rocker controller is released, the character stops moving and standby.
2、The attack button switch to attack animation character, always press the button can not stop the attack, the click of a button to play at least one complete attack animation, animation playback before the end of the attack button, such as priority greater than rocker, rocker still pressed, attack stop after playing mobile animation and displacement.
3、There are barriers in the scene, some places can't walk, and when the characters walk to stop, they stop moving.
4、The same character is cloned, and two characters are controlled simultaneously, such as one of them will not be affected until the barrier stops.

The reference effect is shown in Figure 1

![Figure 1](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-1-5a079665.gif)<br>（Picture 1）



### Analysis of engine technical scheme needed

1. Joystick: 2D engine, mouse monitor, 2D engine mouse event support multi touch, to adapt to the complex operation of mobile phones multi-point.

2. role control: LayaAir3D engine supports component development model, so role control, we use script component mode, effectively control and display separately.

3. when the document is written, the advanced type of the 3D engine is being perfected, so the blocking in the scene is temporarily judged by the walking zone Collider and the ray detection mode.

      Art can be a character model making 3D scene in the walking area, as shown in Figure 2, are in use, not for rendering, but the code needed to add it to the mesh Collider, the position has a ray and a collision for collision detection by the character before, if the information is not without collision, character walk, collision with the character of information can walk. And, of course, you can also create a model in the non walkable region.

     When the advanced land type function is perfect, the technical document will be introduced in detail, and recommend developers to use advanced ground type, better performance.

![Figure 2](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-2-cd7441a2.png)<br>（Picture 2）



### Joystick controller and attack button

The interface between the loading progress page and the "technical document 3D character switch and animation" is basically the same as the code, which is not explained here.

Joystick controller and attack button interface is commonly used in 2D, 3D game, developers can refer to use. Create two interfaces in LayaAir IDE, named Rocker.ui, Attack.ui, Rocker.ui is composed of touch point pictures and background maps, Attack.ui is composed of an attack button, it can also add other skills button to expand. The interface is shown in Figure 3 and figure 4.

![Figure 3](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-3-0d674bbc.png)<br>（Picture 3）

![Figure 4](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-4-220ed97a.png)<br>（Picture 4）



After IDE releases the export resource, the RockerUI.as and AttackUI.as classes are generated in the project UI folder. We build the view folder and create the RockerView, AttackView class to inherit it, and write the joystick control and attack logic code in it. The example is as follows:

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
		/***触摸区域****/
		private var touchRect:Sprite;
		/***控制器中心点****/
		private var originPiont:Point;
		/***摇杆与中心点的x轴距离****/
		private var deltaX:Number;
		/***摇杆与中心点的y轴距离****/
		private var deltaY:Number;
		
		/***当前多点触摸id****/
		private var curTouchId:int=0;
		/***手指（鼠标）是否按下****/
		private var isDown:Boolean=false;
		
		/***摇杆的角度****/
		public var angle:int=-1;		
		/***摇杆的弧度****/
		public var radians:int=-1;
		/***是否左手遥控****/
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
		/****是否按下攻击按钮****/
		public var isAttack:Boolean=false;
		/****按下时的多点触摸ID****/
		private var touchId:int;
		
		public function attackView()
		{
			//Buttons to listen to events and lift them
			this.btn_attack.on(Event.MOUSE_DOWN,this,onAttack);
			this.stage.on(Event.MOUSE_UP,this,onUp);
		}	
      	/****抬起攻击按钮事件回调****/
		private function onUp(e:Event):void
		{
			//If the ID is the same as when you lift it, you don't attack it.
			if(e.touchId==touchId) isAttack=false;
		}		
		/****按下攻击按钮事件回调****/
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



### Example main class

There is almost no control logic in the example primary class, creating scenes, cameras, characters, too. Instead of using lights and lighting maps, developers are advised to have no dynamic light in the scene, without adding lights, and will be much higher in performance. Character shadows can use transparent texture models.

In the scene, we need to get the walking area model moveArea from the scene model, which can be set as no render, and the code is not `moveArea.meshRender.enable=false`, And add it to the grid Collider MeshCollider. The mesh collider is more accurate and consistent with the model itself, and the hollowed out region will not be detected. Of course, the cost of performance will be larger.

The joystick, attack button and camera movement are set as static to facilitate the use and control of the character control script.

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
	
	 /**3D角色控制与碰撞检测示例****/
	public class Example_roleControl 
	{
		/***3D场景***/
		private var scene:Scene;
		/***3D角色***/
		private var role:Sprite3D;
		/****3D摄像机***/
		public var camera:Camera;		
		/**摇杆控制器****/	
		public static var rocker:RockerView;
		/**攻击按钮控制器****/
		public static var attack:attackView;
		/**摄像机移动向量****/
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



### Character control script component

Component functions are powerful, and scripts inherit components. For important attributes and methods, please refer to the script component of “technical document - LayaAir3D”

Script component development model provides us with another set of ways of thinking. Unlike inheritance, it is more flexible and can be added, removed and assembled at any time to achieve the desired effect, and can be completely separated from control and display. Developers can try this method more.

In this case, the character control uses the script component method, in the script, we mainly perform the following functions.

1. get the script belongs to the character of animation components, for the control of animation, in the override component _start () method to obtain animation components.

2. character animation, walk, standby, attack method separation, character animation to complete event monitoring.

3. the character collision detection, in the script update method _update (), the character of location ray and walking area collision detection, judge whether the character is blocked.

4. character update, in the script update method _update (), access to rocker angle, attack button, and according to its properties to control the character of animation switching.

5. the camera follows the displacement of the movement of the characters to update the displacement synchronously.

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
		/****角色模型***/
		public var roleModel:Sprite3D;
		/****角色动画组件***/
		public var roleAni:Animator;		
		/****角色当前动作***/
		public var currentAction:String="stand";
		/****角色动画是否完成***/
		public var aniComplete:Boolean=true;
		/****角色移动速度***/
		public var speed:Number=0.04;		
		/****3D摄像机***/
		public var camera:Camera;
		/**摇杆控制器****/	
		private var rocker:RockerView;
		/**攻击按钮控制器****/
		private var attack:attackView;		
		/**摇杆上一帧的角度****/
		private var lastAngle:int=0;
		/**检测移动区碰撞器的射线****/
		private var ray:Ray=new Ray(new Vector3(0,0,0),new Vector3(0,-2,0));
		/**碰撞检测信息****/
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

If the character walks, go, stands stand, attacks the play animation, when the script is added to this object, it can be controlled like a protagonist. That's the flexibility of the script

Compile and run the code to show the effect of figure 1.
