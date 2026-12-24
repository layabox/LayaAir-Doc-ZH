---
title: "Trigger and Collider Filter"
description: "LayaAir 2.x tutorial on Trigger and Collider Filter."
slug: "layaair-ts/3d/beginners/triggerandcollidwith"
draft: true
---

### 1. trigger

The collision range of the trigger is the same as that of the collider, but it can penetrate and act as a trigger mechanism. When the collision occurs, the onTrigger Enter method will only be triggered, and the physical collision effect will not be produced.

Adding collisions or triggers can monitor collisions or triggers in scripts, and users need to rewrite methods in Script3D.

##### Flip-flop f Writing Method


```typescript

		/**
         * Trigger when other collator enters the object collator (when the bullet enters the object)
         * Note: If the relative speed of movement is too fast, it may be directly crossed
         */
        override public function onTriggerEnter(other:PhysicsComponent):void{
        }

        /**
         * When other colliders enter the object collator, trigger them frame by frame (when the bullet is inside the object)
         * Note: If the relative speed of movement is too fast, it may be directly crossed
         */
        override public function onTriggerStay(other:PhysicsComponent):void{
        }

        /**
         * When other collator exits the object collator, triggers from frame to frame (when the bullet comes out of the object)
         * Note: If the relative speed of movement is too fast, it may be directly crossed
         */
        override public function onTriggerExit(other:PhysicsComponent):void{
        }
```


##### Collider


```typescript

		/**
         * Same as trigger
         */
        override public function onCollisionEnter(collision:Collision):void{
        }
        override public function onCollisionStay(collision:Collision):void{
        }
        override public function onCollisionExit(collision:Collision):void{
        }
```


Collider and trigger are divided into`Enter`,`stay`,`Exit`Three methods.

But in LayaAir 2.0, colliders and triggers receive different collision events. The trigger receives information about another collision component that collides with it. The event received by the collider is a physical collision information.

**The sample code used in this article is modified on the basis of the first one.**Add a new BallScript class, the main class has not been modified

##### SceneScript class

**Some modifications have been made to the SceneScript class.**


```typescript

import { BallScript } from "./BallScript";
export default  class SceneScript extends Laya.Script3D{
    private scene:Laya.Scene3D;
        constructor(){
            super();
        }

        onAwake(){
            this.scene = this.owner as Laya.Scene3D;
        }
    
        onStart(){
            var camera:Laya.Camera = this.scene.addChild(new Laya.Camera( 0, 0.1, 100)) as Laya.Camera;

            camera.transform.translate(new Laya.Vector3(1, 6, 10));
            camera.transform.rotate(new Laya.Vector3( -30, 0, 0), true, false);
            camera.clearColor = null;
            
			var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
            directionLight.diffuseColor = new Laya.Vector3(0.6, 0.6, 0.6);
            directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));


            //Add Custom Model
            var sphere:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.SphereMesh(1,100,100))) as Laya.MeshSprite3D;
            sphere.transform.rotate(new Laya.Vector3(0,90,0),false,false);
			sphere.transform.translate(new Laya.Vector3(0,3,0));
            var material:Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
            Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(null, function(tex:Laya.Texture2D):void {
                material.albedoTexture = tex;
            }));
            sphere.meshRenderer.material = material;
            
			//Add Physical Component
			sphere.addComponent(Laya.PhysicsCollider);
			//Make it hard.
			var rigid:Laya.Rigidbody3D = sphere.addComponent(Laya.Rigidbody3D);
			//The hardshapes are to be added to the hardened.
			rigid.colliderShape = new Laya.SphereColliderShape(1);
            //Add a weight
            rigid.mass = 10;
            //Give the ball a bulge.
            rigid.restitution = 1;
            // Add a rolling friction to the ball.
            rigid.rollingFriction = 0.5;
            //Add Script to the Ball
            sphere.addComponent(BallScript);
            //Give the ball a name. It's easy to identify.
            sphere.name = "本体球";

			//Add a floor
			var floor:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.PlaneMesh(10,10))) as Laya.MeshSprite3D;
			//Add physical components to the floor
            var floorCollicar:Laya.PhysicsCollider = floor.addComponent(Laya.PhysicsCollider);
			// Add Collidershape
			floorCollicar.colliderShape = new Laya.BoxColliderShape(10,0,10);
            //Listening to a stage mousedown.
            Laya.stage.once(Laya.Event.MOUSE_DOWN,this,this.cloneBall,[sphere]);
        }
        /**
         * Click cloned sphere
         */
         cloneBall(sphere){
                //Copy one ball in a second.
                 var cloneSphere:Laya.MeshSprite3D  = Laya.Sprite3D.instantiate(sphere) as Laya.MeshSprite3D;
                //Get a script for the female ball
                var sphereScript = sphere.getComponent(BallScript);
                //We'll destroy the script before it's destroyed.
                sphereScript.destroy();
                //Set Position Offset
                 cloneSphere.transform.translate(new Laya.Vector3(1,4,0));
                //Add to scene
                this.scene.addChild(cloneSphere);
                //Get the cloned ball for the hard core
                var rigid:Laya.Rigidbody3D = cloneSphere.getComponent(Laya.Rigidbody3D);
                //Set as Trigger
                rigid.isTrigger = true;
                //Give me a name for easy identification.
                cloneSphere.name = "克隆球";
        }
    }  

```


