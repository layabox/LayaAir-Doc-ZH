---
title: "Model of LayaAir3D"
description: "LayaAir 2.x tutorial on Model of LayaAir3D."
slug: "layaair-js/3d/beginners/model"
draft: true
---

## Model overview

Three-dimensional model is a three-dimensional object which is modeled by three-dimensional software according to the structure of the object. At present, LayaAir3D engine includes two types of model display. One is the general model.**MeshSprite3D**。 2. Skin animation model**Skinned Mesh Sprite 3D**。

The difference is that the skinned animation model refers to the skinned and skeletal animation model added to the production, often used for animated characters. The common model refers to the scene landscape model without animation.

Both of them include model mesh and material.

#### Model grid (Mesh):

Model grid is a three-dimensional data composed of points, lines and surfaces. LayaAir engine has a special class of Mesh grid data, which can be displayed in the scene by assigning it to the 3D model display object Mesh Sprite 3D or Skinned Mesh Sprite 3D.

At present, there are many 3D production software, the most mainstream is 3ds Max and Maya software. There are many data formats for 3D models, such as FBX, 3DS, OBJ, etc.

The LayaAir engine provides model export tools FBXTools and Unity3D export plug-ins to generate the required D data format for LayaAir. It is recommended to use the unity export plug-in, and the fbxtools tool will not be updated later.

#### Material:

Material description will be introduced in separate chapters, but not in this chapter.



## Create the underlying model that comes with the engine

In the course of Quickly Opening 3D Travel, we have used the BoxMesh box model. In this lesson, we introduce other Sphere Mesh and Cylinder Mesh basic model data provided by LayaAir engine. We create them in turn and move them through the transform attribute. The code is as follows:

Tips: when creating, it should be noted that the engine loaded into the scene has its own model, the axis is in the center of the model, so we use the center of the model as a reference to move, rotate and zoom. When loaded into a scene, the model is placed at the origin of the world coordinates of the scene by default, similar to 2D.


```typescript

var Main = (function () {
    function Main() {

        //Initialize Engine
        Laya3D.init(0, 0);

        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Enable statistical information
        Laya.Stat.show();

        var scene = Laya.stage.addChild(new Laya.Scene3D());

			//Create camera (horizontal ratio, intro, remote) --
			var camera = new Laya.Camera(0,0.1,1000);
			//Load to scene
			scene.addChild(camera);
			//Move the camera.
			camera.transform.position = new Laya.Vector3(0,3,10);
			//Rotate camera angle.
			camera.transform.rotate(new Laya.Vector3(-15,0,0),true,false);
			//Add camera mobile control script
			//camera.addComponent();

			//Create Direction Light
			var light = scene.addChild(new Laya.DirectionLight());
			//Move the lights.
			light.transform.translate(new Laya.Vector3(0,2,5));
			//Redirect the light.
			light.transform.worldMatrix.setForward(new Laya.Vector3(0.15,-1.0,0.0));
			//Set the light color
			light.color = new Laya.Vector3(0.3,0.3,0.3);
			//Set the light environment color
			scene.ambientColor = new Laya.Vector3(1,1,1);

			//Create Model
			//Create box models (parameters: long, wide, high, in m)
			var boxMesh = new Laya.BoxMesh(2,2,2);
			//Create Model Display Object
			var box3D = new Laya.MeshSprite3D(boxMesh);
			scene.addChild(box3D);

			//Create a sphere model (parameter: radius, horizontal layer, vertical layer)
			var sphereMesh = new Laya.SphereMesh(1,20,20);
			//Create Model Display Object
			var sphere3D = new Laya.MeshSprite3D(sphereMesh);
			//Move 3 m on the x-axis.
			sphere3D.transform.translate(new Laya.Vector3(-3,0,0),false);
			scene.addChild(sphere3D);

			//Creates a cylinder model (parameter: radius, height, number of round cross-sections)
			var cylinderMesh = new Laya.CylinderMesh(1,2,20);
			//Create Model Display Object
			var cylinder3D = new Laya.MeshSprite3D(cylinderMesh);
			cylinder3D.transform.translate(new Laya.Vector3(3,0,0),false);
			scene.addChild(cylinder3D);
			//Create Materials
			var material = new Laya.PBRStandardMaterial();
			box3D.meshRenderer.material = material;	
			sphere3D.meshRenderer.material = material;
			cylinder3D.meshRenderer.material = material;
    }
    return Main;
} ());

new Main();
```


