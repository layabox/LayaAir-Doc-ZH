---
title: "The first program: display text “Hello Layabox”"
description: "LayaAir 1.x documentation for The first program: display text “Hello Layabox”."
slug: "layaair-js/2d/beginners/basic/helloworld"
draft: true
---

**[Note] before reading this article, you must read the "JS project and detailed the directory structure".**



Step 1：select the SRC right click, then left-click “New File”, and set up a HelloLayabox.js file in the src directory.

	![Image](/zh/1.x/layaair-js/2d-beginners-basic-helloworld-1-3f056aa1.png)<br/>




Step 2: Click open HelloLayabox.js src directory, began to write the following code:

```javascript
//Create stage, default background color black
Laya.init(600, 300); 
var txt = new Laya.Text(); 
//Set text content
txt.text = "Hello Layabox";  
//Set text color to white, default color to black
txt.color = "#ffffff";  
//Add text content to stage
Laya.stage.addChild(txt);
```



Step 3：After encoding, press F5 to compile, in the page that pops up, we can see the running result of the code, as the following figure shows:
	![Image](/zh/1.x/layaair-js/2d-beginners-basic-helloworld-2-79a6a444.png)<br/>




 Step 4：After the display is successful, close the display window. We continue to write code to make the text look beautiful. Continue to improve the code is as follows:

```java
//Create stage, default background color black
Laya.init(600, 300); 
var txt = new Laya.Text(); 
//Set text content
txt.text = "Hello Layabox";  
//Set text color
txt.color = "#FF0000";
//Set text font size in pixels
txt.fontSize    = 66;  
//Set Fontside
txt.stroke = 5;//描边为5像素
txt.strokeColor = "#FFFFFF";  
//Set to Bold
txt.bold = true;  
//Set the starting position for textX,Y
txt.pos(60,100);  
//Set the stage background color
Laya.stage.bgColor  = '#23238E';  
//Add text content to stage
Laya.stage.addChild(txt);
```



Step five： After the writing is completed, it is compiled again by F5, and the result of the beautification is as shown in the following figure.
	![Image](/zh/1.x/layaair-js/2d-beginners-basic-helloworld-3-618b7c84.png)<br/>


　　At this point, if you can follow this introductory tutorial and finish the display above, congratulations on your successful entry, we have completed the first LayaAir engine HTML5 program developed in JavaScript language. For more API use developed by the LayaAir engine, go to the Layabox Developer Center of the official website to see the tutorial.
