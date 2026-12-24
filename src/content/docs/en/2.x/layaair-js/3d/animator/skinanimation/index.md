---
title: "The Use of Skeletal Animation"
description: "LayaAir 2.x tutorial on The Use of Skeletal Animation."
slug: "layaair-js/3d/animator/skinanimation"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*


Bones animated are also known as musketeers, which are mainly animated in a way that changes the top of the model. Bones animated are also the most used animations, like monkey models that often appear in the examples, are skeletal animations.

Let's use the monkey model as an example.

First, look at the monkey model prepared beforehand, as shown in Figure 1.

![](/zh/2.x/layaair-ts/3d-animator-skinanimation-1-3ea4efcb.png)<br> (Figure 1)

Then we create an animation controller (named Laya Monkey Controller) and add Take 001 animation.

! [] (IMG / 2. PNG) < br > (Figure 2)

Add the Animator component to the monkey model, and add our pre-prepared animation controller and grid to the Animator. As shown in Figure 3

![](/zh/2.x/layaair-ts/3d-animator-skinanimation-3-d8ca3c2b.png) < br > (fig. 3)

After the above things are ready, we can choose to preview the animation, confirm that we can export the animation without any problems. Here we choose the way to export the whole scene together. Select the scenario option in the export option and click the Export button to export the scenario.

![](/zh/2.x/layaair-ts/3d-animator-skinanimation-4-7e104708.png)<br> (Figure 4)

For a more detailed description of the export panel, see**Unity plug-in uses**Chapter.

>**Note before exporting:**

![](/zh/2.x/layaair-ts/3d-animator-skinanimation-5-a9d2ef80.png) < br > (fig. 4)

Animation Type supports only Generic types.

Optimize Game Objects cannot be checked

---

After exporting the scenario, we load it to see the animation effect of the export.


```typescript

//Load the scene we've been leading.
Laya.Scene3D.load("res/LayaScene_LayaMonkey/Conventional/LayaMonkey.ls",Laya.Handler.create(this,function(s){
	Laya.stage.addChild(s);
}));
```


![](/zh/2.x/layaair-ts/3d-animator-skinanimation-6-54bff86e.gif) < br > (fig. 6)
