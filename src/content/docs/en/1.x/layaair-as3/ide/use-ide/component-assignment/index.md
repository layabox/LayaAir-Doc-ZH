---
title: "3. Dynamic value for components"
description: "LayaAir 1.x documentation for 3. Dynamic value for components."
slug: "layaair-as3/ide/use-ide/component-assignment"
draft: true
---

The usual fixed values, we set components in the IDE attribute setup, but in many cases, such as the list (List) component, you need to give dynamic value to components. Here we start to describe how to dynamically modify the attribute values of components.

DataSource is one of the basic attributes of the component defined by Component, which is achieved by all components derived from the Component class, and it is up to him that we achieve dynamic attribution. DataSource has both the default attribute and the assigned attribute model, which is described below in an example.

### #3.1 Create a simple UI DEMO

**Edit UI**

Create a first`ComponentDemo.ui`, and open the UI page.`资源管理器`# In one #`label`Component and one`clip`Component Drag`场景编辑器`, the initial properties are finally set.

`var`It has to be set. To give dynamic value to components in the project code, it needs to be passed.`var`Sets the global variable. Here we will`label`var of the component set to`lab`，`clip`var of the component set to`numb`。

By default`label`Smaller fonts. Here, for presentation purposes, we will.`label`Component`fontSize`Attribute value set to`50`。

IDE brought it to me.`clip`The sliced component is by`0-9`There are 10 numbers, so we're going to have to cut the number of X axes of the bitmap.`clipX`) Set As`10`，

When you have set the initial attribute, the effect in IDE is shown in figure 4.

![Figure 4](/zh/1.x/layaair-as3/ide-use-ide-component-assignment-4-833cbe41.png) <br /> (Figure 4)

**Write Codes**

After exporting UI using the shortcut F12, we switch to the project encoding mode to create an entry class for ComponentDemo.as (set to default application). Then encode as follows:

```java
package
{
	import laya.ui.Image;
	import laya.utils.Handler;
	import laya.webgl.WebGL;	
	import ui.ComponentDemoUI;

	public class ComponentDemo
	{
		public function ComponentDemo()
		{
			Laya.init(1334,750, WebGL);
			Laya.stage.bgColor = "#ffffff";
			//Implement the onLoad echo method after loading the Atlas successfully
			Laya.loader.load("res/atlas/comp.atlas", Handler.create(this, onLoaded));
		}
		
		private function onLoaded():void {
			//Create an UI instance
			var comp:ComponentDemoUI = new ComponentDemoUI();

			//Add to the stage display
			Laya.stage.addChild(comp);
		}
	}
}
```

Run effects on the page and IDE from one to the other, as shown in figure 5:

![Figure 5](/zh/1.x/layaair-as3/ide-use-ide-component-assignment-5-bb3ca4ba.png) <br />(Figure 5)



#### 3.1.2 Estimation of components by default attribute

The IDE has a default attribute in its own base component, which is given to the component by direct value to the component by dataSource and does not require the designation of the component ' s attribute name, which would be easier if only the default properties of the component were to be dynamically modified.

Here we give the default component in figure 5. The modified code is as follows:

```java
package
{
	import laya.ui.Image;
	import laya.utils.Handler;
	import laya.webgl.WebGL;	
	import ui.ComponentDemoUI;

	public class ComponentDemo
	{
		public function ComponentDemo()
		{
			Laya.init(1334,750, WebGL);
			Laya.stage.bgColor = "#ffffff";
			//Implement the onLoad echo method after loading the Atlas successfully
			Laya.loader.load("./res/atlas/comp.atlas", Handler.create(this, onLoaded));
		}
		
		private function onLoaded():void {
			//Create an UI instance
			var comp:ComponentDemoUI = new ComponentDemoUI();
			
			//Set the component default attribute value for the label component
			comp.lab.dataSource = "LayaAir";
			
			//Set component default attribute values for clip components
			comp.numb.dataSource = 6;
			
			//Add to the stage display
			Laya.stage.addChild(comp);
		}
	}
}
```

The effects of running on the page are shown in figure 6:

![Figure 6](/zh/1.x/layaair-as3/ide-use-ide-component-assignment-6-a63928d7.png) <br /> (Figure 6)

By way of the code comment, we see that the components are assigned value by simply simple code. But if we compare carefully, it is easy to see that the default attribute for the label component is text, and the default attribute for the clip component is index. So, what is the default attribute for the other components?

Here's a list of the default properties of the components.

| Component Name         | Default Properties          |
| ----------- | ------------- |
| Button      | label         |
| LinkButton  | label         |
| RadioButton | label         |
| Label       | text          |
| TextInput   | text          |
| TextArea    | text          |
| ComboBox    | selectedIndex |
| Tab         | selectedIndex |
| RadioGroup  | selectedIndex |
| ViewStack   | selectedIndex |
| List        | selectedIndex |
| Clip        | index         |
| ProgressBar | value         |
| Scroll      | value         |
| Slider      | value         |
| CheckBox    | selected      |
| Image       | skin          |



### 3.1.3 Specifies attributes as component attributions
