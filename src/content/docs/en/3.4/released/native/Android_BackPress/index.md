---
title: "Take over android back button"
description: "In LayaNative, there are two ways to take over Android's \"back key\" treatment, both of which will be called and recommended for method one."
slug: "released/native/android-backpress"
---

In LayaNative, there are two ways to take over Android's "back key" treatment, both of which will be called and recommended for method one.

If you need to exit the application, you can call the `conch.exit()` function to do it.

**Tips**
*1,conch.exit() can only be called in a LayaNative environment, and there is no conch definition in the web version, so there is a need to determine whether it is in a LayaNative environment.*

<span id="方法一通过-conchonbackpressed-回调推荐"></span>

## Method I: Adoption conch.onBackPressed Retrieval (recommended)

Sets the direct callback function `conch.onBackPressed`, which is given priority when the user presses the back key.

Examples of TS are as follows:
```typescript
if (Laya.Browser.onLayaRuntime) {
    (window as any).conch.onBackPressed = () => {
        (window as any).conch.exit();
    };
}
```

<span id="方法二通过监听-key_down-事件"></span>

## Method II: By listening KEY_DOWN Events

The back key is handled by listening to the `Laya.Event.KEY_DOWN` event, and when the user presses the back key, the value `keyCode` is 4 (i.e. the Android `KEYCODE_BACK`), the developer can achieve the custom logic in the echo.

Examples of TS are as follows:
```typescript
Laya.stage.on(Laya.Event.KEY_DOWN, this, (e: Laya.Event) => {
    if (e.keyCode === 4) { // Android KEYCODE_BACK
        if (Laya.Browser.onLayaRuntime) {
            (window as any).conch.exit();
        }
    }
});
```