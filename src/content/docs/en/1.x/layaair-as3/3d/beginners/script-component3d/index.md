---
title: "LayaAir3D script component"
description: "LayaAir 1.x documentation for LayaAir3D script component."
slug: "layaair-as3/3d/beginners/script-component3d"
draft: true
---

### Parent Class Component Component3D

In the LayaAir 3D engine, a powerful component class Component3D is provided to facilitate the display of object control and maintenance of code. Our animation control components, colliders, scripts, skeletal hanging points, etc. are all extensions based on component functionality, which belong to its subclass. And the LayaAir 3D engine also supports adding multiple components on a 3D object to make the component control more flexible.

In the previous technical files, we introduced the basic functions of the animation control components and collider components, no longer said here. In this chapter, **We mainly use script component as an example to explain**. Because it inherits component class, but almost without its own expansion function, the main use of the parent class Component3D properties and methods, the script function will be updated later,  so stay tuned! 



### The main components of the properties and methods

**owner**：The bound component belongs to the Sprite3D object.

**enable：** When the component is loaded, it is enabled by default. If you change it to fasle, you will first send the enable change event, and then the component update method _update () stops executing.

**_load(owner:Sprite3D)：** The component executes when it is loaded and defaults to no code. You can override it in the inheritance class and put in it the logic code that needs to be initialized.

**_start(state:RenderState)：** The 3D object instantiation of the loaded component is executed after the first update, and defaults to no code. You can override it in the inheritance class and put the logical code that needs to be loaded after the 3D object is loaded.

For example, when a 3D display object is loaded asynchronously, a script is added, and its sub model and the material are not loaded, if the script（such as the construction method, `_load()` function）, empty object bugs appear when logic code fetches sub-objects or textures of 3D display objects. At this point you can put the logic code _start () method to avoid the empty object bug occurs.

For example, cloning a script 3D object, if there are more objects in the 3D object, the script clone will be completed first, if the logic in the script does not put into the _start () method, to obtain the sub object, the empty object bug will also occur.

**_update(state:RenderState)：** Component update method, equivalent to frame cycle. You can override it in the inheritance class and put the logical code that needs to be updated per frame into this method.



### Component related events

**COMPONENT_ADDED：** The component is loaded to complete the event, sent by the component owner Sprite3D, and the component is sent as a parameter.

**COMPONENT_REMOVED：** After the component is removed, the event is sent by the component owner Sprite3D, and the component is sent as a parameter.

**ENABLE_CHANGED：** Component enabled event, enabled property enable modified, sent by component, and enabled property to be sent as a parameter.



### Script component

The script inherits from the component, so the script can be added to the 3D display object using the addComponent () method of the display object.

In the official website of the 3D engine for example, many of the examples are applied to the camera camera mobile camera script CameraMoveScript, add this script, you can control it through the mouse and keyboard control rotating it up and down and move around before and after the developers from the Internet to download the sample, you can find it to study and modify the use of. Add script component method code as follows:

```java
//Add Camera Script Component
camera.addComponent(CameraMoveScript);
```

Of course, in some logic, scripts can be removed from objects, and scripts can be removed by using the removeComponentByType () method of 3D display objects.

```java
//Remove Script Component by Type
camera.removeComponentByType(CameraMoveScript);
//Remove all components (including animations, scripts, crashers, etc., note that this method cannot remove components from sub-object nodes)
camera.removeAllComponent();
```



### Create your own script components

Developers can refer to camera scripts to create their own script components to control objects in the scene.

In the LayaAir 3D game development, we basically create scenes, roles, animation, export scenarios in unity, and load the code in the code, you can control the different objects in the scene with the corresponding control script components.

For example, the protagonist control script and NPC control script, scene control script, a game was born, when the game is loading the next level scene, scripts can also be reused, maintenance is convenient, and the separation and display control.

In the following example, we modify the technical document “QuickStart guide for 3d project” code, create a control script to add to the box, and remove script components after 4 seconds.

First, create custom script BoxControlScript to modify the material, cycle rotation of the object box of the script.

