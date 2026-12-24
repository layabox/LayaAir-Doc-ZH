---
title: "Physical Radiation Detection"
description: "LayaAir 2.x tutorial on Physical Radiation Detection."
slug: "layaair-as3/3d/physics3d/raycast"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

Ahead**Graphic System Concept**We have talked about the mathematical tool of ray, which is used in the following passage: X-ray, X-ray, X-ray, X-ray, X-ray, X-ray, X-ray, X-ray, X-ray and X-ray.**Video camera**This article describes how to create a ray from the camera. Here we will explain the use of ray in detail.

The core of ray detection in LayaAir3D is using Scene3D scene attributes.**Physics Simulation Physical Simulator**。 Details can be viewed[Api Address](/docs/en/2.x/api/PhysicsSimulation.html)。 There are four interfaces for X-ray detection, which can be divided into two categories.`raycastFromTo`,`raycastAllFromTo`One type,`rayCast`,`rayCastAll`One category. Let's turn the first two into class A and the second into class B. let's look at the API of these two methods:

![](/zh/2.x/layaair-ts/3d-physics3d-raycast-1-47e31312.png)<br> (Figure 1)

![](/zh/2.x/layaair-ts/3d-physics3d-raycast-2-9c254de2.png)<br> (Figure 2)

Class A uses one or two points as parameters. Class B uses the created rays, but needs to set the length of the rays. While taking`All`The method is to detect all objects, that is, whether they penetrate the object. The method`out:Vector.<hitresult>`- collision result [array elements will be recycled].</hitresult>

Let's show a`raycastFromTo`,`raycastAllFromTo`Using this code, the code is derived from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_RayShapeCast));


```typescript

var hitResult:HitResult = new HitResult();
var hitResults:Vector.<HitResult> = new Vector.<HitResult>();
//♪ Is it coming through ♪
if (castAll) {
    //I'm going to do a radiometric survey, and I'm going to test all collisions.
    scene.physicsSimulation.raycastAllFromTo(from, to, hitResults);
    //The results of the radiation tests.
    for (i = 0, n = hitResults.length; i < n; i++)
        //Sets the object that hits the ray to red.
        ((hitResults[i].collider.owner as MeshSprite3D).meshRenderer.sharedMaterial as BlinnPhongMaterial).albedoColor = new Vector4(1.0, 0.0, 0.0, 1.0);
} else {
    //I'm going to test the first impact object.
    scene.physicsSimulation.raycastFromTo(from, to, hitResult);
    //Set the detected object to red.
    ((hitResult.collider.owner as MeshSprite3D).meshRenderer.sharedMaterial as BlinnPhongMaterial).albedoColor = new Vector4(1.0, 0.0, 0.0, 1.0);
}
```


![](/zh/2.x/layaair-ts/3d-physics3d-raycast-3-7cf34878.png)<br> (fig. 3) Non-penetrating rays

![](/zh/2.x/layaair-ts/3d-physics3d-raycast-4-7fd4ea34.png)<br> (fig. 4) Penetrating rays

Class B`rayCast`,`rayCastAll`Method is used. This code is from the official example. ([Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=CameraRay))

According to a point in the screen space (the point pressed by the mouse), the example forms a ray from the near cutting surface to the far cutting surface for ray detection. The effect is as follows (Fig. 5)


```typescript

point.x = MouseManager.instance.mouseX;
point.y = MouseManager.instance.mouseY;
//Generate rays.
_camera.viewportPointToRay(point,_ray);
//Get the object of a ray collision.
_scene.physicsSimulation.rayCast(_ray,outs);
//If you crash into an object,
if (outs.length != 0) {
    for (var i:int = 0; i < outs.length; i++){
        //Add a cube to the position of a ray impact
        addBoxXYZ(outs[i].point.x, outs[i].point.y, outs[i].point.z );
    }		
}

//Add a box to the incoming x, y,z position
public function addBoxXYZ(x:int, y:int, z:int ):void {/**Content omitted**/}
```


![](/zh/2.x/layaair-ts/3d-physics3d-raycast-5-ff13e46f.gif) <br> (Fig. 5)
