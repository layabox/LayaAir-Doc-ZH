---
title: "TextInput Single Line Input & Multi Line Input"
description: "LayaAir 2.x tutorial on TextInput Single Line Input & Multi Line Input."
slug: "layaair-ts/2d/beginners/text/textinput"
---

TextInput is a UI component that is often used in games. TextInput is used whenever input is needed. Let's first look at the API of TextInput.

All API parameters in laya.ui.textInput:

![1](/zh/2.x/layaair-ts/2d-beginners-text-textinput-1-7c5a3d9e.png)</br>

Here we set up one-line input and multi-line input of text. One-line input can only be entered in one line, and multi-line input can be entered in the next line if the previous line is not full by return.


```typescript

module laya {
    import Input = Laya.Input;
    import Stage = Laya.Stage;
    import Browser = Laya.Browser;
    import WebGL = Laya.WebGL;
    export class HelloLayabox {
 
      constructor() {
            // Switch to Canvas automatically when WebGL is not supported
            Laya.init(Browser.clientWidth, Browser.clientHeight, WebGL);
 
            Laya.stage.alignV = Stage.ALIGN_MIDDLE;
            Laya.stage.alignH = Stage.ALIGN_CENTER;

            Laya.stage.scaleMode = "showall";
            Laya.stage.bgColor = "#232628";

            this.createSingleInput();
            this.createMultiInput();
        }

       private createSingleInput(): void {
            var inputText: Input = new Input();

            inputText.size(350, 100);
            inputText.x = Laya.stage.width - inputText.width >> 1;
            inputText.y = (Laya.stage.height - inputText.height >> 1) - 100;

            // Move End Input Reminder
            inputText.prompt = "Type some word...";
 
            // Set Font Styles
            inputText.bold = true;
            inputText.bgColor = "#666666";
            inputText.color = "#ffffff";
            inputText.fontSize = 20;
            Laya.stage.addChild(inputText);
        }
        private createMultiInput(): void {
            var inputText: Input = new Input();

            // Move End Input Reminder
            inputText.prompt = "Type some word...";
            //Multiline Inputs
            inputText.multiline = true;
            inputText.wordWrap = true;

            inputText.size(350, 100);
            inputText.x = Laya.stage.width - inputText.width >> 1;
            inputText.y = (Laya.stage.height - inputText.height >> 1) +100;
            inputText.padding = [2, 2, 2, 2];

            inputText.bgColor = "#666666";
            inputText.color = "#ffffff";
            inputText.fontSize = 20;

            Laya.stage.addChild(inputText);
        }
    }
}
new laya.HelloLayabox();
```


Operation results:

![2](/zh/2.x/layaair-ts/2d-beginners-text-textinput-2-318fbc04.png)</br>
