---
title: "LayaAir3D script component"
description: "LayaAir 2.x tutorial on LayaAir3D script component."
slug: "layaair-as3/3d/beginners/script-component3d"
draft: true
---

### Component 3D, a parent component

In LayaAir 3D engine, Component 3D, a powerful component class, is provided to facilitate display object control and code maintenance. Our animation control components, colliders, scripts, skeleton hangpoints and so on are extensions based on component functions and belong to its subclasses. In addition, the LayaAir 3D engine also supports adding multiple components to a 3D object to make component control more flexible.

In the previous technical documentation, we introduced the basic functions of the animation control component and the collider component, and we will not talk more about them here. In this chapter,**We'll focus on the script component as an example.**Because it inherits from component classes, but hardly has its own extension function. It mainly uses the parent class Component 3D attributes and methods. The script function will be updated in the future. Please look forward to it!



### Main attributes and methods of components

**Owner**: the sprite3d object to which the bound component belongs.

**Enable:**When a component is loaded, it is enabled by default. If it is changed to false, the enabled change event will be sent first, and then the update method _update() of the component will stop executing.

**OnAwake ():**Components are created and executed only once, with no code by default. It can be overridden in inheritance classes and will need to be initialized with logical code.

**OnStart ():**After the 3D object instantiation of the loading component is completed, the first update is executed, and there is no code by default. It can be overridden in inheritance classes, and the logical code after loading 3D objects will be put into it.

Another example is to clone a 3D object with script. If there are more sub-objects in the 3D object, script cloning will be completed first. If the logic in the script is not put into onStart () method, empty object bugs will occur when the sub-objects are retrieved.

**OnUpdate ():**Component update method is equivalent to frame loop. It can be overridden in inheritance classes, putting the logical code that needs to be updated per frame into this method.



### Component-related events

** COMPONENT_ADDED:**The component is loaded to complete the event, sent by the component owner sprite3d, and the component is sent as a parameter.****
****
**The event after the COMPONENT_REMOVED:** component is removed is sent by Sprite3D, the component owner, and the component is sent as a parameter.



### Script Component Script3D

The script inherits from the component, so you can add the script to the 3D display object using the addComponent () method of the display object.

Camera MoveScript is used in many examples of cameras in official website's 3D engine example. After adding this script, cameras can control its rotation and keyboard to control its movement around and around. After developers download the example from the Internet, they can find it for research and modification. Add the script component method code as follows:


```java

//Add Camera Script Component
camera.addComponent(CameraMoveScript);
```


Of course, scripts can also be deleted from objects when some logic requires them. The removeComponentByType () method for displaying objects in 3D can be used to remove scripts.


```java

//Remove Script Component by Type
camera.removeComponentByType(CameraMoveScript);
//Remove all components (including animations, scripts, crashers, etc., note that this method cannot remove components from sub-object nodes)
camera.removeAllComponent();
```




### Create your own script component

Developers can refer to camera scripts and create their own script components to control objects in the scene.

In the development of LayaAir 3D game, we basically create scenes, characters, animations in unit, export scenes and load them in code, then we can add corresponding control script components to different objects in the scene.

For example, the protagonist control script, NPC control script, scene object control script, etc., a game level was born. When the game loads the next level scene, the script can be reused, the project maintenance is convenient and fast, and the control and display are separated.

In the following example, we modify the "Quick Open 3D Travel" code in the technical document, create a control script to add to the box, and remove the script component in four seconds.

First, create a custom script, BoxControlScript, to modify the material of the object box to which the script belongs and rotate around.


