---
title: "How to Detect 3D Elves with Mouse"
description: "LayaAir 2.x tutorial on How to Detect 3D Elves with Mouse."
slug: "layaair-as3/3d/mouse-interaction/mouse-detection"
draft: true
---

##### *version :2.1.1   Update:2019-8-2*

In LayaAir3D, a physical collider must be added to an object to detect it with a mouse. Here's where it's going to be used in the ___________**physical system**As mentioned in the passage**Radiographic testing**and**Collider**Two knowledge points.

The following code is from the official example（[Deco Address](https://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=MouseInteraction&name=MouseInteraction)):

In the main class, we added four monkeys to the scene, named the monkeys separately, adjusted the position and zoom, and added`PhysicsCollider`Physical Collider and grid collision box.

![](/zh/2.x/layaair-ts/3d-mouse-interaction-mouse-detection-1-8b594b7d.png)<br> (Figure 1)


```typescript

{
    //Add mouse event listening to the stage
    Laya.stage.on(Event.MOUSE_DOWN,this, onMouseDown);
}
//Click to trigger event
private function onMouseDown():void {
    //The point where the record hits the stage.
    point.x = MouseManager.instance.mouseX;
   	point.y = MouseManager.instance.mouseY;
    //Generate rays.
    _camera.viewportPointToRay(point,_ray);
    //Get the object of a ray collision.
    _scene.physicsSimulation.rayCast(_ray,_outHitResult);
    //If you crash into an object,
    if (_outHitResult.succeeded)
    {
        //Remove colliding objects
        text.text = "碰撞到了" + _outHitResult.collider.owner.name ;
        trace("碰撞到物体！！")
    }

}
```


![](/zh/2.x/layaair-ts/3d-mouse-interaction-mouse-detection-2-5cad8d92.gif) <br> (Figure 2)
