---
title: "Sequence Frame Animation Compont(FrameAnimation)"
description: "FrameAnimation is the component used in the LayaAir engine to play sequence animations. It produces animations by quickly switching a series of successive frames, often used in character animations, special effects animations, UI animations, etc. in 2D games."
slug: "ide/component/2d/2danimation/frameanimation"
---

`FrameAnimation` is the component used in the LayaAir engine to play sequence animations. It produces animations by quickly switching a series of successive frames, often used in character animations, special effects animations, UI animations, etc. in 2D games.

Unlike `Animator2D`, based on animated time-axis, `FrameAnimation` is lighter and suitable for simple frame-by-frame animation.



<span id="一添加frameanimation组件"></span>

## I. Add FrameAnimation Compont

<span id="11-在ide中添加"></span>

### 1.1 Add IDE

Click in the right side Internet after selecting a 2D node `Add Component`, Select `FrameAnimation` You can add a sequence animation to this node.

<span id="12-通过代码添加"></span>

### 1.2 Add by code

```typescript
let sprite = new Laya.Sprite();
let frameAni = sprite.addComponent(Laya.FrameAnimation);
```



<span id="二组件属性"></span>

## II. Conponent production

`FrameAnimation` Compont has the following in IDE Infoctor:

`Source`: Atlas resource path. Specifies an atlas (Atlas), and the component automatically extracts all frames from atlas as an animation frame.

`Images`: Picture path arrays. When atlas is not used, a group of image paths can be manually specified as an animation frame.

`AutoPlay`: Whether to automatically play animations after the component is activated by default to `true`.

`Loop`: Whether to play again or not, default is `true`.

`Interval`: Frame switch interval in milliseconds.

`TimeScale`: Multiplier playing, default is 1. You can use it to speed up or decelerate animated playing.

`WrapMode`: Play sequence mode, which supports regular, reverse and round play PingPong.

`StretchMode`: Stretch mode, controls how frame pictures fit node dimensions. Default is `None` (no stretch, using original picture dimensions).

`Offset`: Animation deviations, effective only when stretching mode is `None`.

`Color`: Colour stacks, allowing colour adjustments to animated frames.



<span id="三设置动画资源"></span>

## III. Setting animated resources

<span id="31-通过图集设置"></span>

### 3.1 Through atlas settings

Atlas (Atlas) is the most commonly used sequenced animation resource. After wrapping a series of frames into atlas, specify an atlas path through `source` program:

```typescript
let frameAni = sprite.addComponent(Laya.FrameAnimation);
frameAni.source = "resources/ani/explosion.atlas";
```

The loaded alas resources can also be set by `setAtlas()` method:

```typescript
let atlasRes = Laya.loader.getRes("resources/ani/explosion.atlas");
frameAni.setAtlas(atlasRes);
```

<span id="32-通过图片数组设置"></span>

### 3.2 By Photo Plural Settings

If atlas is not used, a group of independent photo paths can be specified through `images` profile:

```typescript
frameAni.images = [
    "resources/ani/frame1.png",
    "resources/ani/frame2.png",
    "resources/ani/frame3.png",
    "resources/ani/frame4.png"
];
```

<span id="33-直接设置纹理数组"></span>

### 3.3 Direct set texture arrays

Or through. `frames` Property Direct Settings `Texture` Array:

```typescript
// Suppose you've got the texture array.
let textures: Laya.Texture[] = [...];
frameAni.frames = textures;
```



<span id="四播放控制"></span>

## Playback Control

<span id="41-播放与停止"></span>

### 4.1 Play and Stop

```typescript
// Play Animation
frameAni.play();

// Stop Animation
frameAni.stop();
```

<span id="42-自动播放"></span>

### 4.2 Automatic playback

```typescript
// Autoplay after active component
frameAni.autoPlay = true;
```

<span id="43-循环播放"></span>

### 4.3 Relaying

```typescript
// Turn on the loop.
frameAni.loop = true;

// Closes the loop (stop after one play)
frameAni.loop = false;
```

<span id="44-播放速度控制"></span>

### 4.4 Play speed control

```typescript
// Switch interval via interval control frame (ms)
frameAni.interval = 100; // Toggle one frame per 100 millisecond

// Control speeds throughtimeScale
frameAni.timeScale = 2.0; // Play double speed
frameAni.timeScale = 0.5; // Half speed
```

<span id="45-播放顺序"></span>

### 4.5 Play order

```typescript
// Sequencing (default)
frameAni.wrapMode = Laya.AnimationWrapMode.Positive;

// Play Invert
frameAni.wrapMode = Laya.AnimationWrapMode.Reverse;

// Round-trip playback PingPong
frameAni.wrapMode = Laya.AnimationWrapMode.PingPong;
```

<span id="46-判断播放状态"></span>

### 4.6 Determining the state of play

```typescript
if (frameAni.isPlaying) {
    console.log("动画正在播放");
}
```



<span id="五帧控制"></span>

## V. Frame control

<span id="51-获取与设置当前帧"></span>

### 5.1 Get and Set the current frame

```typescript
// Get the current frame index
let currentFrame = frameAni.frame;

// Set the current frame index (jump to specified frame)
frameAni.frame = 5;
```

<span id="52-获取帧信息"></span>

### 5.2 Access to frame information

```typescript
// Fetch the current frame image array
let allFrames = frameAni.frames;
console.log("总帧数：" + allFrames.length);
```

<span id="53-设置每帧延迟"></span>

### 5.3 Delays in setting each frame

`frameDelays` Property can set a delay (ms) for each frame separately to achieve uneven frame rate effects:

```typescript
// Retrieve the time delay array for each frame
let delays = frameAni.frameDelays;
```

<span id="54-重置节点状态"></span>

### 5.4 Reset node status

```typescript
// Reset nonee to the status quo animated
frameAni.resetNodes();
```



<span id="六其它属性"></span>

## VI. OTHER PROPERTY

<span id="61-重复延迟"></span>

### 6.1 Duplication delays

```typescript
// Set the delay between each repeat (ms)
frameAni.repeatDelay = 500; // 500 milliseconds per cycle
```

<span id="62-颜色设置"></span>

### 6.2 Colour Settings

```typescript
// Set Animation Color Overlay
frameAni.color = new Laya.Color(1, 0.5, 0.5, 1); // Red.
```



<span id="七frameanimation与animator2d的对比"></span>

## VII. FRAMEANIMATION AND ANIMOTOR2D

| Contrast       | FrameAnimation                           | Animator2D                             |
| ------------ | ---------------------------------------- | -------------------------------------- |
| Applied scene     | A simple frame-by-photo animation                   | Complex profile animation, animated by state machine management   |
| Animation Resources     | atlas or image array                           | Animation of Time Axis Files (.mc)                  |
| Status Management     | No state machine, single play control                   | Full Animator Contractorr (status, switch, condition)   |
| Animation     | You can only switch frames.                           | Animation can be made for any production (position, rotation, scale, etc.)|
| Performance         | Lighter                                   | It's more functional but more expensive.                     |
| Use complexity   | Simple, set resource to play                   | Need to configure the state machine                         |

Selection of recommendations:
- If you just need a simple frame-by-photo switch (e.g. explosive effects, character walk), use `FrameAnimation`.
- Use `Animator2D` if you need to make animations of multiple types of node, or state machines to manage the switching logic between multiple animations.
