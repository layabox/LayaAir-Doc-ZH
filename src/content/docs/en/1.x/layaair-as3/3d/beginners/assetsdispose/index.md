---
title: "LayaAir3D release resource"
description: "LayaAir 1.x documentation for LayaAir3D release resource."
slug: "layaair-as3/3d/beginners/assetsdispose"
draft: true
---

### Why should the release of resources

In LayaAir 3D game development, resource release is very important. 3D resources including models, textures, materials, animation and so on, in order to achieve a good picture effect, the file is much greater than 2D, while the 3D engine basically all resources will be calculated into GPU rendering, so take a lot of memory. Continuous loading when the points of the game, the game continues, more and more resources into the memory, if you do not release the resources, then the game will eventually collapse.

Unlike RAM memory, memory garbage collection mechanism, and memory is not the same, must be manually released, so the memory resource release must be taken seriously!

Observe the memory size in the statistics tool in Figure 1 and Figure 2

Figure 1 shows the first scene loaded after the game starts, with a face count of 30527 and memory usage of 85.2M.

![Figure 1](/zh/2.x/layaair-as3/3d-beginners-assetsdispose-1-eb7e12bb.png)<br>（Picture 1）

Figure 2 is the second game loading scene, the number is only 7455, but after the loading of memory resources but 118.91M. What is the reason for this? Face a few small scenes, texture is also in Figure 1 the scene a lot less, lightmap is much smaller, but the memory resources are greater!

This is because the first scene has not been released, its resource is still in memory, so the memory usage becomes large. If you do not manually clear, the game continues to switch to other scene, when reaching a certain amount, mobile phone memory will be depleted, the game stuck, flash back, fever phenomenon is frequent.

![Figure 2](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-2-fe867875.png)<br>（Picture 2）



### Processing principles when loading resources

Through the above examples we can see the relationship between the LayaAir3D engine and memory resources, in order to achieve the purpose of optimizing the game performance, when loading resources should also pay attention to some principles.

1. Don't load all the resources at once, but only need to load the resource (subsection loading mode). 3D after the completion of loading of resources according to the resource name suffix directly create the 3D display objects, such as.Ls will create Scene,.Lh creates a Sprite3D object, created the object resources even if there is on stage, will also directly into the memory, so too many resources will occupy a lot of memory.

2. The rational management of memory, often repeated use of resources do not need to be released in the video memory, without the repeated use of the resources in immediately after release in order to save the performance overhead. For example, the protagonist of resources, 3D resources often use props, game player, can be kept in memory, fast extraction speed; and some of the large scene, when switching can release resources, scene level mapping and model resources are larger, after the release of memory overhead can save tens of hundreds of megabytes in size.



### Handles principles when loading resources

The release of memory resources in two ways, one is to release the memory resources through the object, but the object traversal resources too much trouble, this is not recommended, the other is to release the memory resource through address, from the resource management perspective, through the resource address method is more flexible and can be configured to manage JSON data table.

#### Transition interface for switching scene and releasing resources

When loading resources and switching scenes, we make a progress display interface for the transition in IDE, as shown in Figure 3

![Figure 3](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-3-f57f1af3.png)<br>（Picture 3）

After the IDE is published, a control class is written, and the logical code is referenced as follows:

```java
package view
{
	import ui.ProgressBarUI;
	
	public class AssetLoadView extends ProgressBarUI
	{
		/**资源加载进度***/
		private var progress:int=0;
		
		public function AssetLoadView()
		{
		}
		/**
		 * Initialization, progress time
		 */	
		public function init():void
		{
			progress=0;
			//Frame cycle of increased progress
			Laya.timer.loop(20,this,onLoop);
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
				Laya.timer.clearAll();
				this.removeSelf();				
			}else
			{
				this.pro.value=progress/100;
				this.tips.text="游戏正在加载中，当前进度为："+progress+"%!"
			}
		}
	}
}
```



#### Address table memory resources by resource release

In the main class, we have to double click on the stage scene mode switching method using memory address resources, release resources, and loading a new scene.

Through the resource path list method is flexible, you can through configuration table, add delete resources is also very convenient. For example, when the art export scene, a new JSON table, the scene after the switch does not need the resource path is placed in the J table, useful resources into the table, the resources are not released, such as some public NPC, props, special effects and other game element resources.

Tips：resources include: scene light mapping lightmap, material .lmat, model .lm, various types of maps .png or.jpg, animation .lani, skeletal .lav and other resources

Here we introduce the resource table method, first in the export of the resource file directory to establish JSON file and edit the path resources to be released, form a json array, the name consistent with the .ls file, so that the logic call, in this case for  loveScene.json. (Picture 5, 6)

![Figure 5](/zh/2.x/layaair-as3/3d-beginners-assetsdispose-5-85d22234.png)<br>（Picture 5）

![Figure 6](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-6-db7ea1ff.png)<br>（Picture 6）

After the Json editing is completed, check tool checking format is correct. Then create the main class code as follows:

