---
title: "Progress bar component (ProgressBar)"
description: "Progressbar is often used to show progress in a particular game, such as the progress of loading resources, role experience or blood. ProgressBar's script interface refers API。"
slug: "ide/uieditor/uicomponent/progressbar"
---

<span id="一通过layaair-ide创建progressbar组件"></span>

##  1. Create the ProgressBar component through LayaAir IDE

Progressbar is often used to show progress in a particular game, such as the progress of loading resources, role experience or blood. ProgressBar's script interface refers [API](/docs/en/3.4/api/ProgressBar.html)。

<span id="11-创建progressbar"></span>

### 	1.1 Create ProgressBar

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-progressbar-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

Progress Bar component consists of two components: the bottom chart `progress.png` and progress `progress$bar.png`, with resources shown, for example, in figure 1-2.

![1-2](/zh/3.0/ide/uieditor-uicomponent-progressbar-1-2.png)

(Figures 1-2)

The effect of the ProgressBar component created by LayaAir by default is as shown below:

![1-3](/zh/3.0/ide/uieditor-uicomponent-progressbar-1-3.png)

(Figures 1-3)



<span id="12-progressbar属性"></span>

### 1.2 ProgressBar property

The unique properties of ProgressBar are as follows:

![1-4](/zh/3.0/ide/uieditor-uicomponent-progressbar-1-4.png)

(Figures 1-4)

| **Attributes**            | **Function description**                                   |
| ------------------- | ---------------------------------------------- |
| texture  **skin**       | Floor resources for progress bars                               |
| 9th Mt. **sizeGrid** | Effective scale mesh data for progress bar baseline resources (Nix mesh) |
| Current value **value**    | Progress of the progress bar in the range of 0 to 1                 |

After setting the attribute value of the ProgressBar component to 0.3, the display effect is as follows:

![1-5](/zh/3.0/ide/uieditor-uicomponent-progressbar-1-5.png)

(Figures 1-5)



<span id="13-脚本控制progressbar"></span>

### 1.3 Script control ProgressBar

Sometimes, the progress of the loading process needs to be displayed in the form of a progress bar, which needs to be controlled by script code.

In the Scene2D property settings panel, add a custom component script. Then, drag the ProgressBar into its exposed property entry. Add another Text component to describe the loading progress. The following sample code needs to be added:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.ProgressBar })
    public progressBar: Laya.ProgressBar;

    @property({ type: Laya.Text })
    public loadText: Laya.Text;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.progressBar.value = 0.01; //Initial progress value
        this.loadText.text = "资源加载中……";
        // Test load effects
        Laya.timer.loop(100, this, this.changeProgress);
    }

    //This is only a simulation of the loading of the presentation.
    changeProgress(): void {
        this.progressBar.value += 0.05; //Changes in each progress bar
        if (this.progressBar.value == 1) {
            this.loadText.text = "资源加载完成";
            Laya.timer.clear(this, this.changeProgress);
        }
    }
}
```

The effect is as follows:

![1-6](/zh/3.0/ide/uieditor-uicomponent-progressbar-1-6.webp)

(Animation 1-6)



<span id="二通过代码创建progressbar"></span>

##  2. Create ProgressBar through code

When developing a project, it is inevitable to create the UI through code, create the UI_ProgressBar class, and set the ProgressBar-related properties through code. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_ProgressBar extends Laya.Script {

    private progressBar: Laya.ProgressBar;

    constructor() {
        super();
    }

    onAwake(): void {
        // Loading progress bar resources from "Examples of Engine API Use"
        Laya.loader.load(["resources/res/ui/progressBar.png", "resources/res/ui/progressBar$bar.png"]).then(() => {
            // Create progress bar
            this.progressBar = new Laya.ProgressBar("resources/res/ui/progressBar.png");
            this.progressBar.pos(100, 500);
            this.progressBar.width = 400;
            this.progressBar.sizeGrid = "5,5,5,5";
            this.progressBar.changeHandler = new Laya.Handler(this, this.onChange);
            this.owner.addChild(this.progressBar);
            Laya.timer.loop(100, this, this.changeValue);
        });
    }

    // Simulate progress bar loading
    private changeValue(): void {
        if (this.progressBar.value >= 1)
            this.progressBar.value = 0;
        this.progressBar.value += 0.05;
    }

    private onChange(value: number): void {
        // Control Board Print Output Progress
        console.log("进度：" + Math.floor(value * 100) + "%");
    }
}
```

The sample effect is as follows:

![2-1](/zh/3.0/ide/uieditor-uicomponent-progressbar-2-1.webp)

(Animation 2-1)

Other properties of ProgressBar can also be set through code. The above example demonstrates how to create a ProgressBar through code. Interested developers can set the ProgressBar through code and create a progress bar that meets their own needs.