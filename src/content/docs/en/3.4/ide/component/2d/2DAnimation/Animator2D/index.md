---
title: "2D animation"
description: "Animator2D is an Animator Contractor component for 2D node in the LayaAir engine, which functions like animator for 3D, but is designed for 2D node. Through Animator2D component, you can play animation of the time axis for 2D node and manage the transition between animator states through Animator Controller."
slug: "ide/component/2d/2danimation/animator2d"
---

`Animator2D` Animator Controller component for 2D node in the LayaAir engine, functionally with 3D `Animator` Similar, but specifically designed for 2D node. Pass `Animator2D` Component, you can play animated time-axis for 2D node and manage the transition between different animation states through Animator Controller.

> For generic concepts (status, transition, conditions, stratification, etc.) for Animator Contractor, please refer to [Detailed explanation of animation state machine](/ide/animationeditor/anicontroller/).
>
> For editing of the time-axis animation, please refer to [Detailed explanation of timeline animation editing](/ide/animationeditor/timelinegui/).



<span id="一添加animator2d组件"></span>

## I. Add Animator2D component

<span id="11-在ide中添加"></span>

### 1.1 Add IDE

Click in the right side Internet after selecting a 2D node `Add Component`, Select `Animator2D` You can add a 2D animation to this node.

> Note: `Animator2D` Add only to 2D node and 3D node only add `Animator`.

<span id="12-创建动画时自动添加"></span>

### 1.2 Add automatically when creating animation

The selected 2D node will automatically add `Animator2D` component to the node when the animation is created by clicking on the`Create` button on the time-axis motion screen, while creating animation files (`.mc`) and Animator Controller files (`.mcc`).

<span id="13-通过代码添加"></span>

### 1.3 Add by code

```typescript
let sprite = new Laya.Sprite();
// Add Animator2D component
let animator2D = sprite.addComponent(Laya.Animator2D);
```



<span id="二组件属性"></span>

## II. Conponent production

`Animator2D` Compont has the following in IDE Infoctor:

`Controller`: A bound 2D Animator Contractor file (`.mcc`), i.e. animator Contractor file. Animator Contractor file needs to be created or specified before an animation can be edited and played.

`Speed`: Animated play speed, default 1.0. Sets 0 to pause animation, 0.5 to half speed, and 2 to double speed. Negative numbers can be played backwards.



<span id="三与3d-animator的差异"></span>

## Difference from 3D Animator

Although `Animator2D` is consistent with the overall structure of the state machine (state, switch, condition, stratification) in `Animator`, the following differences exist:

| Contrast         | Animator2D（2D）                | Animator（3D）                       |
| -------------- | ------------------------------- | ------------------------------------ |
| Apply none       | 2D node (Sprite et al.)              | 3D node (Sprite 3D et al.)                 |
| Animated file suffix   | `.mc`                           | `.lani`                              |
| State machine file suffix | `.mcc`                          | `.controller`                        |
| Animation Status Class     | `AnimatorState2D`               | `AnimatorState`                      |
| State Layer Class     | `AnimatorControllerLayer2D`     | `AnimatorControllerLayer`            |
| Play State Class     | `AnimatorPlayState2D`           | `AnimatorPlayState`                  |
| Status Script class     | `AnimatorState2DScript`         | `AnimatorStateScript`                |
| Recording Mode       | Enable recording mode by default                | Manually click on the recording button                 |
| Animation       | Each property value allows separate settings          | Victor compliance is indispensable, deletion will be automatically completed   |
| Cycle Control       | Number of loop settings supported (-1/0/1/2...) | Controls via Is Loping Boolean             |
| Yoyo mode       | Support (one play in the air)        | Unsupported                               |



<span id="四动画状态属性animatorstate2d"></span>

## iv. Animation status (property) AnimatorState2D）

2D animated state `AnimatorState2D` has the following configured properties:

`Name`: Animated state name for specified play in code.

`Speed`: The speed of play on this state, default 1.0.

`Loop`: Animation loops. `-1` indicates the use of the animation file ' s own loop settings, `0` indicates an infinite loop, `1` means a play once, `2` means a play twice, and so on.

`Cycle Offset`: Cycle deviation, based on deviations from the start of play, only works for the first time (between 0-1 and 0-1) of animated.

`Clip Start`: The origin of animated files (between 0-1).

`Clip End`: The position where animation files are stopped (between 0-1).

`Clip`: Animation file (`.mc`).

`YoYo`: Whether to play back or forth, i.e. one is playing back and one is playing back. Default closes.



<span id="五代码中使用"></span>

## V. USE IN CLASS

<span id="51-获取组件"></span>

### 5.1 Obtain component

```typescript
// Fetch 2D Animation
let animator2D = sprite.getComponent<Laya.Animator2D>(Laya.Animator2D);
```

<span id="52-播放动画"></span>

### 5.2 Play animated

Play the specified animation status using `play()` method:

```typescript
/**
 * Play animated.
 * @param name animated state name, with default animated for null.
 * @param layerIndex layer index, default is 0.
 * @paramnormalizedTime is the starting time for the normalizing of the play.
 */
animator2D.play("idle");

// Specifies 50% play start
animator2D.play("run", 0, 0.5);
```

