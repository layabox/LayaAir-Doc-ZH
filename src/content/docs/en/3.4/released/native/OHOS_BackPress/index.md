---
title: "Take over Harmonyos NeXT's back button"
description: "In LayaNative, you can take over Harmonyos NeXT's \"rewind key\" treatment by setting up conch.onBackPressed return calls."
slug: "released/native/ohos-backpress"
---

In LayaNative, you can take over Harmonyos NeXT's "rewind key" treatment by setting up `conch.onBackPressed` return calls.

If you need to exit the application, you can call the `conch.exit()` function to do it.

**Tips**
*1,conch.exit() can only be called in a LayaNative environment, and there is no conch definition in the web version, so there is a need to determine whether it is in a LayaNative environment.*

<span id="通过-conchonbackpressed-回调"></span>

## Through conch.onBackPressed Return

Sets the direct callback function `conch.onBackPressed`, which is called when the user presses the back key.

Examples of TS are as follows:
```typescript
if (Laya.Browser.onLayaRuntime) {
    (window as any).conch.onBackPressed = () => {
        (window as any).conch.exit();
    };
}
```