In the above code, the camera and light are created, and three basic geometric models are added, which use the most basic default material. The display effect is shown in Figure 1.

![1](/zh/2.x/layaair-ts/3d-beginners-model-1-6bc68c5d.png)(Fig. 1) </br>



## Creating the Model of Three-dimensional Software Generation

The three basic models mentioned above are mainly used for developer learning test. Most of the models in the game are created by three-dimensional software, then imported into the Unity editor to edit and stitch, then transformed by LayaAir export tool, and then loaded by 3D scene or model display class.

Again, let's explain the categories of resources exported and how to use the files.

In the exported folder, there are many resources (Figure 2). There are parsing files such as scene, 3D model container, 3D model, 3D material, and data files such as illumination mapping and material mapping.

![2](/zh/2.x/layaair-ts/3d-beginners-model-2-ed8764a9.png)(Figure 2)</br>


**LoveScene folder**It is a folder created by creating illumination maps in Unity. It has the same name as the scene created in Unity. Illumination maps have been introduced in Scene.

**Materials folder**When importing FBX model into Unity, the folder of material ball is created. The exported resource is the corresponding LayaAir material data parsing file, which stores the rendering mode of material, mapping resource path, various light and color attributes of material, etc.

**Texture folder**It is a folder that stores textures created in Unity. The resource is texture file, which is a series of picture files. In LayaAir engine, we use JPG or PNG format pictures. We can use export tools to automatically convert other format pictures into JPG or png. Developers should pay attention to it.

#### * Scene data file in. LS format

Scene-type data files for the exported scenarios have been explained in previous courses, but not much here.

#### * Sprite3D data file in.Lh format

The exported 3D display object container sprite3D type data file, coded in JSON format, is generated by the LayaAir export plug-in in Unity3D, which chooses to export "Sprite3D" category. The internal storage is less illumination mapping than *. LS format, and the others are all the same.

"*.ls" format loading is similar to scene loading method, which is loaded by asynchronous loading Sprite3D. load () or preloading Laya. loader. create () method. Reference code:


```javascript

......
//Add 3D scenes -----------------
var scene = Laya.stage.addChild(new Laya.Scene3D());

//Method I: Direct step loading
//Direct step loading
Laya.Sprite3D.load("res/room.lh",Laya.Handler.create(this,function(sp){
		var sprite3D = scene.addChild(sp);
}));

//Method II: Preload to create Sprite 3D type
 Laya.loader.create("res/room.lh",Laya.Handler.create(this,onCreateComplete));
//Recall when preloading is complete
private onCreateComplete():void{
  //Exampleally load and create a 3D object
  	var sprite3D = Laya.loader.getRes("res/room.lh");
 	scene.addChild(sprite3D);
}
```


#### *. LM format data file

Whether you export "Scene" file or "Sprite3D" file type, the exported resource folder contains a series of *. LM format files. The model folder in this project is the FBX model folder built by the developer in Unity. As shown in Figure 2, the corresponding folders and. LM resource files are generated at the time of export.

![3](/zh/2.x/layaair-ts/3d-beginners-model-3-43503e7d.png)(Fig. 3) </br>

The *. LM file is a model data file, which can generate mesh data Mesh of Mesh Sprite 3D or Skinned Mesh Sprite 3D type display objects, including vertex location, normal, vertex color, vertex UV and other information of the model mesh.

MeshSprite. load () is loaded asynchronously or Laya. loader. create () is preloaded. The reference code is as follows:


