---
title: "Mouse Interaction in LayaAir3D"
description: "LayaAir 2.x tutorial on Mouse Interaction in LayaAir3D."
slug: "layaair-js/3d/beginners/mouse"
draft: true
---

### Overview of Mouse Interaction

In LayaAir 2D engine, the object of 2D display has mouse events for us to use, and the logic is simple and convenient to write. This function is not implemented in LayaAir 3D engine. 3D space is more complex. There are many relationships among objects in space, such as depth, distance, cascade, tailoring, father and son, and the space is changing constantly. Therefore, the 3D engine uses collider, layer and physical ray detection, collision information to make mouse judgment. Let's first understand their concepts and functions.



### Collider Collider

Collider is a kind of physical component, which can be added to 3D display objects. It is mainly used for collision detection of objects in 3D space. According to the shape of 3D display objects, it can also be divided into different types.

There are three types of colliders currently supported by the LayaAir3D engine.**Sphere Collider**,**Box Collider**,**Mesh Collider**。 from**Accuracy of collision detection**and**Consumption performance**Sphere Collider-Box Collider-Mesh Collider is the order from low to high, and the suitable collider can be selected according to the development needs of the game.

The method of adding collider component to 3D display object code is as follows (engine version 1.7.12). It is suggested that developers do not add quadrate test with code. It is more troublesome to add collision component to Unity directly.

Tips: Colliders must be added to display objects of type MeshSprite3D, not Sprite3D objects, otherwise they will fail.


```typescript

/**
* Add a crasher component to the 3D elves.
* BoxCollider: Box Collider
* SphereCollider: Ball Collider
* MeshCollider: Grid Collider
*/
//Add box collator to the model.
var boxCollider = box.addComponent(Laya.PhysicsCollider);
var boxShape = new Laya.BoxColliderShape(1,1,1);

//Add a ball crasher to the model
var sphereCollider = sphere.addComponent(Laya.PhysicsCollider);
var sphereShape = new Laya.SphereColliderShape(0.5);
sphereCollider.colliderShape = sphereShape;

//Add a MESH collider to the model
var meshCollider = meshSprite3D.addComponent(Laya.PhysicsCollider);
var meshShape = new Laya.MeshColliderShape();
meshShape.mesh = meshSprite3D.meshFilter.shareMesh;
meshCollider.colliderShape = meshShape;
            
```


Starting with engine version 1.7.12 and export plug-in version 1.7.0, Collider added to the 3D model in Unity can be exported and the engine is automatically loaded and created.

After adding BoxCollider and Sphere Collider to the model in Unity, the size of the collision box or collision ball can also be set according to the requirements. The collision box can be smaller or larger than the actual model, and the location can also be changed to facilitate developers'logical processing.

### Layer Layer

There are 32 layers in the default scenario, and you can choose to throw the 3D wizard in any layer. For the camera, the camera can be tailored according to the level.**In collision detection, we can control which layer we collide with and which layer we don't collide with.**。

The method of specifying the 3D Elf Layer is as follows:


```typescript

//Specify the 3D elf layer.
plane.layer = 10;
```




### Ray Ray

Radiation is a data type, not a display object. It has the attributes of origin and direction.

In the game, because the view space often changes, in order to simulate the mouse's position in the 3D space, the LayaAir3D engine provides the camera Camera to create a ray, which produces a ray perpendicular to the screen.

The camera creates rays as follows:


```typescript

//Light Initialization (must be initialized)
 this.ray = new Laya.Ray(new Laya.Vector3(0, 0, 0), new Laya.Vector3(0, 0, 0));
//Get Mouse in Screen Space
this.point = new Laya.Vector2();	
this.point.elements[0] = Laya.MouseManager.instance.mouseX;
this.point.elements[1] = Laya.MouseManager.instance.mouseY;
//Detailed design of the method of generating rays, which are captured by 2D coordinates and a vertical ray with the screen
this.camera.viewportPointToRay(this.point,this.ray);
```




### Physical Radiation Detection

When we create colliders for 3D display objects in the scene, set up layers for them (the default is layer 0), and create rays, we can use physical ray collision to detect whether they intersect. Developers can make their own logical judgments according to the needs, such as mouse mark picking, selection, creation, etc.

Physics physics class is used in physical ray detection. It provides us with two methods: rayCast (), the first collider information method to detect collisions, and rayCastAll () method to detect all collider information to obtain collisions. They are static methods. Developers can choose to use them according to their needs, such as API (Figure 1).

![1](/zh/2.x/layaair-ts/3d-beginners-mouse-1-0f9d7b0c.png)(Fig. 1) </br>



### Collision Information HitResult

