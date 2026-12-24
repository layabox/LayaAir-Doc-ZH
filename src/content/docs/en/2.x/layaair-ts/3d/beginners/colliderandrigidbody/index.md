---
title: "Collider and Rigid Body"
description: "LayaAir 2.x tutorial on Collider and Rigid Body."
slug: "layaair-ts/3d/beginners/colliderandrigidbody"
draft: true
---

In the simple introduction, the operation of adding collision body and rigid body is involved, and the specific operation will be explained in this article.

The 3D Collider in 2.0 is Physics Collider. The rigid body of 3D is Rigidbody 3D.

To produce a collision, a Rigidbody and a collider must be added to the game object. Rigidbody allows the object to move under physical influence. Colliders are a class of physical components that need to be added to the game object with rigid bodies to trigger collisions. If two rigid bodies collide with each other, the physical engine will calculate the collision unless two objects collide with each other. In physical simulation, rigid bodies without colliding bodies will pass through each other.

Necessary conditions for collisions: Both objects must have a Physics Collider, and one must also have a Rigidbody 3D rigid body.

Collision box: Collider Shape is a shape box in which the model performs physical operations and collisions in the 3D world.

### 1. Adding Colliders and Rigid Bodies

First, we create a simple ball and add colliders and rigid bodies to the ball.


```javascript

//New Sphere Model
var sphere:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new SphereMesh(1))) as Laya.MeshSprite3D;
//Add a collator to the sphere.
var spherePhy:Laya.PhysicsCollider = sphere.addComponent(Laya.PhysicsCollider);
//New a spherical crash box
var sphereShape:SphereColliderShape = new Laya.SphereColliderShape(1)

/* In the absence of the first form:
//Add a crash box to the crasher.
spherePhy.colliderShape = sphereShape;
*/
//It's got a hard-on.
 //Make it hard.
 var sphereRigid:Laya.Rigidbody3D = sphere.addComponent(Laya.Rigidbody3D);
//Add Collision Box to the Body
shpereRigid.colliderShape = sphereShape;
```

Different models just need to create different Mesh and Collider Shape.**Be careful not to add shapes to rigid bodies and colliders at the same time**Here is the effect of the ball.

![Figure](/zh/2.x/layaair-ts/3d-beginners-colliderandrigidbody-1-e85dafb9.png)

### 2. Simple cases

After knowing how to add colliders and rigid bodies, you can boldly create a simple scene to test this part of the function.

To synchronize the collision and display, you need the same model as the collision box.

##### Main class:


```javascript

import GameConfig from "./GameConfig";
import SceneScript from "./script/SceneScript"; 
class Main {
         constructor() {
            //Initialize Engine
            Laya3D.init(0, 0);
            //Fitting Mode
            Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
            Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
            //Enable statistical information
            Laya.Stat.show();
           	Laya.loader.load("res/layabox.png",Laya.Handler.create(this,this.loadComplete));
        }        
        private loadComplete():void{
            var _scene:Laya.Scene3D = new Laya.Scene3D();
            Laya.stage.addChild(_scene);
            _scene.addComponent(SceneScript);
        }
    }

//Activate start class
new Main();
```


##### Script class:


```javascript


export default class SceneScript extends Laya.Script3D{
    private scene:Laya.Scene3D;
    constructor(){
        super();
    } 

    onAwake():void{
        this.scene = this.owner as Laya.Scene3D;
    }  

    onStart():void{
        var camera:Laya.Camera = (this.scene.addChild(new Laya.Camera( 0, 0.1, 100))) as Laya.Camera;

        camera.transform.translate(new Laya.Vector3(0, 5, 20));
        camera.transform.rotate(new Laya.Vector3( 0, 1, 0), true, false);
        camera.clearColor = null;
        
        var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
        directionLight.diffuseColor = new Laya.Vector3(0.6, 0.6, 0.6);
        directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));


        //Add Sphere Model
        var sphere:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.SphereMesh(1))) as Laya.MeshSprite3D;
        sphere.transform.translate(new Laya.Vector3(0,1,0));
        sphere.meshRenderer.material = new Laya.BlinnPhongMaterial();

        //Add a square model
        var cube:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.BoxMesh(2,2,2))) as Laya.MeshSprite3D;
        cube.transform.translate(new Laya.Vector3(4,3,0));
        cube.meshRenderer.material = new Laya.BlinnPhongMaterial();

        //Cylinder Model
        var cylinder:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.CylinderMesh(1,2))) as Laya.MeshSprite3D;
        cylinder.transform.translate(new Laya.Vector3(8,5,0));
        cylinder.meshRenderer.material = new Laya.BlinnPhongMaterial();
        
        //Capsule model
        var capsule:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.CapsuleMesh(0.5,2))) as Laya.MeshSprite3D;
        capsule.transform.translate(new Laya.Vector3(-4,1,0));
        capsule.meshRenderer.material = new Laya.BlinnPhongMaterial();

        //Conical model
        var cone:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.ConeMesh(0.5,2))) as Laya.MeshSprite3D;
        cone.transform.translate(new Laya.Vector3(-8,1,0));
        cone.meshRenderer.material = new Laya.BlinnPhongMaterial();
        //Add Physical Component
        sphere.addComponent(Laya.PhysicsCollider);
        cube.addComponent(Laya.PhysicsCollider);
        cylinder.addComponent(Laya.PhysicsCollider);
        capsule.addComponent(Laya.PhysicsCollider);
        cone.addComponent(Laya.PhysicsCollider);

        var sphererigid:Laya.Rigidbody3D = sphere.addComponent(Laya.Rigidbody3D);
        var cuberigid:Laya.Rigidbody3D = cube.addComponent(Laya.Rigidbody3D);
        var cylinderrigid:Laya.Rigidbody3D = cylinder.addComponent(Laya.Rigidbody3D);
        var capsulerigid:Laya.Rigidbody3D = capsule.addComponent(Laya.Rigidbody3D);
        var conerigid:Laya.Rigidbody3D = cone.addComponent(Laya.Rigidbody3D);

        sphererigid.colliderShape = new Laya.SphereColliderShape(1);
        cuberigid.colliderShape = new Laya.BoxColliderShape(2,2,2);
        cylinderrigid.colliderShape = new Laya.CylinderColliderShape(1,2);
        capsulerigid.colliderShape = new Laya.CapsuleColliderShape(0.5,2);
        conerigid.colliderShape = new Laya.ConeColliderShape(0.5,2);
        //Add a floor
        var floor:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.PlaneMesh(100,10))) as Laya.MeshSprite3D;
        //Add physical components to the floor
        var floorCollicar:Laya.PhysicsCollider = floor.addComponent(Laya.PhysicsCollider);
        // Add Collidershape
        floorCollicar.colliderShape = new Laya.BoxColliderShape(100,0,10);
        //Give the floor an angle.
        floor.transform.rotate(new Laya.Vector3(0,0,0.5),false);


        //Material-related
        var material:Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
        Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(null, function(tex:Laya.Texture2D):void {
            material.albedoTexture = tex;
        }));
        sphere.meshRenderer.material = material;
        cube.meshRenderer.material = material;
        cylinder.meshRenderer.material = material;
        capsule.meshRenderer.material = material;
        cone.meshRenderer.material = material;
    }
    }  
```


