---
title: "Fontclip component reference"
description: "LayaAir 2.x tutorial on Fontclip component reference."
slug: "layaair-as3/ide/component-detailed/fontclip"
draft: true
---

## 1. Understanding FontClip components

### 1.1 Demonstration of FontClip's Function and Effect

The new FontClip feature of LayaAir engine is more powerful, which is used to quickly switch a set of custom icons, text, numbers, etc. It is a functional combination of Clip slices and BitmapFont bitmap fonts.

Clip components can only display one slice of content, if they encounter more complex content, they need multiple Clip splicing, such as display countdown "50:46", we need five Clip combinations and add logical code to them respectively to achieve the effect. If you use a FontClip component, you only need one component and assign it a value of "50:46", and the amount of code will be much less.

BitmapFont bitmap font making is relatively troublesome and requires the use of third-party software, while the font style of third-party software is basically unable to produce, the font appears to be relatively single, rarely to achieve the desired effect of art. With FontClip, font style, size and color can be modified and made freely in image processing software, which is rich and changeable.

The following image is made by FontClip (Fig. 1). It can be assigned by switching between numbers and Chinese, and their font styles can be modified at will.

![Figure 1.gif](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-1-2a9e66bd.gif)<br/>(Figure 1) 




### 1.2 Skin Specification for FontClip Components

FontClip resource naming rule is fontClip_prefix name. Its resource is a resource group graph composed of a group of single graphs with the same width and height. As shown below, if the picture is too long, it can be arranged in multiple rows.



	  ![Photo 2.png](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-2-a18758c8.png)<br/>
(Figure 2)

* The skin of FontClip component can't use the Nine-palace property, so it is necessary to determine the actual application size when designing resources. Or scaling control through scaleX, scaleY*

### 1.3 Introduction to API of FontClip Component

For an introduction to FontClip's API, please refer to[http://layaair.ldc.layabox.com/api/index.html?category=Core&class=laya.ui.FontClip](/docs/en/2.x/api/FontClip.html)。





## 2. Creating FontClip Components through LayaAirIDE

### 2.1 Create FontClip

(Figure 2) According to the FontClip component naming rules, the resources in Figure 2 are named fontClip_num.png and fontClip_year.png respectively. Because the resource width in Figure 2 is too long, we modify it into two rows. In the IDE resource folder, drag and drop them into the scene editor, and add background resources and label components to achieve the following effect (Figure 3).



![Photo 3.png](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-3-90bab86b.png)<br/>
(Figure 3)



### 2.1 Adjust the sheet and value attributes of FontClipx components

When you drag and drop from Explorer and generate two FontClip components, select one of them and you can see that the sheet and value attributes have default values, but they are not entirely correct and need to be modified.

![Photo 4.png](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-4-3ea43388.png)<br/>

(Figure 4)

**Sheet:** 
The common attribute of sheet is the "bitmap content range" of components, which is the summary of the content we need to display. The content can be numbers, punctuation, symbols or Chinese. The default value is 0-9. However, its input content must correspond to the bitmap resources one by one, with the same order and total number, otherwise an error will occur.

If the bitmap resource of FontClip component is two or more rows, then the sheet content should add a "space" at the newline of the corresponding resource map, otherwise the value value will be set incorrectly. As for the Chinese bitmap resources in Figure 3, the contents in the sheet should be as follows: "Happy Year of Pigs, Dogs, Dogs, Monkeys, Snakes, Tigers, Rabbits, Dragons, Snakes, Horses, Monkeys and Pigs". The blanks should be added after "sheep".

**Value:**
Value is commonly used as the actual display content of components, which is part of the sheet summary content. It can be arbitrarily combined and matched by the sub-items in the summary content. If the input value is not found in the sheet content, it will not be displayed.







![Photo 5.gif](/zh/2.x/layaair-as3/ide-component-detailed-fontclip-5-344bf81c.gif)<br/>
(Fig. 5)



## 3. Controlling FontClip Component Switching Display by Code

In the above steps, we completed the component creation and combination in IDE, defined the variable fontClip_num for the digital year and the variable fontClip_year for the zodiac year. Next, we change FontClip through program code.

Save the page and press F12 to publish the page. After publishing, the TestPageUI.as class is generated in the project UI folder. We use it directly.

Running the following sample code, we can see that the effect is exactly the same as that shown in Figure 1.

**Sample code:**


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
		
		/** Test page containing the FontClip component**/
		private var testView:TestPageUI;
  		/** Number of calendar years**/
		private var year:int=2017;
		/*♪ Twelve lumbers ♪*/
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
