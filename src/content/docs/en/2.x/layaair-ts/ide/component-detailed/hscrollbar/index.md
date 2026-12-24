---
title: "HScrollBar Attribute Details"
description: "LayaAir 2.x tutorial on HScrollBar Attribute Details."
slug: "layaair-ts/ide/component-detailed/hscrollbar"
---

## I. Creating HScrollBar Components through LayaAirIDE

### 1.1 Create HscrollBar

The HScrollBar component is a horizontal scrollbar component.
When there is too much data to accommodate the display area, the end user can use the HScrollBar component to control the data portion displayed.
The scrollbar consists of four parts: a track map, a slider button and two arrow buttons.
Click on the HScrollBar component in the Resource Panel and drag it into the page editing area to add the HScrollBar component to the page.
Refer to the script interface for HScrollBar components[HScrollBar API](/docs/en/2.x/api/HScrollBar.html)。
Examples of image resources for HScrollBar components:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-1-a692c15f.png)<br/>

(Fig. 1)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-2-ada8c576.png)<br/>
(Figure 2)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-3-3d9d0281.png)<br/>
(Figure 3)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-4-0dc8b3e1.png)<br/>
(Figure 4)

Drag and drop HScrollBar into the editor area to display the effect:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-5-eb1254c1.png)<br/>
(Fig. 5)

After setting the value of attribute max of HScrollBar to 10, the value of attribute min to 0, and the value of attribute value to 3, the display effect is as follows:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-6-32e4530c.png)<br/>
(Fig. 6)

When running the program, you can drag the slider or click the arrow button to control the value of the progress bar:

![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-1-d667db80.gif)<br/>
(Figure 7)

Set the value of showButtons of HScrollBar to false:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-7-b643f6cf.png)<br/>
(Figure 8)

The effect of running a program:

![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-2-564cf8f4.gif)<br/>
(Figure 9)



 



### 1.2 Common attributes of HScrollBar components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-8-aaaf8805.png)<br/>

(Figure 10)

A kind of**attribute**A kind of**Function description**A kind of
| -----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Skin | scrollbar image resource address. A kind of
| SizeGrid | Scroll Bar Track Map Resource Scales Grid Data Effectively (Nine-Palace Data). A kind of
| Value | Number indicating the current scrolling position. A kind of
| min | A number representing the lowest scrolling position. A kind of
| Max | A number representing the highest scrolling position. A kind of
| scrollSize | represents the increment of page scroll when the scrollbar track is pressed. A kind of
| mouseWheelEnable | A Boolean value that specifies whether the pulley is rolling or not, and the default value is true. A kind of
| touchScrollEnable | A Boolean value that specifies whether to turn on the touch, with the default value of true. A kind of
| AutoHide | A Boolean value that specifies whether the scrollbar is automatically hidden (without scrolling), and the default value is false. A kind of
| ShowButton | A Boolean value that specifies whether the up and down buttons are displayed. The default value is true. A kind of



 



## 2. Creating HScrollBar Components by Code

When we write code, we inevitably control the UI through code and create it.`UI_ScrollBar`Class that sets HScrollBar-related properties by code.

**Run the example effect:**
![5](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-4-1c312246.gif)<br/>
(Figure 11) Create HScrollBar through code

Other attributes of HScrollBar can also be set by code. The following example demonstrates how to create HScrollBar by code. Interested readers can set HScrollBar by code and create HScrollBar that meets their needs.

**Sample code:**


```javascript

module laya {
    import Stage = Laya.Stage;
    import Text = Laya.Text;
    import HScrollBar = Laya.HScrollBar;
    import ScrollBar = Laya.ScrollBar;
    import VScrollBar = Laya.VScrollBar;
    import Handler = Laya.Handler;
    import WebGL = Laya.WebGL;
    export class UI_ScrollBar {
        /*** Horizontal scrollbar resources**/
        private skins:Array<string>=["res/ui/hscroll.png", 
                                  "res/ui/hscroll$bar.png", 
                                 "res/ui/hscroll$down.png",
                                 "res/ui/hscroll$up.png"];
        /***Note text box**/
        private promptText:Text;        
        /**** Horizontal scrollbar****/
        private hScrollBar:HScrollBar;  
        constructor() {
            // Switch to Canvas automatically when WebGL is not supported
            Laya.init(800, 600, WebGL);
            //Draw canvass to centre vertically
            Laya.stage.alignV = Stage.ALIGN_MIDDLE;
            //Draw canvas horizontally centred
            Laya.stage.alignH = Stage.ALIGN_CENTER;
            //Equivalent Zoom
            Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
            //Background Colour
            Laya.stage.bgColor = "#232628";
            //Loading Resources
            Laya.loader.load(this.skins, Handler.create(this, this.onSkinLoadComplete));
        }
         /*** Loaded resources complete***/
        private onSkinLoadComplete(e:any=null):void
        {
            //Create horizontal scrollbar
            this.createHScroller();
        }
        /*** Create horizontal scrollbar***/
        private createHScroller():void 
        {
            //Example vertical scrollbar
            this.hScrollBar= new HScrollBar();
            //Load skin resources (other resources are named in accordance with norms and automatically loaded)
            this.hScrollBar.skin = "res/ui/hscroll.png";
            //Set width
            this.hScrollBar.width = 400;
            //Set Location
            this.hScrollBar.pos(150, 170);
            //Minimum scroll position number
            this.hScrollBar.min = 0;
            //High Scroll Location Number
            this.hScrollBar.max = 100;
            //Scroll Change Event Back
            this.hScrollBar.changeHandler = new Handler(this, this.onChange);
            //Load to stage.
            Laya.stage.addChild(this.hScrollBar);
            //Create Hint Information
            this.createPromptText(this.hScrollBar)
        }        
        /*** Create hint information***/
        private createPromptText(scrollBar:ScrollBar):void
        {
            //Example tip information
            this.promptText=new Text();
            //Hint Box Fonts
            this.promptText.font="黑体";
            //The font size of the hint box
            this.promptText.fontSize=26;
            //The font color of the hint box
            this.promptText.color="#FFFFFF";
            //Initial text for the hint box
            this.promptText.text="您的选择是： ";
            //Load to stage.
            Laya.stage.addChild(this.promptText);
            //Set the position of the hint box
            this.promptText.pos(scrollBar.x,scrollBar.y-50);
        }
        /*** Scrollbar position rewinds***/
        private onChange(value:Number):void 
        {
            this.promptText.text= "滚动条的位置： value=" + value;
        }
    }
}
new laya.UI_ScrollBar();
```
