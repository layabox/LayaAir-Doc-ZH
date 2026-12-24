---
title: "The Use of Camera Animation"
description: "LayaAir 2.x tutorial on The Use of Camera Animation."
slug: "layaair-as3/3d/animator/cameraanimation"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

LayaAir3D plug-in supports camera animation export. It is recommended to edit in Unity before exporting.

The following example we now edit a simple camera animation in Unity, which is just a simple mobile camera. Add the animator component to the camera just like the material animation, and set the animation on it. Use after export.

In this animation, we are just constantly changing the location of the camera. Note that the location of Cube is unchanged.

![](/zh/2.x/layaair-ts/3d-animator-cameraanimation-1-26eaaf06.png)<br> (Figure 1)

After exporting the scenario, you can see the effect by adding it to the scenario.


```typescript

Scene3D.load('LayaScene_scene/Conventional/scene.ls',Handler.create(this,function(scene:Scene3D):void{
    Laya.stage.addChild(scene);
}));
```


![](/zh/2.x/layaair-ts/3d-animator-cameraanimation-2-16e34e06.gif) <br> (Figure 2)
