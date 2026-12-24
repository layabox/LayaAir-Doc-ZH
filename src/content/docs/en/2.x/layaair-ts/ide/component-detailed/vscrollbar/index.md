---
title: "Detailed description of VScrollBar attributes"
description: "LayaAir 2.x tutorial on Detailed description of VScrollBar attributes."
slug: "layaair-ts/ide/component-detailed/vscrollbar"
---

## I. create vscrollbar component through layaairide

### 1.1 Create VScrollBar

The VScrollBar component is a vertical scrollbar component.
When there is too much data to accommodate the display area, the end user can use the VScrollBar component to control the data portion displayed.
The scrollbar consists of four parts: a track map, a slider button and two arrow buttons.
Click on the VScrollBar component in the Resource Panel and drag it into the page editing area to add the VScrollBar component to the page.
Refer to the script interface for the VScrollBar component[VScrollBar API](/docs/en/2.x/api/VScrollBar.html)。
Examples of image resources for VScrollBar components:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-66fab591.png)<br/>

(Fig. 1)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-2-4d8ae3c2.png)<br/>
(Figure 2)
![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-3-3149d55b.png)<br/>
(Figure 3)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-4-71f233d6.png)<br/>
(Figure 4)

Drag and drop VScrollBar into the editor area to display the effect:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-5-3f769d8e.png)<br/>
(Fig. 5)

After setting the value of attribute max of VScrollBar to 10, the value of attribute min to 0, and the value of attribute value to 3, the display effect is as follows:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-6-0361a5bd.png)<br/>
(Fig. 6)

When running the program, you can drag the slider or click the arrow button to control the value of the progress bar:

![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-e0bf8360.gif)<br/>
(Figure 7)

Set the value of showButtons of VScrollBar to false:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-7-85466ea5.png)<br/>
(Figure 8)

The effect of running a program:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-e0bf8360.gif)<br/>
(Figure 9)

### 1.2 Common attributes of VScrollBar components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-8-d85db7f9.png)<br/>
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



 

 



## 2. Creating VScrollBar Components by Code

When we write code, we inevitably control the UI through code and create it.`UI_ScrollBar`Class, and set VScrollBar-related properties through code.

**Run the example effect:**
![5](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-3-7bfbae30.gif)<br/>
(Figure 11) Create VScrollBar from code

Other attributes of VScrollBar can also be set by code. The following sample code demonstrates how to create VScrollBar by code. Interested readers can set VScrollBar by code and create scrollbars that meet their needs.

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
        /*** Vertical scrollbar resources**/
		private skins:Array<string>=["res/ui/vscroll.png", 
								"res/ui/vscroll$bar.png", 
								"res/ui/vscroll$down.png",
								"res/ui/vscroll$up.png"];
        /***Note text box**/
        private promptText:Text;      	
		/**** Vertical scrollbar****/
		private vScrollBar:VScrollBar;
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
            //Create Vertical Scrollbar
			this.createVScroller();
        }
        /*** Create horizontal scrollbar***/
        private createVScroller():void 
        {
            //Example vertical scrollbar
            this.vScrollBar= new VScrollBar();
            //Load skin resources (other resources are named in accordance with norms and automatically loaded)
            this.vScrollBar.skin = "res/ui/vscroll.png";
            //Set width
            this.vScrollBar.width = 400;
            //Set Location
            this.vScrollBar.pos(150, 170);
            //Minimum scroll position number
            this.vScrollBar.min = 0;
            //High Scroll Location Number
            this.vScrollBar.max = 100;
            //Scroll Change Event Back
            this.vScrollBar.changeHandler = new Handler(this, this.onChange);
            //Load to stage.
            Laya.stage.addChild(this.vScrollBar);
            //Create Hint Information
            this.createPromptText(this.vScrollBar)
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
