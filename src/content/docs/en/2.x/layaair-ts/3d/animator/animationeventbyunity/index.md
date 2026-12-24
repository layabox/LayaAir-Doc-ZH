---
title: "Setting Animation Events in Unity"
description: "LayaAir 2.x tutorial on Setting Animation Events in Unity."
slug: "layaair-ts/3d/animator/animationeventbyunity"
---

##### *version :2.1.0beta   Update:2019-6-13*

In Unity's animator, we can add animation trigger events**ShowMsg**As shown in Figure 1.

![](/zh/2.x/layaair-ts/3d-animator-animationeventbyunity-1-950d2063.png)<br> (Figure 1)

This event means that when the animation is played to this location, it will trigger us.**ShowMsg**The name of the event.

Set up the event in Unity, Apply it, and finally export the animation model.

In LayaAir3D, we can create a script to receive this event.

First, we create a script3d script. The name of the script does not affect the trigger of the event. Here is the name you choose casually.


```typescript


export default class SceneScript extends Laya.Script3D {
    //Methods used for performance
    public showMsgFunc;
	constructor(){
		super();
	}
	
	//Animation Event 's animated event function corresponding to unity added, the name corresponds to that
	ShowMsg(){
		console.log("ShowMsg");
		this.showMsgFunc && this.showMsgFunc();
	}
}
```


After loading the scenario, we add the script we created to cube.


```typescript

//Load scenes
Laya.Scene3D.load("res/threeDimen/scene/LayaScene_AnimationEvent/Conventional/layaScene.ls", Laya.Handler.create(this, function(scene) {
    Laya.stage.addChild(scene);
    //Fetch Cube Objects
    var cube = scene.getChildByName("Cube") as Laya.Sprite3D;
    //Add Component (Script)
    var _script = cube.addComponent(SceneScript) as SceneScript;
    //Label for display
    var _lab = new Laya.Label();
    _lab.text = "test";
    _lab.height = 100;
    _lab.width = 100;
    _lab.fontSize = 40;
    _lab.pos(200,200);
    Laya.stage.addChild(_lab);
	//Give value to script enhancement performance method
    _script.showMsgFunc = function () 
    {
        this.text = "ShowMsg";
        this.color = "red";
    }.bind(_lab);
    
}));
```


Finally, take a look at the effect, as shown in Figure 2.

![](/zh/2.x/layaair-ts/3d-animator-animationeventbyunity-2-368ddcef.gif) <br> (Figure 2)
