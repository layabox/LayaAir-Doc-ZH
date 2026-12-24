---
title: "Mouse Interaction in LayaAir3D"
description: "LayaAir 2.x tutorial on Mouse Interaction in LayaAir3D."
slug: "layaair-as3/3d/beginners/mouse"
draft: true
---

### Overview of Mouse Interaction

In LayaAir 2D engine, the object of 2D display has mouse events for us to use, and the logic is simple and convenient to write. This function is not implemented in LayaAir 3D engine. 3D space is more complex. There are many relationships among objects in space, such as depth, distance, cascade, tailoring, father and son, and the space is changing constantly. Therefore, the 3D engine uses collider, layer and physical ray detection, collision information to make mouse judgment. Let's first understand their concepts and functions.



#### Collider Collider

Collider is a kind of physical component, which can be added to 3D display objects. It is mainly used for collision detection of objects in 3D space. According to the shape of 3D display objects, it can also be divided into different types.

There are three types of colliders currently supported by the LayaAir3D engine.**Sphere Collider**,**Box Collider**,**Mesh Collider**。 from**Accuracy of collision detection**and**Consumption performance**Sphere Collider-Box Collider-Mesh Collider is the order from low to high, and the suitable collider can be selected according to the development needs of the game.

The method of adding collider components to 3D display object code is as follows (Engine Version 2.0). It is suggested that developers do not add quadrate tests with code. It is more troublesome to add collision components to Unity directly.

Tips: Colliders must be added to display objects of type MeshSprite3D, not Sprite3D objects, otherwise they will fail.


```java

/**
* Add a crasher component to the 3D elves.
* BoxCollider: Box Collider
* SphereCollider: Ball Collider
* MeshCollider: Grid Collider
*/

//Add box collator to the model.
var boxCollider:PhysicsCollider =  box.addComponent(PhysicsCollider)as PhysicsCollider;
var boxShape:BoxColliderShape = new BoxColliderShape(1,1,1);

//Add a ball crasher to the model.
var sphereCollider:PhysicsCollider = sphere.addComponent(PhysicsCollider)as PhysicsCollider;
var sphereShape:SphereColliderShape = new SphereColliderShape(0.5);
sphereCollider.colliderShape = sphereShape;

//Add collision components to the model
var meshCollider:PhysicsCollider = meshSprite3D.addComponent(PhysicsCollider);
//Create a grid collator
var meshShape:MeshColliderShape = new MeshColliderShape();
//The mesh to get the model
meshShape.mesh = meshSprite3D.meshFilter.sharedMesh as Mesh
//Set the collision shape of the model
meshCollider.colliderShape = meshShape;	
```


Starting with engine version 1.7.12 and export plug-in version 1.7.0, Collider added to the 3D model in Unity can be exported and the engine is automatically loaded and created.

After adding BoxCollider and Sphere Collider to the model in Unity, the size of the collision box or collision ball can also be set according to the requirements. The collision box can be smaller or larger than the actual model, and the location can also be changed to facilitate developers'logical processing.



#### Layer Layer

There are 32 layers in the default scenario, and you can choose to throw the 3D wizard in any layer. For the camera, the camera can be tailored according to the level.**In collision detection, we can control which layer we collide with and which layer we don't collide with.**。

The method of specifying the 3D Elf Layer is as follows:


```java

		//Specify the 3D elf layer.
		plane.layer = 10;
		
```




#### Ray Ray

Radiation is a data type, not a display object. It has the attributes of origin and direction.

In the game, because the view space often changes, in order to simulate the mouse's position in the 3D space, the LayaAir3D engine provides the camera Camera to create a ray, which produces a ray perpendicular to the screen.

The camera creates rays as follows:


```java

//Light Initialization (must be initialized)
ray = new Ray(new Vector3(0, 0, 0), new Vector3(0, 0, 0));

//Get Mouse in Screen Space
var point:Vector2 = new Vector2();
point.elements[0] = Laya.stage.mouseX;
point.elements[1] = Laya.stage.mouseY;

camera.viewportPointToRay(point,ray);
		
```




#### Physical Radiation Detection

When we create colliders for 3D display objects in the scene, layers are set for them (default is layer 0) and rays are created, physical ray collisions can be used to detect intersection. Developers can make their own logical judgments according to their needs, such as mouse pickup, selection, creation and so on.

Physics physics class is used in physical ray detection. It provides us with two methods: rayCast (), the first collider information method to detect collisions, and rayCastAll () method to detect all collider information to obtain collisions. They are static methods. Developers can choose to use them according to their needs, such as API (Figure 1).



 ![Figure 1](/zh/2.x/layaair-ts/3d-beginners-mouse-1-0f9d7b0c.png)<br> (Fig. 1)



#### Collision Information HitResult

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


