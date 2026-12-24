---
title: "Text Foundation Style"
description: "LayaAir 2.x tutorial on Text Foundation Style."
slug: "layaair-js/2d/beginners/text/textstyle"
draft: true
---

In some of our projects, text is often used. It is unavoidable to set font size, font color, text content, etc. for this text.

Let's first make a basic Demo to create a text, add text content to the text, set font color (the default background is black, no color changes have no effect).

API parameters about text styles in laya.display.text:

![1](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-1-853e9aac.png)</br>

![2](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-2-9af03e7e.png)</br>


```typescript

//Initialize Engine
Laya.init(1136,640);

var txt = new Laya.Text();
//Set text content
txt.text = "hello_world";
//Set text color
txt.color = "#ffffff";
Laya.stage.addChild(txt);
```


At this time, we can see that TXT has been added to the stage, showing the white Hello world in txt.

Then we add some other font styles to the text, such as bold, italic, font size, etc.

![3](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-3-98c193d2.png)<br/>

![4](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-4-0fe00315.png)<br/>


```typescript

//Initialize Engine
Laya.init(1136,640);

var txt = new Laya.Text();
//Set text content
txt.text = "hello_world";
//Set text color
txt.color = "#ffffff";
//Set text fonts
txt.font = "Ya Hei";
//Set font size
txt.fontSize = 32;
//Set text area background
txt.bgColor = "#c30c30";
//Sets the color of the text box
txt.borderColor = "#23cfcf";
//Set bold, italic
txt.bold = true;
//Set italic
txt.italic = true;
//Set Margins
txt.padding = [5,5,5,5];  
Laya.stage.addChild(txt);
```


![5](/zh/2.x/layaair-js/2d-beginners-text-textstyle-5-242b36ef.png)</br>

Here we can see that the font style, font size has changed significantly. There is a circle of light blue border around the text box, and the background of the text area becomes red. If you are interested, you can modify the values and understand how these attributes are used.
