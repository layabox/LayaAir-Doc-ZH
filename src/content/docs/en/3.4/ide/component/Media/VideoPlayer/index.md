---
title: "Video playback (VideoPlayer)"
description: "VideoPlayer is the component used to play video in the LayaAir engine, inherited from Component. It is the original video node (VideoNode version of the component-based version, which can be added to any node."
slug: "ide/component/media/videoplayer"
---

<span id="一概述"></span>

## 1. Overview

`VideoPlayer` is the component used to play video in the LayaAir engine, inherited from `Component`. It is the original video node (VideoNode) version of the component-based version, which can be added to any none.

> For the use of video node, please refer to [Video Node](/2d/displayobject/videonode/).
>
> For more use of the code control video, please refer to [Code Control Video.](/basics/common/device/video/).



<span id="二添加组件"></span>

## ii. Add component

Click in the right sideInspector after selecting a node `Add Component`, Select `VideoPlayer` You can add video playback.

<img src="/zh/3.4/ide/component-media-videoplayer-1-1.webp" style="zoom:50%;" />

(Animation 2-1)



<span id="三组件属性"></span>

## III. Component compliance

VideoPlayer Inspector of Component, as shown in Figure 3-1, with video node (VideoNode The program is basically consistent.

<img src="/zh/3.4/ide/component-media-videoplayer-1-2.png" style="zoom:100%;" />

(Figure 3-1)

| Attributes | illustrate |
| --- | --- |
| Source `source` | Path to video source files |
| Play mode `mode` | Playable mode, with two types: `player` (player) and `decoder` (decoder). If the set mode is not supported, try to use another mode |
| Autoplay `autoPlay` | Whether the video is played automatically, default is `false` |
| Allow background playback `allowBackground` | Whether background play is allowed, default is `false` |
| Circulation `loop` | Whether or not to play looped, default is `false` |
| Mute `muted` | Whether or not to be silent, default is `false` |

<span id="31-播放模式-mode"></span>

### 3.1 Play Mode

The difference between the two modes of play:

- **Decoder**: Video has been decoded to texture (Texture) to show that, consistent with the width of node, it can be involved in the engine rendering process. Fits for the scene that needs to be part of the game. As shown in moving figure 3-2:

<img src="/zh/3.3/2d/displayobject-videonode-1-3.webp" style="zoom:50%;" />

(Animation 3-2)

- **Player (player)**: The video floats directly on top of the canvas, maintaining the original width ratio of the video. The scene is suitable for full-screen play. As figure 3-3 shows:

<img src="/zh/3.3/2d/displayobject-videonode-1-4.webp" style="zoom:50%;" />

(Animation 3-3)



<span id="四只读属性"></span>

## Read-only

| Attributes | Type | illustrate |
| --- | --- | --- |
| `duration` | `number` | Video duration (sec), available after video loading is completed |
| `currentTime` | `number` | Current playing position (seconds), read-writeable |
| `paused` | `boolean` | Suspended or not |
| `ended` | `boolean` | Whether play is finished |
| `readyState` | `number` | Ready status (0-4) |
| `videoWidth` | `number` | Video Source Width |
| `videoHeight` | `number` | Video Source Height |
| `videoTexture` | `VideoTexture` | Video texture object (available in decoder mode) |
| `player` | | Bottom Player Example |



<span id="五代码控制"></span>

## V. CONTROL OF CURRENT CONTROL

<span id="51-通过属性引用控制"></span>

### 5.1 Through property citation controls

```typescript
const { regClass, property } = Laya;

@regClass()
export class VideoScript extends Laya.Script {

    @property({ type: Laya.VideoPlayer })
    public videoPlayer: Laya.VideoPlayer;

    onAwake(): void {
        // Mouse click trigger play
        Laya.stage.on(Laya.Event.MOUSE_DOWN, () => {
            this.videoPlayer.play();
        });
    }
}
```

<span id="52-通过代码添加组件"></span>

### 5.2 Add by Code

```typescript
let sprite = new Laya.Sprite();
Laya.stage.addChild(sprite);

// Add VideoPlayer
let videoPlayer = sprite.addComponent(Laya.VideoPlayer);
videoPlayer.source = "resources/layaAir.mp4";
videoPlayer.loop = true;
videoPlayer.play();
```

<span id="53-播放控制"></span>

### 5.3 Playback Control

```typescript
// Play
videoPlayer.play();

// Pause
videoPlayer.pause();

// Go to the specified time (seconds)
videoPlayer.currentTime = 10;
```

<span id="54-音量与播放速度"></span>

### 5.4 Volume and velocity of play

```typescript
// Set volume (0-1)
videoPlayer.volume = 0.5;

// Mute
videoPlayer.muted = true;

// Set play speed (1.0 is normal speed)
videoPlayer.playbackRate = 2.0;  // Double speed.
videoPlayer.playbackRate = 0.5;  // Half speed.
```

<span id="55-视频纹理帧率"></span>

### 5.5 Video

In decoder mode, you can set up video updates via code:

```typescript
videoPlayer.videoTexture.useFrame = true;
videoPlayer.videoTexture.updateFrame = 30;
```

> **Note**: In Chrome browser, only static is allowed to play automatically. Only when the user interacts (click, double-click, etc.) is allowed to play a sound video automatically. Run in IDE is not subject to this restriction.



<span id="六videoplayer-与-videonode-的区别"></span>

## VI. VideoPlayer and VideoNode The difference between the two

| Contrast | VideoPlayer（ component ） | VideoNode（ node ） |
| --- | --- | --- |
| Type | component （Component） | node （Sprite） |
| Usage | Add to any node | Add as independent node to scene |
| Core Functions | Exactly. | Exactly. |

VideoPlayer is a component-based version of VideoNode. It is recommended to use the VideoPlayer component, more in line with the development philosophy of the component-based.

> **Note**: VideoNode Additional support `controls` (detail control), `underGameView` (show under canvas), `objectFit` (scale model fill/contain/cover) panels such as the profile, which can be configured through `videoPlayer.options`.