```java

Scene3D.load("h5/LayaScene_monkey/monkey.ls",Handler.create(this,function(s:Scene3D):void{
  scene = Laya.stage.addChild(s)as Scene3D;

  //Add Camera
  camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;
  camera.transform.translate(new Vector3(0, 3, 3));
  camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
  camera.clearColor = null;

  //Add Direction Light
  var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
  directionLight.color = new Vector3(0.6, 0.6, 0.6);
  directionLight.transform.worldMatrix.setForward(new Vector3(1, -1, 0));
//All objects on the scene are looped.
  for(var i:int = (scene.numChildren-1);i>-1;i--)
  {
    //If the model is meshsprite3D
    if(scene.getChildAt(i)is MeshSprite3D)
    {
      trace(scene.getChildAt(i).name);
      //MeshSprite3D to get models
      var meshSprite3D:MeshSprite3D = scene.getChildAt(i)as MeshSprite3D;
      //Add collision components to the model
      var meshCollider:PhysicsCollider = meshSprite3D.addComponent(PhysicsCollider);
      //Create a grid collator
      var meshShape:MeshColliderShape = new MeshColliderShape();
      //The mesh to get the model
      meshShape.mesh = meshSprite3D.meshFilter.sharedMesh as Mesh
        //Set the collision shape of the model
        meshCollider.colliderShape = meshShape;
    }
  }
}))
  //Light Initialization (must be initialized)
  	ray = new Ray(new Vector3(0, 0, 0), new Vector3(0, 0, 0));
	addMouseEvent();
}	
public function addMouseEvent():void{
  //Mouse Event Listening
  Laya.stage.on(Event.MOUSE_DOWN,this,onMouseDown);
}
public var _outHitResult:HitResult = new HitResult();
public function onMouseDown():void{
	posX = point.elements[0] = MouseManager.instance.mouseX;
	posY = point.elements[1] = MouseManager.instance.mouseY;
  //Generate rays.
  camera.viewportPointToRay(point,ray);
  //Get the object of a ray collision.
  scene.physicsSimulation.rayCast(ray,_outHitResult);
  //If you crash into an object,
  if (_outHitResult.succeeded)
  {
    //Remove colliding objects
    _outHitResult.collider.owner.removeSelf();
    trace("碰撞到物体！！")
  }
```


#### Override script:

**The onMouseDown mouse that directly overrides script3D listens for events and is triggered when the mouse clicks on the model.**


```java

package common{
  import laya.components.Script;
  import laya.d3.core.MeshSprite3D;
  import laya.d3.core.Sprite3D;
  import laya.d3.core.material.RenderState;
  import laya.d3.core.material.PBRStandardMaterial;
  import laya.d3.math.Vector4;
  import laya.d3.math.Vector3;
  import laya.d3.core.material.PBRSpecularMaterial;
  import laya.events.Event;
  import laya.d3.component.Script3D;
  import laya.d3.loaders.MeshReader;
  import laya.d3.core.material.BlinnPhongMaterial;
  import laya.d3.physics.Collision;

  public class SceneScript extends Script3D{
    //**************** wq *****************************************
    public var box :MeshSprite3D ;
    public function SceneScript() {
    }
    /**
		 * Overwrite 3D object components when activated, all nodes and components have been created and this method is implemented only once
		 */
    override public function onAwake():void{
      box = this.owner as MeshSprite3D;
    }
    /**
		 * Overwrite component update method (equivalent to frame loop)
		 */	
    override public function onUpdate():void{

    }
    //The object must have a collision component (Collider)
    //When the mouse clicks
    override public function onMouseDown(e:Event):void{
      trace("点击到了我box");
      //Destroy myself from the parent container.
      box.removeSelf();
    }
    //When a collision occurs
    override public function onCollisionEnter(collision:Collision):void {
      (box.meshRenderer.sharedMaterial as BlinnPhongMaterial).albedoColor = new Vector4(0.0,0.0,0.0,1.0);
      // box.removeSelf();

    }

  }
}
```


Compile the code to get the following effect (Figure 2). Click the mouse to get the car and remove the car model from the scene.



 ![Figure 2](/zh/2.x/layaair-ts/3d-beginners-mouse-2-710ca275.gif)<br> (Figure 2)



### Mouse Creates Placement Objects

In the game, we often use mouse control to place game items, such as nurturing games to place buildings, characters, props on the ground.

The method of placing objects with mouse is similar to that of picking up objects. It also needs to use 3D elements and methods such as collider, ray, ray detection, collision information, etc.

When creating an item, clicking on the model ray intersects with it, we can get the location of the click through the collision information rayCastHit. point, and then place the created item here. And we used cloning to create objects, and developers paid attention to it.

In the pickup example, we used the box Collider BoxCollider. In the creation example, we used the grid Collider Mesh Collider, which is more accurate.

The main class code is modified as follows:

Create a truck model and add grid collider components to the truck body.


