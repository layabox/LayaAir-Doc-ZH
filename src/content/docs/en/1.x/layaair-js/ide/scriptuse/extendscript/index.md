---
title: "Extended scripts"
description: "LayaAir 1.x documentation for Extended scripts."
slug: "layaair-js/ide/scriptuse/extendscript"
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

![2](/zh/1.x/layaair-as3/ide-scriptuse-extendscript-2-469a298c.png)(picture 2)

	Click the OK button in the project panel will automatically generate a. Prop file. There are some common properties in this file, which can be referred to when new attributes are added, as shown in Figure 3.

![3](/zh/1.x/layaair-as3/ide-scriptuse-extendscript-3-2c19aac2.png)(picture 3)

Add the attributes we need in the MonkeyProp label, as shown in Figure 4.

![4](/zh/1.x/layaair-as3/ide-scriptuse-extendscript-4-a77ba852.png)(picture 4)

	The extension script editor opens the UI interface to enable developers to see changes more intuitively, here to copy multiple Box copies to the UI interface, as shown in Figure 5:

![5](/zh/1.x/layaair-as3/ide-scriptuse-extendscript-5-14c3a144.png)(picture 5)

Next, you will make a MonkeyProp.prop extension script with Box drag-and-drop, as shown in Figure 6:

![6](/zh/1.x/layaair-as3/ide-scriptuse-extendscript-6-e613808e.gif)(picture 6)

	After dragging and dropping on the component, there is no change in the hierarchical list and UI interface, but you will see the new properties in the right property bar of the Box component. As shown in Figure 7:

![7](/zh/1.x/layaair-as3/ide-scriptuse-extendscript-7-2f75254a.png)(picture 7)

	Give three coplanents spoke and use the name assignment, the spokes in order, set to 1.2.3, directly, the name is a little, b, c: the object attacks of the same coplanents are also different values.



### 3. Code writing

After importing the project into FlashBuilder Open ExpandPageUI file will find an error, can not find game.MonkeyProp. As shown in Figure 8:

![8](/zh/1.x/layaair-js/ide-scriptuse-extendscript-8-737a0ca8.png)(Picture 8)

	This error do not worry, this is because the project MonkeyProp script corresponding to the logic class is the need to create their own developers, because it has not been created, so the editor can not find, resulting in an error.

	Next, we create a game package in the src directory and create a MonkeyProp class in the game package. After adding you will find ExpandPageUI file error disappears, as shown in Figure 9:

![9](/zh/1.x/layaair-js/ide-scriptuse-extendscript-9-fd3d0fcc.png)(picture 9)

Write new properties in the extension script in MonkeyProp, all of the code is as follows:


```typescript
var game;
(function (game) {
    var MonkeyProp = (function (_super) {
        /**攻击速度（也可以不用定义该变量，在这里定义是为了打开该类的时候能够一目了然的看到对应的脚本中添加了哪些属性）**/
        var speed = 0;
        /**人物名称（也可以不用定义该变量，在这里定义是为了打开该类的时候能够一目了然的看到对应的脚本中添加了哪些属性）**/
        var userName = "";
        /**记录状态**/
        MonkeyProp.boo = false;
        function MonkeyProp() {
            MonkeyProp.super(this);
            //Custom scripts have time-series problems, so add a delay here
            this.frameOnce(2, this, onFrame);
        }
        Laya.class(MonkeyProp, "game.MonkeyProp", _super);
        function onFrame() {
            //Fetch the object with the name of the sub-elements
            var userN = this.getChildByName("userN");
            //Sets the value given in the property bar for text content
            userN.text = this.userName;
            this.frameLoop(1, this, onLoop);
        }
        /*
        设置帧循环，实现左右移动
        */
        function onLoop() {
            if (this.x <= 0) {
                MonkeyProp.boo = false;
                this.x += this.speed;
            }
            else if (this.x < Laya.stage.width - this.width && MonkeyProp.boo == false) {
                this.x += this.speed;
            }
            else if (this.x >= Laya.stage.width - this.width || MonkeyProp.boo == true) {
                this.x -= this.speed;
                MonkeyProp.boo = true;
            }
        }
        return MonkeyProp;
    })(Laya.Box);
})(game || (game = {}));
```

Finally instantiate the ExpandPageUI page in the entry class (**Note: You must preload the required resources before instantiating the UI interface  **）, The code is as follows:

```typescript
//Initialize Engine
Laya.init(600, 700);
//Set background color
Laya.stage.bgColor = "#ffcccc";
//Preload Resources
Laya.loader.load("res/atlas/test.atlas", Laya.Handler.create(this, onLoaded));

function onLoaded() {
    //Example UI Interface
    var ExpandPage = new ui.ExpandPageUI();
    //Add to stage
    Laya.stage.addChild(ExpandPage);
}
```

The final result is shown in Figure 0 at the beginning of the article.
