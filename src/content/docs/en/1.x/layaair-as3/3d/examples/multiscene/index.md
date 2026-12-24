---
title: "3D multi-scene application example"
description: "LayaAir 1.x documentation for 3D multi-scene application example."
slug: "layaair-as3/3d/examples/multiscene"
draft: true
---

### Multi-scene use

3D scene can not only mix and 2D, also can have more than one 3D scene on the stage, and can be embedded in 2D 3D scene, through the camera viewport in the scene to control the display size and location of the scene.

We often use it in games, such as the role of equipment attributes interface, the interface shows the role of 3D model and animation, equipment replacement equipment icon in the column, the role model can also be facelift changes.

In the next example, we have a simple simulation of the equipment property interface (Figure 1), the function is to double-click the screen to open the equipment interface, display the 3D role animation and equipment display, click and hold the interface title can drag the interface, the internal 3D scene, the role also follows the move.

![Picture 1](/zh/2.x/layaair-ts/3d-examples-multiscene-1-ab8f7356.gif)<br> （Picture 1）



### Development ideas and code

1. The background is the 3D main scene, loading the game scene map

2. Create a simple Dialog type UI in IDE (Dialog can be set drag) and publish (Figure 2). The RolePropView class is inherited from UI and is set to singleton pattern (most UI are singleton). Create add another 3D scene for displaying a character in the interface, and set the camera viewport and the 2D interface are uniform in size or smaller.

![Picture 2](/zh/2.x/layaair-ts/3d-examples-multiscene-2-802a6f5d.png)<br> （Picture 2）

3. After the interface is added, the camera script fails in the main scene when the mouse is pressed or moved on the interface, and the interface is removed or the mouse is not pressed on the interface. It can be set by the enable property of script component.

4. Add a drag event listener interface, drag interface, ViewPort interface moves follow the camera viewport scene (or 3D scene character in the first position).

The main class LayaAir3D_MultiScene reference code is as follows ：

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

	/**多场景实例主类***/
	public class LayaAir3D_MultiScene
	{
		/**游戏主摄像机***/
		private var camera:Camera;	
		/**角色装备展示界面***/
		private var roleProp:RolePropView;
		/**主摄像机控制脚本***/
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
		
		/**界面拖动回调****/		
		private function onDragMove():void
		{
			//Camera control script is disabled.
			onScriptFalse();
			//Cameras on the interface follow.
			roleProp.camera.viewport=new 	
              Viewport(roleProp.x,roleProp.y,roleProp.width,roleProp.height);
		}
		
		/**摄像机控制脚本启用****/	
		private function onScriptTrue():void
		{
			//Camera control script enabled
			cameraScript.enable=true; 
		}
		/**摄像机控制脚本失效****/	
		private function onScriptFalse():void
		{
			//Camera control script is disabled.
			cameraScript.enable=false;
		}
	}
}
```

Interface class RolePropView, create 3D scene, role, camera, reference code is as follows:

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
		/**界面实例***/		
		private static var instance:RolePropView;
		/**界面中的3D场景***/
		private var UIScene:Scene;
		/**界面中的摄像机***/
		public var camera:Camera
		/**界面中的3D角色***/
		private var role:Sprite3D;
		
		/**界面中在舞台水平居中位置***/
		private var xx:Number=0;
		/**界面中在舞台垂直居中位置***/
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
		
		/**关闭按钮事件回调***/		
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

Compile and run the above code, the effect is shown in figure 1.
