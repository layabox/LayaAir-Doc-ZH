---
title: "Pop-up view component (Dialog)"
description: "Dialog is a pop-up view component, mainly used for pop-up panels."
slug: "ide/uieditor/dialog"
---

Dialog is a pop-up view component, mainly used for pop-up panels.

<span id="一通过layaair-ide创建dialog"></span>

## 1. Create Dialog through LayaAir IDE

<span id="11-创建dialog"></span>

### 1.1 Create Dialog

As shown in Figure 1-1, click to select the Dialog component in the widget panel, drag and drop it into the page editing area, or create it by right-clicking in the hierarchy window to add the Dialog component to the page.

<img src="/zh/3.0/ide/uieditor-dialog-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)



<span id="12-dialog属性介绍"></span>

### 1.2 Introduction to Dialog attributes

The unique attributes of Dialog are as follows:

![1-2](/zh/3.0/ide/uieditor-dialog-1-2.png)

(Figures 1-2)

| Attributes                             | Functions                                                         |
| -------------------------------- | ------------------------------------------------------------ |
| Automatic Destruction **autoDestroyAtClosed** | When the window view is closed, whether to destroy automatically (dismantling node and the resources used) is defaulted to false, which is inherited by the scene class. |
| Drag Region **dragArea**            | Drag Area (Form: x, y, width, height), default value is "0,0,0,0"        |
| Mode Window **isModal**             | Whether the mode window is the default false. When the mode window is used, click the window blank and automatically close the window |
| Show window effects **isShowEffect**    | Whether or not to show the pop-up effect, the default is to open the state. No pop-up at False, direct display of the window |
| Eject in Center **isPopupCenter**       | Specifies whether the dialogue box is centered and defaults to True. When it is false, it is populated at the coordinates of the top left corner. |
| Resource Group **group**               | Sets the grouping of resources, which allows the grouping of resources to be loaded or cleaned up           |

After setting the dragArea attribute, the Dialog can be dragged within the set value range. Set it to "0,0,100,100", the effect is as shown in the animation 1-3, the red area is the draggable area. After setting, you can only drag within the set value. Dragging in the area beyond the value is invalid.

<img src="/zh/3.0/ide/uieditor-dialog-1-3.webp" alt="1-3" style="zoom: 50%;" />

(Animation 1-3)



<span id="13-脚本控制dialog"></span>

### 1.3 Script control Dialog

<span id="131-创建弹窗"></span>

#### 1.3.1 Create pop-up window

Dialog's pop-up effect requires it to be used as the root node. You can create a 2D prefab Prefab2D in the project resource panel, as shown in Figure 1-4.

<img src="/zh/3.0/ide/uieditor-dialog-1-4.png" alt="1-4" style="zoom:80%;" />

(Figures 1-4)

Double-click Prefab2D enters the edit interface. Right click root node, select " Convert node type ", and select `UI->Dialog`, as shown in figure 1-5.

<img src="/zh/3.0/ide/uieditor-dialog-1-5.webp" alt="1-5" style="zoom:80%;" />

(Animation 1-5)

Then, you can create a pop-up page in the editing interface of the prefab. The result is shown in Figure 1-6.

<img src="/zh/3.0/ide/uieditor-dialog-1-6.png" alt="1-6" style="zoom: 60%;" />

(Figures 1-6)

> The UI image resource in the figure is from "2D getting started example".



<span id="132-设置关闭按钮"></span>

#### 1.3.2 Set the close button

In the pop-up page, there is a close button (closeBtn), and a script needs to be added to implement the logic of closing the page. As shown in the animated picture 1-7, check the define variable option of closeBtn, and then double-click "UI Runtime" of Prefab2D to create a UI component script.

<img src="/zh/3.0/ide/uieditor-dialog-1-7.webp" alt="1-7" style="zoom: 50%;" />

(Animation 1-7)

After saving the scene, add the following code in RuntimeScript.ts:

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {

    onAwake(): void {
        this.closeBtn.on(Laya.Event.CLICK, this, () => {
            this.close();
        });
    }
    
}
```



<span id="133-关联场景"></span>

#### 1.3.3 Related scenarios

After setting up the pop-up window, you need to use code to associate the Dialog with the scene tube that needs to use the Dialog. Return to the initial scene Scene and add a custom component script in the property settings panel of Scene2D. Add the following code to pop up the Dialog page after a mouse click:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    //Execute after mouse click
    onMouseClick(): void {
        //Use Prefab to convert node to Dialog
        Laya.loader.load("resources/Prefab2D.lh").then(res => {
            let dlg: Laya.Dialog = res.create();
            dlg.open();
        });
    }
}
```

The running effect is as follows:

<img src="/zh/3.0/ide/uieditor-dialog-1-8.webp" alt="1-8" style="zoom:50%;" />

(GIF)



<span id="二通过代码创建dialog"></span>

## 2. Create Dialog through code

When writing code, it is necessary to control UI by code, create class `UI_Dialog` and set the relevant program by code for Dialog. Example:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Dialog extends Laya.Script {

    private DIALOG_WIDTH: number = 220;
	private DIALOG_HEIGHT: number = 275;
	private CLOSE_BTN_WIDTH: number = 43;
	private CLOSE_BTN_PADDING: number = 5;

	private assets: any[];
    private dialog: Laya.Dialog;

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        // Photo resource from "Examples of Engine API Use"
		this.assets = ["resources/res/ui/dialog (1).png", "resources/res/ui/close.png"];
		Laya.loader.load(this.assets).then( ()=>{
            this.onSkinLoadComplete();
        } );
	}

	private onSkinLoadComplete(e: any = null): void {
		this.dialog = new Laya.Dialog();

		let bg: Laya.Image = new Laya.Image(this.assets[0]);
		this.dialog.addChild(bg);

		let button: Laya.Button = new Laya.Button(this.assets[1]);
		button.name = Laya.Dialog.CLOSE;
		button.pos(this.DIALOG_WIDTH - this.CLOSE_BTN_WIDTH - this.CLOSE_BTN_PADDING, this.CLOSE_BTN_PADDING);
		this.dialog.addChild(button);

		this.dialog.dragArea = "0,0," + this.DIALOG_WIDTH + "," + this.DIALOG_HEIGHT;
		this.dialog.open();
	}

	onDestroy(): void {
		if (this.dialog) {
			this.dialog.close();
		}
	}
}
```

The effect is shown in the following animation:

![2-1](/zh/3.0/ide/uieditor-dialog-2-1.webp)

(Animation 2-1)





