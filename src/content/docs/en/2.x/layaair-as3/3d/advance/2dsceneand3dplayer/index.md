---
title: "Game Development Using 3D Characters Mixed with 2D Maps"
description: "LayaAir 2.x tutorial on Game Development Using 3D Characters Mixed with 2D Maps."
slug: "layaair-as3/3d/advance/2dsceneand3dplayer"
draft: true
---

##### *version :2.2.0bate4   Update:2019-9-11*

Supported in LayaAir3D for the conversion of screen coordinates to world coordinates under a ortho-project camera.

It needs to be used. **Camera** It's... `convertScreenCoordToOrthographicCoord` Interface.

**Note:**The interface needs to correspond to the value of the render pixels. **Physical Resolution Mode** , and use scalable fit-out models) may scalding, so developers need to pay attention to a uniform reference system when transmitting values, so that the fit-out mode can be viewed in detail. ] [Detailed scale mode for screen fit](https://ldc2.layabox.com/doc/?nav=zh-as-1-8-3)。

![](/zh/2.x/layaair-ts/3d-advance-pathfind-2-d3c7af54.png)<br>(Figure 1)

The following code adds a click event based on the official example, by which the monkey can be added to the corresponding position.[Deco Address](https://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Advance&name=Scene2DPlayer3D)）。

> Place the monkey.

```typescript
//Listen to a click event
Laya.stage.once(Event.MOUSE_DOWN,this,function ():void 
{
    scene.addChild(layaMonkey);
    _layaMonkey = layaMonkey;
    //Set Scale
    var tmpLocalScale:Vector3 = layaMonkey.transform.localScale;
    tmpLocalScale.setValue(0.3, 0.3, 0.3);
    layaMonkey.transform.localScale = tmpLocalScale;
    /*Add Part*/
    _pos.x = Laya.stage.mouseX;
    _pos.y = Laya.stage.mouseY;
    
    //Convert the 2D screen coordinate system to the coordinates system under 3D ortho-project
    camera.convertScreenCoordToOrthographicCoord(_pos, _translate);
    layaMonkey.transform.position = _translate;
    //Set Selection
    var tmpRotationEuler:Vector3 = layaMonkey.transform.rotationEuler;
    tmpRotationEuler.setValue(-30, 0, 0);
    layaMonkey.transform.rotationEuler = tmpRotationEuler;
});
```

![](/zh/2.x/layaair-ts/3d-advance-pathfind-3-77664b6e.gif)<br>

(Figure 2)
