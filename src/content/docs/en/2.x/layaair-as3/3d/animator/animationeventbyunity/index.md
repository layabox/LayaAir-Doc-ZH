---
title: "Setting Animation Events in Unity"
description: "LayaAir 2.x tutorial on Setting Animation Events in Unity."
slug: "layaair-as3/3d/animator/animationeventbyunity"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*


We can add animated triggers to the Animator in unity. **ShowMsg**As shown in Figure 1.

![](/zh/2.x/layaair-ts/3d-animator-animationeventbyunity-1-950d2063.png)<br> (Figure 1)

This event means that when the animation is played to this location, it will trigger us.**ShowMsg**The name of the event.

Set up the event in Unity, Apply it, and finally export the animation model.

In LayaAir3D, we can create a script to receive this event.

First we create a script 3D script. The script name does not affect the trigger of the event. Here is the random name.


```typescript

import laya.d3.component.Script3D;

class SceneScript extends Script3D {
    //Methods used for performance
	public var showMsgFunc:Function;
	public function SceneScript() {
	
	}
	
	//Animation Event 's animated event function corresponding to unity added, the name corresponds to that
	public function ShowMsg():void {
		trace("ShowMsg");
		showMsgFunc && showMsgFunc();
	}
}
```


After loading the scenario, we add the script we created to cube.


```typescript

//Load scenes
Scene3D.load("res/threeDimen/scene/LayaScene_AnimationEvent/Conventional/layaScene.ls", Handler.create(this, function(scene:Scene3D):void {
    Laya.stage.addChild(scene) as Scene3D;
    //Fetch Cube Objects
    var cube:Sprite3D = scene.getChildByName("Cube");
    //Add Component (Script)
    var _script:SceneScript = cube.addComponent(SceneScript);
    //Label for display
    var _lab:Label = new Label();
    _lab.text = "test";
    _lab.height = 100;
    _lab.width = 100;
    _lab.fontSize = 40;
    _lab.pos(200,200);
    Laya.stage.addChild(_lab);
	//Give value to script enhancement performance method
    _script.showMsgFunc =  function ():void 
    {
        text = "ShowMsg";
        color = "red";
    }.bind(_lab);
    
}));
```


Finally, the effect is shown in Figure 2.

![](/zh/2.x/layaair-ts/3d-animator-animationeventbyunity-2-368ddcef.gif) <br> (Figure 2)
