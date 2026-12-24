---
title: "Moving rigid body"
description: "LayaAir 2.x tutorial on Moving rigid body."
slug: "layaair-as3/3d/physics3d/kinematic-rigidbody"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

The kinematic rigid body is**IsKinematic**Option enabled rigid body. Kinematic rigid bodies are not affected by force, gravity or collision. They can still interact with other non-kinematic rigid bodies by setting the positions of transformations or animations and rotating explicit drivers.

You can check the is Kinematic option or code modification when exporting`rigidBody.isKinematic = true`Property to set the kinematic rigid body.

![](/zh/2.x/layaair-ts/3d-physics3d-kinematic-rigidbody-1-5648928a.png)<br> (Figure 1)

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_Kinematic)):


```typescript

.....
//Create a rigid collator
var rigidBody:Rigidbody3D = sphere.addComponent(Rigidbody3D);
//Sets the rigidity to Kinematic, moving objects only through the transform properties
rigidBody.isKinematic = true;
......

//Add a loop event to the scene
private function onKeyDown():void {
    KeyBoardManager.hasKeyDown(87) && kinematicSphere.transform.translate(new Vector3(0, 0, -0.2));//W
    KeyBoardManager.hasKeyDown(83) && kinematicSphere.transform.translate(new Vector3(0, 0, 0.2));//S
    KeyBoardManager.hasKeyDown(65) && kinematicSphere.transform.translate(new Vector3(-0.2, 0, 0));//A
    KeyBoardManager.hasKeyDown(68) && kinematicSphere.transform.translate(new Vector3(0.2, 0, 0));//D
    KeyBoardManager.hasKeyDown(81) && kinematicSphere.transform.translate(new Vector3(0, 0.2, 0));//Q
    KeyBoardManager.hasKeyDown(69) && kinematicSphere.transform.translate(new Vector3(0, -0.2, 0));//E
}
```


! [] (IMG / 2. GIF) < br > (Figure 2)
