---
title: "3D multi scene application example"
description: "LayaAir 2.x tutorial on 3D multi scene application example."
slug: "layaair-as3/3d/examples/multiscene"
draft: true
---

### Application of multi-scene

Not only can 3D scenes be used in combination with 2D, but also there can be multiple 3D scenes on the stage. Moreover, 3D scenes can be embedded in 2D, and the size and location of scene pictures can be controlled by the camera viewport in the scene.

In games, we often use this method, such as the role equipment attribute interface, which shows the model and animation of 3D characters. After replacing the equipment icon in the equipment bar, the role model can also be changed.

In the following example, we simulate the equipment attribute interface (Fig. 1). The function is to double-click the screen to open the equipment interface, display the 3D character waiting animation and the equipment display on the body, click and hold the title of the interface to drag the interface, and the internal 3D scenes and roles follow the movement.

![Picture 1](/zh/2.x/layaair-ts/3d-examples-multiscene-1-ab8f7356.gif)<br> (Fig. 1)



### Development ideas and codes

1. The background is 3D main scene, loading game scene map;

2. Create a simple Dialog type UI in the IDE (Dialog can set drags) and publish it (Figure 2). Create a RolePropView class that inherits from the UI and is set to the singleton mode (most UIs are singletons). Create another 3D scene in the interface to display roles, and set the camera viewport to be the same size or smaller as the 2D interface.

![Picture 2](/zh/2.x/layaair-ts/3d-examples-multiscene-2-802a6f5d.png)<br> (Figure 2)

3. After the interface is added, when the mouse is pressed or moved on the interface, the camera script in the main scene fails, and the interface is removed or the mouse is not pressed on the interface. The enable property of the script component can be set.

4. Adding interface drag event monitoring, dragging interface, the camera viewport in the interface scene moves with it (otherwise the 3D scene character will be in the initial position).

The main class LayaAir3D_MultiScene reference code is as follows:


```java

package
{
	import laya.d3.core.Camera;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.d3.math.Viewport;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.utils.Handler;
	import laya.utils.Stat;
	
	import view.RolePropView;

	/**Multi-sphere examples main category***/
	public class LayaAir3D_MultiScene
	{
		/**The main camera of the game***/
		private var camera:Camera;	
		/**Role equipment presentation interface***/
		private var roleProp:RolePropView;
		/**Main camera control script***/
		private var cameraScript:CameraMoveScript;
		
		public function LayaAir3D_MultiScene()
		{
			//Initialize Engine
			Laya3D.init(1280, 720,true);
			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
			Laya.stage.screenMode = Stage.SCREEN_NONE;
			//Enable statistical information
//			Stat.show();
			//Load 3D resources
			Laya.loader.create([{url:"LayaScene_loveScene/loveScene.ls"},
								{url:"LayaScene_girl/girl.lh"}],Handler.create(this,on3DComplete));
		}
		
		private function on3DComplete():void
		{
			//Create Scene
			var scene:Scene=Scene.load("LayaScene_loveScene/loveScene.ls");
			Laya.stage.addChild(scene);
			//Create camera to add to scene
			camera=new Camera();
			scene.addChild(camera);
			//Change camera position and direction
			camera.transform.translate(new Vector3(0,2,8),true);
			camera.transform.rotate(new Vector3(-23,0,0),true,false);
			//Add camera script and get
			cameraScript=camera.addComponent(CameraMoveScript) as CameraMoveScript;		
			
			//Load 2D interface resources
			Laya.loader.load("res/atlas/comp.atlas",Handler.create(this,on2DComplete));
		}
		
		private function on2DComplete():void
		{
			//Double-click stage creation character UI
			Laya.stage.on(Event.DOUBLE_CLICK,this,createRoleUI);
		}
		
		private function createRoleUI():void
		{
			//Create role attribute UI (single case model, prevent multiple openings)
			roleProp = RolePropView.getInstance();
			Laya.stage.addChild(roleProp);
			//Interface drag event listening
			roleProp.on(Event.DRAG_MOVE,this,onDragMove);
			//The camera control script is disabled when the mouse presses the interface
			roleProp.on(Event.MOUSE_DOWN,this,onScriptFalse);
			
			//Interface remove or mouse lift back camera script enabled
			roleProp.on(Event.REMOVED,this,onScriptTrue);	
			Laya.stage.on(Event.MOUSE_UP,this,onScriptTrue);
		}
		
		/**Interface drags back ****/
		private function onDragMove():void
		{
			//Camera control script is disabled.
			onScriptFalse();
			//Cameras on the interface follow.
			roleProp.camera.viewport=new 	
              Viewport(roleProp.x,roleProp.y,roleProp.width,roleProp.height);
		}
		
		/** Camera control script enabled****/
		private function onScriptTrue():void
		{
			//Camera control script enabled
			cameraScript.enable=true; 
		}
		/** Camera control scripts fail ****/
		private function onScriptFalse():void
		{
			//Camera control script is disabled.
			cameraScript.enable=false;
		}
	}
}
```


The interface class RolePropView creates 3D scenes, roles and cameras internally. The reference code is as follows:


```java

package view
{
	import laya.d3.core.Camera;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.d3.math.Viewport;
	import laya.events.Event;
	
	import ui.RolePropUI;
	
	/**
	 * Role-equipment UI interface (including 3D scenes and roles)
	 */	
	public class RolePropView extends RolePropUI
	{
		/**Interface examples***/
		private static var instance:RolePropView;
		/** 3D scenes in interface***/
		private var UIScene:Scene;
		/** Cameras in interface***/
		public var camera:Camera
		/** 3D role in interface***/
		private var role:Sprite3D;
		
		/**The interface is centered on stage level***/
		private var xx:Number=0;
		/**The interface is vertically centered on the stage***/
		private var yy:Number=0;
		
		/**
		 * Role-equipment UI interface single-case approach
		 */
		public static function getInstance():RolePropView
		{
			if(instance==null) 	instance=new RolePropView();
			return instance;
		}
		
		public function RolePropView()
		{
			//Set the UI position to be displayed in the centre
			xx=(1280-this.width)/2; 
			yy=(720-this.height)/2;
			this.pos(xx,yy);
			
			//3D scenes with UI
			UIScene=new Scene();
			this.addChild(UIScene);
			
			//In dialogue box, the mouse clicks the area triggering the drag
			this.dragArea="0,0,520,80";
			
			//Create Role
			role=Laya.loader.getRes("LayaScene_girl/girl.lh");
			UIScene.addChild(role);
			//Change role position (not shown beyond camera view)
			role.transform.translate(new Vector3(0,0,0),false)
			
			//Create a camera
			camera=new Camera();
			UIScene.addChild(camera);
			//Set up camera size matching UI
			camera.viewport=new Viewport(xx,yy,this.width,this.height);
			//Camera position.
			camera.transform.translate(new Vector3(0,1.2,3),false);
			//Close button event listening
			this.btn_close.on(Event.MOUSE_DOWN,this,onClose);
			
		}
		
		/**Close button event echo ***/
		private function onClose():void
		{
			//Remove UI Interface
			Laya.stage.removeChild(this);
			//Restore UI position as centered
			this.pos(xx,yy);			
			//Resume camera viewing and position.
			camera.viewport=new Viewport(xx,yy,this.width,this.height);
		}
	}
}
```


Compile and run the above code, the effect is shown in Figure 1.
