---
title: "Transform Transform in LayaAir3D"
description: "LayaAir 2.x tutorial on Transform Transform in LayaAir3D."
slug: "layaair-ts/3d/graphics-based/transform"
---

In the example code, transform is a transformation object.（[Transform3D](/docs/en/2.x/api/Transform3D.html)API), which is very important in the 3D world, is used for all the changes of display objects.

Two transformations, translation and rotate, have been used in the sample code, and the values of x, y and Z are represented by three-dimensional vectors. Both methods can set whether to move or rotate in local space in the parameters.


```typescript

	//Move the camera.
	camera.transform.translate(new Laya.Vector3(0, 3, 3));
	//Rotation camera.
	camera.transform.rotate(new Laya.Vector3(-30, 0, 0), true, false);
```


With regard to rotation, two kinds of rotation interfaces are provided in Transform 3D. One is angular/radian rotation.`rotate`The other is Euler rotation.`localRotationEuler:Vector3`。

![](/zh/2.x/layaair-ts/3d-graphics-based-transform-1-0eb119cf.png)<br> (Figure 1)

Official examples are excerpted for the convenience of observation.（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Sprite3D&name=TransformDemo)) Code, first we**Clone**Two monkeys (the knowledge points of cloning will be explained in detail in the chapter of Sprite3D) to see the effect, and to observe the location of our two monkeys after cloning.


```typescript

//Clonesprite3d
var layaMonkey_clone1:Laya.Sprite3D = Laya.Sprite3D.instantiate(staticLayaMonkey, _scene, false, new Laya.Vector3(0.0, 0, 0.5));
var layaMonkey_clone2:Laya.Sprite3D = Laya.Sprite3D.instantiate(staticLayaMonkey, _scene, false, new Laya.Vector3(0.0, 0, 0.5));
var layaMonkey_clone3:Laya.Sprite3D = Laya.Sprite3D.instantiate(staticLayaMonkey, _scene, false, new Laya.Vector3(0.0, 0, 0.5));
//Move
layaMonkey_clone1.transform.translate(new Laya.Vector3(1.5, 0, 0.0));
layaMonkey_clone2.transform.translate(new Laya.Vector3( -1.5, 0, 0.0));
layaMonkey_clone3.transform.translate(new Laya.Vector3( 2.5, 0, 0.0));
```


![](/zh/2.x/layaair-ts/3d-graphics-based-transform-2-00e4e120.png)<br> (Figure 2)

Then we test our rotation sum.**zoom**Transformation. We rotated clone 1 60 degrees on the Y axis, and clone 3 set its zoom value to (0.1, 0.1, 0.1). Look at the effect again. This zoom uses local zoom. The world zoom has the same origin as the local zoom. The reference coordinate system of zoom is different, and the multiple of the world zoom is based on the whole situation.


```typescript

//Rotation
layaMonkey_clone1.transform.rotate(new Laya.Vector3(0, 60, 0), false, false);
//Scale
var scale:Laya.Vector3 = new Laya.Vector3(0.1, 0.1, 0.1);
layaMonkey_clone3.transform.localScale = scale;
```


![](/zh/2.x/layaair-ts/3d-graphics-based-transform-3-ee57f799.png) < br > (fig. 3)

In addition to the 3 transformations described above, there are some other commonly used attributes and methods in transformation:

> method

`lookAt(target:Vector3, up:Vector3, isLocal:Boolean = false):void`Observe the target position.

> attribute

`localPosition:Vector3`Local position.

`localScale:Vector3`Zoom.

`localMatrix:Matrix4x4`Local matrix.

`position:Vector3`World position.

`localRotation:Quaternion`Local rotation.

`scale:Vector3`World zoom.

`worldMatrix:Matrix4x4`World matrix

`rotation:Quaternion` The world spins.

`right:Vector3`[read-only] Gets to the right.

`forward:Vector3`[read-only] Gets the forward direction.


#### Son-father relationship in 3D world

In the 3D world, the parent node transforms and its children follow the response transformation. However, the transformation of child nodes does not affect the parent object.
