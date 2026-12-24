---
title: "LayaAir3D Model"
description: "LayaAir 1.x documentation for LayaAir3D Model."
slug: "layaair-js/3d/beginners/model"
draft: true
---

### Model overview

3D model refers to the 3D object formed by 3D software modeling according to object structure. Currently two types of model display are included in LayaAir 3D engine, one is the general model **MeshSprite3D**, and the other is the skin animation model **SkinnedMeshSprite3D**。

The difference is that the skinning animation model refers to the model of skinning and skeletal animation, which is often used in animation. The ordinary model refers to the scene without animation, such as landscape or static model.

Both include mesh and the material data.

**Mesh:**

Mesh is a three-dimensional data composed of points, lines and triangles. In the LayaAir engine, there is a special Mesh grid data class, which is given to the 3D model to display objects MeshSprite3D or SkinnedMeshSprite3D, and then can be displayed in the scene.

Now 3D production software is more popular, and the most mainstream are 3ds Max and Maya software. 3D model data format more spread are FBX, 3DS, OBJ.

The LayaAir engine provides model export tools FBXTools and unity3D export plug-ins, which are used to generate 3D data formats needed for layaAir. It is recommended to use the unity export plug-in, and the FBXTools will not be updated in the future.

**Material:**

Material Description we will be introduced in a separate article, and will not be described here.



### Creating the basic model of the engine

 We've used the BoxMesh model previously in quickStart guide article, and in this lesson we'll cover the other SphereMesh, CylinderMesh base model data provided by the LayaAir engine. We create in turn and move their position through the transform property, Specific code is as follows :

When you create, you need to pay attention to, the engine is loaded into the scene with the model, the axis point in the center of the model, so we are based on the center point of the model for reference, move, rotate, zoom. When loaded into the scene, the model defaults to the world coordinate origin of the scene, similar to 2D.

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
        var scene:Laya.Scene = new Laya.Scene();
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
        light.direction = new Laya.Vector3(0.5, -1, 0);
        //Set the light environment color
        light.ambientColor = new Laya.Vector3(1, 1, 1); 
        //Sets the color of the light transient reflection
        light.diffuseColor = new Laya.Vector3(0.3, 0.3, 0.3);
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
        var material:Laya.StandardMaterial = new Laya.StandardMaterial();
        //To model material (single material can be assigned to multiple models)
        box3D.meshRender.material = material;

    }
}
new LayaAir3D();
```

In the code above, cameras and lights are created, and three basic geometry models are added. They use the most basic default material. The display effect is shown in figure 1.

![Picture 1](/zh/2.x/layaair-ts/3d-beginners-model-1-6bc68c5d.png)<br>（Picture 1）



### Create a 3D software-generated model

These three basic models are mainly used for developer learning tests. Most of the models in the game are three-dimensional software, after the introduction of unity editor edit splicing, and then use the layaAir export tool transformation generation, and then through the 3D scene or model display class loading use.

Here, let's explain again the exported resource class and how the file is used.

Export folder contains more resources (Figure 2), there are scenes, 3D model container, 3D model, 3D material and other analytical files, as well as light maps, texture maps and other data files.

![Picture 2](/zh/2.x/layaair-ts/3d-beginners-model-2-ed8764a9.png)<br>（Picture 2）

**LoveScene Folder** The folder created after creating the lighting map in untiy is the same as the scene name created in untiy, and the illumination map has been introduced in the scene Scene.

**Materials Folder** When you import the FBX model in unity, you create the folder of the material ball, and the exported resource is the corresponding LayaAir material data parsing file. The file is stored in the rendering mode of material, the path of mapping resources, and the various light and color attributes of material.

**Texture Folder** Is created in the unity store map folder, which is the material resources mapping file, is a series of picture files in the LayaAir engine we use JPG or PNG format, can be used to export other format images automatically transformed into JPG or PNG, please developers must pay attention to.



#### *.ls format Scene data file

Export scenario Scene type data file, we have already explained in the previous courses, but not much explanation.




#### *.lh format Sprite3D data file

The exported 3D display object container Spirte3D type data file, JSON format code, is the layaAir export plug-in in unity3D select export ”Sprite3D“ category generation, internal storage less than the *.ls format, less light map, the other all the same.

“*.lh” Format loading is similar to scenario loading, which is loaded by asynchronous loading Sprite3D.load() or pre loaded Laya.loader.create() method, and reference code:

```javascript
......
//Add 3D scenes -----------------
this.scene = new Laya.Scene();
Laya.stage.addChild(this.scene);

//Method I: Direct step loading
var sprite3D:Laya.Sprite3D = Laya.Sprite3D.load("res/room.lh");

