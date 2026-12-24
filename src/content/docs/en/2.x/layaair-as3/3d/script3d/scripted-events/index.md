---
title: "Script events"
description: "LayaAir 2.x tutorial on Script events."
slug: "layaair-as3/3d/script3d/scripted-events"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-26*

Now that we have described how to create a custom script, let's take a look at the specific events of the script. Specific descriptions can be viewed in API（[Address](/docs/en/2.x/api/Script3D.html))

In the previous examples, there are more or less scripts used. Official examples of scripts（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Script&name=ScriptDemo)) In this example, onAwake, onStart, onUpdate, onDisable are taken over. After material loading is completed, a script is added to cube. The removal script operation is performed after 4 seconds.


```typescript

/**
 * Only execute when created, only once, when all nodes and components are created and created
 */
public override function onAwake():void {}

/**
 * Execute scripts after each start, e. g. add to an active object or set scripts for enabled = true
 */
public override function onEnable():void {}

/**
 * Only one execution before the first execution of the update.
 */
public override function onStart():void {}

/**
 * Execute on start trigger
 */
public override function onTriggerEnter(other:PhysicsComponent):void {}

/**
 * Execute on continuous trigger
 */
public override function onTriggerStay(other:PhysicsComponent):void {}

/**
 * Execute on end trigger
 */
public override function onTriggerExit(other:PhysicsComponent):void {}

/**
 * Execute on start of collision
 */
public override function onCollisionEnter(collision:Collision):void {}

/**
 * Execute on continuous collision
 */
public override function onCollisionStay(collision:Collision):void {}

/**
 * Execute on Collision
 */
public override function onCollisionExit(collision:Collision):void {}

/**
 * Execute when mouse click
 */
public override function onMouseDown():void {}

/**
 * Execute while mouse drag
 */
public override function onMouseDrag():void {

}

/**
 * Execute on mouse click
 */
public override function onMouseClick():void {}

/**
 * Execute on mouse popup
 */
public override function onMouseUp():void {}

/**
 * Execute on mouse entry
 */
public override function onMouseEnter():void {}

/**
 * Execute when mouse passes
 */
public override function onMouseOver():void {}

/**
 * Execute when mouse leaves
 */
public override function onMouseOut():void {}

/**
 * Execute on keyboard press
 */
public override function onKeyDown(e:Event):void {}

/**
 * Execute when keyboard produces a character
 */
public override function onKeyPress(e:Event):void {}

/**
 * Execute when the keyboard is lifted
 */
public override function onKeyUp(e:Event):void {}

/**
 * Execute on each frame update
 */
public override function onUpdate():void {}

/**
 * Execute on each frame update, after update
 */
public override function onLateUpdate():void {}

/**
 * Execute before rendering
 */
public override function onPreRender():void {}

/**
 * Execute after rendering
 */
public override function onPostRender():void {}

/**
 * Execute when disabled
 */
public override function onDisable():void {}

/**
 * Conduct on manual call destruction
 */
public override function onDestroy():void {}
```
