---
title: "Baseline testing"
description: "LayaAir 1.x documentation for Baseline testing."
slug: "layaair-js/2d/advanced/performanceoptimization/benchmarks"
draft: true
---

A performance statistics tool built into the LayaAir engine can be used for benchmarking and real-time testing of current performance.`laya.utils.Stat`class, display the statistical panel through Stat.show(). The writing code is as follows:



```javascript
   Stat.show(0,0);             //AS3的面板调用写法       

    Laya.Stat.show(0,0);        //TS与JS的面板调用写法
```

Canvas render statistics:

	![1](/zh/2.x/layaair-js/2d-advanced-performanceoptimization-benchmarks-1-c90406c4.png)<br/>
	(Figure 1)

Statistics from WebGL:

	![Photo 1.png](/zh/2.x/layaair-js/2d-advanced-performanceoptimization-benchmarks-2-18508d9e.png)<br/>
	(Figure 1)

 

**Meaning of statistical parameters**：

· **FPS**: Number of frames per second (number as high as possible).
When using Canvas rendering, the description field is FPS (Canvas) and the description field is FPS (WebGL) when using WebGL rendering.

· **Sprite**: Number of Rendering Nodes (the lower the number, the better).
Sprite counts all the rendering nodes (including containers), the size of which influences the number of engine nodes, data organization and renderings.

· **DrawCall**: DrawCall represents a different meaning (as few as possible) when it is rendered by Canvas and WebGL:

 Canvas indicates the number of times each frame is drawn, including pictures, text, vector maps.

Under WebGL, the process of preparing data and notifying GPU about the presentation of a batch is called DrawCall, which, in addition to the more time-consuming rendering of notification to GPU, is also a very time-consuming operation to switch materials to Shader. The number of DrawCalls is a crucial indicator of decisive power, limiting it to below 100 as much as possible.

· **Canvas**: Three values - the number of canvass per frame redraw / the number of canvass with the type 'normal ' / the type of canvas with the type 'bitmap'.

· **CurMem**: WebGL rendering only, which means memory and visible occupancy (lower as much as possible).

· **Shader**: WebGL rendering only, which indicates the number of times each frame is submitted.

***Tips：**Whether the Canvas model or the WebGL model, we need to focus on the three parameters of DrawCall, Sprite, Canvas and then target the optimization. (See Graphical Rendering Performance)*