##### BallScript class


```typescript

export class BallScript extends Laya.Script3D{
    constructor(){
        super();
    }

     /**
      * Trigger when other collator enters the object collator (when the bullet enters the object)
      * Note: If the relative speed of movement is too fast, it may be directly crossed
      */
     onTriggerEnter(other):void{
         console.log("触发器enter" + this.owner.name);
     }

     /**
      * When other colliders enter the object collator, trigger them frame by frame (when the bullet is inside the object)
      * Note: If the relative speed of movement is too fast, it may be directly crossed
      */
     onTriggerStay(other):void{
         console.log("触发器stay" + this.owner.name );
     }

     /**
      * When other collator exits the object collator, triggers from frame to frame (when the bullet comes out of the object)
      * Note: If the relative speed of movement is too fast, it may be directly crossed
      */
     onTriggerExit(other):void{
         console.log("触发器exit" + this.owner.name);
     }

     /**
      * Same as trigger
      */
     onCollisionEnter(collision):void{
         console.log("碰撞器enter" + this.owner.name);
     }
     onCollisionStay(collision):void{
         console.log("碰撞器stay" + this.owner.name );
     }
     onCollisionExit(collision):void{
         console.log("碰撞器exit" + this.owner.name);
     }

     onDisable():void{
         console.log("脚本已被移除");
     }
 }   
```

Look at the effect:

![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-1-45fc0406.gif)

Confirm the output at the console at the same time

![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-1-70259866.png)

### 2. Collider filter

In actual development, it is impossible for all objects to collide with any other objects, such as bullets fired by the protagonist himself and not allowed to collide with themselves, or bullets for teammates, which groups can collide and which groups can not collide with filters, see the code example below.


```typescript

......
//Give the ball a name. It's easy to identify.
sphere.name = "本体球";
//Add a collision group to this sphere.
rigid.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
......
//Add a collageable group to the floor.
floorCollicar.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
.....

//♪ CloneBall Method
//Give me a name for easy identification.
cloneSphere.name = "克隆球";
//Add a collision group to the cloned ball.
rigid.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;
......
```


![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-2-068f7f39.gif)

In practical development, there are also requirements, such as collision with other groups except one group. Then we need to pass it.**Take inverse**Operate to set collisible groups.

Here is a relatively simple code snippet, or based on the project above.


```typescript

......
//Give the ball a name. It's easy to identify.
sphere.name = "本体球";
//Add a collision group to this sphere.
rigid.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
......
//Add a collageable group to the floor.
floorCollicar.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
.....

//♪ CloneBall Method
//Give me a name for easy identification.
cloneSphere.name = "克隆球";
//Add a collision group to the cloned ball.
        rigid.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;

......
```


![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-3-1f571e45.gif)

**If you need to remove a collision group, you need to continue to reverse it.**


```typescript

	rigid.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^  Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1 ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
```


![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-4-30396ab2.gif)
