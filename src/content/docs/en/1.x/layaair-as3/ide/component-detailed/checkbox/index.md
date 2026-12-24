---
title: "CheckBox"
description: "LayaAir 1.x documentation for CheckBox."
slug: "layaair-as3/ide/component-detailed/checkbox"
draft: true
---

> CheckBox component explains that because many component properties are generic, common and generic component have been introduced in the `Property Setter` document. Please read the 《Property Setter》document before reading this article.

## 1. Creating CheckBox components

       CheckBox (checkbox) is composed of two parts, select the status box and content label label. The selection state box must be the picture resource, and the label is text. When you use the CheckBox component, you can only use the select state box, or you can only set a tag label.

### 1.1 Preparing resources

The selection box of the CheckBox component is the skin of the CheckBox component (skin), and the name of the picture resource is usually `check`,`checkbox` or `check_` prefix, as shown in figure 1. CheckBox component resources are typically composed of three or two state skin picture components.

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-1-71196fe1.png)<br/> （Picture 1）

*Tips: For component skin skin and polymorphic cutting stateNum, check the 《Property Setter》document.*

### 1.2 Creating CheckBox components directly with the engine



Using the LayaAir engine to create a CheckBox component is relatively simple and usually takes only a few steps to introduce `laya.ui.CheckBox` package path, load resources, create a CheckBox instance, add CheckBox to the stage, set the attributes of the CheckBox component. Specific implementations refer to the following code and annotations.

**Create an entry class ComponentDemo.as, write the following code:**

```java
package
{
	import laya.ui.CheckBox;
	import laya.utils.Handler;
	import laya.webgl.WebGL;	
	import ui.ComponentDemoUI;

	public class ComponentDemo
	{
      	//Asset path
		private var skin1:String="res/component/check.png";
		private var skin2:String ="res/component/check_2.png";
		
		public function ComponentDemo()
		{
          	//Initialize engine, set width and turn on WebGL rendering mode
			Laya.init(1334,750, WebGL);
			
			//Set the stage background color
			Laya.stage.bgColor = "#ffffff";
			//Implement the onLoad echo method after loading the Atlas successfully
			Laya.loader.load([skin1,skin2], Handler.create(this, onLoaded));

		}
		
		private function onLoaded():void {
			
			//Create a CheckBox instance cb1
			var cb1:CheckBox = new CheckBox(skin1);
			//Add to the stage display
			Laya.stage.addChild(cb1);			
			//Set the coordinates of the checkbox
			cb1.pos(300,200);			
			//Text Label Contents
			cb1.label="我是多选框1";
			//Text font size of label
			cb1.labelSize = 20;
            //Set as Default Selection
			cb1.selected = true; 

			//Create an extra CheckBox instance cb2
			var cb2:CheckBox = new CheckBox(skin2);
			//Add to the stage display
			Laya.stage.addChild(cb2);			
			//Set the coordinates of the checkbox
			cb2.pos(300,300);			
			//Text Label Contents
			cb2.label="我是多选框2";
			//Text font size of label
			cb2.labelSize = 20;
	
		}
	}
}
```

The performance of the code is shown in figure 2:

![Motion Figure 2](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-2-b8dff17f.gif) <br /> (Picture 2)



Please refer to its script interface.

**Tips:** CheckBox Please refer to the property interface of component [CheckBox API](/docs/en/1.x/api/CheckBox.html)。



## 2. Create CheckBox components through LayaAirIDE

### 2.1 Creating CheckBox

 Create a UI page for DEMO and click Select `Resource Manager` in CheckBox Component resources, dragged to the scene editor, that is, the CheckBox component is successfully added to the page, as shown in figure 3-1.

![Figure 3-1](/zh/1.x/layaair-as3/ide-component-detailed-checkbox-3-1-0ca61c73.png)<br/>     （Picture 3-1）



### 2.2 Setting CheckBox common attributes

When you create a component, you can set the property for the component through the attribute setter. For example, the CheckBox component of the default text is “label”，we will modify the default text for “multi check-box” and set the label label color, font, size, state. As shown in figures 3-2 and 3-3.

![Figure 3-2](/zh/1.x/layaair-as3/ide-component-detailed-checkbox-3-2-e718e486.png)<br/>  （Picture 3-2）
![Figure 3-1](/zh/1.x/layaair-as3/ide-component-detailed-checkbox-3-3-4f0978c1.png)<br/>（Picture 3-3）



#### 2.2.1 Other attributes related to label

| **Attribute name**          | **Functional description**                                 |
| ---------------- | ---------------------------------------- |
| labelAlign       | Label alignment mode, defaults to central alignment. Note: invalid in CheckBox            |
| labelColors      | Represents the text color of each state of the tag. format: "upColor,overColor,downColor,disableColor". The default is “blue, green” |
| labelBold        | Indicates whether the tag text label is bold.                          |
| labelFont        | Represents the font name of a text tag and is represented in a string. Optional in IDE.            |
| labelPadding     | Represents margins for text labels. format："Top margin, right margin, bottom margin, left margin".         |
| labelSize        | Indicates the font size of the text label.                             |
| labelStroke      | Text stroke width in pixels. The default value of 0, said no strokes.              |
| labelStrokeColor | Text stroke color, expressed as a string. The default is "#000000"（Black）;       |
| strokeColor      | Represents the stroke color in each state. format: "upColor,overColor,downColor,disableColor"。 |



#### 2.2.2  About the checkbox size and 9th sizeGrid

Need special note is 9th sizeGrid in CheckBox invalid in the component, **Checkbox** size of the art resources to be produced to set.



#### 2.2.3  Skin and stateNum for skin resources

 **skin：**  selection box's image assets. Similar to the button, two-state or three-state art resources. IDE or program can be modified.

**stateNum：** said the selection box, check box assembly defaults to three, if the checkbox art resources to two states, as shown in Figure 4, set the state value of 2, under normal circumstances the checkbox should have at least 2 state.

![Figure 4](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-4-1bcd36db.png)<br/>  （Picture 4）Two state art resource map
*Tips：In particular cases, a single state can also be used. For example, CheckBox components made up of label text only.*

**Example of two state CheckBox adjustment ：**

Below we this checkbox for another two states “Music switch” Checkbox. Drag a two state resource from the resource manager to the skin property, and set the stateNum to 2, modify the label text as music, and adjust the font size and margin of the label tag. As shown in figures 5-1 and 5-2.



![Figure 5-1](/zh/1.x/layaair-as3/ide-component-detailed-checkbox-5-1-ec480d43.png)<br/>  （Picture 5-1）

![Figure 5-2](/zh/1.x/layaair-as3/ide-component-detailed-checkbox-5-2-af7048b8.png)<br/>  （Picture 5-2）



#### 2.2.4 Default tick selected

A Boolean value, said whether the checkbox is selected, the program calls the selected or IDE settings, setting the CheckBox property to true, the display is shown in figure 6:

![Figure 6](/zh/1.x/layaair-as3/ide-component-detailed-checkbox-6-f6702c32.png)<br/>  （Picture 6）

#### 2.2.5 Toggle cannot be set

Toggle determines whether to switch the display status of the component when pressing. Special attention here is that this property should not be changed into false when it is CheckBox component, otherwise it will become a button mode and will never be chosen.
