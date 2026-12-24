---
title: "FontClip Component Reference"
description: "LayaAir 1.x documentation for FontClip Component Reference."
slug: "layaair-as3/ide/component-detailed/fontclip"
draft: true
---

## 1. Understanding the FontClip component

### #1.1 FontClip Impact and Effect Demonstration        

       The new FontClip feature of the LayaAir engine is stronger and is used to quickly switch a group of custom icons, text, numbers, etc.. It is a functional combination of Clip slices and BitmapFont bitmap fonts.

	The Clip component shows only one slice of content, and if more complex content is encountered, multiple Clips are required, such as the countdown of "50:46," and we need five Clip combinations and logical code additions to each of them in order to be effective. And if the FontClip component is used, all we need is a component and we assign it a value of "50:46," and the code volume is much smaller.

	BitmapFont fonts are relatively cumbersome and require the use of third-party software, which is largely unmanageable in font styles, and which appear to be relatively homogeneous and rarely achieve the effects required for art. Using FontClip, font styles, sizes, colours can be modified at will and varied in image processing software.

	The image below produces the FontClip (figure 1), which can be converted to a given value in numbers and Chinese, and their font styles can be changed at any time.

        ![Figure 1.gif](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-1-2a9e66bd.gif)<br/>(Figure 1) 

    

### #1.2 skin (skin) regulation for FontClip components

	FontClip Resource Named FontClip_For the prefix, its resources are a resource group chart consisting of a single set of broad and identical maps, as shown below, which can be arranged more frequently if the picture is too long.

	  ![Photo 2.png](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-2-a18758c8.png)<br/>
       (Figure 2)  

*The skin of the FontClip assembly cannot use the nine-mode properties, so the size of the actual application is determined when the resource is designed. Or by scaleX, scaley.*     

### 1.3 Introduction to API for the FontClip component

API introduction to FontClip, please refer [http://layaair.ldc.layabox.com/api/index.html?category=Core&class=laya.ui.FontClip](/docs/en/1.x/api/FontClip.html)。





## #2. Create the FontClip component through LayaAirIDE

### #2.1 Create FontClip  

	The resource is named as fontClip according to the FontClip component naming rules._num.png，fontClip_Year.png, because the resources in figure 2 are too vast, we have been modified to two rows. The following effects are achieved by selecting the IDE resource folders for dragging them into the scene editor, with background resources and the label component added (figure 3).

        ![Photo 3.png](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-3-90bab86b.png)<br/>
      (Figure 3)



### #2.1 Adjust FontClipx Component Sheet, Value Properties

	When two FontClip components are dragged to completion from the resource manager, one of them is selected, and we can see that the shell properties and the value properties produce default values, but they are not entirely correct and need to be modified.

        ![Photo 4.png](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-4-3ea43388.png)<br/>
      (Figure 4)

**sheet：** 
The usual feature of the sheet is the "bit map content range" of the components. It is the sum of the content that we need to show, which can be numbers, punctuated, symbols or Chinese, defaulting to numbers 0-9, but the content of the input needs to correspond to the bitmap resource one, the order of the order, and the totals need to be the same, otherwise errors occur.

If the bitmap resource for the FontClip component is two or more rows, then the shell content should be added to the corresponding resource chart by a "space ", or else the value of the value would be wrong. If the Chinese bitmap resource in figure 3, the contents should be "Happily Happy Year" for the mouse and the mouse and the dragon and goat and after the "sheep".

**value：**
Value attributes are the actual contents of the components, which are part of the shell matrix, and can be combined with sub-items of the matrix. If the value entered is not found in the shell content, there will be no display.



        ![Photo 5.gif](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-5-344bf81c.gif)<br/>
      (Figure 5)



## #3 Toggle display of the FontClip component by code control

	In the above steps, we have completed the creation and combination of components in IDE and defined the variable for the digital year as the fontClip_Num, defining the variable for the year of birth as the fontClip_Year. Next we'll change FontClip through the program code.

	Saves the page, press F12 to publish it, and after it is published, the TestPageUI.as class is created in the project ui folder, and we use it directly.

	Runs the following example code, and we can see that the effect is fully consistent with (figure 1).

**Example code:**

```javascript
package {
	import laya.display.Stage;
	import laya.net.Loader;
	import laya.ui.RadioGroup;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	import ui.test.TestPageUI;
	
	import view.TestView;
	
	public class LayaUISample {
		
		/**包含FontClip组件的测试页面**/
		private var testView:TestPageUI;
  		/**公历年数**/
		private var year:int=2017;
		/**12生肖数组**/
		private var yearArr:Array=["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"];
		private var yearIndex:int=9;
		
		public function LayaUISample() 
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(1024, 720, WebGL);
			//Draw canvass to centre vertically
			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			//Draw canvas horizontally centred
			Laya.stage.alignH = Stage.ALIGN_CENTER;
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Background Colour
			Laya.stage.bgColor = "#232628";
			//Resource requirements for loading engines
			Laya.loader.load("res/atlas/comp.atlas", Handler.create(this, onLoaded));
		}
		
		private function onLoaded():void {
			//Example UI interface
			testView = new TestPageUI();
			//Load to stage.
			Laya.stage.addChild(testView);

          	//Annual Add Frame Cycles
			Laya.timer.loop(1000,this,onLoop);
		}
		private function onLoop():void
		{
			//Increase in A.D. Year
			year++;
			
			//Bitmap Font Slicing Update Year
			testView.fontClip_num.value=year.toString();
			//The number of years of agricultural life has increased.
			yearIndex++;
			//12 years of life.
			if(yearIndex>11) yearIndex=0;
			//Text Slicing Update, Happy New Year Update
			testView.fontClip_year.value=yearArr[yearIndex]+"年快乐";
			
			//More than 2,500 years to stop
			if(year>2500)
			{
				Laya.timer.clearAll(this);
			}
		}
	}
}
```
