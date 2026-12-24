---
title: "CheckBox Attribute Details"
description: "LayaAir 2.x tutorial on CheckBox Attribute Details."
slug: "layaair-ts/ide/component-detailed/checkbox"
---

> Since many component attributes are generic, common and generic component attributes are`Inspector`This is described in the document. Read the Property Setter document before reading this article.

## 1. Creating CheckBox Components

The CheckBox component consists of two parts, the selection status box and the content description label. The selection status box must be an image resource labeled as text. When using the CheckBox component, you can either use only the selection status box or set only one label.

### 1.1 Reserve resources

The CheckBox component's selection box image is the skin of the CheckBox component, and the name of the image resource is usually used.`check`,`checkbox`Or to`check_`For prefix, as shown in Figure 1. CheckBox component resources are usually composed of three-state or two-state skin image components.

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-1-71196fe1.png)<br/> (Fig. 1)

*Tips: For component skin skins and polymorphic cutting stateNum, please see the Properties Setter document.*

### 1.2 Create CheckBox components directly with engine



Using LayaAir engine to create a CheckBox component is relatively simple. Usually it only takes a few steps to load resources, create a CheckBox instance, add CheckBox to the stage, and set the properties of the CheckBox component. Specific implementation refers to the following code and comments.

**Create an entry class GameMain. ts and write the following code:**


```typescript

// Program entrance
class GameMain{
    //Asset path
    private skin1:string = "checkbox.png";
    private skin2:string = "checkbox.png";
    constructor()
    {
        //Initialize engine, set width and turn on WebGL rendering mode
        Laya.init(600,400,Laya.WebGL);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        //Implementation of the onLoaded regression method after successful loading of resources
        Laya.loader.load([this.skin1,this.skin2],Laya.Handler.create(this,this.onLoaded));
    }
    private onLoaded():void{
        //Create a CheckBox instance cb1
			var cb1:Laya.CheckBox = new Laya.CheckBox(this.skin1);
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
			var cb2:Laya.CheckBox = new Laya.CheckBox(this.skin2);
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
new GameMain();
```


The code runs as shown in Figure 2.

![Motion Figure 2](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-2-b8dff17f.gif)<br/> (Motion 2)



**Tips:**For an introduction to the property interface of CheckBox components, please refer to[CheckBox API](/docs/en/2.x/api/CheckBox.html)。



## 2. Creating CheckBox Components through LayaAirIDE

### 2.1 Create CheckBox

Create a UI DEMO page, click Select`Resource Manager`Drag the CheckBox component resource in the scenario editor to successfully add the CheckBox component to the page, as shown in Figure 3-1.

![Figure 3-1](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-3-1-d45392a0.png)<br/>     (Figure 3-1)







### 2.2 Setting common properties of CheckBox

After creating the component, you can set the properties for the component through the property setter. For example, the default text of the CheckBox component is "label". We change the default text to "My Multiple Choice Box" and set the label label's color, status, font, size, etc. As shown in Figures 3-2 and 3-3.

![Figure 3-2](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-3-2-b71fad25.png)<br/>  (Figures 3-2)

![Figure 3-1](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-3-3-3c28a823.png)<br/> (Figure 3-3)



#### 2.2.1 Other label-related attributes

A kind of**Attribute name**A kind of**Function description**A kind of
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| label Align | Label alignment mode, default to center alignment. Note: invalid in checkbox|
| label Colors | represents the text color in each state of the label. Format: "upColor, overColor, downColor, disableColor". The default is "blue, green". A kind of
| labelBold | indicates whether the label text label is bold. A kind of
| labelFont | represents the font name of the text label, expressed as a string. IDE is optional. A kind of
| label Padding | represents the margin of a text label. Format: "upper margin, right margin, lower margin, left margin". A kind of
| labelSize | indicates the font size of the text label. A kind of
| label Stroke | Text stroke width (in pixels). The default value is 0, which means no edge strokes. A kind of
| label StrokeColor | Text edge color, represented as a string. The default value is“#000 000 "(black);"|
| StrkeColor | represents the edge color in each state. Format: "upColor, overColor, downColor, disableColor". A kind of



#### 2.2.2 On the Size of Multiple Choice Box and Nine Palaces

In particular, the sizeGrid is invalid in the CheckBox component.**Checkbox**The size needs to be set when making art resources.



#### 2.2.3 Skin and stateNum cooperate to exchange skin resources


 **Skin:**Select the image resources of the box. Similar to buttons, there are two or three-state art resources. IDE or program can be modified.

**StateNum:**Represents the state of the selection box. The multi-selection box component defaults to three states. If the multi-selection box art resources are changed to two states, as shown in Figure 4, the state value should be set to 2, and under normal circumstances, the multi-selection box should have at least two states.

![Figure 4](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-4-1bcd36db.png)<br/>  (Figure 4) A two-state art resource map

*Tips: In special cases, singletons can also be used. For example, a CheckBox component consisting of label text only.*

**Two-state CheckBox adjustment example:**

Next, let's replace our previous multiple-checkbox with another two-state "Music Switch" multiple-checkbox. Drag a two-state resource from the resource manager to the skin attribute, set stateNum to 2, modify label text to music, and adjust the font size and margin of label label tags. As shown in Fig. 5-1 and Fig. 5-2.



![Figure 5-1](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-5-1-8496e148.png)<br/> (Fig. 5-1)

![Figure 5-2](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-5-2-d7a93be7.png)<br/> (Fig. 5-2)



#### 2.2.4 Check selected by default

Boolean value, which indicates whether the multi-check box is selected or not, can be set by program call or IDE. After setting the value of selected attribute of CheckBox to true, the display effect is shown in Figure 6.

![Figure 6](/zh/2.x/layaair-ts/ide-component-detailed-checkbox-6-b1b7536f.png)<br/> (Fig. 6)

#### 2.2.5 Attribute toggle that cannot be set

Toggle decides whether to switch the display status of the component when it is pressed. In particular, this property should not be changed to false in the CheckBox component, otherwise it will become a button mode and will never be selected.
