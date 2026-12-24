---
title: "Introduction to LayaAir3D Physics"
description: "LayaAir 2.x tutorial on Introduction to LayaAir3D Physics."
slug: "layaair-js/3d/beginners/physicsbasic"
draft: true
---

#### Quickly Open the Journey of 3D Physics

Below we will use the LayaAir engine to start a 3D physics project quickly, and use AS language as a tutorial, a simple demonstration of using engine code to achieve a basic 3D physics application. Let's preview the effect:



![Figure](/zh/2.x/layaair-ts/3d-beginners-physicsbasic-easyphysics-265cdc1c.gif)

In Maine's class, we build a 3D physical world, and add the elements necessary for a simple 3D physical world (rigid body and Collider components). We will introduce these conceptual knowledge in detail in the follow-up tutorial, and gradually lead you to understand the 3D knowledge.



For this simple demo, we just created the physical effect of the ball falling naturally under gravity and colliding with another ball. We can tap the code manually to experience the effect, or we can copy the code directly, and learn the knowledge points in the following documents.

The main class code is as follows:


```typescript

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
		
        loadComplete(){
            var _scene = new Laya.Scene3D();
            Laya.stage.addChild(_scene);
            _scene.addComponent(SceneScript);
        }
    }

//Activate start class
new Main();
```

Scenario script code:

```typescript


export default class SceneScript extends Laya.Script3D{
    constructor(){
        super();
    }

    onAwake(){
        this.scene = this.owner;
    }

    onStart(){
        var camera = this.scene.addChild(new Laya.Camera( 0, 0.1, 100));

        camera.transform.translate(new Laya.Vector3(1, 6, 10));
        camera.transform.rotate(new Laya.Vector3( -30, 0, 0), true, false);
        camera.clearColor = null;
        
        var directionLight = this.scene.addChild(new Laya.DirectionLight());
        directionLight.diffuseColor = new Laya.Vector3(0.6, 0.6, 0.6);
        directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));

        //Add Custom Model
        var sphere = this.scene.addChild(new Laya.MeshSprite3D(new Laya.SphereMesh(1,100,100)));
        sphere.transform.rotate(new Laya.Vector3(0,90,0),false,false);
        sphere.transform.translate(new Laya.Vector3(0,3,0));
        sphere.meshRenderer.material = new Laya.BlinnPhongMaterial;
        var material = new Laya.BlinnPhongMaterial();
        Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(null, function(tex){
            material.albedoTexture = tex;
        }));
        sphere.meshRenderer.material = material;
        
        //Add Physical Component
        sphere.addComponent(Laya.PhysicsCollider);
        //Make it hard.
        var rigid = sphere.addComponent(Laya.Rigidbody3D);
        //The hardshapes are to be added to the hardened.
        rigid.colliderShape = new Laya.SphereColliderShape(1);
        //Add a floor
        var floor = this.scene.addChild(new Laya.MeshSprite3D(new Laya.PlaneMesh(10,10)));
        //Add physical components to the floor
        var floorCollicar = floor.addComponent(Laya.PhysicsCollider);
        // Add Collidershape
        floorCollicar.colliderShape = new Laya.BoxColliderShape(10,0,10);
        //Cloning a ball.
        Laya.timer.once(1000,this,function(){
          //Copy one ball in a second.
             var cloneSphere = Laya.Sprite3D.instantiate(sphere);
            //Set Position Offset
             cloneSphere.transform.translate(new Laya.Vector3(1,4,0));
            //Add to scene
            this.scene.addChild(cloneSphere);
        });
    }
}  
 
```


The prite.instantiate method for object replication can be understood from the API, which is more convenient than clone method. Specific habits can be used according to personal habits and scenarios.

![Figure](/zh/2.x/layaair-ts/3d-beginners-physicsbasic-1-c6bd80e3.png)		





  **[tip: In this case, it involves adding Physics Collider and Rigid Body3D to objects using code. When an object has a rigidbody, shapes need to be added to the collidershape of the rigidbody, and if not, shapes need to be added to the collidershape of the Physics Collider. ]**

Then we add elasticity and rolling friction to the ball.


```java

.......
  //Add a weight
  rigid.mass = 10;
  //Add Ejection
  rigid.restitution = 1;
  //Add a rolling friction
  rigid.rollingFriction = 0.5
.......
```


Look at the effect of the modification:

![Figure](/zh/2.x/layaair-ts/3d-beginners-physicsbasic-easyphysics2-f2bd0686.gif)