The collision information of X-ray detection must be initialized before detection. If the X-ray intersects with the 3D display object, the information of intersecting object, intersecting spatial position, intersecting triangular vertices and so on can be obtained from the HitResult attribute of the collision information.

HitResult. collider. owner is the intersecting Node object.

Point is the spatial position of the point where the ray intersects the model.

Whether succeeded intersects with objects or not is true.

Normal is the normal of the colliding object (Vector 3).



### Mouse Pick-up Example (Ray/Overwrite Script)

#### Ray:

Based on the above concepts and methods, we will make an example of mouse ray pickup, and follow the following steps:

1. Create several 3D objects in the unity scene. Take three cars as an example, export plug-ins to use.

2. Establish an example of Scene.

3. Get the Mesh of the model and add the Collider to the model by using Mesh.

4. Initialize a ray.

5. Add the mouse click event. If we click the mouse and intersect with the 3D objects, then we will make the 3D objects disappear and prompt for information.

The main class code is as follows:


```typescript

import SceneScript from "./SceneScript";

var Main = (function () {
  var ray;
  var point;
  var camera;
  var stage;
  var _outHitResult;
  function Main() {

    //Initialize Engine
    Laya3D.init(0, 0);

    //Fitting Mode
    Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
    Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

    //Enable statistical information
    Laya.Stat.show();

    //Add 3D scene
    Laya.Scene3D.load("LayaScene_monkey/monkey.ls",Laya.Handler.create(this,function(s){
      this.scene = Laya.stage.addChild(s);
      //Add Camera
      this.camera = (this.scene.addChild(new Laya.Camera(0, 0.1, 100)));
      this.camera.transform.translate(new Laya.Vector3(0, 3, 3));
      this.camera.transform.rotate(new Laya.Vector3(-30, 0, 0), true, false);
      this.camera.clearColor = null;

      //Add Direction Light
      var directionLight = this.scene.addChild(new Laya.DirectionLight());
      directionLight.color = new Laya.Vector3(0.6, 0.6, 0.6);
      directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));

      //Add Custom Model
      var box = this.scene.addChild(new Laya.MeshSprite3D(new Laya.BoxMesh(1, 1, 1)));
      box.transform.rotate(new Laya.Vector3(0, 45, 0), false, false);
      box.transform.translate(new Laya.Vector3(3,2,2));

      var boxCollider = box.addComponent(Laya.PhysicsCollider);
      var boxShape = new Laya.BoxColliderShape(1,1,1)
      //Create a physical rigidity component
      var rigidBody = box.addComponent(Laya.Rigidbody3D);
      //New mass
      rigidBody.mass = 10;
      //The friction of the solid body.
      rigidBody.friction = 0.4;
      //The strength of the solid body.
      rigidBody.restitution = 0.2;
      //The shape of the solid collider.
      rigidBody.colliderShape = boxShape;
      //Add Script Component to Box
      box.addComponent(SceneScript);
      //Add material to box
      var planeMat = new Laya.BlinnPhongMaterial();
      Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(this,function(tex) {
        planeMat.albedoTexture = tex;
        box.meshRenderer.material = planeMat;
      }));
	  //Light Initialization (must be initialized)
      this.ray = new Laya.Ray(new Laya.Vector3(0, 0, 0), new Laya.Vector3(0, 0, 0));
      this.point = new Laya.Vector2();
      //Mouse Event Listening
      Laya.stage.on(Laya.Event.MOUSE_DOWN,this,this.onMouseDown);
    }));
    var _proto =Main.prototype;
    _proto.onMouseDown = function(){
      this.point.elements[0] = Laya.MouseManager.instance.mouseX;
      this.point.elements[1] = Laya.MouseManager.instance.mouseY;
      //You have to put your case first.
      this._outHitResult = new Laya.HitResult();
      //Generate rays.
      this.camera.viewportPointToRay(this.point,this.ray);
      //Get the object of a ray collision.
      this.scene.physicsSimulation.rayCast(this.ray,this._outHitResult);
      //If you crash into an object,
      if (this._outHitResult.succeeded)
      {
        //Remove colliding objects
        this._outHitResult.collider.owner.removeSelf();
        trace("碰撞到物体！！")
      }
    }
  }
  return Main;
} ());

new Main();

```


The script class SceneScript code is as follows:

#### Overwrite scripts:

**The onMouseDown mouse that directly overrides script3D listens for events and is triggered when the mouse clicks on the model.**


```typescript

export default class SceneScript extends Laya.Script3D{
    constructor(){super()}
    //The object must have a collision component (Collider)
    //When the mouse clicks
    onMouseDown(e){
        console.log("点击到我了");
        //Destroy myself from the parent container.
        this.owner.removeSelf();
    }
    onUpdate(){

    }
    //When a collision occurs
    onCollisionEnter(collision){
        this.owner.meshRenderer.sharedMaterial.albedoColor = new Laya.Vector4(0,0,0,1); 
    }
}
```


