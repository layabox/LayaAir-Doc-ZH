---
title: "LayaAir API Class Text overview"
description: "LayaAir 1.x documentation for LayaAir API Class Text overview."
slug: "layaair-ts/2d/beginners/text/textstyle"
---

In some of our projects, the text will be used frequently, which is inevitably to set the font size, font color, text content, etc... 

Let's start with a basic demo  to create a text,  add text content and set the font color (background default color is black).

Laya.display.text set  text style with API parameters:

![1](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-1-853e9aac.png)</br>

![2](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-2-9af03e7e.png)</br>

```typescript
class LayaSample {
    constructor() {
        //Initialize Engine
        Laya.init(1136,640);

        var txt:Laya.Text = new Laya.Text();
        //Set text content
        txt.text = "hello_world";
        //Set text color
        txt.color = "#ffffff";
        Laya.stage.addChild(txt);
    }
}
new LayaSample();
```

At this point, we can see that txt has been added to the stage, showing hello_world in white.

Now we add some other font styles to our text, such as bold, italic, and font size.

![3](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-3-98c193d2.png)<br/>

![4](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-4-0fe00315.png)<br/>

```typescript
class LayaSample {
    constructor() {
        //Initialize Engine
        Laya.init(1136,640);

        var txt:Laya.Text = new Laya.Text();
        //Set text content
        txt.text = "hello_world";
        //Set text color
        txt.color = "#ffffff";
        //Set text fonts
        txt.font = "Ya Hei";
        //Set font size
        txt.fontSize = 32;
        //Set text for background
        txt.bgColor = "#c30c30";
        //Sets the color of the text box
        txt.borderColor = "#23cfcf";
        //Set bold, italic
        txt.bold = true;
        //Set italic
        txt.italic = true;
        Laya.stage.addChild(txt);
    }
}
new LayaSample();
```

![5](/zh/2.x/layaair-as3/2d-beginners-text-textstyle-5-fb693513.png)</br>

Here we can see the font style, the font size has obviously and other details changes.
