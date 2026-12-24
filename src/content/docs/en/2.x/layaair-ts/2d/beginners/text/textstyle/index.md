---
title: "Text Foundation Style"
description: "LayaAir 2.x tutorial on Text Foundation Style."
slug: "layaair-ts/2d/beginners/text/textstyle"
---

In some of our projects, text is often used. It is unavoidable to set font size, font color, text content, etc. for this text.

Let's first make a basic Demo to create a text, add text content to the text, set font color (the default background is black, no color changes have no effect).

API parameters for text style in laya. display. text:

![1](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-1-853e9aac.png)</br>

![2](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-2-9af03e7e.png)</br>


```typescript

module laya {
    import Stage = Laya.Stage;
    import Text = Laya.Text;
    import Browser = Laya.Browser;
    import WebGL = Laya.WebGL;

export class HelloLayabox {
        constructor() {
            // Switch to Canvas automatically when WebGL is not supported
            Laya.init(Browser.clientWidth, Browser.clientHeight, WebGL);

            Laya.stage.alignV = Stage.ALIGN_MIDDLE;
            Laya.stage.alignH = Stage.ALIGN_CENTER;

            Laya.stage.scaleMode = "showall";
            Laya.stage.bgColor = "#232628";

            var txt: Text = new Text();
            //Give value to text's text text properties
            txt.text = "hello_world";
            txt.color = "#ffffff";
            Laya.stage.addChild(txt);
        }
    }
}

new laya.HelloLayabox();
```


At this point we can see that TXT has been added to the stage, showing the white hello_world in txt.

Then we add some other font styles to the text, such as bold, italic, font size, etc.

![3](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-3-98c193d2.png)<br/>

![4](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-4-0fe00315.png)<br/>


```typescript

module laya {
    import Stage = Laya.Stage;
    import Text = Laya.Text;
    import Browser = Laya.Browser;
    import WebGL = Laya.WebGL;
    export class HelloLayabox {
        constructor() {
            // Switch to Canvas automatically when WebGL is not supported
            Laya.init(Browser.clientWidth, Browser.clientHeight, WebGL);

            Laya.stage.alignV = Stage.ALIGN_MIDDLE;
            Laya.stage.alignH = Stage.ALIGN_CENTER;
 
            Laya.stage.scaleMode = "showall";
            Laya.stage.bgColor = "#232628";
            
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
}
new laya.HelloLayabox();
```


![5](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-5-119cda2e.png)</br>

Here we can see that the font style, font size has changed significantly. There is a circle of light blue border around the text box, and the background of the text area becomes red. If you are interested, you can modify the values and understand how these attributes are used.
