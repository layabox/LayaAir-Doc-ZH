---
title: "2D"
description: "LayaAir 1.x documentation for 2D."
slug: "log/layaair/1-7-3"
draft: true
---

Improved performance of the Laya.js compiler (as3 compiler) resulting in a significant increase in the speed of editing (first time slow)

![layajs](/zh/1.x/log/layaair-layajs-e7e43cb8.jpg)

Optimize engines and lower the cost of display nodes

Improve engine address formatting logic (URL.formatURL), no longer formatting at storage and acquisition, improve performance and minimize problems caused and expected by URL formatting

LoaderManager class adds retryDelay properties, sets the time interval for reloading after loading failed (how long delay after failure)

When LoaderManager uses the array to load, the complete echo function returns a access attribute, indicating whether all the loadings were successful.

Improve List class by adding support to the item deflection and axle point (for ease of effect on the item)

Improve AsynDialog class to regulate page life cycle to make code writing more regular

Fix synonym errors in stage type words and change desgin to design

The question of the first way out of the screen was restored and then disappeared after the first popup.

Fix display anomalies in the cacheAs context

### 3D

Expand the Shader macro definition, with the original Shader interface adjusted accordingly, as detailed in API

Adjust new model format to increase efficiency

Add Realtime Shadows

Bones animated clones and play BUGs

No BUG clone to repair the Standard Material clonetransformUV properties

Rehabilitate particle stretching mode BUG
