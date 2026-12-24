---
title: "Text alignment & auto wrap"
description: "LayaAir 1.x documentation for Text alignment & auto wrap."
slug: "layaair-ts/2d/beginners/text/textalign"
---

With alignment mode, with horizontal and vertical attributes, can let text be displayed in the center of the text area. Here  we can get  a first look at the parameters from API,  through the example code as introduce. API parameters for text styles are in laya.display.text :

![1](/zh/2.x/layaair-ts/2d-beginners-text-textalign-1-f0b5758e.png)</br>

![2](/zh/2.x/layaair-ts/2d-beginners-text-textalign-2-e7e8be75.png)</br>

![3](/zh/2.x/layaair-ts/2d-beginners-text-textalign-3-e26b7dd3.png)</br>

![4](/zh/2.x/layaair-ts/2d-beginners-text-textalign-4-3dd01882.png)</br>

Set the font style in the code, define text content in  text area, and then put it horizontally and vertically centered. Horizontal and vertical alignment settings of text will not work without setting up directly the text areas.

```typescript
class LayaSample {
    constructor() {
        //Initialize Engine
        Laya.init(1136,640);

        var txt:Laya.Text = new Laya.Text();
        //Set text content
        txt.text = "hello_world";
        //Set text area background
        txt.bgColor = "#c30c30";
        //Set the width of the text
        txt.width = 400;
        txt.height = 400;
        //Set text horizontal center
        txt.align = "center";
        //Set Text Vertical Center
        txt.valign = "middle";
        Laya.stage.addChild(txt);
    }
}
new LayaSample();
```

![5](/zh/2.x/layaair-ts/2d-beginners-text-textalign-5-67d7cc1c.png)</br>

In current code, according your need, please refer to the other alignment values of the API. Which one can be more suitable in your  project.

Whether text contents dimension over the textarea one, it may not displayed in the stage content. To handle this case, you can use  automatic line break to show your entire text.

API implementation:

![6](/zh/2.x/layaair-ts/2d-beginners-text-textalign-6-71bee357.png)</br>

In following code, we will use wordwrap to deal newline case.

Set the width and height of the text area, otherwise  the text will wrap automatically according to the default text width. The code   looks like as follows:

```typescript
class LayaSample {
    constructor() {
        //Initialize Engine
        Laya.init(1136,640);

        var txt:Laya.Text = new Laya.Text();
        //Set text content
        txt.text = "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！";
        //Set text area background
        txt.bgColor = "#c30c30";
        //Set the width of the text
        txt.width = 400;
        txt.height = 400;
        //Set text horizontal center
        txt.align = "center";
        //Set Text Vertical Center
        txt.valign = "middle";
        //Set automatic line breaks
        txt.wordWrap = true;
        Laya.stage.addChild(txt);
    }
}
new LayaSample();
```

![7](/zh/2.x/layaair-ts/2d-beginners-text-textalign-7-0264bbbd.png)</br>

Here, you can see that our line set  automaticly break in this text area.
