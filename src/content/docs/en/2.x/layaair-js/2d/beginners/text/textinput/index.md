---
title: "TextInput Single Line Input & Multi Line Input"
description: "LayaAir 2.x tutorial on TextInput Single Line Input & Multi Line Input."
slug: "layaair-js/2d/beginners/text/textinput"
draft: true
---

TextInput is a UI component that is often used in games. TextInput is used whenever input is needed. Let's first look at the API of TextInput.

All API parameters in laya.ui.textInput:

![1](/zh/2.x/layaair-ts/2d-beginners-text-textinput-1-7c5a3d9e.png)</br>

Here we set up one-line input and multi-line input of text. One-line input can only be entered in one line, and multi-line input can be entered in the next line if the previous line is not full by return.


```javascript

//Initialize engine, switch to Canvas automatically when WebGL is not supported
Laya.init(640,800,Laya.WebGL);
//Set the background color for canvas
Laya.stage.bgColor = "#efefef";
Text_InputSingleline();
Text_InputMultiline();

function Text_InputSingleline(){
    var textInput = new Laya.TextInput("单行输入");//Creates a TextInput class example object.
    textInput.wordWrap = true;//Sets text breaks for text in textInput.
    textInput.fontSize = 30;//Sets the font size for textInput.
    textInput.x = 0;//Sets the value x of the properties of the textInput object to control the display position of the textInput object.
    textInput.y = 0;//Sets the value of the properties y of the textInput object to control the display position of the textInput object.
    textInput.width = 300;//Sets the width of textInput.
    textInput.height = 200;//Sets the height of textInput.
    textInput.bgColor = "#aabbcc";
    Laya.stage.addChild(textInput);//Adds textInput to the display list.
}
function Text_InputMultiline(){
    var textInput = new Laya.TextInput("多行输入");//Creates a TextInput class example object.
    textInput.fontSize = 30;//Sets the font size for textInput.
    textInput.wordWrap = true;//Sets text breaks for text in textInput.
    textInput.multiline = true;//Set textInput multiline input
    textInput.x = 0;//Sets the value x of the properties of the textInput object to control the display position of the textInput object.
    textInput.y = 300//Sets the value of the properties y of the textInput object to control the display position of the textInput object.
    textInput.width = 300;//Sets the width of textInput.
    textInput.height = 200;//Sets the height of textInput.
    textInput.bgColor = "#aabbcc";
    Laya.stage.addChild(textInput);//Adds textInput to the display list.
}
```


Operation results:

![2](/zh/2.x/layaair-js/2d-beginners-text-textinput-2-f18ceb7a.png)</br>

By setting multiline to true to open multi-line input, we achieve the effect of the above figure. Other parameters and text settings are basically the same. To set fonts and styles of different sizes as text settings, you can modify the parameter experience in the example above.
