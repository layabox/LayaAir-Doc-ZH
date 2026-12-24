---
title: "Additional scripts"
description: "LayaAir 1.x documentation for Additional scripts."
slug: "layaair-as3/ide/scriptuse/additionalscript"
draft: true
---

This is often the case in the development of a project: When official components can not provided the customers demand. For example, an extended Button component function. Add new attributes, also want to set the new property in the IDE. After LayaAirIDE1.4.0 version provides two ways: extended scripts and additional scripts.

	**Extended Script: ** In the way of inheritance, it expands a component function, implements own logic, even adds new properties, and displays new attributes in IDE, setting up new attributes visually.

	**Additional script: ** In a non-inherited way, an additional way to add some behavior to a component, add new properties, and display new properties in the IDE, the visual settings of new properties	

	With these extensions, developers can modify the behavior of components, add new attributes, visualize the combination of UI scenarios and codes, and add multiple extension scripts to the same scenario.

	**Difference between extended and additional scripts**: The extension script inherits from the component itself; the additional script adds a script controlling the component to the component itself, which can modify any property of the current component without inheritance.

	**In this article, we will detail the use of extended scripts by adding the same script to multiple components, moving them at different speeds and names. The final result is as shown below (fuzzy in the picture is caused by the recording software, real effect is smoother animated):**

![0](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-0-ae534308.gif)(Picture 0)

### 1. Making UI pages

	Create a new UI page named ExpandPage. Put a Box component on the UI page, put a picture and a text component in the Box component, name userN for the text component, set the size and alignment and save it. As shown in Figure 1:


![1](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-1-1d50ac88.png)(Picture 1)



### 2. Create an extension script and add a value to the component

	Right-click in the UI panel management - new script, select the extended script (you can create a UI page, select the script column), the script corresponds to the logical class that runs below the class name. as shown in picture 2:

![2](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-2-9433c9f5.png)(Picture 2)

	When you click the confirmation button, you will automatically generate a .Script file in the project panel, which will bring some common attributes. When you add the attribute, you can refer to these attribute templates, as shown in Figure 3.

![3](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-3-9ad971d9.png)(Picture 3)

Add the properties we need in the MonkeyScript tab as shown in Figure 4:

![4](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-4-294f0d30.png)(Picture 4)

Additional scripts to open the UI after editing is complete, in order to allow developers to see the changes more intuitively, in this Box will copy multiple to the UI interface, as shown in Figure 5:

![5](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-5-10b4aa66.png)(Picture 5)

Next, you will make a MonkeyScript extension script with Box drag-and-drop. We will find that a new component identifier will be added to the Box. At the same time, we can see the additional script's attribute information on the right column. as shown in Figure 6:

![6](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-6-eab4994c.gif)(Picture 6)

	Give to three coplanents spoke and use name assignment, the spokes in order, set to 1.2.3, individually, the name is a little bit, c: The object attacks of the same comboents are also different values.


### Code writing

After importing the project into FlashBuilder, open the ExpandPageUI file and find that there is a mistake, and no game.MonkeyScript can be found. As shown in Figure 7:

![7](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-7-f2174f2e.png)(Picture 7)

	This error do not worry, this is because the MonkeyScript script corresponding to the logic class is the need to create their own developers, because it has not been created, so the editor can not find, resulting in an error.

Next, we create a MonkeyScript class under the src/game package (if there is no game package, you need to create a game package in the SRC directory). After adding, it will be found that the errors in the ExpandPageUI class disappear, as shown in Figure 8:

![8](/zh/1.x/layaair-as3/ide-scriptuse-additionalscript-8-2809e82e.png)(Picture 8)

Write new properties in the extension script in MonkeyScript, all of the code is as follows:

It needs to define the owner or target properties, It is used to be an empty component reference.

```typescript
package game
{
	import laya.display.Sprite;
	import laya.ui.Label;
	/**
	 *Logical class for attachment scripts
	 * @author mengjia
	 * 
	 */	
	public class MonkeyScript
	{
		/**攻击速度**/
		public var speed:Number = 0;
		/**人物名称**/
		public var userName:String = "";
		/**记录状态**/		
		private var boo:Boolean = false;
		/**定义一个变量来接收Box组件实例**/		
		private var monkeyBox:Sprite;
		public function MonkeyScript()
		{
			
		}
		/**
		 *Sets the owner function to get directly to the example of the component that adds an additional script
		 * @param value
		 * 
		 */		
		public function set owner(value:*):void{
			monkeyBox = value;
			//Custom scripts have time-series problems, so add a delay here
			monkeyBox.frameOnce(2,this,onLoaded);
		}
		
		private function onLoaded():void
		{
			//Fetch the object with the name of the sub-elements
			var userN:Label = monkeyBox.getChildByName("userN") as Label;
			//Sets the value given in the property bar for text content
			userN.text = userName;
			monkeyBox.frameLoop(1,this,onLoop);
		}
		/**
		 *Set frame loop to move right and left
		 * 
		 */	
		private function onLoop():void
		{
			if(monkeyBox.x<=0){
				boo = false;
				monkeyBox.x+=speed;
			}
			else if(monkeyBox.x<Laya.stage.width-monkeyBox.width && boo == false){
				monkeyBox.x+=speed;
			}
			else if(monkeyBox.x>=Laya.stage.width-monkeyBox.width || boo == true){
				monkeyBox.x-=speed;
				boo = true;
			}
		}
	}
}
```

Finally instantiate the ExpandPageUI page in the entry class (** Note: You must preload the required resources ** before instantiating the UI interface), the code is as follows:

```typescript
package {
	import laya.media.SoundManager;
	import laya.utils.Handler;
	
	import ui.ExpandPageUI;

	public class LayaSample {
		
		public function LayaSample() {
			//Initialize Engine
			Laya.init(600, 700);
			//Set background color
			Laya.stage.bgColor = "#ffcccc";
			//Preload Resources
			Laya.loader.load("res/atlas/test.atlas",Handler.create(this,onLoaded));
			
		}		
		
		private function onLoaded():void
		{
			//Example UI Interface
			var ExpandPage:ExpandPageUI = new ExpandPageUI();
			//Add to stage
			Laya.stage.addChild(ExpandPage);
			
		}
	}
}
```

The final result is shown in Figure 0 at the beginning of the article.
