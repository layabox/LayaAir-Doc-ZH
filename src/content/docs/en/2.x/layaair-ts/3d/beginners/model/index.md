---
title: "Model of LayaAir3D"
description: "LayaAir 2.x tutorial on Model of LayaAir3D."
slug: "layaair-ts/3d/beginners/model"
draft: true
---

## Model overview

Three-dimensional model is a three-dimensional object which is modeled by three-dimensional software according to the structure of the object. Currently, there are two types of model display in Laya air3d engine. One is the general model.**MeshSprite3D**。 2. Skin animation model**Skinned Mesh Sprite 3D**。

The difference is that the skinned animation model refers to the skinned and skeletal animation model added to the production, often used for animated characters. The common model refers to the scene landscape model without animation.

Both of them include model mesh and material.

#### Model grid (Mesh):

Model grid is a three-dimensional data composed of points, lines and surfaces. LayaAir engine has a special class of Mesh grid data, which can be displayed in the scene by assigning it to the 3D model display object Mesh Sprite 3D or Skinned Mesh Sprite 3D.

At present, there are many 3D production software, the most mainstream is 3ds Max and Maya software. There are many data formats for 3D models, such as FBX, 3DS, OBJ, etc.

The LayaAir engine provides model export tools FBXTools and Unity3D export plug-ins to generate the required D data format for LayaAir. It is recommended to use Unity export plug-ins. The FBX Tools tool will not be updated in the future.

#### Material:

Material description will be introduced in separate chapters, but not in this chapter.



## Create the underlying model that comes with the engine

In the course of Quickly Opening 3D Travel, we have used the BoxMesh box model. In this lesson, we introduce other Sphere Mesh and Cylinder Mesh basic model data provided by LayaAir engine. We create them in turn and move them through the transform attribute. The code is as follows:

Tips: when creating, it should be noted that the engine loaded into the scene has its own model, the axis is in the center of the model, so we use the center of the model as a reference to move, rotate and zoom. When loaded into a scene, the model is placed at the origin of the world coordinates of the scene by default, similar to 2D.


```typescript

// Program entrance
class LayaAir3D {
    constructor() {
        //Initialize Engine
        Laya3D.init(0, 0, true);

        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Enable statistical information
        Laya.Stat.show();

        //Add 3D scenes -----------------
        var scene:Laya.Scene3D = new Laya.Scene3D();
        Laya.stage.addChild(scene);
        //Create a camera (width ratio, close cut, remote cut) -
        var camera:Laya.Camera = new Laya.Camera( 0, 0.1, 1000);
        //Load to scene
        scene.addChild(camera);
        //Move the camera position.
        camera.transform.position=new Laya.Vector3(0, 3, 10);
        //Rotate camera angle.
        camera.transform.rotate(new Laya.Vector3( -17, 0, 0), true, false);
        //Add camera mobile control script
        camera.addComponent(CameraMoveScript);
        //Create Direction Lights - - - - - - -
        var light:Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
        //Move the lights.
        light.transform.translate(new Laya.Vector3(0,2,5));
        //Redirect the light.
        light.transform.worldMatrix.setForward(new Laya.Vector3(0.5, -1, 0));
        //Sets the color of the light transient reflection
        light.diffuseColor = new Laya.Vector3(0.3, 0.3, 0.3);
        //Set the light environment color
        scene.ambientColor = new Laya.Vector3(1, 1, 1); 
        //Creating models - - - - - - - - - - - -
        //Create box models (parameters: long, wide, high, in m)
        var boxMesh:Laya.BoxMesh=new Laya.BoxMesh(2,2,2);
        //Create Model Display Object
        var box3D:Laya.MeshSprite3D=new Laya.MeshSprite3D(boxMesh);
        scene.addChild(box3D);
        //Create a sphere model (parameters: radius, horizontal layers, vertical layers)
        var sphereMesh:Laya.SphereMesh=new Laya.SphereMesh(1,8,8);
        //Create Model Display Object
        var sphere3D:Laya.MeshSprite3D=new Laya.MeshSprite3D(sphereMesh);
        //Move 3 m on the x-axis.
        sphere3D.transform.translate(new Laya.Vector3(-3,0,0),false);
        scene.addChild(sphere3D);
        //Create a cylinder model (parameter: radius, height, number of round cross-sections)
        var cylinderMesh:Laya.CylinderMesh=new Laya.CylinderMesh(1,2,8);
        //Create Model Display Object
        var cylinder3D:Laya.MeshSprite3D=new Laya.MeshSprite3D(cylinderMesh);
        //Move 3 meters on the x-axis.
        cylinder3D.transform.translate(new Laya.Vector3(3,0,0),false);
        scene.addChild(cylinder3D);
        //Create materials - - - - - - - - - - -
        var material:Laya.PBRStandardMaterial = new Laya.PBRStandardMaterial();
        //To model material (single material can be assigned to multiple models)
        box3D.meshRenderer.material = material;

    }
}
new LayaAir3D();
```


