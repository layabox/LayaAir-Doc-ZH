---
title: "Timer"
description: "The timer Laya.Timer is a clock management class. It's a single case. Do not manually instantie this type of thing. It should be accessed through Laya.timer."
slug: "basics/common/timer"
---

The timer `Laya.Timer` is a clock management class. It's a single case. Do not manually instantie this type of thing. It should be accessed through `Laya.timer`.

Also `Laya.Timer` means that the game's main timewise is also a time clock that manages scenes, animations, slows, etc., and that by controlling this clock, scale can achieve speed-to-slow play effects.

<span id="1-帧间隔"></span>

## 1. Frame interval

<span id="11-定时执行一次-基于帧率"></span>

### 1.1 Execute once regularly (based on frame rate)

`Laya.timer.frameOnce`, defined as follows:

```typescript
    /**
     * A timed execution (based on framerate rate).
     * @paramdelay delay several frames (in frame).
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @param angs echo parameters.
     * Whether @param coverBefore overwrites the pre-delayed execution by default.
     */
    frameOnce(delay: number, caller: any, method: Function, args: any[] = null, coverBefore: boolean = true): void {
        this._create(true, false, delay, caller, method, args, coverBefore);
    }
```

Usage examples are as follows:

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //After 60 frames, the picture's opacity becomes 0.5.
        Laya.timer.frameOnce(60, this, () => {
            this.Image.alpha = 0.5;
        })
    }
}
```

<span id="12-定时重复执行--基于帧率"></span>

### 1.2 Timed repeated execution (based on frame rate)

`Laya.timer.frameLoop`, defined as follows:

```typescript
    /**
     * Repeat timed (based on framerate rate).
     * @paramdelays several frames (in units).
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @param angs echo parameters.
     * Whether @param coverBefore overwrites the pre-delayed execution by default.
     */
    frameLoop(delay: number, caller: any, method: Function, args: any[] = null, coverBefore: boolean = true): void {
        this._create(true, true, delay, caller, method, args, coverBefore);
    }
```

Usage examples are as follows: 

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //The picture's opacity is down 0.1 per 60 frames.
        Laya.timer.frameLoop(60, this, () => {
            this.Image.alpha -= 0.1;
        })
    }
}
```



<span id="2-时间间隔"></span>

## 2. Time interval

<span id="21-定时执行一次-单位为毫秒"></span>

### 2.1 Execute once regularly (unit: milliseconds)

`Laya.timer.once`, defined as follows:

```typescript
    /**
     * Timed for implementation once.
     * @paramdelay delay (ms)
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @param angs echo parameters.
     * Whether @param coverBefore overwrites the pre-delayed execution by default.
     */
    once(delay: number, caller: any, method: Function, args: any[] = null, coverBefore: boolean = true): void {
        this._create(false, false, delay, caller, method, args, coverBefore);
    }
```

Usage examples are as follows: 

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //One second later, the picture's opacity becomes 0.5.
        Laya.timer.once(1000, this, () => {
            this.Image.alpha = 0.5;
        })
    }
}
```

<span id="22-定时重复执行单位为毫秒"></span>

### 2.2 Scheduled repeated execution (unit: milliseconds)

`Laya.timer.loop`, defined as follows:

```typescript
    /**
     * Repeated timed.
     * @param delay interval (ms)
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @param angs echo parameters.
     * Whether @param coverBefore overwrites the pre-delayed execution by default.
     * @paramjumpFrame Whether the clock jumps. Time-based loop echoes, within time intervals, are repeated several times, the engine defaults only once for performance reasons, and when the jumpFrame=true is set, the echo is repeated several times.
     */
    loop(delay: number, caller: any, method: Function, args: any[] = null, coverBefore: boolean = true, jumpFrame: boolean = false): void {
        var handler: TimerHandler = this._create(false, true, delay, caller, method, args, coverBefore);
        if (handler) handler.jumpFrame = jumpFrame;
    }
```

Usage examples are as follows:

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //The picture's opacity is down 0.1 per second
        Laya.timer.loop(1000, this, () => {
            this.Image.alpha -= 0.1;
        })
    }
}
```



<span id="3-暂停定时器执行"></span>

## 3. Pause timer execution

