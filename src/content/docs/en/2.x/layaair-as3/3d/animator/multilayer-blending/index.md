---
title: "Multilayer Mixing of Animation"
description: "LayaAir 2.x tutorial on Multilayer Mixing of Animation."
slug: "layaair-as3/3d/animator/multilayer-blending"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

Multilayer animation mixing is also used in the above rendering. LayaAir3D uses the "animation layer" to manage complex state machines in different parts of the body. For example, you can use the lower body (animation) layer to manage walking / running, and the upper body (animation) layer to control throwing / design actions.

We can demo here.（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Animation3D&name=AnimationLayerBlend)) Replace some operations to see the effect.


```typescript

//Change the playing layer in a blended button bug
blendType++;

//Play action in button listening event to switch action
switch (blendType) {
    case 0: 
        if (motionCross) {
            //Integration transition between the current animated state and the target animated state
            //The third parameter is a mixture of the playerIndex layer index, which mixes 0 and 1 floor animations
            animator.crossFade(motions[motionIndex], 0.2, 0);
            animator.crossFade(motions[motionIndex], 0.2, 1);
        } else {
            //Play in normal mode
            animator.play(motions[motionIndex], 0);
            animator.play(motions[motionIndex], 1);
        }
        break;
    case 1: 
        if (motionCross)
            //Integration transition between the current animated state and the target animated state
            //The third parameter is the playerIndex layer index. No hybrid mode is used, just animated 0 layers
            animator.crossFade(motions[motionIndex], 0.2, 0);
        else
            animator.play(motions[motionIndex], 0);
        break;
    case 2: 
        if (motionCross)
            //Integration transition between the current animated state and the target animated state
            //The third parameter is the playerIndex layer index. No hybrid mode is used. Only 1 layer animation is used
            animator.crossFade(motions[motionIndex], 0.2, 1);
        else
            animator.play(motions[motionIndex], 1);
        break;
}
```


![](/zh/2.x/layaair-ts/3d-animator-multilayer-blending-1-cb9d8d93.gif) <br> (Fig. 1)

The animation multi-layer mixes more effect, or hope that the developer can go to the actual operation example to switch a few actions to feel for himself.