In the above code, the camera and light are created, and three basic geometric models are added, which use the most basic default material. The display effect is shown in Figure 1.

![1](/zh/2.x/layaair-ts/3d-beginners-model-1-6bc68c5d.png)(Fig. 1) </br>



## Creating the Model of Three-dimensional Software Generation

The three basic models mentioned above are mainly used for developer learning test. Most of the models in the game are created by three-dimensional software, then imported into the Unity editor to edit and stitch, then transformed by LayaAir export tool, and then loaded by 3D scene or model display class.

Again, let's explain the categories of resources exported and how to use the files.

In the exported folder, there are many resources (Figure 2). There are parsing files such as scene, 3D model container, 3D model, 3D material, and data files such as illumination mapping and material mapping.

![2](/zh/2.x/layaair-ts/3d-beginners-model-2-ed8764a9.png)(Fig. 2) </br>

**LoveScene folder**It is a folder created by creating illumination maps in Unity. It has the same name as the scene created in Unity. Illumination maps have been introduced in Scene.

**Materials folder**When importing FBX model into Unity, the folder of material ball is created. The exported resource is the corresponding LayaAir material data parsing file, which stores the rendering mode of material, mapping resource path, various light and color attributes of material, etc.

**Texture folder**It is a folder that stores textures created in Unity. The resource is texture file, which is a series of picture files. In LayaAir engine, we use JPG or PNG format pictures. We can use export tools to automatically convert other format pictures into JPG or png. Developers should pay attention to it.

#### * Scene data file in. LS format

Scene-type data files for the exported scenarios have been explained in previous courses, but not much here.

#### * Sprite3D data file in.Lh format

The exported 3D display object container sprite3d type data file, encoded in JSON format, is generated by the layaair export plug-in in unity3d by choosing to export the "sprite3d" category. The internal storage is less than the *. LS format in light map, and the others are all the same.

"*.ls" format loading is similar to scene loading method, which is loaded by asynchronous loading Sprite3D. load () or preloading Laya. loader. create () method. Reference code:


```javascript

......
//Add 3D scenes -----------------
this.scene = new Laya.Scene3D();
Laya.stage.addChild(this.scene);

//Method I: Direct step loading
Laya.Sprite3D.load("res/room.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
    var sprite3D:Laya.Sprite3D = this.scene.addChild(sp) as Laya.Sprite3D;
}));

//Method II: Preload to create Sprite 3D type
Laya.loader.create("res/room.lh",Laya.Handler.create(this,this.onCreateComplete));
//Recall when preloading is complete
private onCreateComplete():void{
  //Exampleally load and create a 3D object
  var sprite3D:Laya.Sprite3D = Laya.loader.getRes("res/room.lh");
  this.scene.addChild(sprite3D);
}
```


#### *. LM format data file

Whether you export "Scene" file or "Sprite3D" file type, the exported resource folder contains a series of *. LM format files. The model folder in this project is the FBX model folder built by the developer in Unity. As shown in Figure 2, corresponding folders and. LM resource files are generated during export.

![3](/zh/2.x/layaair-ts/3d-beginners-model-3-43503e7d.png)(Fig. 3) </br>

The *. LM file is a model data file, which can generate mesh data Mesh of Mesh Sprite 3D or Skinned Mesh Sprite 3D type display objects, including vertex location, normal, vertex color, vertex UV and other information of the model mesh.

MeshSprite. load () is loaded asynchronously or Laya. loader. create () is preloaded. The reference code is as follows:


```typescript

......
//Add 3D scenes -----------------
this.scene = new Laya.Scene3D();
Laya.stage.addChild(this.scene);

//Method I: Direct step loading
//Laya.Mesh.load("LayaScene_01/Assets/model/loveScene_jianzhu.lm",Laya.Handler.create(this,function(m):void{
//  	 var meshSprite3D:Laya.MeshSprite3D = scene.addChild(m) as Laya.MeshSprite3D;
//}));

//Method II: Preload to create Sprite 3D type
Laya.loader.create("LayaScene_01/Assets/model/loveScene_jianzhu.lm",Laya.Handler.create(this,this.onCreateComplete));
//Recall when preloading is complete
private onCreateComplete():void
{ 
  //Create preloaded grid of models
  var mesh:Laya.Mesh = Laya.loader.getRes("LayaScene_01/Assets/model/loveScene_jianzhu.lm");
  //Create a 3D model
  var meshSprite3D:Laya.MeshSprite3D = new Laya.MeshSprite3D(mesh);
  this.scene.addChild(meshSprite3D);
}
```


