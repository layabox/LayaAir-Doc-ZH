---
title: "Text Alignment and Automatic Line Breaking"
description: "LayaAir 2.x tutorial on Text Alignment and Automatic Line Breaking."
slug: "layaair-as3/2d/beginners/text/textalign"
draft: true
---

As for alignment mode, it is mainly horizontal alignment and vertical alignment, which can make our text display in the middle of the text area. Let's first understand the parameter description of the API, and then introduce it through the sample code. API parameters for text style in laya. display. text:

![1](/zh/2.x/layaair-ts/2d-beginners-text-textalign-1-f0b5758e.png)</br>

![2](/zh/2.x/layaair-ts/2d-beginners-text-textalign-2-e7e8be75.png)</br>

![3](/zh/2.x/layaair-ts/2d-beginners-text-textalign-3-e26b7dd3.png)</br>

![4](/zh/2.x/layaair-ts/2d-beginners-text-textalign-4-3dd01882.png)</br>

In the code of setting font style for us, first set a text area for this text, and then set the text to be horizontally and vertically centered in the text area. Setting text alignment horizontally and vertically without setting text areas will not work.


```java

package
{
	import laya.display.Text;

	public class LayaSample
	{
		public function LayaSample()
		{
			//Initialize Engine
			Laya.init(1136,640);
			
			var txt:Text = new Text();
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
}
```


![5](/zh/2.x/layaair-ts/2d-beginners-text-textalign-5-67d7cc1c.png)</br>

If other alignment modes are needed in actual coding, please refer to the align and valign values in API to find the horizontal alignment mode and vertical alignment mode suitable for the project.

If the text content exceeds the text area we set, the content beyond the stage will not be displayed. At this time, we need to use automatic line wrapping to display our long text.

API parameters:

![6](/zh/2.x/layaair-ts/2d-beginners-text-textalign-6-71bee357.png)</br>

In the above code, set the text content of TXT a little more, and then add the code of automatic line breaking.

To set the width and height of the text area, otherwise the text will be automatically wrapped according to the default text width. The code is as follows:


```java

package
{
	import laya.display.Text;

	public class LayaSample
	{
		public function LayaSample()
		{
			//Initialize Engine
			Laya.init(1136,640);
			
			var txt:Text = new Text();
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
}
```


![7](/zh/2.x/layaair-ts/2d-beginners-text-textalign-7-0264bbbd.png)</br>

Here you can see that the automatic line break we set has been implemented, and all the text is displayed in this text area.