```java
package
{
	import laya.d3.component.Script;
	import laya.d3.core.MeshSprite3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.material.StandardMaterial;
	import laya.d3.core.render.RenderState;
	import laya.d3.math.Vector3;
	import laya.d3.math.Vector4;
	
	public class BoxControlScript extends Script
	{
      	/**脚本所属的3D对象***/
		private var box:MeshSprite3D;
		
		public function BoxControlScript()
		{
		}
		/**
		 * Execute when overlaying 3D objects to load components
		 * @paramowner load 3D objects of this component
		 */	
		override public function  _load(owner:Sprite3D):void
		{
			//Retrieve the objects of the script
			box=owner as MeshSprite3D;
		}
		/**
		 * Implementation method for the first update of the 3D object of the overwrite component after executorization is completed
		 */	
		override public function _start(state:RenderState):void
		{
			//Get the material on the model
			var material:StandardMaterial=box.meshRender.material;
			//Change the reflection color of the material to make the model red
			material.albedo=new Vector4(1,0,0,1);
		}
		
		/**
		 * Overwrite component update method (equivalent to frame loop)
		 * @param state render state
		 */	
		override public function _update(state:RenderState):void
		{
			//Synchronising folder
			box.transform.rotate(new Vector3(0,0.5,0),false,false);
		}
	}
}
```

Then add the script type to box in the code of “QuickStart guide for 3d project”, and remove the script after 4 seconds.

```java
package {
	import laya.d3.component.Script;
	import laya.d3.core.Camera;
	import laya.d3.core.MeshSprite3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.light.DirectionLight;
	import laya.d3.core.material.StandardMaterial;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.d3.math.Vector4;
	import laya.d3.resource.Texture2D;
	import laya.d3.resource.models.BoxMesh;
	import laya.display.Stage;
	import laya.utils.Stat;
	
	public class LayaAir3D_Script 
	{
		public function LayaAir3D_Script() 
		{
			//Initialize Engine
			Laya3D.init(0, 0,true);
			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_FULL;
			Laya.stage.screenMode = Stage.SCREEN_NONE;
			//Enable statistical information
			Stat.show();
			
			//Add 3D scenes - - - - - - - - - -
			var scene:Scene = Laya.stage.addChild(new Scene()) as Scene;
			//Add camera - - - - - - - - -
			var camera:Camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;
			//Move the camera position.
			camera.transform.translate(new Vector3(0, 2, 3));
			//Rotate camera direction (angle)
			camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
			//Set background color
			camera.clearColor = null;
			
			//Add parallel light - - - - - - - - - -
			var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
			//The color of the light.
			directionLight.ambientColor = new Vector3(0.6, 0.6, 0.6);
			//The light's high.
			directionLight.specularColor = new Vector3(0.6, 0.6, 0.6);
			//The color of the transient reflection of the light.
			directionLight.diffuseColor = new Vector3(1.6, 1.6, 1.6);
			//Direction of the light (radians)
			directionLight.direction = new Vector3(0.3, -1, 0);
			
			//Add a custom model - - - - - - - - - -
			var box:MeshSprite3D = scene.addChild(new MeshSprite3D(new BoxMesh(1,1,1))) as MeshSprite3D;
			//Model Rotation Direction
//			box.transform.rotate(new Vector3(0,45,0),false,false);
			//Material to create a model
			var material:StandardMaterial = new StandardMaterial();
			//Pulse reflection of material
			material.diffuseTexture = Texture2D.load("res/layabox.png");
			//To give the model material.
			box.meshRender.material = material;
			
          
			//Add custom scripts and exemplify script objects -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
			box.addComponent(BoxControlScript);
            //A component object can be acquired when adding a component
         	//var boxScript:Script=box.addComponent(BoxControlScript);
          
			//Add a fixed four-second echo function
			Laya.timer.once(4000,this,onLoop,[box,boxScript]);
		}
		
      	//Four seconds to echo function, remove script component
		private function onLoop(box:MeshSprite3D,boxScript:Script):void
		{
			//Remove the BoxControlScript-type script component
			box.removeComponentsByType(BoxControlScript);
			//Remove all components
//			box.removeAllComponent();
            //If you do not want to remove a component, set to do the same without enabling it (component_update method will not be updated)
//          boxScript.enable=false;
		}
	}
}
```

In the code above, such as 4 seconds later, developers don't want to remove components, just stop using scripts, and you can set scripts to enable properties to be false.



When you compile the above code, you can get the following effect (Figure 1). After the component is removed, the model stops rotating.

![Figure 1](/zh/2.x/layaair-ts/3d-beginners-script-component3d-1-95c54016.gif)<br>（Picture 1）
