---
title: "Texture mipmap"
description: "LayaAir 2.x tutorial on Texture mipmap."
slug: "layaair-ts/3d/texture2d/texture2d-mipmap"
---

##### *version :2.1.0   Update:2019-5-25*


Laya Air3D is a mipmap that supports the texture. When we use MipMap technology for a model, the patches of this model in the game run are shown in terms of the proximity of the camera to the model.

In LayaAir3D, texture mipmap is turned on by default.

The effect of Plane in the following two motion pictures when it is far from the camera begins to get closer from the distance with the camera.

![](/zh/2.x/layaair-ts/3d-texture2d-texture2d-mipmap-1-140195b0.gif) < br > (Figure 1) uses mipmap

![](/zh/2.x/layaair-ts/3d-texture2d-texture2d-mipmap-2-439fce93.gif) < br > (Figure 2) No mipmap is used

The effect of mipmap can be seen from these two moving maps drawn far and near. And when the distance from the camera is long, the effect of texture without mipmap is very poor.