```java

package
{
  import laya.d3.component.physics.MeshCollider;
  import laya.d3.core.Camera;
  import laya.d3.core.MeshSprite3D;
  import laya.d3.core.Sprite3D;
  import laya.d3.core.scene.Scene;
  import laya.display.Stage;
  import laya.display.Text;
  import laya.events.Event;
  import laya.utils.Handler;

  public class LayaAir3D_MouseInteraction
  {
    /** Custom scene**/
    private var gameScene:GameScene;

    public function LayaAir3D_MouseInteraction()
    {
      //Initialize Engine
      Laya3D.init(1000, 500,true);

      //Fitting Mode
      Laya.stage.scaleMode = Stage.SCALE_FULL;
      Laya.stage.screenMode = Stage.SCREEN_NONE;

      //Load 3D resources
      Laya.loader.create([{url:"LayaScene_truck/truck.lh"},
                          {url:"LayaScene_box/box.lh"}],Handler.create(this,onComplete));	
    }

    private function onComplete():void
    {
      //Create 3D scenes
      var scene:Scene3D=new Scene3D();
      //Initialization of scenes (camera, collision-related objects, adding collator, etc.)
      Laya.stage.addChild(scene);
      //Add a control script for the scene
      scene.addScript(SceneScript);
      //Create a model van and load it into the scene.
      Sprite3D.load("h5/LayaScene_willhero/chengqiang35.lh",Handler.create(this,function(sp:Sprite3D):void{
        var cheng:MeshSprite3D = scene.addChild(sp.getChildAt(0))as MeshSprite3D;
        var chengCollider:PhysicsCollider = cheng.addComponent(PhysicsCollider);
        //Add grid collator components
        var chengshape:MeshColliderShape = new MeshColliderShape();
        //Mesh Collider Mesh Grid (otherwise, no size, no radiation detection)
        chengshape.mesh = cheng.meshFilter.sharedMesh as Mesh; 
      }))
    }
  }
}
```


The scenario script control class code was modified as follows:


```java

package common{
  import laya.d3.core.MeshSprite3D;
  import laya.d3.core.Sprite3D;
  import laya.d3.core.material.RenderState;
  import laya.d3.core.material.PBRStandardMaterial;
  import laya.d3.math.Vector4;
  import laya.d3.math.Vector3;
  import laya.d3.core.material.PBRSpecularMaterial;
  import laya.events.Event;
  import laya.d3.component.Script3D;
  import laya.d3.loaders.MeshReader;
  import laya.d3.core.material.BlinnPhongMaterial;
  import laya.d3.physics.Collision;
  import laya.d3.core.scene.Scene3D;
  import laya.d3.core.Camera;
  import laya.d3.math.Ray;
  import laya.d3.physics.HitResult;
  import laya.d3.resource.models.BoxMesh;
  import laya.physics.Physics;
  import laya.d3.math.Vector2;
  import laya.events.MouseManager;
  import laya.d3.physics.PhysicsCollider;
  import laya.d3.physics.shape.BoxColliderShape;

  public class SceneScript extends Script3D{
    //**************** wq *****************************************
    public var scene:Scene3D;
    public var camera:Camera;
    public var ray:Ray;
    public var rayCastHit:HitResult = new HitResult();
    public var box :MeshSprite3D;

    public var point:Vector2 = new Vector2();

    public function SceneScript() {
    }
    override public function onAwake():void
    {
      scene = owner as Scene3D
    }
    override public function onStart():void
    {
      //Add Camera
      camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;
      camera.transform.translate(new Vector3(0, 3, 3));
      camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
      camera.clearColor = null;

      ray = new Ray(new Vector3(0,0,0),new Vector3(0,0,0));

      //Create a cargo model
      box = scene.addChild(new MeshSprite3D(new BoxMesh(0.5,0.5,0.5)))as MeshSprite3D;
      Laya.stage.on(Event.MOUSE_DOWN,this,onMouseDown);
    }
    override public function onUpdate():void{

    }
    private function onMouseDown():void{
      point.x = MouseManager.instance.mouseX;
      point.y = MouseManager.instance.mouseY;

      camera.viewportPointToRay(point,ray);
      scene.physicsSimulation.rayCast(ray,rayCastHit);

      if (rayCastHit.succeeded)
      {
        //Cloning a cargo model
        var cloneBox:MeshSprite3D = Sprite3D.instantiate(box) as MeshSprite3D;
        //Adding collision components to the object
        var meshCollider:PhysicsCollider = cloneBox.addComponent(PhysicsCollider);
        var cloneMesh:BoxColliderShape = new BoxColliderShape(0.5,0.5,0.5);
        meshCollider.colliderShape = cloneMesh;

        scene.addChild(cloneBox);
        cloneBox.transform.position = rayCastHit.point;
      }
    }
  }
}
```




By compiling and running the code, we can see that the object can be created by clicking on the mouse (Figure 3), and the triangle at the intersection of the model is displayed when the ray intersects the model.

![Figure 3](/zh/2.x/layaair-ts/3d-beginners-mouse-3-b6e6defb.gif)<br> (Figure 3)