Compile the code to get the following effect (Figure 2). Click the mouse to get the car and remove the car model from the scene.

![2](/zh/2.x/layaair-ts/3d-beginners-mouse-2-710ca275.gif)(Fig. 2) </br>



### Mouse Creates Placement Objects

In the game, we often use mouse control to place game items, such as nurturing games to place buildings, characters, props on the ground.

The method of mouse placement is similar to that of picking up objects. 3D elements and methods such as Collider, ray, ray detection and collision information are also needed.

When creating an item, clicking on the model ray intersects with it, we can get the location of the click through the collision information rayCastHit. point, and then place the created item here. And we used cloning to create objects, and developers paid attention to it.

In the pickup example, we used the box Collider BoxCollider. In the creation example, we used the grid Collider Mesh Collider, which is more accurate.

The main class code is modified as follows:

Create a truck model and add grid collider components to the truck body.


```typescript

import SceneScript from "./SceneScript";

var Main = (function () {
  function Main() {

    //Initialize Engine
    Laya3D.init(0, 0);

    //Fitting Mode
    Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
    Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

    //Enable statistical information
    Laya.Stat.show();

    //Add 3D scene
    var scene = Laya.stage.addChild(new Laya.Scene3D());
    scene.addComponent(SceneScript);
    //Add Direction Light
    var directionLight = scene.addChild(new Laya.DirectionLight());
    directionLight.color = new Laya.Vector3(0.6, 0.6, 0.6);
    directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));

    var b = scene.addChild(new Laya.MeshSprite3D(new Laya.BoxMesh(10,1,10)));
    var bcollider = b.addComponent(Laya.PhysicsCollider);
    var bshape = new Laya.BoxColliderShape(10,1,10);
    bcollider.colliderShape = bshape;
    //Add Custom Model
    Laya.Sprite3D.load("LayaScene_willhero/chengqiang35.lh",Laya.Handler.create(this,function(sp){
      var cheng = scene.addChild(sp.getChildAt(0));
      var chengCollider = cheng.addComponent(Laya.PhysicsCollider);
      //Add grid collator components
      var chengshape = new Laya.MeshColliderShape();
      //Mesh Collider Mesh Grid (otherwise, no size, no radiation detection)
      chengshape.mesh = cheng.meshFilter.sharedMesh; 
      chengCollider.colliderShape = chengshape;
    }))
  }
  return Main;
} ());

Main();

```


The scenario subclass code is modified as follows:


```typescript

export default class SceneScript extends Laya.Script3D{
  constructor(){
    super();
    this.camera = 0;
    this.ray = 0;
    this.point = 0;
    this.rayCastHit = 0;
    this.box = 0;
  }

  onStart(){
    //Get the camera.
    this.camera = this.owner.addChild(new Laya.Camera(0,0.1,100));
    this.camera.transform.translate(new Laya.Vector3(0, 3, 3));
    this.camera.transform.rotate(new Laya.Vector3( -30, 0, 0), true, false);
    this.camera.clearColor = null;  

    this.ray = new Laya.Ray(new Laya.Vector3(0,0,0),new Laya.Vector3(0,0,0));
    this.point = new Laya.Vector2();
    //Create a cargo model
    this.box = this.owner.addChild(new Laya.MeshSprite3D(new Laya.BoxMesh(0.5,0.5,0.5)));
    Laya.stage.on(Laya.Event.MOUSE_DOWN,this,this.onMouseDown);
  }

  onMouseDown(){
    this.point.x = Laya.MouseManager.instance.mouseX;
    this.point.y = Laya.MouseManager.instance.mouseY;

    this.camera.viewportPointToRay(this.point,this.ray);
    this.rayCastHit = new Laya.HitResult();
    this.owner.physicsSimulation.rayCast(this.ray,this.rayCastHit);

    if (this.rayCastHit.succeeded)
    {
      //Cloning a cargo model
      var cloneBox = Laya.Sprite3D.instantiate(this.box);
      //Adding collision components to the object
      var meshCollider = cloneBox.addComponent(Laya.PhysicsCollider);
      var cloneMesh = new Laya.BoxColliderShape(0.5,0.5,0.5);
      meshCollider.colliderShape = cloneMesh;

      this.owner.addChild(cloneBox);
      cloneBox.transform.position = this.rayCastHit.point;
    }
  }
}
```


When compiling and running the code shown above, we can see that the object can be created by clicking the mouse (Figure 3), and when the ray intersects the model, the triangular surface at the intersection of the model is displayed.

![3](/zh/2.x/layaair-ts/3d-beginners-mouse-3-b6e6defb.gif)(Fig. 3) </br>
