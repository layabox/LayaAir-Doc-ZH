---
title: "2D Animation Components Overview"
description: "Choose between Animator2D and FrameAnimation for 2D animations."
slug: "ide/component/2d/2danimation"
---

LayaAir provides two 2D animation components, `Animator2D` and `FrameAnimation`. Choose a component based on the type of animation resource and whether the animation needs state management.

## Animator2D

[Animator2D](/ide/component/2d/2danimation/animator2d/) plays timeline animations and uses an animation state machine to manage states and transition conditions. It is suitable for animating node properties or switching between multiple animation states. See [Timeline Animation Editing](/ide/animationeditor/timelinegui/) and [Animation State Machines](/ide/animationeditor/anicontroller/) for editing workflows.

## FrameAnimation

[FrameAnimation](/ide/component/2d/2danimation/frameanimation/) produces animation by displaying frames sequentially from an atlas or an array of images. It is suitable for frame-by-frame character, effects, and UI animations. The component supports playback order, looping, playback speed, and frame intervals.
