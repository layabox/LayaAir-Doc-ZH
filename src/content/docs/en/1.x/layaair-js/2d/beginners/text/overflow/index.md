---
title: "Handle properly text area & scrolling text"
description: "LayaAir 1.x documentation for Handle properly text area & scrolling text."
slug: "layaair-js/2d/beginners/text/overflow"
draft: true
---

When text content is added, and exceed the text area dimension, wordwrap may not be enough to handle your entire content.

The API parameter used in Laya.display.text:

![1](/zh/2.x/layaair-ts/2d-beginners-text-overflow-1-8a286f19.png)</br>

hidden: Do not show characters beyond the text field.

visible: do not make any cuts.

scroll: does not display character pixels outside the text field, and supports the scroll interface.

```typescript
//Initialize engine, switch to Canvas automatically when WebGL is not supported
Laya.init(500,400,Laya.WebGL);
setup();
function setup(){
    var t1 = createText();
    //Set No Crop
    t1.overflow = Laya.Text.VISIBLE;
    t1.pos(10,10);

    var t2 = this.createText();
    //Sets character pixels that do not display text ranges
    t2.overflow = Laya.Text.SCROLL;
    t2.pos(10,110);

    var t3 = this.createText();
    //Sets not to display characters beyond the text field
    t3.overflow = Laya.Text.HIDDEN;
    t3.pos(10,210);
}
function createText(){
    var txt = new Laya.Text();
    txt.text = "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！";
    txt.borderColor = "#ffff00";
    //Autocuts after setting width will be cropped according to this area
    txt.size(300,50);
    txt.fontSize = 20;
    txt.color = "#ffffff";
    Laya.stage.addChild(txt);
    return txt;
}
```

![2](/zh/2.x/layaair-ts/2d-beginners-text-overflow-2-fe4ff0f6.png)</br>

You can see the three methods of different text processing, each treatment has its own advantages and disadvantages, highest performance is hidden.

In addition to the text by setting the overflow area, also can use scrollX and scrollY to scroll text viewport.

If you want to implement scrolling text, you need to use overflow = Text.SCROLL

```typescript
//Initialize engine, switch to Canvas automatically when WebGL is not supported
Laya.init(500,400,Laya.WebGL);
createText();
function createText(){
    this.txt = new Laya.Text();
    this.txt.overflow = Laya.Text.SCROLL;
    this.txt.text = "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
    "Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！";
    this.txt.size(200,100);
    this.txt.x = Laya.stage.width - this.txt.width>>1;
    this.txt.y = Laya.stage.height - this.txt.height>>1;
    this.txt.borderColor = "#ffff00";
    this.txt.fontSize = 20;
    this.txt.color = "#ffffff";
    Laya.stage.addChild(this.txt);
    this.txt.on(Laya.Event.MOUSE_DOWN,this,startScrollText);
}
/*开始滚动文本*/
function startScrollText(){
    this.prevX = this.txt.mouseX;
    this.prevY = this.txt.mouseY;
    Laya.stage.on(Laya.Event.MOUSE_MOVE,this,scrollText);
    Laya.stage.on(Laya.Event.MOUSE_UP,this,finishScrollText);
}
/* 停止滚动文本 */
function finishScrollText()
{
    Laya.stage.off(Laya.Event.MOUSE_MOVE, this, this.scrollText);
    Laya.stage.off(Laya.Event.MOUSE_UP, this, this.finishScrollText);
}
/* 鼠标滚动文本 */
function scrollText()
{
    var nowX = this.txt.mouseX;
    var nowY = this.txt.mouseY;
    this.txt.scrollX += this.prevX - nowX;
    this.txt.scrollY += this.prevY - nowY;
    this.prevX = nowX;
    this.prevY = nowY;
}
```

![3](/zh/2.x/layaair-ts/2d-beginners-text-overflow-3-1f4311e7.png)</br>

![4](/zh/2.x/layaair-ts/2d-beginners-text-overflow-4-350fcf2c.png)</br>

In current code sample, Here we display more text content with scrolling text and word wrap.
