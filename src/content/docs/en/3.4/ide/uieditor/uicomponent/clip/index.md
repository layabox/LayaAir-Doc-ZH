---
title: "Bitmap slice component (Clip)"
description: "Clip component can be used to play an animation of a slice, and to show a frame of an animation of a slice. Clip can divide a picture by horizontally divided number ClipX, vertically separated number ClipY, or horizontally split the width of each slice ClipWidth, vertically divided height of each slice ClipHeight, left to right, top to bottom, split into a slice animation."
slug: "ide/uieditor/uicomponent/clip"
---

Clip component can be used to play an animation of a slice, and to display an animation of a slice. Clip can divide a picture by horizontally divided number ClipX, vertically separated number ClipY, or horizontally split the width of each slice ClipWidth, vertically divided height of each slice ClipHeight, left to right, top to bottom, split to a slice animation. Clip's Script interface reference [Clip API](/docs/en/3.4/api/Clip.html).

<span id="一通过layaair-ide创建clip组件"></span>

##  1. Create Clip component through LayaAir IDE

<span id="11-创建clip"></span>

### 1.1 Create Clip

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

![1-1](/zh/3.0/ide/uieditor-uicomponent-clip-1-1.png)

(Figures 1-1)

In the created project, LayaAir will come with a resource example of the Clip component (clip_num.png), as shown in Figure 1-2.

![1-2](/zh/3.0/ide/uieditor-uicomponent-clip-1-2.png)

(Figures 1-2)



<span id="12-clip-组件的常用属性"></span>

### 1.2 Common properties of Clip component

The unique properties of the Clip component are as follows:

![1-3](/zh/3.0/ide/uieditor-uicomponent-clip-1-3.png)

(Figures 1-3)

| **Attributes**                    | **Function description**                                                 |
| --------------------------- | ------------------------------------------------------------ |
| Autoplay **autoPlay**       | Boolean value indicates whether the current slice animated picture is played automatically.                       |
| Based on wide slices **clipBySize** | Defaults to flase, i.e., split by number of X, Y axes, and then tick by width, as detailed in the table. |
| Slice Width **clipWidth**      | The width of each slice when the image resource is split horizontally.                         |
| Slice height **clipHeight**     | The height of each slice when the picture resource is divided vertically.                         |
| Number of X Axis **clipX**           | When you divide the picture resources horizontally, the number of parts that are cut across the same width.                         |
| Number of Y axes **clipY**           | When vertically divides photo resources, the number of fractions is high.                         |
| Index **index**              | Animation of the slice is currently shown as animated frame index.                                 |
| Time lag **interval**       | The time interval between the animated slices.                                     |
| texture  **skin**               | The animated texture of the slice.                                             |
| 9th Mt. **sizeGrid**         | A valid mesh data for the image resource (Nix mesh data).                       |
| Resource Group **group**          | Load groups, which can be set up to manage resources by group.                           |

Click to switch bits to bits partition by wide slice, and to split slices by wide width, where we enter 26 to split the original picture of 260 pixel width into 10. As shown in Figure 1-4:

![1-5](/zh/3.3/ide/uieditor-uicomponent-clip-1-4.png)

(Figures 1-4)

If not ticked on broad slices, setting the number of X axes at 10 would equalize the 10 numeric equivalents to achieve the desired effect, as follows:

![1-5](/zh/3.0/ide/uieditor-uicomponent-clip-1-5.png)

(Figures 1-5)



<span id="13-脚本控制clip"></span>

### 1.3 Script Control Clip

Sometimes, to set Clip-related properties through code, you need to use a script. In the Scene2D property settings panel, add a custom component script. Then, drag the Clip component into its exposed property entry. Here is a sample code to implement script control Clip:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Clip })
    public clip: Laya.Clip;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.clip.pos(Laya.stage.width >> 1, Laya.stage.height >> 1); // Location
        this.clip.skin = "atlas/comp/clip_num.png"; // Skin
        this.clip.interval = 1000; // A thousand milliseconds of animated time between slices
        this.clip.clipX = 10; // Number of slices x axes
        this.clip.autoPlay = true; // Animated Autoplay
    }
}
```



<span id="二通过代码创建clip组件"></span>

##  2. Create Clip component through code

When writing code, it is necessary to control UI by code, create the `UI_Clip` class, and set Clip-related compliance by code.

Create a counter through code and run the sample effect:

![2-1](/zh/3.0/ide/uieditor-uicomponent-clip-2-1.gif)

(Animation 2-1)

Example description:

![2-2](/zh/3.0/ide/uieditor-uicomponent-clip-2-2.png)

(Figures 2-2)

Other properties of Clip can also be set through code. The above example demonstrates how to obtain the updated clip.clipX slice every second through a timer, and realize the function of the timer by updating the number every second. Interested readers can set the Clip by themselves through code. , create a Clip that meets the needs of your project.

> Note: The image resource type needs to be set to 'sprite texture '.

**Sample code:**

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Clip extends Laya.Script {

    // The following resources are from "Examples of Engine API Use"
    private buttonSkin: string = "resources/res/ui/button-7.png";
    private clipSkin: string = "resources/res/ui/num0-9.png";
    private bgSkin: string = "resources/res/ui/coutDown.png";

    counter: any;
    controller: any;
    currFrame: any;


    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        Laya.loader.load([this.buttonSkin, this.clipSkin, this.bgSkin]).then( ()=>{
            this.onSkinLoaded();
        } );
    }

    private onSkinLoaded(e: any = null): void {
        this.showBg();
        this.createTimerAnimation();
        this.showTotalSeconds();
        this.createController();
    }

    private showBg(): void {
        var bg: Laya.Image = new Laya.Image(this.bgSkin);
        bg.size(224, 302);
        bg.pos(Laya.stage.width - bg.width >> 1, Laya.stage.height - bg.height >> 1);
        this.owner.addChild(bg);
    }

    private createTimerAnimation(): void {
        this.counter = new Laya.Clip(this.clipSkin, 10, 1);
        this.counter.autoPlay = true;
        this.counter.interval = 1000;
        this.counter.x = (Laya.stage.width - this.counter.width) / 2 - 35;
        this.counter.y = (Laya.stage.height - this.counter.height) / 2 - 40;
        this.owner.addChild(this.counter);
    }

    private showTotalSeconds(): void {
        var clip: Laya.Clip = new Laya.Clip(this.clipSkin, 10, 1);
        clip.index = clip.clipX - 1;
        clip.pos(this.counter.x + 60, this.counter.y);
        this.owner.addChild(clip);
    }

    private createController(): void {
        this.controller = new Laya.Button(this.buttonSkin, "暂停");
        this.controller.labelBold = true;
        this.controller.labelColors = "#FFFFFF,#FFFFFF,#FFFFFF,#FFFFFF";
        this.controller.size(84, 30);

        this.controller.on('click', this, this.onClipSwitchState);

        this.controller.x = (Laya.stage.width - this.controller.width) / 2;
        this.controller.y = (Laya.stage.height - this.controller.height) / 2 + 110;
        this.owner.addChild(this.controller);
    }

    private onClipSwitchState(e: any = null): void {
        if (this.counter.isPlaying) {
            this.counter.stop();
            this.currFrame = this.counter.index;
            this.controller.label = "播放";
        }
        else {
            this.counter.play();
            this.counter.index = this.currFrame;
            this.controller.label = "暂停";
        }
    }
}
```



 