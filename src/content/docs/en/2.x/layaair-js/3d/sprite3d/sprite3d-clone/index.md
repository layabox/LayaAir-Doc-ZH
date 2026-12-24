---
title: "Cloning of Sprite3D"
description: "LayaAir 2.x tutorial on Cloning of Sprite3D."
slug: "layaair-js/3d/sprite3d/sprite3d-clone"
draft: true
---

##### *version :2.0.1beta   Update:2019-4-13*

With regard to cloning, several interfaces are provided in LayaAir3D. More commonly used`clone`and`cloneto`These two general methods are not introduced much. Here is a detailed description of the unique cloning interface in Sprite3D.`instantiate`。

![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-clone-1-5909633f.png)<br> (Figure 1)

This method can carry the parent node information, world position information and world rotation information when cloning. ([Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Sprite3D&name=Sprite3DClone))


```typescript

{
    ......
    //Load Model
    Laya.loader.create("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh", Laya.Handler.create(this, this.onComplete));
}

//Resume complete.
onComplete() {
    //Access to resources
    var layaMonkey = this.scene.addChild(Laya.Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh"));
    //Clonesprite3d
    var layaMonkey_clone1 = Laya.Sprite3D.instantiate(layaMonkey, this.scene, false, new Laya.Vector3(0.6, 0, 0));
    //Clonesprite3d
    var layaMonkey_clone2 = this.scene.addChild(Laya.Sprite3D.instantiate(layaMonkey, null, false, new Laya.Vector3( -0.6, 0, 0)));
}
```


![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-clone-2-d0b4ae16.png)<br> (Figure 2)
