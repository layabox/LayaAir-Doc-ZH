---
title: "The Use of Multi-touch"
description: "LayaAir 2.x tutorial on The Use of Multi-touch."
slug: "layaair-as3/3d/mouse-interaction/multitouch"
draft: true
---

##### *version :2.1.1   Update:2019-8-2*

It also supports multi-touch in LayaAir3D, and is even more convenient to use than in 2D. Multi-touch in 2D is based on`Event`Incident`touches:Array`[read-only] touchpoint list attribute, which is troublesome to operate. But what's used in 3D is scene scenes.`input:Input3D`3D input attributes can be obtained anywhere, and it is very convenient to use.

>**Matters needing attention:**In the case of multi-point touch, only one ray will be emitted for detection, which is the center point of multiple touch points. If more than one ray is needed for detection, the developer has to deal with it himself.

**Input3D Details**

> attribute

![](/zh/2.x/layaair-ts/3d-mouse-interaction-multitouch-1-fc231618.png)<br> (Figure 1)

> method

! [] (IMG / 2. PNG) < br > (Figure 2)

**Touch attribute**

![](/zh/2.x/layaair-ts/3d-mouse-interaction-multitouch-3-97fb3d47.png) < br > (fig. 3)

The following sample code is excerpted from the official example（[Deco Address](https://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=MouseInteraction&name=MultiTouch))

A script was added to the monkey in the main class. At the same time, add another easy to display output on the stage.`Text`Text.

Script class:


```typescript

//Rewrite the arcupdate method in the script
override public function onUpdate():void {
    var touchCount:int = _scene.input.touchCount();
    if (1 === touchCount){
        //TouchCount = 1
        if (isTwoTouch){
            return;
        }
        _text.text = "触控点为1";
        //Get the current touch point, number 1
        var touch:Touch = _scene.input.getTouch(0);
        //Whether or not it was a new touch, no movement.
        if (first){
            //Get the touch point position
            lastPosition.x = touch.position.x;
            lastPosition.y = touch.position.y;
            first = false;
        }
        else{
            //Move Touchpoint
            var deltaY:int = touch.position.y - lastPosition.y;
            var deltaX:int = touch.position.x - lastPosition.x;
            lastPosition.x = touch.position.x;
            lastPosition.y = touch.position.y;
            //Rotate by moving distance
            (owner as Sprite3D).transform.rotate(new Vector3(1 * deltaY /2, 1 * deltaX / 2, 0), true, false);
        }
    }
    else if (2 === touchCount){
        _text.text = "触控点为2";
        isTwoTouch = true;
        //Get two touch points
        var touch:Touch = _scene.input.getTouch(0);
        var touch2:Touch = _scene.input.getTouch(1);
        //Whether or not it was a new touch, no movement.
        if (first){
            //Get the touch point position
            disVector1.x = touch.position.x - touch2.position.x;
            disVector1.y = touch.position.y - touch2.position.y;
            distance = Vector2.scalarLength(disVector1);
            first = false;
        }
        else{
            disVector2.x = touch.position.x - touch2.position.x;
            disVector2.y = touch.position.y - touch2.position.y;
            var distance2:Number = Vector2.scalarLength(disVector2);
            //Scales according to moving distance
            _camera.transform.translate(new Vector3(0, 0, -0.01 * (distance2 - distance)));
            distance = distance2;
        }	
    }
    else if (0 === touchCount){
        _text.text = "触控点归零";
        first = true;
        lastPosition.x = 0;
        lastPosition.y = 0;
        first = true;
        isTwoTouch = false;
    }
}
```


![](/zh/2.x/layaair-ts/3d-mouse-interaction-multitouch-4-6b782745.gif) < br > (fig. 4)
