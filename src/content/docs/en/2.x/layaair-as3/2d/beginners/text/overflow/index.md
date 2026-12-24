---
title: "Processing beyond Text Area-Scrolling Text"
description: "LayaAir 2.x tutorial on Processing beyond Text Area-Scrolling Text."
slug: "layaair-as3/2d/beginners/text/overflow"
draft: true
---

When adding content, the text can't help but go beyond the text area we set. At this time, we need to process the text. Otherwise, the content may go beyond our stage.

API parameters used in Laya. display. text:

![1](/zh/2.x/layaair-ts/2d-beginners-text-overflow-1-8a286f19.png)</br>

Hidden: Does not display characters beyond the text field.

Visible: No cutting.

Scroll: Does not display character pixels outside the text domain, and supports scroll interfaces.


```typescript

package
{
	import laya.display.Text;
	import laya.webgl.WebGL;
	public class Text_AutoSize
	{
		public function Text_AutoSize()
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(550, 400, WebGL);
			setup();
		}
		private function setup():void
		{
			var t1:Text = createText();
			//Set No Crop
			t1.overflow = Text.VISIBLE;
			t1.pos(10, 10);
			var t2:Text= createText();
			//Sets character pixels that do not display text extraterritorially
			t2.overflow = Text.SCROLL;
			t2.pos(10, 110);
			var t3 = createText();
			//Sets not to display characters beyond the text field
			t3.overflow = Text.HIDDEN;
			t3.pos(10, 210);
		}
		private function createText():Text
		{
			var txt:Text= new Text();
			txt.text = 
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！";
			txt.borderColor = "#FFFF00";
			//Autocuts the area after setting the width
			txt.size(300, 50);
			txt.fontSize = 20;
			txt.color = "#ffffff";
			Laya.stage.addChild(txt);
			return txt;
		}
	}
}
```


![2](/zh/2.x/layaair-ts/2d-beginners-text-overflow-2-fe4ff0f6.png)</br>

It can be seen that there are three different methods for text processing, each of which has its own advantages and disadvantages, and the highest performance ratio is hidden.

In addition to setting overflow for text area, scrollX and scrollY can be used to scroll the text viewport and display the whole text content by scrolling the text.

If you want to realize scrolling text, you need to use overflow = text.scrollto use text.hidden, even if you set scrolling, it has no effect.


```typescript

package 
{
	import laya.display.Text;
	import laya.events.Event;
	import laya.utils.Browser;
	import laya.webgl.WebGL;
	public class Text_Scroll 
	{
		private var txt:Text;
		private var prevX:Number = 0;
		private var prevY:Number = 0;
		public function Text_Scroll() 
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(Browser.clientWidth, Browser.clientHeight, WebGL);
			createText();
		}
		private function createText():void
		{
			txt = new Text();
			txt.overflow = Text.SCROLL;
			txt.text = 
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！\n" +
				"Layabox是HTML5引擎技术提供商与优秀的游戏发行商，面向AS/JS/TS开发者提供HTML5开发技术方案！";
			txt.size(200, 100);
			txt.x = Laya.stage.width - txt.width >> 1;
			txt.y = Laya.stage.height - txt.height >> 1;
			txt.borderColor = "#FFFF00";
			txt.fontSize = 20;
			txt.color = "#ffffff";
			Laya.stage.addChild(txt);
			txt.on(Event.MOUSE_DOWN, this, startScrollText);
		}
		/* Start Scrolling Text */
		private function startScrollText(e:Event):void
		{
			prevX = txt.mouseX;
			prevY = txt.mouseY;
			Laya.stage.on(Event.MOUSE_MOVE, this, scrollText);
			Laya.stage.on(Event.MOUSE_UP, this, finishScrollText);
		}
		/* Stop Scrolling Text */
		private function finishScrollText(e:Event):void
		{
			Laya.stage.off(Event.MOUSE_MOVE, this, scrollText);
			Laya.stage.off(Event.MOUSE_UP, this, finishScrollText);
		}
		/* Mouse Scroll Text */
		private function scrollText(e:Event):void
		{
			var nowX:Number = txt.mouseX;
			var nowY:Number = txt.mouseY;
			txt.scrollX += prevX - nowX;
			txt.scrollY += prevY - nowY;
			prevX = nowX;
			prevY = nowY;
		}
	}
}
```


![3](/zh/2.x/layaair-ts/2d-beginners-text-overflow-3-1f4311e7.png)</br>

![4](/zh/2.x/layaair-ts/2d-beginners-text-overflow-4-350fcf2c.png)</br>

Here we show more text content by scrolling text. In actual coding, overflow is used in three ways according to the needs of the project. There are also automatic line breaking and scrolling text to process the text.
