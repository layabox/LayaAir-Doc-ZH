---
title: "Pause animation"
description: "LayaAir 2.x tutorial on Pause animation."
slug: "layaair-as3/3d/animator/suspended-animation"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

After playing animation, let's talk about pausing animation. Developers can directly control the pausing and playing of animation by using the playing speed of animation. They can directly set the playing speed of pausing animation to 0, and they only need to reset the playing speed to 1.


```typescript

//Pause animation
animator.speed = 0.0;

//Play Animation
animator.speed = 1.0;
```


When the speed is greater than 1, the animation is accelerated.
