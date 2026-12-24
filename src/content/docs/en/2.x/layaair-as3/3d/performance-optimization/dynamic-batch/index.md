---
title: "Dynamic merger"
description: "LayaAir 2.x tutorial on Dynamic merger."
slug: "layaair-as3/3d/performance-optimization/dynamic-batch"
draft: true
---

##### *version :2.2.0beta   Update:2019-8-28*

Dynamic Merge **Merge Instances** and **vertex merge** Both types of optimization do not require any set-up by the developers, and the object is dynamic and free to move. But the merger principle is relatively strict. The following are the two most basic conditions for the merger.

**Merge examples:**

There is a need to meet both the Mesh and the same material conditions. Models of the same materials are likely to exist in three-dimensional settings, where there is considerable scope for combining examples.

**vertex merge:**

The top combinations are currently active on some of the false shadows and special effects models.

**Note:**Semi-transparent objects require continuous rendering in order to be dynamically combined, so the dynamic integration of semi-transparent objects is low.