Both of the above methods can display the model in the game screen, and the Material Mapping Engine will automatically load the model. In the project, we can use the above two methods according to the situation. Fixed scenarios can be loaded in. LS format, while active items can be loaded in. LS or. LM mode.

## Getting Subobject Model and Grid

In some cases, 3D models are composed of multiple sub-model objects, such as scene model. ls, which are basically composed of multiple object models and materials. The outer layer is a Sprite 3D container, while the inner part is the real model Mesh Sprite 3D or Skinned Mesh Sprite 3D. There may also be multiple levels of nesting.

#### Getting Subobject Model

When writing game logic, some models need to be modified, either to switch and delete models, or to add components to models, or to obtain animation components on models and modify the material of models. This is all about getting sub-objects from the loaded model, which we can use**GetChildAt ()**,**GetChildByName ()**Method to get sub-objects, which is the same as the method of getting sub-objects by the 2D engine.

Now let's load a truck model's. LH file and get its child objects. Before we get the child objects, we suggest opening the. LS file to see the parent-child hierarchy of the model, because when we make the model, we can't determine how many sub-object models the model is made up of, and their naming rules.

Tips: when modeling in 3ds max, it is recommended to name the sub-objects of the model and formulate the resource naming rules for the project, instead of using the default model name.

The following example loads truck truck.lh exported from unity. After opening it, you can see through the JSON structure that the outer layer is a sprite3d container (equivalent to the unity scene), the inner layer is another sprite3d container (equivalent to the truck in the unity scene), and the two sub object models in the bus container are meshsprite3d (head and body model). So we need two getChildAt () ways to get the model MeshSprite3D.

When acquiring sub-objects, we should also pay attention to the problem that the model and material are not loaded, so it is impossible to obtain sub-objects. Therefore, we need to pre-load resources or listen for loading completion events when loading asynchronously.


```javascript

......
var truck3D:Laya.Sprite3D;
//Loading of exported truck models
Laya.Sprite3D.load("LayaScene_truck.lh",Laya.Handler.create(this,function(sp){
     this.truck3D = sp;
     //Retrieving models (see. hh file, two sub-object models, one headhead, one body body, one model)
     var meshSprite3D:Laya.MeshSprite3D = truck.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
  	 //Name of the output model
	 trace(meshSprite3D.name);
}))
```


When compiling the code in the above example, we can see that the model is displayed (Figure 4). Press F12 under the browser to open the console, and we can see that the name of the output model is "body", indicating that the model is successful.

![4](/zh/2.x/layaair-ts/3d-beginners-model-4-bb6792da.png)(Fig. 4) </br>



#### Getting Mesh of Model Grid

In the game, we often build role changing systems, sometimes changing models, sometimes changing maps, sometimes changing both. Because the Material Mapping section will be explained in subsequent chapters, we will only introduce the method of replacing the model grid in this chapter.

Model Mesh Sprite 3D or Skinned Mesh Sprite 3D has**MeshFilter**Attribute, which is an instance of a grid filter class, in this attribute**SharedMesh**It is the grid of the model that can be recreated, replaced and destroyed.

Looking at the following example, after loading the truck model for 2 seconds, we create a new header grid object to replace the original body grid, as shown in Figure 4.


```typescript

......
//Loading of exported truck models
var truck3D:Laya.Sprite3D;
var meshSprite3D:Laya.MeshSprite3D;
//Loading of exported truck models
Laya.Sprite3D.load("LayaScene_truck.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
  	 truck3D = sp;
  	 //Retrieving models (see. hh file, two sub-object models, one headhead, one body body, one model)
     meshSprite3D = truck.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
     //Name of the output model
	 trace(meshSprite3D.name);
  	 Laya.timer.once(2000,this,onTimerOnce);
}));

//Change model network in 2 seconds
private onTimerOnce(){
   //Create model grid and replace original grid
  	Laya.Mesh.load("LayaScene_truck/Assets/truck-head.lm",Laya.Handler.create(this,function(m:*):void{
		 meshSprite3D.meshFilter.sharedMesh = m;
 		 //Positions were moved as a result of the re-entry of the truck head grid
 		 meshSprite3D.transform.translate(new Vector3(0,0,-8));
   	}));
}
```


![5](/zh/2.x/layaair-ts/3d-beginners-model-5-97967f4b.gif)(Fig. 5) </br>
