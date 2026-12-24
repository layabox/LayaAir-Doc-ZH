---
title: "Video node (VideoNode)"
slug: "2d/displayobject/videonode"
---

<span id="1-layaair-ide中使用视频节点"></span>

## 1. Using video nodes in LayaAir IDE

<span id="11-创建videonode"></span>

### 1.1 Create VideoNode

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/2d/displayobject-videonode-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)



<span id="12-属性介绍"></span>

### 1.2 Attribute introduction

In the IDE, after adding the VideoNode node to the view area of ​​the scene editor, the exclusive properties of VideoNode in the properties panel are as shown below: 

![1-2](/zh/3.0/2d/displayobject-videonode-1-2.png)

(Figures 1-2)

It has only one Source property, just add the video file to Source.



<span id="13-脚本控制videonode"></span>

### 1.3 Script control VideoNode

In Section 1.2, after adding a video file to Source, it cannot be played automatically and needs to be controlled with code. In the Scene2D property settings panel, add a custom component script. Then, drag the VideoNode into its exposed property entry. Here is a sample code to implement script control of VideoNode:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.VideoNode })
    public video: Laya.VideoNode;

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        // Mouse click trigger play
        Laya.stage.on(Laya.Event.MOUSE_DOWN, () => {
            Laya.loader.load("resources/layaAir.mp4").then(() => {
                this.video.play(); //Play Video
            });
        })
    }
}
```

If you run in LayaAir IDE, VideoNode does not have to play by event trigger. But in Chrome, only **Mute Auto Play** are allowed to play automatically. Only when the user interacts (click, double-click, etc.) is allowed to play an automatic sound.

Moreover, different Brownser protocols for video play can be updated by setting the code texture video:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({type: Laya.VideoNode})
    public video: Laya.VideoNode;

    //Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        // Mouse click trigger play
        Laya.stage.on(Laya.Event.MOUSE_DOWN, () => {
            // Video texture update
            this.video.videoTexture.useFrame = true;
            this.video.videoTexture.updateFrame = 30;

            this.video.play();
        });
    }
}
```



# 2. Code to create VideoNode

If you don't want the VideoNode node to be on the stage from the beginning, but add it when you need it, you need to create it through code. In the property settings panel of Scene2D, add a custom component script. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void { 
        let video = new Laya.VideoNode;
        //Add to stage
        Laya.stage.addChild(video);
        video.pos(200,200); //Set Location
        video.source = "resources/layaAir.mp4"; //Set Video Source File
        video.play(); //Start playing
    }
}
```