//Method II: Preload to create Sprite 3D type
Laya.loader.create("res/room.lh",Laya.Handler.create(this,this.onCreateComplete));
//Recall when preloading is complete
private onCreateComplete():void{
  //Exampleally load and create a 3D object
  var sprite3D:Laya.Sprite3D = Laya.loader.getRes("res/room.lh");
  this.scene.addChild(sprite3D);
}
```


#### *.lm Formatted data file

Whether it is derived from ”Scene“ file or file type ”Sprite3D“ a series of *.lm format files are included in the derived Resources folder, FBX storage model for unity developers built the model folder in the project folder, as shown in Figure 2, created the corresponding folder and.Lm resource file when exporting.

![Picture 3](/zh/2.x/layaair-ts/3d-beginners-model-3-43503e7d.png)<br>（picture 3）

"*.lm" The file is the model data file, which can generate the grid data Mesh of MeshSprite3D or SkinnedMeshSprite3D type display object, including the vertex position, normal line, vertex color, vertex UV and other information of the model grid.

Load asynchronously by MeshSprite.load() or pre loading Laya.loader.create() method. The reference code is as follows:

```typescript
......
//Add 3D scenes -----------------
this.scene = new Laya.Scene();
Laya.stage.addChild(this.scene);

//Method I: Direct step loading
// var mesh:Laya.Mesh = Laya.Mesh.load("LayaScene_01/Assets/model/loveScene_jianzhu.lm");
// var meshSprite3D:Laya.MeshSprite3D = new Laya.MeshSprite3D(mesh);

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

With the three methhods mentioned above, the model can be executed in the game scene, and the physical map engine will be located onto the model. In the project, we can use the above three methods acording to the situation, fixed scene, we can use. 



### Obtain child object model and mesh properties

The 3D model is sometimes composed of multiple sub model objects, such as the scene model .ls, which is basically made up of multiple object models and materials. The outer layer is a Sprite3D container, and the inside is the real model MeshSprite3D or SkinnedMeshSprite3D. And there may be multiple levels nested.

#### Get child object model

When writing game logic, some models need to be modified, or to switch and delete the model, add components, or to obtain the animation components of the model and the material of the modified model. We all need to get the child object from the loaded model, and we can get the child object by the **getChildAt(), getChildByName()** method, which is the same as the 2D engine getting the child object method.

Let's load a.lh file of the truck model, and then get its child object. Before getting a child object, it is recommended to open the.lh file to see the parent-child hierarchy of the model, because we cannot determine how many sub object models are formed and their naming rules when making the model.

Tips: when modeling in 3ds max, it is recommended to name the sub objects of the model, and to formulate the resource naming rules of the project, instead of using the default model name.

The following example loads the truck.lh truck exported from unity. After opening it, you can see through the JSON structure that the outer layer is a Sprite3D container (the equivalent of unity scene) and inside is a Sprite3D container (equivalent to the truck in the unity). In the truck container are two sub-object models MeshSprite3D (front and body models). So we need call twice getChildAt () method to get the model MeshSprite3D.

```javascript
......
//Loading of exported truck models
this.truck3D = Laya.Sprite3D.load("LayaScene_truck/truck.lh");
//Model and material load complete event listening
this.truck3D.on(Laya.Event.HIERARCHY_LOADED,this,this.onLoded);
this.scene.addChild(this.truck3D);
//Rewind when model and material loads are complete
private onLoded():void
{ 
  console.log(this.truck3D);
  //Obtain models (see.hh file, two sub-object models, one head head, one body body, one of the models)
  var meshSprite3D:Laya.MeshSprite3D = this.truck3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
  //Name of output model (output "body")
  console.log(meshSprite3D.name);
}
```

Compile the sample code, we can see the model is displayed (Figure 4), open the console by pressing F12 in the browser, we can see that the model name is output “body”, indicating that the model was successful.

![Picture 4](/zh/2.x/layaair-ts/3d-beginners-model-4-bb6792da.png)<br>（Picture 4） 



#### Get Mesh properties

In the game, we often create the character dressup system, sometimes for the model, sometimes for the map, and sometimes both change. Because the material texture part will be explained in the following chapters, we only introduce the method of replacing the model mesh in this chapter.

The model MeshSprite3D or SkinnedMeshSprite3D has a **meshFilter** property, which is a grid filter class instance. The **sharedMesh** in this property is the mesh of the model, which can be recreated, replaced, and destroyed.

See the example below. After loading the truck model for 2 seconds, we create a new car head mesh object to replace the original body mesh, and the effect is as follows (Figure 4).

```javascript
......
//Loading of exported truck models
this.truck3D = Laya.Sprite3D.load("LayaScene_truck/truck.lh");
this.scene.addChild(this.truck3D);
//Model and material load complete event listening
this.truck3D.on(Laya.Event.HIERARCHY_LOADED,this,this.onLoaded);
//Rewind when model and material loads are complete
private onLoaded():void
{ 
  console.log(this.truck3D);
  //Obtain models (see.hh file, two sub-object models, one head head, one body body, one of the models)
  this.meshSprite3D = this.truck3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
  //Name of output model (output "body")
  console.log(this.meshSprite3D.name);
  //Change the grid in 2 seconds.
  Laya.timer.once(2000,this,this.onTimerOnce);
}
private onTimerOnce():void{
  //Create model grid and replace original grid
  this.meshSprite3D.meshFilter.sharedMesh = Laya.Mesh.load("LayaScene_truck/Assets/truck-head.lm");
  //We're moving because the truck's head grid is used and the position is flushed.
  this.meshSprite3D.transform.translate(new Laya.Vector3(0,0,-8));
}
```

![Picture 5](/zh/2.x/layaair-ts/3d-beginners-model-5-97967f4b.gif)<br>（Picture 5）
