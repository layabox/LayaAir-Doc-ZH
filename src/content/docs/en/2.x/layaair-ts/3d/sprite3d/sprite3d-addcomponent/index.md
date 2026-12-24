---
title: "Sprite3D add components or scripts"
description: "LayaAir 2.x tutorial on Sprite3D add components or scripts."
slug: "layaair-ts/3d/sprite3d/sprite3d-addcomponent"
---

##### *version :2.0.1beta   Update:2019-4-13*

**Component**Components are the base classes attached to the content of all 3D objects. When adding components to an object, the object needs to be used`addComponent`Method.

![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-addcomponent-1-fe7aa326.png)<br> (Figure 1)

**Script3D**This is a script in the 3D world. It inherits self-assembly and is a component. This class is defined as an'abstract class', and instances are not allowed. This class provides a series of virtual methods. Detailed use can be viewed in the API（[Address](/docs/en/2.x/api/Script3D.html)In the development of the 3D world, script classes will be used in many places. This component will be explained in detail in later script chapters. In this article, we will simply explain how to add a script to Sprite3D.

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Sprite3D&name=ScriptSample))

> main class:
>


```typescript

class ScriptSample() {
    constructor(){
        //Initialize Engine
        Laya3D.init(0, 0);
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Preload All Resources
        var resource:Array = ["res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh"];
        Laya.loader.create(resource, Laya.Handler.create(this, this.onComplete));    
    }
    
    onComplete(){
        //Document scenes
        var scene = Laya.stage.addChild(new Laya.Scene3D());

        //Load camera
        var camera = scene.addChild(new Laya.Camera(0, 0.1, 100));
        camera.transform.translate(new Laya.Vector3(0, 0.8, 1.5));
        camera.transform.rotate(new Laya.Vector3(-15, 0, 0), true, false);

        //Create Parallel Lights
        var directionLight = scene.addChild(new Laya.DirectionLight());
        directionLight.color = new Laya.Vector3(0.6, 0.6, 0.6);

        //Load the elves.
        var monkey = Laya.Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh");
        //Elves Add Script
        monkey.addComponent(MonkeyScript);
        scene.addChild(monkey);
    }
}


```


> script class: (the script rotates the object that added the script)
>


```typescript


class MonkeyScript extends Laya.Script3D {
    private rotation:Laya.Vector3 = new Laya.Vector3(0, 0.01, 0); 	
	constructor(){
        super();
       
    }
	onAwake() {
		console.log("onAwake");
	}
	
	onStart() {
		console.log("onStart");
	}
	
	onUpdate() {
		(this.owner as Laya.Sprite3D).transform.rotate(this.rotation, false);
	}
	
	onLateUpdate() {
		console.log("onLateUpdate");
	}
}

```


So the script is added, and we can see the effect after running:

![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-addcomponent-2-a37828cd.gif) <br> (Figure 2)