```java

package {
	import laya.components.Script3D;
	import laya.d3.core.MeshSprite3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.material.RenderState;
	import laya.d3.core.material.PBRStandardMaterial;
	import laya.d3.math.Vector4;
	import laya.d3.math.Vector3;
	import laya.d3.core.material.PBRSpecularMaterial;

	public class BoxControlScript extends Script3D{
		//**************** wq *****************************************
        private var box:MeshSprite3D;
		public function BoxControlScript() {

        }
        /**
		 * Overwrite 3D object components when activated, all nodes and components have been created and this method is implemented only once
		 */
        override public function onAwake():void{
            //Get 3D objects
            box  = this.owner as MeshSprite3D;
        }
        override public function onStart():void{
            //Got material from 3D objects.
            var material:PBRSpecularMaterial = box.meshRenderer.material as PBRSpecularMaterial;
            //Change material reflection rate (red) for 3D objects
            material.albedoColor = new Vector4(1,0,0,1);
        }
        /**
		 * Overwrite component update method (equivalent to frame loop)
		 */	
        override public function onUpdate():void{
            //Synchronising folder
            box .transform.rotate(new Vector3(0,0.5,0),false,false)
        }
    }
}
```


Then in the "Quick Open 3D Trip" code, add the script type mentioned above to the box and remove the script after 4 seconds.


```java

package {
	import laya.d3.core.Camera;
	import laya.d3.core.MeshSprite3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.light.DirectionLight;
	import laya.d3.math.Vector3;
	import laya.d3.math.Vector4;
	import laya.d3.resource.models.BoxMesh;
	import laya.display.Stage;
	import laya.utils.Stat;
	import laya.d3.core.scene.Scene3D;
	import laya.d3.core.material.BlinnPhongMaterial;
	import laya.webgl.resource.Texture2D;
	import laya.utils.Handler;
	import laya.d3.core.material.PBRSpecularMaterial;
	public class LayaAir3D {
		//**************** wq *****************************************
		public function LayaAir3D() {

			//Initialize Engine
			Laya3D.init(0, 0);

			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_FULL;
			Laya.stage.screenMode = Stage.SCREEN_NONE;

			//Enable statistical information
			Stat.show();

			//Add 3D scene
			var scene:Scene3D = Laya.stage.addChild(new Scene3D()) as Scene3D;

			//Add Camera
			var camera:Camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;
			//Move camera position.
			camera.transform.translate(new Vector3(0, 3, 3));
			//Rotate camera direction
			camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
			//Set background color
			camera.clearColor = null;

			//Add Direction Light
			var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
			//Sets the color of the light transient reflection
			directionLight.color = new Vector3(0.6, 0.6, 0.6);
			//Set the direction of the light (radians)
			directionLight.transform.worldMatrix.setForward(new Vector3(1, -1, 0));

			//Add Custom Model
			var box:MeshSprite3D = scene.addChild(new MeshSprite3D(new BoxMesh(1,1,1),"MOs")) as MeshSprite3D;
			//Set the rotation of the model
			box.transform.rotate(new Vector3(0,45,0),false,false);
			//Create Materials
			var material:PBRSpecularMaterial = new PBRSpecularMaterial();
			//A material-painting image to load the model
			Texture2D.load("h5/res/layabox.png",Handler.create(this,function(text:Texture2D):void{
				material.albedoTexture = text;
				//Add material to the model
				box.meshRenderer.material = material;

				//Add a custom script component to box
				box.addComponent(BoxControlScript);
			}))
			//Remove custom components in 4 seconds
			Laya.timer.once(4000,this,onLoop,[box]);
		}
		private function onLoop(box:MeshSprite3D):void{
			trace("移除组件")
			// Get Component
			var boxContro:BoxControlScript = box.getComponent(BoxControlScript);
			// Remove Component
			boxContro.destroy();
			//If you do not want to remove a component, set to do the same without enabling it (component_update method will not be updated)
			boxContro.enabled = false;
		}	
	}
}
```


In the above code, if the developer does not want to remove the component after 4 seconds, just stop using the script, the script enablement property can be set to false.



By compiling and running the above code, the following results can be achieved (Figure 1). After removing the components, the model stops rotating.

![Figure 1](/zh/2.x/layaair-ts/3d-beginners-script-component3d-1-95c54016.gif)<br> (Fig. 1)
