---
title: "文本基础样式"
description: "LayaAir 1.x 文档，介绍文本基础样式。"
slug: "layaair-ts/2d/beginners/text/textstyle"
---

在我们的一些项目中，文本是会被经常的使用，免不了为这个文本设置字体大小，字体颜色，文本内容等。

我们先做一个最基本的Demo创建一个文本，给这个文本添加文本内容、设置字体颜色（背景默认为黑色，不修改颜色没有效果）。

laya.display.text中的关于文本样式的API参数：

![1](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-1-853e9aac.png)</br>

![2](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-2-9af03e7e.png)</br>

```typescript
class LayaSample {
    constructor() {
        //初始化引擎
        Laya.init(1136,640);

        var txt:Laya.Text = new Laya.Text();
        //设置文本内容
        txt.text = "hello_world";
        //设置文本颜色
        txt.color = "#ffffff";
        Laya.stage.addChild(txt);
    }
}
new LayaSample();
```

这个时候我们就可以看到txt已经添加到舞台上了，显示了txt中白色的hello_world。

接着我们给文本添加一些其他的字体样式，粗体、斜体、字体大小等。

![3](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-3-98c193d2.png)<br/>

![4](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-4-0fe00315.png)<br/>

```typescript
class LayaSample {
    constructor() {
        //初始化引擎
        Laya.init(1136,640);

        var txt:Laya.Text = new Laya.Text();
        //设置文本内容
        txt.text = "hello_world";
        //设置文本颜色
        txt.color = "#ffffff";
        //设置文本字体
        txt.font = "Ya Hei";
        //设置字体大小
        txt.fontSize = 32;
        //设置文本取背景
        txt.bgColor = "#c30c30";
        //设置文本框的颜色
        txt.borderColor = "#23cfcf";
        //设置粗体、斜体
        txt.bold = true;
        //设置斜体
        txt.italic = true;
        Laya.stage.addChild(txt);
    }
}
new LayaSample();
```

![5](/zh/2.x/layaair-as3/2d-beginners-text-textstyle-5-fb693513.png)</br>

这里我们就可以看到字体样式、字体大小有明显的变化，文本框的最外围有一圈浅蓝色的边框，文本区的背景变为红色。有兴趣的话可以修改其中的数值，更深一步的理解这些属性的使用方法。
