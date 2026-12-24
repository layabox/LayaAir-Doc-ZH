---
title: "Video node (VideoNode)"
description: "As shown in Figure 1-1, you can create it by right button in the Hierarchy window or by adding it to the mini-part window."
slug: "2d/displayobject/videonode"
---

<span id="1-layaair-ide中使用视频节点"></span>

<span id="1-using-the-video-node-in-layaair-ide"></span>


## 1. Using video nodes in LayaAir IDE

<span id="11-创建videonode"></span>

<span id="11-creating-a-videonode"></span>


### 1.1 Create VideoNode

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/2d/displayobject-videonode-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)



<span id="12-属性介绍"></span>

<span id="12-property-overview"></span>


### 1.2 Attribute introduction

In the IDE, after adding the VideoNode node to the view area of ​​the scene editor, the exclusive properties of VideoNode in the properties panel are as shown below: 

![1-2](/zh/3.3/2d/displayobject-videonode-1-2.png)

(Figures 1-2)

| Attributes                                 | Function description                                                     |
| ------------------------------------ | ------------------------------------------------------------ |
| Source **source**                        | Video Source                                                       |
| Play mode **mode**                   | There are two modes of play, one for the player and the other for the decoder, and if the set mode is not supported, an attempt will be made to use another mode, as described below. |
| Autoplay **autoplay**                | Whether the video is played automatically, defaults to false. If set to True, the video is created and added to the stage and played automatically |
| Allow background playback **allowBackground**      | Whether background value is allowed to play on background                              |
| Circulation **loop**                        | Loop, default flose                                          |
| Mute **muted**                       | Video silence after turn on, default false                                    |
| Show Controls **controls**                | Whether to display video controls, default false                                  |
| Show under the playpaper **underGameView** | Whether the video is displayed under the game canvas, defaults on false. This option should be set to be transparent. |
| Scale Mode **objectFit**              | There are three scale models, one each, till, contain, cover. The default is contain, as described below. |


<span id="13-播放模式-mode"></span>

<span id="13-playback-mode-mode"></span>


### 1.3 Play mode mode

The two modes of play are as follows:
Sets the decoder and, as it is captured in Texture, is consistent with the width of the video node, as shown in moving figure 1-3

![1-3](/zh/3.3/2d/displayobject-videonode-1-3.webp)

(Animation 1-3)

After setting up the player and as the video floats directly on the canvas, the original width ratio of the video is maintained, as shown in moving figure 1-4

![1-4](/zh/3.3/2d/displayobject-videonode-1-4.webp)

(Animation 1-4)

<span id="14-缩放模式-objectfit"></span>

<span id="14-scaling-mode-objectfit"></span>


### 1.4 scale mode objectFit
The scale model is as follows:
Bill mode: Video stretching fills the entire container and does not guarantee the maintenance of the original wide scale.

Contain mode: Keeps the original wide scale. Make sure the video sizes are available in the container. There may therefore be some blank space.

Cover mode: Keeps the original width ratio. Make sure that the video size is greater than the container size and that at least one width and height corresponds to the container. Therefore, parts of the video are invisible.
<span id="15-脚本控制videonode"></span>

<span id="15-controlling-videonode-via-script"></span>


### 1.5 Script Control VideoNode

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

