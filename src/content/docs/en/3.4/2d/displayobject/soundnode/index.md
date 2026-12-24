---
title: "Audio node (SoundNode)"
description: "As shown in Figure 1-1, you can create it by right button in the Hierarchy window or by adding it to the mini-part window."
slug: "2d/displayobject/soundnode"
---

<span id="1-layaair-ide中使用音频节点"></span>

## 1. Using audio nodes in LayaAir IDE

<span id="11-创建soundnode"></span>

### 1.1 Create SoundNode

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/2d/displayobject-soundnode-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

<span id="12-属性介绍"></span>

### 1.2 Attribute introduction

In the IDE, after adding the SoundNode node to the view area of ​​the scene editor, the exclusive properties of the SoundNode in the property panel are as shown below: 

![1-2](/zh/3.0/2d/displayobject-soundnode-1-2.png)

(Figures 1-2)

These properties are introduced below:

| Property Name                 | Property Note                                                     |
| ------------------------ | ------------------------------------------------------------ |
| Source **Source**            | Add Audio File Source                                               |
| Whether or not background music **IsMusic** | Whether or not to be background music. After ticking, the current audio is background music. If both audios ticked IsMusic, they cannot be played at the same time. If not, the current audio files can be played at the same time as background music and other audios. |
| Number of loops **Loop**        | Number of loops. Set to 0, is an endless loop; set to 1, play only once     |
| Autoplay **AutoPlay**    | Whether to play automatically when running                                         |



<span id="13-脚本控制soundnode"></span>

### 1.3 Script control SoundNode

In the Scene2D property settings panel, add a custom component script. Then, drag the SoundNode into its exposed property entry. Here is a sample code to implement script control of SoundNode:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property({ type: Laya.SoundNode })
    public sound: Laya.SoundNode;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void { 
        this.sound.source = "resources/sound.wav"; //Audio Path
        this.sound.loop = 0; //Loop number settings, before autoPlay arguments settings
        this.sound.autoPlay = true; //Auto Play
        this.sound.isMusic = false; //Whether or not to be background music

    }
}
```



<span id="2代码创建soundnode"></span>

## 2. Code to create SoundNode

The SoundNode node only has sound effects at runtime. If you don't want to add and drag it to the property entrance exposed by the decorator in the IDE and do such a cumbersome operation, you can create it through code. In the property settings panel of Scene2D, add a custom component script. The sample code is as follows:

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
        let sound = new Laya.SoundNode();
        // Add to stage
        Laya.stage.addChild(sound);
        sound.source = "resources/sound.wav"; //Audio Path
        sound.loop = 0; //Loop number settings, before autoPlay arguments settings
        sound.autoPlay = true; //Auto Play
        sound.isMusic = false; //Whether or not to be background music
    }
}
```

