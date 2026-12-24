---
title: "BaseMaterial Foundation Material"
description: "LayaAir 2.x tutorial on BaseMaterial Foundation Material."
slug: "layaair-as3/3d/material/basematerial"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

`BaseMaterial`It is the parent class of all materials. It defines some common attributes, such as some common rendering modes, corresponding loading interfaces, and common rendering modes.

![](/zh/2.x/layaair-ts/3d-material-basematerial-1-65cd7e11.png)<br> (Figure 1)

Common rendering modes are:** RENDERQUEUE_OPAQUE**Opaque**RENDERQUEUE_ALPHATEST**Transparent cutting,**RENDERQUEUE_TRANSPARENT** Transparency, these three modes.

> Note: Subclass material`rendermode`Interface is only the encapsulation and implementation of the parent BaseMaterial rendering mode, which requires developers to view the corresponding API interface themselves.

After finishing the basic functions of materials, we will introduce various commonly used materials in detail.
