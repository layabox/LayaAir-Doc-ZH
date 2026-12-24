---
title: "Physical Collider"
description: "LayaAir 2.x tutorial on Physical Collider."
slug: "layaair-ts/3d/physics3d/physicscollider"
---

##### *version :2.1.1   Update:2019-7-19*

In LayaAir3D**Physics Collider**A physical collider is a static collider. It always stays in one place and never moves around. Rigid bodies collide with it, but they don't move it.

When Unity exports, if only`Collider`There's no rigid body. After derivation, there's a rigid body.`PhysicsCollider`Component. This component is often used to make stationary objects in the scene, or is often set as triggers.

#### (1) Using code to create physical Colliders

In this brief introduction, use code to add physical collider. The following code simply creates a plane. As shown in Figure 1.


```typescript

//Plane
var plane = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createPlane(10, 10, 10, 10))) as Laya.MeshSprite3D;
//New Material
var planeMat:Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();

Laya.Texture2D.load("res/threeDimen/Physics/grass.png", Laya.Handler.create(this, function(tex:Laya.Texture2D) {
    	planeMat.albedoTexture = tex;
}));
//Set texture flatten and offset
planeMat.tilingOffset = new Laya.Vector4(10, 10, 0, 0);
//Set Material
plane.meshRenderer.material = planeMat;

//Planted physical impactor component
var planeStaticCollider:Laya.PhysicsCollider = plane.addComponent(Laya.PhysicsCollider);
//Create a box shape collator
var planeShape:Laya.BoxColliderShape = new Laya.BoxColliderShape(10, 0, 10);
//Physical Collision Body Settings Shape
planeStaticCollider.colliderShape = planeShape;
//Physical Collision Set Fuse
planeStaticCollider.friction = 2;
//Physical collisions to set the force of the force.
planeStaticCollider.restitution = 0.3;
```


![](/zh/2.x/layaair-ts/3d-physics3d-physicscollider-1-0d08ea8f.png)<br> (Figure 1)

#### (2) Obtaining the physical collider on the derived model

After exporting, you may need to adjust some properties of the physical collider. At this point, physical colliders need to be obtained from the derived model.


```typescript

//Load Model
Laya.Sprite3D.load("Conventional/shoot.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D){
    var cube = sp.getChildAt(0) as Laya.MeshSprite3D;
    //Get a physical collator
    var cubeCollider:Laya.PhysicsCollider = cube.getComponent(Laya.PhysicsCollider);
}));
```
