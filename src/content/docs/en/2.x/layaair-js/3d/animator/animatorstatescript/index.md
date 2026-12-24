---
title: "Animation status script"
description: "LayaAir 2.x tutorial on Animation status script."
slug: "layaair-js/3d/animator/animatorstatescript"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*


**Animator StateScript**Animation status script is a special script that is added to**Animator State**The script on the animation state. This script has its own life cycle. Following animation state changes trigger life cycle functions.


```typescript

/**
* Implementation at the beginning of animated state.
*/
onStateEnter() {}
/**
* Execute when animating status updates.
*/
 onStateUpdate() {}
/**
* Execute on animated status exit.
*/
 onStateExit() {}
```


Developers can rewrite these methods to implement their own logic when the animation state changes.

For example:

1. Play sound when entering or exiting an animation state.

2. Activate a system effect in a specific state.

Animation state scripts can be created and added to the animation state in a very similar way to Sprite3D object addition scripts. Using animation state`addScript`Method to add animation status scripts.

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Animation3D&name=AnimatorStateScriptDemo))

> animation event script


```typescript

//Inherited from Animator StateScript (animated state script)
export default class AnimatorStateScriptTest extends Laya.AnimatorStateScript {
    constructor() {
        super();
        this._text = null;
    }
    
	get text() {
		return this._text;
	}
    
	set text(value) {
		this._text = value;
	}
    
	/**
	 * Implementation at the beginning of animated state.
	 */
	 onStateEnter() {
		console.log("动画开始播放了");
		this._text.text = "动画状态：动画开始播放";
	}
	
	/**
	 * Execute when animating status updates.
	 */
	 onStateUpdate() {
		console.log("动画状态更新了");
		this._text.text = "动画状态：动画更新中";
	}
	
	/**
	 * Execute on animated status exit.
	 */
	onStateExit() {
		console.log("动画退出了");
		this._text.text = "动画状态：动画开始退出";
	}
}
```


> Add animation status scripts and bind _text text text


```typescript

//Create animated state
var state2 = new Laya.AnimatorState();
state2.name = "ride";
state2.clipStart = 0 / 581;
state2.clipEnd = 33 / 581;
state2.clip = animator.getDefaultState().clip;
state2.clip.islooping = true;
//Add a script to the animated state
var asst2 = state2.addScript(AnimatorStateScriptTest);
//Gives value to the script to textt (text created by the previous code)
asst2.text = text;
//Add Animation Status to Animation
this.animator.addState(state2);
```


See the effect:

![](/zh/2.x/layaair-ts/3d-animator-animatorstatescript-1-82760fc2.png)<br> (Figure 1)
