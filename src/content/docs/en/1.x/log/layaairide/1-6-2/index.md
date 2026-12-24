---
title: "1 6 2"
description: "LayaAir 1.x documentation for 1 6 2."
slug: "log/layaairide/1-6-2"
draft: true
---

Optimize the Atlas Packing Tool, enhance algorithms and reduce the final export size of the picture

Optimizing the Atlas Packing Tool, adding 8-bit image export support, significantly reducing the size of the png image (F9 settings) [Thanks: fortune]

When exporting the atlas, add.atlas suffix profile information to export, the same as the original json content, and when loading.atlas suffix, no type is required and is automatically recognized as atlas, e.g., common.json, common.atlas

Additional IDE command line support to release UI and resources

If the source file version number is not supported when the bone animated is exported, the supported version number hint is given

Fixing the abnormality that might result from dragging multiple pictures to the animation
