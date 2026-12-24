---
title: "Audio playback (SoundPlayer)"
description: "SoundPlayer It is the component used in the LayaAir engine to play background music or sound, inherited from Component. It is the original audio node (SoundNode) the component-based version, which can be added to any node."
slug: "ide/component/media/soundplayer"
---

<span id="一概述"></span>

## 1. Overview

`SoundPlayer` is a component used in the LayaAir engine to play background music or sound, inherited from `Component`. It is the original audio node (SoundNode) version of the component-based, which can be added to any node.

With direct passage `SoundManager` It's not even a good idea.`SoundPlayer` Component can visualize audio profile in IDE, which is easier to visualize.

> For audio node use, please refer to [Audio Node](/2d/displayobject/soundnode/).
>
> For more use of code control audio, please refer to [Code Control Audio.](/basics/common/device/media/).



<span id="二添加组件"></span>

## ii. Add component

Click in the right sideInspector after selecting a node `Add Component`, Select `SoundPlayer` You can add audio playback.

<img src="/zh/3.4/ide/component-media-soundplayer-1-1.webp" style="zoom:50%;" />

(Animation 2-1)



<span id="三组件属性"></span>

## III. Component compliance

SoundPlayer Computer for component, as shown in figure 3-1, with audio node (SoundNode It's consistent.

<img src="/zh/3.4/ide/component-media-soundplayer-1-2.png" style="zoom:100%;" />

(Figure 3-1)

| Attributes | illustrate |
| --- | --- |
| Source `Source` | Audio File Resource Path |
| Whether or not background music `IsMusic` | Whether or not to be background music. After ticking, the current audio is played in background music (only one background music can be played at the same time); not ticking is played as audio (which can be played in parallel with background music and other sound effects) |
| Number of loops `Loop` | Number of times to play with. Set to 0 for infinite loops; set to 1 for play only once. |
| Autoplay `AutoPlay` | Whether audio is played automatically when the component is enabled by default is `false` |



<span id="四代码控制"></span>

## IV. CONTROL

<span id="41-通过属性引用控制"></span>

### 4.1 Through property citation controls

Controls in custom Script via `@property` decorator references SoundPlayer component:

```typescript
const { regClass, property } = Laya;

@regClass()
export class SoundScript extends Laya.Script {

    @property({ type: Laya.SoundPlayer })
    public soundPlayer: Laya.SoundPlayer;

    onAwake(): void {
        this.soundPlayer.source = "resources/sound.wav"; // Set Audio Path
        this.soundPlayer.loop = 0;          // Infinite Cycles
        this.soundPlayer.isMusic = false;   // Play as Sound
        this.soundPlayer.autoPlay = true;   // Auto Play
    }
}
```

<span id="42-通过代码添加组件"></span>

### 4.2 Add by code

```typescript
let sprite = new Laya.Sprite();
Laya.stage.addChild(sprite);

// Add SoundPlayer
let soundPlayer = sprite.addComponent(Laya.SoundPlayer);
soundPlayer.source = "resources/sound.wav";
soundPlayer.loop = 0;
soundPlayer.autoPlay = true;
soundPlayer.isMusic = false;
```

<span id="43-播放与停止"></span>

### 4.3 Play and Stop

```typescript
// Play audio (can specify the number of loops, complete echoes, start time)
soundPlayer.play();
soundPlayer.play(3); // Play 3 times
soundPlayer.play(1, (success) => {
    console.log("播放完成", success);
});

// Stop playing
soundPlayer.stop();
```

> **Note**: The `loop` program needs to be given value before the `autoPlay` settings are set, otherwise the default loop times are used when automatically playing.



<span id="五soundplayer-与-soundnode-的区别"></span>

## V. SoundPlayer and SoundNode The difference between the two

| Contrast | SoundPlayer（ component ） | SoundNode（ node ） |
| --- | --- | --- |
| Type | component （Component） | node （Sprite） |
| Usage | Add to any node | Add as independent node to scene |
| Attributes | source、isMusic、loop、autoPlay | source、isMusic、loop、autoPlay |
| Functions | Exactly. | Exactly. |

The property and functionality are identical,SoundPlayer is the copont-based wrapping of SoundNode. The recommended use of SoundPlayer component is more in line with the development philosophy of component-based.
