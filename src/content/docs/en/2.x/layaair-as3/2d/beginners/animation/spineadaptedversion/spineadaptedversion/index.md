---
title: "Use of skeletal animated skeletal animated version of the LayaAir engine"
description: "LayaAir 2.x tutorial on Use of skeletal animated skeletal animated version of the LayaAir engine."
slug: "layaair-as3/2d/beginners/animation/spineadaptedversion/spineadaptedversion"
draft: true
---

> *For this section, a screenshot of the LayaAirIDE version 2.1.0, if any, please download the latest stable version of LayaAirIDE, whichever is the latest.*

We will make available free of charge the Spine Bone Animation adaption in the language version of LayaAir in 2.12.1beta, and this article will give details on how to use the appropriate Spine in the new version.



## I. Introduction to an appropriate version of Spine

## #1 Adaptive Spine format

A suitable version of Spine can be directly adapted to Spine, without the need to convert to LayaAir engine format and directly support the use of spine files



## 2. Support for the adaptation version of Spine

Adaptive version supports export resources for versions under 3.4~3.8 (inclusive).



## #3 Adaptive Spine-supported list of functionality

The following are the commonly used functions supported in the adapter:

> - Supports photo cropping.
> - To support succession, you have to also choose to rotate.
> - Supports animation and overall coloring.
> - Supports path animation.
> - Lifting of the LayaAir engine from the skeletal limit of 255.
> - Addressing the IK frame restrictions on art production animation.
> - Supports the spine animation mix, the fur function.
> - Supports the filtering of the spine slot blending model for three "plus" "multiplies" other than normal.
> - Supports the spine software for animation control of slot color and transparency.

There are other functions that can be used, but without our testing, the developers need to try themselves.



## 4. Adaptive Spine Animation Mode

There's a code in the example code below.

```typescript
this.skeleton = this.templet.buildArmature();
```

The difference to the built-in Spine animation mode is that we need to pass a parameter to confirm which model to use (of the three models, 0: no change is supported, 1,2 change is supported), while in the fit-out we use the standard Spine appliance, so no parameters can be passed.





## 5. Adaptive Spine library settings

When using the apparel spine after the new version, developers would need to select the library that they need in the IDE engine bank, either after 3.8 or before 3.7, or at the end of the rowa. spine.js, in their own demand.

![](/zh/2.x/layaair-ts/2d-beginners-animation-spineadaptedversion-1-1e41b588.png)



When used in the code, we need to refer to the specified class when using the appropriate version of Spine`Laya.SpineSkeleton`、`Laya.SpineTemplet`and`Laya.SpineTempletBinary`。

Of which,`Laya.SpineSkeleton`It's the type that spine animated drawings have to quote, and here's the runtime library of spine.

`Laya.SpineTemplet`and`Laya.SpineTempletBinary`It's for resources. The difference is that when resources are used at the end of.json's, you need to quote:`Laya.SpineTemplet`, using the resource in.skel format,`Laya.SpineTempletBinary`。

As the figure shows, because of the use of resources at the end of the.skel, we quote:`Laya.SpineTempletBinary`。



![](/zh/2.x/layaair-ts/2d-beginners-animation-spineadaptedversion-2-5d9a0938.png)





## II. Use of the appropriate version of Spine

## #1 Adaptive Spine Animation Template

The concept of templates is also required for the use of the appropriate and built-in Spine, which is a special concept in the LayaAir engine, indicating a data structure that can be reused. Bones animated drawings are used in the template, and for the same animation, only animated templates can be created, followed by examples of multiple shows, so that there is only one animation in the memory, but multiple animations can be displayed on the stage.

Example code:

```typescript
	public class Main {
		private var aniPath = "res/bone/spineboy-pma.skel";
		private var templet:SpineTempletBinary;
		private var skeleton:SpineSkeleton;
		private var index: Number = -1;
		public function Main() {
			Laya.init(Browser.width, Browser.height, WebGL);
			Laya.stage.scaleMode = Stage.SCALE_NOSCALE;
			Laya.stage.bgColor = "#232628";
			Stat.show();
			this.startFun();
		}

		private function startFun(): void {
			this.templet = new SpineTempletBinary();
			this.templet.loadAni(this.aniPath);
			this.templet.on(Event.COMPLETE, this, this.parseComplete);
			this.templet.on(Event.ERROR, this, this.onError)
		}

		private function parseComplete(): void {
			this.skeleton = this.templet.buildArmature();
			Laya.stage.addChild(this.skeleton);
			this.skeleton.pos(Browser.width / 2, Browser.height / 2 + 100);
			this.skeleton.scale(0.5, 0.5);
			this.skeleton.on(Event.STOPPED, this, this.play)
			this.play();
		}

		private function onError(): void{
			trace("parse error");
		}

		private function play(): void {
			console.log("1111111111");
			if(++this.index >= this.skeleton.getAnimNum()) {
				this.index = 0
			}
			this.skeleton.play(this.index, false, true)
		}
	}
```

The results can be seen in the case of the Web engine.https://layaair2.ldc2.layabox.com/demo2/?language=zh&category=2d&group=Skeleton&name=SpineAdapted