<span id="53-融合过渡"></span>

### 5.3 Transition of integration

Transition of integration between current animations and target animations using `crossFade()` method:

```typescript
/**
 * (a) Integration transition between the current animated state and the target animated state.
 * @param name target animated status name.
 * @param layerIndex layer index, default is 0.
 * @paramnormalizedTime is the starting time for the normalizing of the play.
 * @param transitionDuration Transition time, statization time (0-1).
 */
animator2D.crossFade("run", 0, Number.NEGATIVE_INFINITY, 0.3);
```

<span id="54-跳转到指定位置并停止"></span>

### 5.4 Jump to assigned position and stop

```typescript
// Jump to the normalised time position of the specified animated state and stop
animator2D.gotoAndStop("idle", 0, 0.5);

// Go to the specified frame and stop
animator2D.gotoAndStopByFrame("idle", 0, 10);
```

<span id="55-停止动画"></span>

### 5.5 Stop Animation

```typescript
animator2D.stop();
```

<span id="56-控制播放速度"></span>

### 5.6 Controlling the velocity of play

```typescript
// Pause animation
animator2D.speed = 0;
// Play normal
animator2D.speed = 1.0;
// Half speed
animator2D.speed = 0.5;
// Rewind
animator2D.speed = -1.0;
```

<span id="57-判断是否正在播放"></span>

### 5.7 Determining whether to play

```typescript
if (animator2D.isPlaying) {
    console.log("动画正在播放中");
}
```

<span id="58-动画切换条件"></span>

### 5.8 Animation switch conditions

Like 3D Animator, `Animator2D` supports the control of state switch by parameters:

```typescript
// Set the float parameters
animator2D.setParamsNumber("speed", 2.0);

// Set Bool Parameters
animator2D.setParamsBool("isRunning", true);

// Trigger trigger.
animator2D.setParamsTrigger("attack");
```

<span id="59-获取播放状态"></span>

### 5.9 Retrieve playback status

```typescript
// Get Control Layer
let layer = animator2D.getControllerLayer(0);

// Get the current playout status
let playState = layer.getCurrentPlayState();

// Get current animation duration (sec)
let duration = playState.duration;

// Get the current animation status
let currentState = playState.animatorState;
```

<span id="510-获取与操作动画状态"></span>

### 5.10 Acquisition and Operation Animation Status

```typescript
// Get Default Animation Status
let defaultState = animator2D.getDefaultState(0);

// Get the specified animation state by layer
let layer = animator2D.getControllerLayer(0);
let state = layer.getStateByName("idle");

// Modify Status
state.speed = 2.0;
state.loop = 0; // Infinite Cycles
```



<span id="六状态脚本animatorstate2dscript"></span>

## VI. Status AnimatorState2DScript）

The 2D animated state supports the addition status of script `AnimatorState2DScript` to implement custom logic at different life cycle stages of the animated state.

<span id="61-脚本生命周期"></span>

### 6.1 Script life cycle

`AnimatorState2DScript` Provides the following methods of return:

- `onStateEnter()`: Implemented at the beginning of animated state.
- `onStateUpdate(normalizeTime)`: Animated status is active and is based on the argument of the normalised playtime.
- `onStateExit()`: Execute on animated status exit.
- `onStateLoop()`: When animated loops are performed at the end of each cycle.
- `onStateSwitch(currentState)`: Toggle to new status.

<span id="62-使用示例"></span>

### 6.2 Use of examples

After adding script to the animation state in IDE, the following code is prepared:

```typescript
const { regClass } = Laya;

@regClass()
export class MyAniScript extends Laya.AnimatorState2DScript {

    constructor() {
        super();
    }

    /**
     * Execute when animation status begins
     */
    onStateEnter(): void {
        console.log("2D动画状态进入");
    }

    /**
     * Animated status running
     * @paramnormalizeTime 0-1 to unicode playtime
     */
    onStateUpdate(normalizeTime: number): void {
        if (normalizeTime > 0.5) {
            console.log("动画播放过半");
        }
    }

    /**
     * Execute on animation status exit
     */
    onStateExit(): void {
        console.log("2D动画状态退出");
    }

    /**
     * Execute animated loop
     */
    onStateLoop(): void {
        console.log("动画完成一次循环");
    }
}
```

<span id="63-通过事件监听状态"></span>

### 6.3 Interception status through events

In addition to the status of the script, `AnimatorState2D` supports listening to changes in the status through events:

```typescript
let layer = animator2D.getControllerLayer(0);
let state = layer.getStateByName("idle");

// Listening status in progress.
state.on(Laya.AnimatorState2D.EVENT_OnStateEnter, this, () => {
    console.log("进入idle状态");
});

// Listening status exited
state.on(Laya.AnimatorState2D.EVENT_OnStateExit, this, () => {
    console.log("退出idle状态");
});

// Listening status update
state.on(Laya.AnimatorState2D.EVENT_OnStateUpdate, this, () => {
    console.log("idle状态更新");
});

// Listening state loop
state.on(Laya.AnimatorState2D.EVENT_OnStateLoop, this, () => {
    console.log("idle状态完成一次循环");
});
```
