---
title: "LayaAir3D script component"
description: "LayaAir 1.x documentation for LayaAir3D script component."
slug: "layaair-ts/3d/beginners/script-component3d"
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

```typescript
//Add Camera Script Component
camera.addComponent(CameraMoveScript);
```

Of course, in some logic, scripts can be removed from objects, and scripts can be removed by using the removeComponentByType () method of 3D display objects.

```typescript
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


```typescript
class BoxControlScript extends Laya.Script {
    /*脚本所属的3D对象*/
    private box:Laya.MeshSprite3D;
    constructor() {
        super();
    }
    /*3D对象加载组件时的执行方法
    owner加载此组件的3D对象
    */
    public _load(owner:Laya.Sprite3D):void{
        //Retrieve the objects of the script
        this.box = owner as Laya.MeshSprite3D;
    }
    /*覆写组件所属3D对象实例化完成后，第一次更新时的执行方法*/
    public _start(state:Laya.RenderState):void{
        //Get the material on the model
        var material:Laya.StandardMaterial = this.box.meshRender.material as Laya.StandardMaterial;
        //Change the reflection color of the material to make the model red
        material.albedo = new Laya.Vector4(1,0,0,1);
    }
    /*覆写组件更新方法（相当于帧循环）
    *State Rendering State
    */
    public _updata(state:Laya.RenderState):void{
        //Synchronising folder
        this.box.transform.rotate(new Laya.Vector3(0,0.5,0),false,false);
    }
}
```

Then add the script type to box in the code of “QuickStart guide for 3d project”, and remove the script after 4 seconds.


```typescript
class LayaAir3D_Script  {
    private box:Laya.MeshSprite3D;
    private boxScript:Laya.Script;
    constructor() {
        //Initialize Engine
        Laya3D.init(0,0,true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        //Enable statistical information
        Laya.Stat.show();

        //Add 3D scene
        var scene:Laya.Scene = Laya.stage.addChild(new Laya.Scene()) as Laya.Scene;
        //Add Camera
        var camera:Laya.Camera = (scene.addChild(new Laya.Camera(0,0.1,100))) as Laya.Camera;
        //Move the camera position.
        camera.transform.translate(new Laya.Vector3(0,2,3));
        //Rotate camera direction (angle)
        camera.transform.rotate(new Laya.Vector3(-30,0,0),true,false);
        //Set background color
        camera.clearColor = null;

        //Add Parallel Light
        var directionLight:Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
        //The color of the light.
        directionLight.ambientColor = new Laya.Vector3(0.6,0.6,0.6);
        //The light's high.
        directionLight.specularColor = new Laya.Vector3(0.6,0.6,0.6);
        //The color of the transient reflection of the light.
        directionLight.diffuseColor = new Laya.Vector3(1.6,1.6,1.6);
        //Direction of the light (radians)
        directionLight.direction = new Laya.Vector3(0.3,-1,0);

        //Add Custom Model
        this.box = scene.addChild(new Laya.MeshSprite3D(new Laya.BoxMesh(1,1,1))) as Laya.MeshSprite3D;
        //Model Rotation Direction
        // box.transform.rotate(new Laya.Vector3(0,45,0),false,false);
        //Material to create a model
        var material:Laya.StandardMaterial = new Laya.StandardMaterial();
        //Pulse reflection of material
        material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
        //To give the model material.
        this.box.meshRender.material = material;

        //Add a custom script and exaggerate script objects
        this.box.addComponent(BoxControlScript);
        //A component object can be acquired when adding a component
        // this.boxScript = box.addComponent(BoxControlScript);
        //Add a fixed four-second echo function
        Laya.timer.once(4000,this,this.onLoop);
    }
    //Four seconds to echo function, remove script component
    private onLoop():void{
        //Remove the BoxControlScript-type script component
        this.box.removeComponentsByType(BoxControlScript);
        //Remove all components
        // this.box.removeAllComponent();
        //If you do not want to remove the component, set to the same effect without enabling it (component_update method will not be updated)
        // this.boxScript.enable = false;
    }
}
new LayaAir3D_Script;
```


In the code above, such as 4 seconds later, developers don't want to remove components, just stop using scripts, and you can set scripts to enable properties to be false.

When you compile the above code, you can get the following effect (Figure 1). After the component is removed, the model stops rotating.

![Figure 1](/zh/2.x/layaair-ts/3d-beginners-script-component3d-1-95c54016.gif)<br>（Picture 1）
