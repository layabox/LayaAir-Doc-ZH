---
title: "Create custom scripts"
description: "LayaAir 2.x tutorial on Create custom scripts."
slug: "layaair-ts/3d/script3d/customscript"
---

##### *version :2.1.0beta   Update:2019-6-26*


Here's how to create a custom script in LayaAirIDE 2.0.

Right-click folder => Create template file => Create a new file called TestScript.

![](/zh/2.x/layaair-ts/3d-script3d-customscript-1-7b3dc725.png)<br> (Figure 1)

Then enter our script file name. Here we enter TestScript.

Then let's look at the generated script file.

![](/zh/2.x/layaair-ts/3d-script3d-customscript-2-68874e2c.png)<br> (Figure 2)

This is the default script file format that comes with the 2.0 IDE.

**Be careful**The template defaults to inherited 2D Script. You need to modify it manually. If the inherited 2D`Script`Class, when used, it will not be wrong. However, some attributes in 3D scripts will be missing, and unknown errors may occur, so we must pay attention to the foundation.**Script3D**Class.

After amendment:

![](/zh/2.x/layaair-ts/3d-script3d-customscript-3-52cd7047.png) < br > (fig. 3)
