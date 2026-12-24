---
title: "Scanning Detection of Physical Shape"
description: "LayaAir 2.x tutorial on Scanning Detection of Physical Shape."
slug: "layaair-as3/3d/physics3d/rayshapecast"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

Physical shape scanning detection is to detect collisions by projecting a line segment according to a selected shape in the scene. This test has`shapeCastAll`and`shapeCast`Two interfaces, the former returns all collision objects, and the latter returns the first collision object. This kind of scanning detection is often used in the ray detection of custom shape and the collision of shape trajectory.

The following code comes from an example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_RayShapeCast))


```typescript

//Create a ball collator
var sphereCollider:SphereColliderShape = new SphereColliderShape(0.5);
//Shape detection using a ball collator
if (castAll) {
    //We're going to do a shape test, we're going to test all collisions.
    scene.physicsSimulation.shapeCastAll(sphereCollider, from, to, hitResults);
    for (i = 0, n = hitResults.length; i < n; i++)
        ((hitResults[i].collider.owner as MeshSprite3D).meshRenderer.sharedMaterial as BlinnPhongMaterial).albedoColor = new Vector4(1.0, 0.0, 0.0, 1.0);
} else {
    //We'll test the shapes and test the first impact object.
    if (scene.physicsSimulation.shapeCast(sphereCollider, from, to, hitResult))
        ((hitResult.collider.owner as MeshSprite3D).meshRenderer.sharedMaterial as BlinnPhongMaterial).albedoColor = new Vector4(1.0, 0.0, 0.0, 1.0);
}
```


> The translucent model of the ray placement in this example was created using code, just to facilitate observation and understanding of shape scanning detection.
>

! [] (IMG / 1. PNG) < br > (Figure 1)
