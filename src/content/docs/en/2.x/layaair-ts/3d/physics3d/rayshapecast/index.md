---
title: "Scanning Detection of Physical Shape"
description: "LayaAir 2.x tutorial on Scanning Detection of Physical Shape."
slug: "layaair-ts/3d/physics3d/rayshapecast"
---

##### *version :2.1.1   Update:2019-7-19*

Physical shape scanning detection is to detect collisions by projecting a line segment according to a selected shape in the scene. This test has`shapeCastAll`and`shapeCast`Two interfaces, the former returns all the objects collided, and the latter returns the first object collided. This scanning detection is often used for self-defined shape ray detection, shape trajectory collision.

The following code comes from an example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_RayShapeCast))


```typescript

//Create a ball collator
var sphereCollider:Laya.SphereColliderShape = new Laya.SphereColliderShape(0.5);
//Shape detection using a ball collator
if (this.castAll) {
    //We're going to do a shape test, we're going to test all collisions.
    this.scene.physicsSimulation.shapeCastAll(sphereCollider, this.from, this.to, this.hitResults);
    for (i = 0, n = this.hitResults.length; i < n; i++)
        ((this.hitResults[i].collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
} else {
    //We'll test the shapes and test the first impact object.
    if (this.scene.physicsSimulation.shapeCast(sphereCollider, this.from, this.to, this.hitResult))
        ((this.hitResult.collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
}
```


> The model of the ray placement in this example was created using code, just to facilitate observation and understanding of shape scanning detection.
>

![](/zh/2.x/layaair-ts/3d-physics3d-rayshapecast-1-d0d20d37.png)<br> (Figure 1)