```java
package
{
	import laya.d3.core.Camera;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.net.Loader;
	import laya.resource.Resource;
	import laya.utils.Handler;
	import laya.utils.Stat;
	
	import view.AssetLoadView;

	/**
	 * Example of resource release
	 */	
	public class LayaAir3D_AssetsDespose
	{
		/***3D场景****/
		private var scene:Scene;
		/***3D摄像机****/
		private var camera:Camera;
		/***3D角色****/
		private var role:Sprite3D;
		/***2D加载进度界面（假）****/
		private	var progress:AssetLoadView
		
		public function LayaAir3D_AssetsDespose()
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
			//Enable statistical information
			Stat.show();
			
			//Load 2D resources
			Laya.loader.load("res/atlas/comp.atlas",Handler.create(this,on2DComplete));
		}
		
		/**
		 * Loading 2D resources to complete recall
		 */	
		private function on2DComplete():void
		{
			//Exampleally Load Progress Page
			progress=new AssetLoadView();
			progress.init();
			progress.loadTitle.text="资源加载与释放示例";
			Laya.stage.addChild(progress);
			
			//Loading of 3D resource for first-level scenario (not all loads, otherwise too visible)
			Laya.loader.create([{url:"LayaScene_loveScene/loveScene.ls"},
								{url:"LayaScene_girl/girl.lh"}],Handler.create(this,on3DComplete));
		}
		
		/**
		 * Loading 3D resources to complete return
		 */		
		private function on3DComplete():void
		{
			//Example scene
			scene=Laya.loader.getRes("LayaScene_loveScene/loveScene.ls");
			Laya.stage.addChild(scene);
			Laya.stage.setChildIndex(scene,0);
			
			//Example camera
			camera=new Camera();
			//Move the camera position.
			camera.transform.translate(new Vector3(-1, 2, 15));
			//Set camera range (angle)
			camera.fieldOfView=25;	
			camera.transform.lookAt(new Vector3(-1,0,0),new Vector3(0,0,0));
			scene.addChild(camera);

			//Add exercising role to scene
			role=Laya.loader.getRes("LayaScene_girl/girl.lh");
			scene.addChild(role);

			//Double-click game image switch scene
			Laya.stage.on(Event.DOUBLE_CLICK,this,onChangeScene);
		}
		
		/**
		 * Load secondary scene resources and switch scenes
		 */	
		private function onChangeScene():void
		{
			//Remove double-click event listening
			Laya.stage.off(Event.DOUBLE_CLICK,this,onChangeScene);
			
			//Toggle the loading interface for the scene
			progress.init();
			progress.loadTitle.text="正在切换场景，请稍后"
			Laya.stage.addChild(progress);
			
			//Remove the camera and the character
			scene.removeChild(camera);
			scene.removeChild(role);
			
			//List release of visible resources method (released resource allocation table)
			assetsDispose("LayaScene_loveScene/loveScene.json");
			
			//Destroying the scene.
			scene.destroy();
			
			//Loading second level scene resources into the game
			scene=Scene.load("LayaScene_scene02/scene02.ls");
			Laya.stage.addChild(scene);
			
			//The camera's position and target.
			camera.transform.position=new Vector3(-1, 1, 8);
			camera.transform.lookAt(new Vector3(-1.5,0.5,0),new Vector3(0,0,0));
			
			//Add camera and character to new scene
			scene.addChild(camera);
			scene.addChild(role);
			role.transform.position=new Vector3(-1, 0, -3.5);
			
			//Set the scene level at the bottom
			Laya.stage.setChildIndex(scene,0);
			
			//Resources in the pipeline
			trace("现有显存中的资源:",Loader.loadedMap)
		}

		/**
		 * List release of visible resource methods (resource sheet approach, resource path table for each scenario)
		 * @param target3D Subject resource table needs to release resourcesassetsUrl: String
		 */		
		private function assetsDispose(assetsUrl:String):void
		{
			//Resource allocation table for loading disks
			Laya.loader.load([{url:assetsUrl,type:Loader.JSON}],
                             Handler.create(this,onAssetsOK,[assetsUrl]));
		}
		
		/**加载资源释放表完成后**/		
		private function onAssetsOK(assetsUrl:String):void
		{
			//Get loaded data (Json array converted into array)
			var arr:Array=Laya.loader.getRes(assetsUrl);
			for(var i:int=arr.length-1;i>-1;i--)
			{
				//Access to resources according to resource path (Resource is the base category for material, pegs, grids, etc.)
				var resource:Resource=Laya.loader.getRes(arr[i].url);
				//Resource release
				resource.dispose();
			}
		}
	}
}
```

Observe the above code assetsDispose (assetsUrl:String) method, after loading the configuration table, we use Laya.loader.getRes (arr[i].url) method for direct access to resources of the object (created will produce different types of objects, according to the URL suffix getRes method can be directly read out), they are a subclass of Resource, so called dispose (object I can release resources) method.

After releasing the resources, you can also view the resources in the existing cache through the Loader.loadeMap attribute.

Compile and run the above code we can see in Figure 4, the release is completed and when loading a new scene, much less memory usage than before. Before the release of resources for 118.91M, after the release of memory accounted for only 56.11M.

![Figure 4](/zh/2.x/layaair-as3/3d-beginners-assetsdispose-4-725c6dd3.png)<br>（Picture 4）
