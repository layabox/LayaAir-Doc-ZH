---
title: "Physical collision script and trigger script"
description: "LayaAir 2.x tutorial on Physical collision script and trigger script."
slug: "layaair-ts/3d/physics3d/triggercollisionscript"
---

##### *version :2.1.1   Update:2019-8-2*

Events emitted by triggers allow developers to listen to scripts (script3D) added to trigger objects. The method of monitoring is shown in Figure 1.

![](/zh/2.x/layaair-ts/3d-physics3d-triggercollisionscript-1-9432e69a.png)<br> (Figure 1)

Colliders also dispatch events. The monitoring method is shown in Figure 2 below.

![](/zh/2.x/layaair-ts/3d-physics3d-triggercollisionscript-2-6be41f56.png)<br> (Figure 2)

Now let's look at how to use these interfaces. This code excerpt is from the official example. More details can be seen:（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_TriggerAndCollisionEvent))


```typescript

/**
 * Trigger when other collator enters the object collator (when the bullet enters the object)
 * Here, when the trigger enters, change the color of the first example material of the script's owner (the node) to green.
 * Note: If the relative speed of movement is too fast, it may be directly crossed
 */
public onTriggerEnter(other:Laya.PhysicsComponent):void {
	((this.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as BlinnPhongMaterial).albedoColor = new Laya.Vector4(0.0, 1.0, 0.0, 1.0);
}

/**
 * When other colliders enter the object collator, trigger them frame by frame (when the bullet is inside the object)
 * Note: If the relative speed of movement is too fast, it may be directly crossed
 */	
public onTriggerStay(other:Laya.PhysicsComponent):void {}

/**
 * When other collator exits the object collator, triggers from frame to frame (when the bullet comes out of the object)
 * Here, when the trigger exits, replaces the color of the first example material from the script's owner (the node) with the color of the white.
 * Note: If the relative speed of movement is too fast, it may be directly crossed
 */	
public onTriggerExit(other:Laya.PhysicsComponent):void {
	((this.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 1.0, 1.0, 1.0);
}

/**
 *Collisioner event corresponds to trigger event
 * When the collator enters, change the color of the first example material of the script's owner to black.
 */
public onCollisionEnter(collision:Laya.Collision):void {
	if (collision.other.owner === this.kinematicSprite)
		((this.owner as MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(0.0, 0.0, 0.0, 1.0);
}
	
public onCollisionStay(collision:Laya.Collision):void {}
	
public onCollisionExit(collision:Laya.Collision):void {}

```


The operation effect is shown in Figure 3.

![](/zh/2.x/layaair-ts/3d-physics3d-triggercollisionscript-3-6341b173.png) < br > (fig. 3)



#### Touch Information and Trigger Information Rules

For collision rules, you can see the table below.

Trigger information refers to:`onTriggerStay`,`onTriggerStay`,`onTriggerExit`Three functions.

Collision information refers to:`onCollisionEnter`,`onCollisionStay`,`onCollisionExit`Three functions.

>*Collision detection and collision information after collision*

|| Physics Collider | RigidBody | Kinematic RigidBody | Physics Collider Trigger | RigidBody Trigger | Kinematic RigidBody Trigger|
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Physics Collider | | Y|||||
| RigidBody | Y | Y | Y | Y||||
| Kinematic RigidBody | | Y|||||
| Physics Collider Trigger|||||||
| Rigid Body Trigger|||||||
| Kinematic Rigid Body Trigger|||||||

>*There is trigger information after collision*

|| Physics Collider | RigidBody | Kinematic RigidBody | Physics Collider Trigger | RigidBody Trigger | Kinematic RigidBody Trigger|
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Physics Collider | | | | | | | | | Y | Y|
| RigidBody | | | | | | Y | Y | Y | Y|
| Kinematic RigidBody | | | | | | Y | Y | Y | Y|
| Physics Collider Trigger | | Y | Y | Y | | Y | Y | Y|
| RigidBody Trigger | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y|
| Kinematic RigidBody Trigger | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y|