```typescript

......
//Add 3D scenes -----------------
var scene = Laya.stage.addChild(new Laya.Scene3D());

//Method I: Direct step loading
//Laya.Mesh.load("LayaScene_01/Assets/model/loveScene_jianzhu.lm",Laya.Handler.create(this,function(m){
// 	var meshSprite3D = new Laya.MeshSprite3D(m);
// 	scene.addChild(meshSprite3D);
// }))

//Method II: Preload to create Sprite 3D type
Laya.loader.create("LayaScene_01/Assets/model/loveScene_jianzhu.lm",Laya.Handler.create(this,this.onCreateComplete));
//Recall when preloading is complete
private onCreateComplete():void
{ 
  //Create preloaded grid of models
  var mesh= Laya.loader.getRes("LayaScene_01/Assets/model/loveScene_jianzhu.lm");
  //Create a 3D model
  var meshSprite3D = new Laya.MeshSprite3D(mesh);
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

The following example loads truck. lh, which is derived from unit. When opened, it can be seen through JSON structure that the outer layer is a Sprite3D container (equivalent to the unit scene), the inner part is a Sprite3D container (equivalent to the truck in the unit scene), and the two sub-object models in the bus container are MeshSprite3D (head and body model). So we need two getChildAt () ways to get the model MeshSprite3D.

When acquiring sub-objects, we should also pay attention to the problem that the model and material are not loaded, so it is impossible to obtain sub-objects. Therefore, we need to pre-load resources or listen for loading completion events when loading asynchronously.


```javascript

......
//Loading of exported truck models
Laya.Sprite3D.load("LayaScene_truck.lh",Laya.Handler.create(this,function(s){
	var truck3D = scene.addChild(s);
    console.log(this.truck3D);
    //Obtain models (see.hh file, two sub-object models, one head head, one body body, one of the models)
  	var meshSprite3D = this.truck3D.getChildAt(0).getChildAt(0)
    //Name of output model (output "body")
 	 console.log(meshSprite3D.name);
}))
```


When compiling the code in the above example, we can see that the model is displayed (Figure 4). Press F12 under the browser to open the console, and we can see that the name of the output model is "body", indicating that the model is successful.

![4](/zh/2.x/layaair-ts/3d-beginners-model-4-bb6792da.png)(Fig. 4) </br>



#### Getting Mesh of Model Grid

In the game, we often build role changing systems, sometimes changing models, sometimes changing maps, sometimes changing both. Because the Material Mapping section will be explained in subsequent chapters, we will only introduce the method of replacing the model grid in this chapter.

Model Mesh Sprite 3D or Skinned Mesh Sprite 3D has**MeshFilter**Property, which is an instance of the grid filter class. The**SharedMesh**It is the grid of the model that can be recreated, replaced and destroyed.

Looking at the following example, after loading the truck model for 2 seconds, we create a new header grid object to replace the original body grid, as shown in Figure 4.


```javascript

......
//Loading of exported truck models
Laya.Sprite3D.load("LayaScene_truck.lh",Laya.Handler.create(this,this.onLoaded));
......

//Rewind when model and material loads are complete
var _proto = Main.prototype;
_proto.onLoaded = function(s){
    var truck3D = scene.addChild(s);
    console.log(this.truck3D);
    //Obtain models (see.hh file, two sub-object models, one head head, one body body, one of the models)
    this.meshSprite3D = this.truck3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
    //Name of output model (output "body")
    console.log(this.meshSprite3D.name);
    //Change the grid in 2 seconds.
    Laya.timer.once(2000,this,this.onTimerOnce); 
}

_proto.onTimerOnce = function(){
  //Create model grid and replace original grid
Laya.Mesh.load("LayaScene_truck/Assets/truck-head.lm",Laya.Handler.create(this,function(m){
  	this.meshSprite3D.meshFilter.sharedMesh = m;
  	this.meshSprite3D.transform.translate(new Laya.Vector3(0,0,-8));
}));
}
......
```


![5](/zh/2.x/layaair-ts/3d-beginners-model-5-97967f4b.gif)(Fig. 5) </br>
