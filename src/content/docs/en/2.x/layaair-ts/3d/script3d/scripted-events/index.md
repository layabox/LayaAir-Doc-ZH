---
title: "Script events"
description: "LayaAir 2.x tutorial on Script events."
slug: "layaair-ts/3d/script3d/scripted-events"
---

##### *version :2.1.0beta   Update:2019-6-26*

After describing how to create a custom script, let's look at the specific events of the script. Specific descriptions can be viewed in API（[Address](/docs/en/2.x/api/Script3D.html))

There are more or less scripts used in the previous examples with the explanations not given here for adding scripts. Official examples of scripts（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Script&name=ScriptDemo)) In this example, onAwake, onStart, onUpdate, onDisable are taken over. After material loading is completed, a script is added to cube. The removal script operation is performed after 4 seconds.


```typescript

/**
 * Only execute when created, only once, when all nodes and components are created and created
 */
public onAwake():void {}

/**
 * Execute scripts after each start, e. g. add to an active object or set scripts for enabled = true
 */
public onEnable():void {}

/**
 * Only one execution before the first execution of the update.
 */
public onStart():void {}

/**
 * Execute on start trigger
 */
public onTriggerEnter(other:Laya.PhysicsComponent):void {}

/**
 * Execute on continuous trigger
 */
public onTriggerStay(other:Laya.PhysicsComponent):void {}

/**
 * Execute on end trigger
 */
public onTriggerExit(other:Laya.PhysicsComponent):void {}

/**
 * Execute on start of collision
 */
public onCollisionEnter(collision:Laya.Collision):void {}

/**
 * Execute on continuous collision
 */
public  onCollisionStay(collision:Laya.Collision):void {}

/**
 * Execute on Collision
 */
public onCollisionExit(collision:Laya.Collision):void {}

/**
 * Execute when mouse click
 */
public onMouseDown():void {}

/**
 * Execute while mouse drag
 */
public onMouseDrag():void {

}

/**
 * Execute on mouse click
 */
public onMouseClick():void {}

/**
 * Execute on mouse popup
 */
public onMouseUp():void {}

/**
 * Execute on mouse entry
 */
public onMouseEnter():void {}

/**
 * Execute when mouse passes
 */
public onMouseOver():void {}

/**
 * Execute when mouse leaves
 */
public onMouseOut():void {}

/**
 * Execute on keyboard press
 */
public  onKeyDown(e:Laya.Event):void {}

/**
 * Execute when keyboard produces a character
 */
public  onKeyPress(e:Laya.Event):void {}

/**
 * Execute when the keyboard is lifted
 */
public  onKeyUp(e:Laya.Event):void {}

/**
 * Execute on each frame update
 */
public  onUpdate():void {}

/**
 * Execute on each frame update, after update
 */
public  onLateUpdate():void {}

/**
 * Execute before rendering
 */
public  onPreRender():void {}

/**
 * Execute after rendering
 */
public  onPostRender():void {}

/**
 * Execute when disabled
 */
public  onDisable():void {}

/**
 * Conduct on manual call destruction
 */
public  onDestroy():void {}
```
