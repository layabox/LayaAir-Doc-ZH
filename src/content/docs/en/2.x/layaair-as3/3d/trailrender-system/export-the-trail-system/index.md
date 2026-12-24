---
title: "Exporting Tail System in Unity"
description: "LayaAir 2.x tutorial on Exporting Tail System in Unity."
slug: "layaair-as3/3d/trailrender-system/export-the-trail-system"
draft: true
---

##### *version :2.1.1beta   Update:2019-8-2*

The LayaAir3D plug-in is supported**Trail Renderer**Component export.

Let's first add a Sphere to Unity3D`Trail Renderer`And a simple tailing effect was made. The effect is shown in Figure 1.

![](/zh/2.x/layaair-ts/3d-trailrender-system-export-the-trail-system-1-85285fe3.png)<br> (Figure 1)

After editing, we choose to export the preset.

**Tip**The material used for tailing can only be`LayaAir3D/Trail Shader`If other Shaders are used, they are automatically converted to the Trail Shader when they are exported. Automatic conversion will lead to a large deviation between the actual effect and the design effect, so we should pay attention to this point in the design.

![](/zh/2.x/layaair-ts/3d-trailrender-system-export-the-trail-system-2-dd5b3b5b.png)<br> (Figure 2)

**Be careful:**An object with a trailer will be a trailer wizard after it is exported, and it will not carry a model, as there will be no Sphere after it is exported here. So you need to add it to the object after exporting.

Here we use the IDE's 3D sample project and simply modify the GameUI class code.


```typescript

//It's the original example code. It removes the spin camera from the example code.
//Loading drag tail
Sprite3D.load('LayaScene_tst/Conventional/Sphere.lh',Handler.create(this,function(sp:Sprite3D):void{
    //Add loadable tails to the example box
    box.addChild(sp);
    //We move boxes and cameras for effect.
    Laya.timer.frameLoop(1,this,function():void{
        //Use speed to show movement
        box.transform.translate(new Vector3(0,0.05,0),false);
        camera.transform.translate(new Vector3(0,04,0),false);
    });
}));
```


![](/zh/2.x/layaair-ts/3d-trailrender-system-export-the-trail-system-3-2a0fef82.gif) < br > (fig. 3)
