---
title: "Transitional Fusion of Animation"
description: "LayaAir 2.x tutorial on Transitional Fusion of Animation."
slug: "layaair-js/3d/animator/animation-transition-fusion"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

Animation over-fusion is used to smooth transition from one animation state to another animation state in a given time. If it takes a short time for one action to jump to another completely different action, the transition usually performs satisfactorily. The following example demonstrates the effect of mixing running and aiming.

When using animation transition fusion, playing animation needs to use`crossFade`Interface playback.

![](/zh/2.x/layaair-ts/3d-animator-animation-transition-fusion-1-b1310299.png)<br> (Figure 1)

Demonstration results are derived from official examples（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Animation3D&name=AnimationLayerBlend))


```typescript

//Normal Animation Play
this.animator.play(this.motions[this.motionIndex], 0);

//Integration transition between the current animated state and the target animated state
//The third parameter is the playerIndex layer index. No hybrid mode is used, just animated 0 layers
this.animator.crossFade(this.motions[this.motionIndex], 0.2, 0);
```


In the following rendering, Figure 2 uses animation transition fusion, while Figure 3 does not. Figure 3, which does not use excessive animation, shows the stiffness when switching actions.

![](/zh/2.x/layaair-ts/3d-animator-animation-transition-fusion-2-9a3116b9.gif) (Figure 2)![](/zh/2.x/layaair-ts/3d-animator-animation-transition-fusion-3-8c9a4d5d.gif) (Figure 3)
