---
title: "纹理的mipmap"
description: "LayaAir 2.x 开发教程，介绍纹理的mipmap。"
slug: "layaair-as3/3d/texture2d/texture2d-mipmap"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

LayaAir3D是支持纹理的mipmap的。在我们对一个模型的贴图使用了MipMap技术之时，游戏运行中这个模型的贴图会根据摄像机距离模型的远近而调整不同质量的贴图显示。

在LayaAir3D中是默认开启了纹理的mipmap的。

下面两张动图中的Plane距离摄影机远近时的效果，都从与摄影机的距离都较远处开始拉近。

![](/zh/2.x/layaair-ts/3d-texture2d-texture2d-mipmap-1-140195b0.gif)<br> (图1)  使用了mipmap

![](/zh/2.x/layaair-ts/3d-texture2d-texture2d-mipmap-2-439fce93.gif)<br>(图2) 没有使用mipmap

从这两个由远拉近的动图就能看出来mipmap的效果了。而且在距离摄影机较远时，未使用mipmap的纹理的效果是非常差的。
