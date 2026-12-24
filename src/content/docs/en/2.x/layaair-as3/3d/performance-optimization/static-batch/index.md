---
title: "Static merger"
description: "LayaAir 2.x tutorial on Static merger."
slug: "layaair-as3/3d/performance-optimization/static-batch"
draft: true
---

##### *version :2.2.0beta   Update:2019-8-28*

There is a simple description of the basic conditions for static mergers in the material: the use of homogeneous models.

The scene is combined with the object when it is loaded.

### How to use static merges

Export the Static static option for the model that requires static integration in Unity.

![](/zh/2.x/layaair-ts/3d-performance-optimization-static-batch-1-53d88094.png)<br>(Figure 1)

After export, the normal use of the exported scenario (or preset) allows the static integration function to be used.

Let's start with a simple scene:

![](/zh/2.x/layaair-ts/3d-performance-optimization-static-batch-2-08a83d16.png)<br>(Figure 2) Context of the scene

And for this scenario, we look at the use of static combinations and non-used effects comparison maps (see data matching through the Stat panel).

![](/zh/2.x/layaair-ts/3d-performance-optimization-static-batch-3-72752801.png)<br>(Figure 3) No static consolidation

![](/zh/2.x/layaair-ts/3d-performance-optimization-static-batch-4-81fffb99.png)<br>(Figure 4) Use of static consolidation

By contrast, it is clear that there has been a decrease in the number of RenderBatches and in the number of Shader submissions.
