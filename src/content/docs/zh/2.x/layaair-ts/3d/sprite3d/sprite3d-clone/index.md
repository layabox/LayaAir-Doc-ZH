---
title: "Sprite3D的克隆"
description: "LayaAir 2.x 开发教程，介绍Sprite3D的克隆。"
slug: "layaair-ts/3d/sprite3d/sprite3d-clone"
---

##### *version :2.0.1beta   Update:2019-4-13*

关于克隆，LayaAir3D中提供了几种接口。比较常用的`clone`和`cloneto`这两种通用的方法就不多做介绍了。这里详细讲解下Sprite3D中特有的克隆接口`instantiate`。

```typescript
static instantiate(original: Sprite3D, parent: Node = null, worldPositionStays: boolean = true, position: Vector3 = null, rotation: Quaternion = null): Sprite3D;
```

- original :原始精灵。


- parent:父节点。


- worldPositionStays: 是否保持自身世界变换。


- position:世界位置,worldPositionStays为false时生效。


- rotation:世界旋转,worldPositionStays为false时生效。



该方法可以在克隆时携带父节点信息，世界位置信息和世界旋转信息。([demo地址](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Sprite3D&name=Sprite3DClone))

```typescript
{
    ......
    //加载模型
    Laya.loader.create("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh", Laya.Handler.create(this, this.onComplete));
}

//完成回调
onComplete() {
    //获取资源
    var layaMonkey = this.scene.addChild(Laya.Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh"));
    //克隆sprite3d
    var layaMonkey_clone1 = Laya.Sprite3D.instantiate(layaMonkey, this.scene, false, new Laya.Vector3(0.6, 0, 0));
    //克隆sprite3d
    var layaMonkey_clone2 = this.scene.addChild(Laya.Sprite3D.instantiate(layaMonkey, null, false, new Laya.Vector3( -0.6, 0, 0)));
}
```

![](/zh/2.x/layaair-ts/3d-sprite3d-sprite3d-clone-2-d0b4ae16.png)<br>(图2)
