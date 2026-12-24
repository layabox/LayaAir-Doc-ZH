---
title: "TextInput Single Line Input & Multi Line Input"
description: "LayaAir 2.x tutorial on TextInput Single Line Input & Multi Line Input."
slug: "layaair-as3/2d/beginners/text/textinput"
draft: true
---

Text input box is a UI component that we often use in our games. Whenever we need input, we need to use textInput class. Let's first look at the API of TextInput class.

All API parameters in Laya.ui.textInput:

![image.png](/zh/2.x/layaair-ts/2d-beginners-text-textinput-1-7c5a3d9e.png)

Here we set up one-line input and multi-line input of text. One-line input can only be entered in one line, and multi-line input can be entered in the next line if the previous line is not full by return.


```java

package
 
{
  import laya.display.Stage;
  import laya.ui.TextInput;
  public class TextInput_Example
 
  {
 
  public function TextInput_Example()
 
  {

    Laya.init(640, 800);//Sets the game sheet width and rendering mode.

    Laya.stage.bgColor = "#efefef";//Sets the background colour for the canvas.

    Text_InputSingleline ()
    Text_InputMultiline();
 
  }
   
  private function Text_InputSingleline():void 
  {
    var textInput:TextInput = new TextInput("单行输入");//Creates a TextInput class example object.
    textInput.wordWrap = true;//Sets text breaks for text in textInput.
    textInput.fontSize = 30;//Sets the font size for textInput.
    textInput.x = 0;//Sets the value x of the properties of the textInput object to control the display position of the textInput object.
    textInput.y = 0;//Sets the value of the properties y of the textInput object to control the display position of the textInput object.
    textInput.width = 300;//Sets the width of textInput.
    textInput.height = 200;//Sets the height of textInput.
    textInput.bgColor = "#c30c30";
    Laya.stage.addChild(textInput);//Adds textInput to the display list.
  }
 
  private function Text_InputMultiline():void
  {
    var textInput:TextInput = new TextInput("多行输入");//Creates a TextInput class example object.
    textInput.fontSize = 30;//Sets the font size for textInput.
    textInput.wordWrap = true;//Sets text breaks for text in textInput.
    textInput.multiline = true;//Set textInput multiline input
    textInput.x = 0;//Sets the value x of the properties of the textInput object to control the display position of the textInput object.
    textInput.y = 300//Sets the value of the properties y of the textInput object to control the display position of the textInput object.
    textInput.width = 300;//Sets the width of textInput.
    textInput.height = 200;//Sets the height of textInput.
    textInput.bgColor = "#c30c30";
    Laya.stage.addChild(textInput);//Adds textInput to the display list.
  }
 
  }
 
}
```


Operation results:

![blob.png](/zh/2.x/layaair-as3/2d-beginners-text-textinput-2.png)

By setting our multiline to open multi-line input for true, we can achieve the effect of our graph. Other parameters and text settings are basically the same. To set fonts and styles of different sizes as text settings, you can modify the parameter experience in the example above.
