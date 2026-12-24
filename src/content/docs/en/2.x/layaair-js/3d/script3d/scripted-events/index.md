---
title: "Script events"
description: "LayaAir 2.x tutorial on Script events."
slug: "layaair-js/3d/script3d/scripted-events"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-26*

After describing how to create a custom script, let's look at the specific events of the script. Specific descriptions can be viewed in API（[Address](/docs/en/2.x/api/Script3D.html))

There are more or less scripts used in the previous examples with the explanations not given here for adding scripts. Official examples of scripts（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Script&name=ScriptDemo)) In this example, the`onAwake`,`onStart`,`onUpdate`,`onDisable`Take over. After material loading is completed, a script is added to cube. The removal script operation is performed after 4 seconds.


```typescript

/**
 * Only execute when created, only once, when all nodes and components are created and created
 */
 onAwake() {}

/**
 * Execute scripts after each start, e. g. add to an active object or set scripts for enabled = true
 */
 onEnable() {}

/**
 * Only one execution before the first execution of the update.
 */
 onStart() {}

/**
 * Execute on start trigger
 */
 onTriggerEnter(other) {}

/**
 * Execute on continuous trigger
 */
 onTriggerStay(other) {}

/**
 * Execute on end trigger
 */
 onTriggerExit(other) {}

/**
 * Execute on start of collision
 */
 onCollisionEnter(collision) {}

/**
 * Execute on continuous collision
 */
 onCollisionStay(collision) {}

/**
 * Execute on Collision
 */
 onCollisionExit(collision) {}

/**
 * Execute when mouse click
 */
 onMouseDown() {}

/**
 * Execute while mouse drag
 */
 onMouseDrag() {

}

/**
 * Execute on mouse click
 */
 onMouseClick() {}

/**
 * Execute on mouse popup
 */
 onMouseUp() {}

/**
 * Execute on mouse entry
 */
 onMouseEnter() {}

/**
 * Execute when mouse passes
 */
 onMouseOver() {}

/**
 * Execute when mouse leaves
 */
 onMouseOut() {}

/**
 * Execute on keyboard press
 */
 onKeyDown(e) {}

/**
 * Execute when keyboard produces a character
 */
 onKeyPress(e) {}

/**
 * Execute when the keyboard is lifted
 */
 onKeyUp(e) {}

/**
 * Execute on each frame update
 */
 onUpdate() {}

/**
 * Execute on each frame update, after update
 */
 onLateUpdate() {}

/**
 * Execute before rendering
 */
 onPreRender() {}

/**
 * Execute after rendering
 */
 onPostRender() {}

/**
 * Execute when disabled
 */
 onDisable() {}

/**
 * Conduct on manual call destruction
 */
 onDestroy() {}
```