In this case, only five kinds of geometry are simply used. The concrete effect is shown as follows:

![Figure](/zh/2.x/layaair-ts/3d-beginners-colliderandrigidbody-1-529ee9b1.gif)

### 3. Exported objects add rigid bodies or Colliders

**If a rigid body is needed for derivation, the collider is preferred.**

##### (1) If the derived object has rigid body and collider, it can be used directly.

##### (2) If the derived object does not have colliders and rigid bodies, physical components need to be added.

The grid collision box we use here


```javascript

//////Read exported lh files
		Laya.Sprite3D.load("Conventional/shoot.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
				//You need material to get it.
                var cube:Laya.MeshSprite3D = sp.getChildAt(0) as Laya.MeshSprite3D;
                cube.transform.translate(new Laya.Vector3(0,3,0));
                this.scene.addChild(cube);
                var cubeCollider:PhysicsCollider = cube.addComponent(Laya.PhysicsCollider);
				//Grid Trigger
                var cubeShape:Laya.MeshColliderShape = new Laya.MeshColliderShape();
				//Getshape by exporting grids
                cubeShape.mesh = cube.meshFilter.sharedMesh as Laya.Mesh;
				//If there's no need for a rigidity,
				//cubeCollider.colliderShape = cubeShape;
				//Need a hardened one.
                var cubeRigid:Laya.Rigidbody3D = cube.addComponent(Laya.Rigidbody3D);
                cubeRigid.colliderShape = cubeShape;

		}));
```


##### (3) If the derived object has a collider, but there is a need to add a rigid body

There are two methods: one is to use the grid collision box, the other is to get the collision box from the collider and give it to the rigid body. But both methods need to clear the collision box on the collider. In the second method, it should be noted that the same collision box can not be added to the collider and rigid body at the same time.


```javascript

	//Method I
      Laya.Sprite3D.load("Conventional/shoot.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
                var cube:Laya.MeshSprite3D = sp.getChildAt(0) as Laya.MeshSprite3D;
                cube.transform.translate(new Laya.Vector3(0,3,0));
                this.scene.addChild(cube);
				//Remove previous crash box
                var cubeCollider:Laya.PhysicsCollider = cube.getComponent(Laya.PhysicsCollider);
                cubeCollider.colliderShape = null;
				//Add a rigid and collision box
                var cubeRigid:Laya.Rigidbody3D = cube.addComponent(Laya.Rigidbody3D);
                var cubeShape:Laya.MeshColliderShape = new Laya.MeshColliderShape();
                cubeShape.mesh = cube.meshFilter.sharedMesh as Laya.Mesh;
                cubeRigid.colliderShape = cubeShape;
        }));

	///Methodology II
	Laya.Sprite3D.load("Conventional/shoot.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
                var cube:Laya.MeshSprite3D = sp.getChildAt(0) as Laya.MeshSprite3D;
                cube.transform.translate(new Laya.Vector3(0,3,0));
                this.scene.addChild(cube);
                var cubeCollider:Laya.PhysicsCollider = cube.getComponent(Laya.PhysicsCollider);
                var cubeRigid:Laya.Rigidbody3D = cube.addComponent(Laya.Rigidbody3D);
				//Obtain the previous crash box
                var cubeShape:Laya.ColliderShape = cubeCollider.colliderShape;
                cubeCollider.colliderShape = null;
                cubeRigid.colliderShape = cubeShape;
            }));
```


Look at the added effect:

![Figure](/zh/2.x/layaair-ts/3d-beginners-colliderandrigidbody-2-9c61c13d.gif)

#### #
