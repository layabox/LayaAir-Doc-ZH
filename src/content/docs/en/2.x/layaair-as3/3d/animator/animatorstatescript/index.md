---
title: "Animation status script"
description: "LayaAir 2.x tutorial on Animation status script."
slug: "layaair-as3/3d/animator/animatorstatescript"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

**Animator StateScript**Animation status script is a special script that is added to**Animator State**The script on the animation state. This script has its own life cycle. Following animation state changes trigger life cycle functions.


```typescript

/**
* Implementation at the beginning of animated state.
*/
public function onStateEnter():void {}
/**
* Execute when animating status updates.
*/
public function onStateUpdate():void {}
/**
* Execute on animated status exit.
*/
public function onStateExit():void {}
```


Developers can rewrite these methods to implement their own logic when the animation state changes.

For example:

1. Play sound when entering or exiting an animation state.

2. Activate a system effect in a specific state.

Animation state scripts can be created and added to the animation state in a very similar way to Sprite3D object addition scripts. Using animated state`addScript`Method to add animation status scripts.

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Animation3D&name=AnimatorStateScriptDemo))

> animation event script


```typescript

import laya.d3.animation.AnimatorStateScript;
import laya.display.Text;

//Inherited from Animator StateScript (animated state script)
class AnimatorStateScriptTest extends AnimatorStateScript {
	private var _text:Text = null;
	public function get text():Text {
		return _text;
	}
	public function set text(value:Text):int {
		_text = value;
	}
	public function AnimatorStateScriptTest() {
	}

	/**
	 * Implementation at the beginning of animated state.
	 */
	override public function onStateEnter():void {
		trace("动画开始播放了");
		_text.text = "动画状态：动画开始播放";
	}
	
	/**
	 * Execute when animating status updates.
	 */
	override public function onStateUpdate():void {
		trace("动画状态更新了");
		_text.text = "动画状态：动画更新中";
	}
	
	/**
	 * Execute on animated status exit.
	 */
	override public function onStateExit():void {
		trace("动画退出了");
		_text.text = "动画状态：动画开始退出";
	}
}
```


> Add animation status scripts and bind _text text text


```typescript

//Create animated state
var state2:AnimatorState = new AnimatorState();
state2.name = "ride";
state2.clipStart = 0 / 581;
state2.clipEnd = 33 / 581;
state2.clip = animator.getDefaultState().clip;
state2.clip.islooping = true;
//Add a script to the animated state
var asst2:AnimatorStateScriptTest = state2.addScript(AnimatorStateScriptTest);
//Gives value to the script to textt (text created by the previous code)
asst2.text = text;
//Add Animation Status to Animation
animator.addState(state2);
```


See the effect:

! [] (IMG / 1. PNG) < br > (Figure 1)
