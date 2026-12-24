---
title: "Physical Radiation Detection"
description: "LayaAir 2.x tutorial on Physical Radiation Detection."
slug: "layaair-ts/3d/physics3d/raycast"
---

##### *version :2.1.1   Update:2019-7-19*

Ahead**Graphic System Concept**We have talked about the mathematical tool of ray, which is used in the following passage: X-ray, X-ray, X-ray, X-ray, X-ray, X-ray, X-ray, X-ray, X-ray and X-ray.**Video camera**This article talks about how to create a ray from a camera. Here we will explain the use of the ray in detail.

The core of ray detection in LayaAir3D is using Scene3D scene attributes.**Physics Simulation Physical Simulator**。 Details can be viewed[Api Address](/docs/en/2.x/api/PhysicsSimulation.html)。 There are four interfaces for X-ray detection, which can be divided into two categories.`raycastFromTo`,`raycastAllFromTo`One type,`rayCast`,`rayCastAll`One category. Let's turn the first two into Class A and the second into Class B. Let's look at the API of these two methods:

![](/zh/2.x/layaair-ts/3d-physics3d-raycast-1-47e31312.png)<br> (Figure 1)

![](/zh/2.x/layaair-ts/3d-physics3d-raycast-2-9c254de2.png)<br> (Figure 2)

Class A uses one or two points as parameters. Class B uses the created rays, but needs to set the length of the rays. While taking`All`The method is to detect all objects, that is, whether they penetrate the object. The method`out:Vector.<hitresult>`Collision results [array elements are recycled].</hitresult>

Let's show class A first.`raycastFromTo`,`raycastAllFromTo`Using this code, the code is derived from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_RayShapeCast));


```typescript

var hitResult:Laya.HitResult = new Laya.HitResult();
var hitResults = [];
//♪ Is it coming through ♪
if (this.castAll) {
    //I'm going to do a radiometric survey, and I'm going to test all collisions.
    this.scene.physicsSimulation.raycastAllFromTo(this.from, this.to, this.hitResults);
    //The results of the radiation tests.
    for (i = 0, n = this.hitResults.length; i < n; i++)
        //Sets the object that hits the ray to red.
        ((this.hitResults[i].collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
} else {
    //I'm going to test the first impact object.
    this.scene.physicsSimulation.raycastFromTo(this.from, this.to, this.hitResult);
    //Set the detected object to red.
    ((this.hitResult.collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
}
```


![](/zh/2.x/layaair-ts/3d-physics3d-raycast-3-7cf34878.png)<br> (fig. 3) Non-penetrating rays

![](/zh/2.x/layaair-ts/3d-physics3d-raycast-4-7fd4ea34.png)<br> (fig. 4) Penetrating rays

Class B`rayCast`,`rayCastAll`Method is used. This code is from the official example. ([Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=CameraRay))

An example is based on a point in screen space (a point pressed by the mouse) to form a ray from a near cutting surface to a far cutting surface for ray detection. The effect is as follows (Fig. 5)


```typescript

this.point.x = MouseManager.instance.mouseX;
this.point.y = MouseManager.instance.mouseY;
//Generate rays.
this._camera.viewportPointToRay(this.point,this._ray);
//Get the object of a ray collision.
this._scene.physicsSimulation.rayCast(this._ray,this.outs);
//If you crash into an object,
if (this.outs.length != 0) {
    for (var i = 0; i < this.outs.length; i++){
        //Add a cube to the position of a ray impact
        this.addBoxXYZ(this.outs[i].point.x, this.outs[i].point.y, this.outs[i].point.z );
    }		
}

//Add a box to the incoming x, y,z position
public addBoxXYZ(x, y, z ) {/**Content omitted**/}
```


![](/zh/2.x/layaair-ts/3d-physics3d-raycast-5-ff13e46f.gif) <br> (Fig. 5)
