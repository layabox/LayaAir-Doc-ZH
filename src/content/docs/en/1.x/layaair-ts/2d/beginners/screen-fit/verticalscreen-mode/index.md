---
title: "Automatically lock screen to landscape or portrait mode"
description: "LayaAir 1.x documentation for Automatically lock screen to landscape or portrait mode."
slug: "layaair-ts/2d/beginners/screen-fit/verticalscreen-mode"
draft: true
---

Through the automatic vertical settings of LayaAir, no matter how the mobile phone rotates, the horizontal direction of the game can always keep perpendicular to the longest edge of the browser display screen.

The API parameters for the screen orientation are shown below:

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-verticalscreen-mode-1-fc0b5147.png)<br/>
	Figure (1) Screen orientation adaptation

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-verticalscreen-mode-2-07f1f365.png)<br/>
	Figure (2) screenMode set the properties



The example code of LayaAir automatic vertical screen is as follows:

```typescript
module laya {
    import Stage = Laya.Stage;
    import Text = Laya.Text;
    import WebGL = Laya.WebGL;
 
    export class SmartScale_Portrait {
        constructor() {
            // Switch to Canvas automatically when WebGL is not supported
            Laya.init(200, 300, WebGL);
 
            Laya.stage.alignV = "middle";
            Laya.stage.alignH = "center";
 
            Laya.stage.scaleMode = "showall";
 
            //Automatically erects the screen so that the horizontal direction of the game remains vertical with the longest side of the screen displayed by the browser.
            Laya.stage.screenMode = "vertical";
 
            Laya.stage.bgColor = "#232628";
 
            this.showText();
        }
 
        private showText(): void {
            var text: Text = new Text();
 
            text.text = "游戏的水平方向";
            text.color = "gray";
            text.fontSize = 20;
 
            text.x = Laya.stage.width - text.width >> 1;
            text.y = Laya.stage.height - text.height >> 1;
 
            Laya.stage.addChild(text);
        }
    }
}
new laya.SmartScale_Portrait();
```


LayaAir automatically set vertical screen operation of the mobile phone is as follows:

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-verticalscreen-mode-3-6c16bea0.png)<br/>
	Figure (3) operation result after setting vertical screen : portrait mode



LayaAir automatically set horizontal screen operation of the mobile phone is as follows:

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-verticalscreen-mode-4-3c7a883e.png)<br/>
	Figure (4) operation result after setting horizontal screen :  landscape mode
