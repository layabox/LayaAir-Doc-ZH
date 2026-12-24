---
title: "Mouse script"
description: "LayaAir 2.x tutorial on Mouse script."
slug: "layaair-ts/3d/mouse-interaction/touchscript"
---

##### *version :2.1.1   Update:2019-8-2*

In LayaAir 2.0, for the convenience of developers, the mouse script, mouse events in Script3D, is provided. If you want to use a mouse script, you still need a physical collider on the script owner.

**Tips**Mouse scripts rely on ray detection, but do not need the opener to create the ray manually.

**Mouse script content:**

> Method

`onMouseClick():void`Mouse click execution

`onMouseDown():void`On mouse down

`onMouseDrag():void`Mouse dragging execution

`onMouseEnter():void`Mouse Entry Execution

`onMouseOut():void`Execute when the mouse leaves

`onMouseOver():void`Mouse Passing Time Execution

`onMouseUp():void`Execution when the mouse pops up

The above methods are all virtual methods, which can be overridden when used.

Based on the above example, we created a mouse script and added scripts to all four monkeys.

>**Script class**:


```typescript

export default class MouseScript extends Laya.Script3D{
    	private meshsp:Laya.MeshSprite3D;
		constructor(){super();}
        /**
		* Overwrite 3D object components when activated, all nodes and components have been created and this method is implemented only once
		*/
        onAwake(){
			this.meshsp = this.owner as Laya.MeshSprite3D();
        }
		//The object must have a collision component (Collider)
		//When the mouse clicks
		onMouseDown(e){
			//("Click to my box", owner.name);
			//Destroy myself from the parent container.
			this.owner.removeSelf();
		}
	}
```


>**Main class**:


```typescript

//Add scripts to the four monkeys.
this.staticLayaMonkey.addComponent(MouseScript);
this.layaMonkey_clone1.addComponent(MouseScript);
this.layaMonkey_clone2.addComponent(MouseScript);
this.layaMonkey_clone3.addComponent(MouseScript);
```


The effect of the mouse script is shown in Figure 1.

![](/zh/2.x/layaair-ts/3d-mouse-interaction-touchscript-1-e7db352e.gif) <br> (Fig. 1)