Once the timer is paused, the game will be at rest:

```typescript
    /**
     * Pause Clock
     */
    pause(): void {
        this.scale = 0;
    }

    /**
     * Restore Clock
     */
    resume(): void {
        this.scale = 1;
    }
```



<span id="4-当前帧延迟执行"></span>

## 4. Delayed execution of current frame

Executed immediately after the current frame is executed. Executed before rendering, the execution priority is higher than the timer delayed by one frame:

```typescript
    /**
     * Delayed implementation.
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @param angs echo parameters.
     */
    callLater(caller: any, method: Function, args?: any[]): void {
        Timer.callLaters._create(false, false, 0, caller, method, args, true).exeTime = 0;
    }
```

Usage examples are as follows:

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //Recall 10 times, but the timer echo function is only performed once, i.e., the log "hideImage" is printed only once
        for (let i = 0; i < 10; i++)
            Laya.timer.callLater(this, this.hideImage);
    }

    hideImage(): void {
        console.log("hideImage");
        this.Image.visible = false;
    }
}
```



<span id="5-清理定时器"></span>

## 5. Clean up timer

`Laya.timer.clear`: Clear the specified timer. Define as follows:

```typescript
    /**
     * Clear the timer.
     * @paramcaller executory (this).
     * @param method timer echo function.
     */
    clear(caller: any, method: Function): void {
        let handler: TimerHandler = this._map[Utils.getGID(caller, method)];
        if (handler) {
            handler.clear();
        }
    }
```

`Laya.timer.clearAll`: Clears all timers in the object-assigned fields. Defines as follows:

```typescript
    /**
     * Clear all the timers on the object.
     * @paramcaller executory (this).
     */
    clearAll(caller: any): void {
        if (!caller) return;
        for (var i: number = 0, n: number = this._handlers.length; i < n; i++) {
            var handler: TimerHandler = this._handlers[i];
            if (handler.caller === caller) {
                handler.clear();
            }
        }
    }
```

It is recommended to clear the timer or clear all timers before a module function is destroyed.



<span id="6-立即执行并删除定时器"></span>

## 6. Execute and delete the timer immediately

`Laya.timer.runCallLater`: Immediately implement CallLater, delete after implementation. Definition as follows:

```typescript
    /**
     * Execute immediately callLater.
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @paramforceRun enforces whether or not CallLater is registered.
     */
    runCallLater(caller: any, method: Function, forceRun?: boolean): void {
        if (!Timer.callLaters.runTimer(caller, method) && forceRun)
            method.apply(caller);
    }
```

Usage examples are as follows:

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //Delay a frame execution
        Laya.timer.callLater(this, this.hideImage);
        //Execute humanImage as soon as the current frame is implemented, remove the timer after execution
        Laya.timer.runCallLater(this, this.hideImage);
    }

    hideImage(): void {
        console.log("hideImage");
        this.Image.visible = false;
    }
}
```

> NOTE: The above example will print a "hideImage" because, if runCallLater in Layair performs the echo, the timer will be deleted. If the timer is not removed, the current frame will also print two "hideImage" after the runCallLater returns.

`Laya.timer.runTimer`: Execute the timer immediately in advance and remove it from the queue after execution. Definition:

```typescript
    /**
     * Execute the timer in advance and remove it from the queue after execution
     * @paramcaller executory (this).
     * @param method timer echo function.
     * @return call successful.
     */
    runTimer(caller: any, method: Function): boolean {
        let handler: TimerHandler = this._map[Utils.getGID(caller, method)];
        if (handler && handler.method != null) {
            this._map[handler.key] = null;
            handler.run(true);
            return true;
        }
        else
            return false;
    }
```

Usage examples are as follows:

```typescript
const { regClass } = Laya;
import { RuntimeScriptBase } from "./RuntimeScript.generated";

@regClass()
export class RuntimeScript extends RuntimeScriptBase {
    onAwake(): void {
        //If not for Laya. timer.runTimer, then 5 seconds after execution of HiideImage
        Laya.timer.loop(5000, this, this.hideImage);
        //Execute HideImage
        Laya.timer.runTimer(this, this.hideImage);
    }

    hideImage(): void {
        console.log("hideImage");
        this.Image.visible = false;
    }
}
```

