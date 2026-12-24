---
title: "Trigger and Collision Filter"
description: "LayaAir 2.x tutorial on Trigger and Collision Filter."
slug: "layaair-as3/3d/beginners/triggerandcollidwith"
draft: true
---

### 1. trigger

The collision range of the trigger is the same as that of the collider, but it can penetrate and act as a trigger mechanism. When the collision occurs, the onTrigger Enter method will only be triggered, and the physical collision effect will not be produced.

Adding collisions or triggers can monitor collisions or triggers in scripts, and users need to rewrite methods in Script3D.

##### trigger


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

package script
{
 
    import laya.d3.core.scene.Scene3D;
    import laya.d3.core.material.BlinnPhongMaterial;
    import laya.webgl.resource.Texture2D;
    import laya.d3.resource.models.SphereMesh;
    import laya.d3.resource.models.PlaneMesh;
    import laya.d3.physics.PhysicsCollider;
    import laya.d3.physics.Rigidbody3D;
    import laya.d3.physics.shape.SphereColliderShape;
    import laya.d3.physics.shape.BoxColliderShape;
    import laya.physics.RigidBody;
    import laya.d3.core.Camera;
    import laya.d3.core.MeshSprite3D;
    import laya.d3.core.Sprite3D;
    import laya.d3.core.light.DirectionLight;
    import laya.d3.math.Vector3;
    import laya.d3.component.Script3D;
    import laya.utils.Handler;
    import laya.events.Event;

    public class SceneScript extends Script3D{
        private var scene:Scene3D
        public function SceneScript(){
        }
        override public function onAwake():void{
            scene = owner as Scene3D;
        }
    
        override public function onStart():void{
            var camera:Camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;

            camera.transform.translate(new Vector3(1, 6, 10));
            camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
            camera.clearColor = null;
            
			var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
            directionLight.diffuseColor = new Vector3(0.6, 0.6, 0.6);
            directionLight.transform.worldMatrix.setForward(new Vector3(1, -1, 0));


            //Add Custom Model
            var sphere:MeshSprite3D = scene.addChild(new MeshSprite3D(new SphereMesh(1,100,100))) as MeshSprite3D;
            sphere.transform.rotate(new Vector3(0,90,0),false,false);
			sphere.transform.translate(new Vector3(0,3,0));
            var material:BlinnPhongMaterial = new BlinnPhongMaterial();
            Texture2D.load("res/layabox.png", Handler.create(null, function(tex:Texture2D):void {
                material.albedoTexture = tex;
            }));
            sphere.meshRenderer.material = material;
            
			//Add Physical Component
			sphere.addComponent(PhysicsCollider);
			//Make it hard.
			var rigid:Rigidbody3D = sphere.addComponent(Rigidbody3D);
			//The hardshapes are to be added to the hardened.
			rigid.colliderShape = new SphereColliderShape(1);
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
			var floor:MeshSprite3D = scene.addChild(new MeshSprite3D(new PlaneMesh(10,10))) as MeshSprite3D;
			//Add physical components to the floor
			var floorCollicar:PhysicsCollider = floor.addComponent(PhysicsCollider);
			// Add Collidershape
			floorCollicar.colliderShape = new BoxColliderShape(10,0,10);
            //Listening to a stage mousedown.
            Laya.stage.once(Event.MOUSE_DOWN,this,cloneBall,[sphere]);
        }
        /**
         * Click cloned sphere
         */
        public function cloneBall(sphere:MeshSprite3D):void{
                //Copy one ball in a second.
                 var cloneSphere:MeshSprite3D = Sprite3D.instantiate(sphere) as MeshSprite3D;
                //Get a script for the female ball
                var sphereScript:Script3D = sphere.getComponent(BallScript);
                //We'll destroy the script before it's destroyed.
                sphereScript.destroy();
                //Set Position Offset
                 cloneSphere.transform.translate(new Vector3(1,4,0));
                //Add to scene
                scene.addChild(cloneSphere);
                //Get the cloned ball for the hard core
                var rigid:Rigidbody3D = cloneSphere.getComponent(Rigidbody3D);
                //Set as Trigger
                rigid.isTrigger = true;
                //Give me a name for easy identification.
                cloneSphere.name = "克隆球";
        }
    }  

}
```


##### BallScript class


```typescript

package script
{
    import laya.d3.component.Script3D;
    import laya.d3.physics.Collision;
    import laya.d3.core.MeshSprite3D;
    import laya.d3.physics.PhysicsComponent;

    public class BallScript extends Script3D{
        private var ball:MeshSprite3D;
        public function BallScript(){

        }
        
        override public function onAwake():void{
            //Tie the ball.
            ball = owner as MeshSprite3D;
        }
        /**
         * Trigger when other collator enters the object collator (when the bullet enters the object)
         * Note: If the relative speed of movement is too fast, it may be directly crossed
         */
        override public function onTriggerEnter(other:PhysicsComponent):void{
            trace("触发器enter" + ball.name);
        }

        /**
         * When other colliders enter the object collator, trigger them frame by frame (when the bullet is inside the object)
         * Note: If the relative speed of movement is too fast, it may be directly crossed
         */
        override public function onTriggerStay(other:PhysicsComponent):void{
            trace("触发器stay" + ball.name );
        }

        /**
         * When other collator exits the object collator, triggers from frame to frame (when the bullet comes out of the object)
         * Note: If the relative speed of movement is too fast, it may be directly crossed
         */
        override public function onTriggerExit(other:PhysicsComponent):void{
            trace("触发器exit" + ball.name);
        }

        /**
         * Same as trigger
         */
        override public function onCollisionEnter(collision:Collision):void{
            trace("碰撞器enter" + ball.name);
        }
        override public function onCollisionStay(collision:Collision):void{
            trace("碰撞器stay" + ball.name );
        }
        override public function onCollisionExit(collision:Collision):void{
            trace("碰撞器exit" + ball.name);
        }

        override public function onDisable():void{
            trace("脚本已被移除");
        }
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
rigid.collisionGroup = Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
......
//Add a collageable group to the floor.
floorCollicar.canCollideWith = Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
.....

//♪ CloneBall Method
//Give me a name for easy identification.
cloneSphere.name = "克隆球";
//Add a collision group to the cloned ball.
rigid.collisionGroup = Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;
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
rigid.collisionGroup = Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
......
//Add a collageable group to the floor.
floorCollicar.collisionGroup = Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
.....

//♪ CloneBall Method
//Give me a name for easy identification.
cloneSphere.name = "克隆球";
//Add a collision group to the cloned ball.
	rigid.canCollideWith = Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^  Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;

......
```


![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-3-1f571e45.gif)

**If you need to remove a collision group, you need to continue to reverse it.**


```typescript

	rigid.canCollideWith = Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^  Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1 ^ Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
```


![Figure](/zh/2.x/layaair-ts/3d-beginners-triggerandcollidwith-4-30396ab2.gif)
