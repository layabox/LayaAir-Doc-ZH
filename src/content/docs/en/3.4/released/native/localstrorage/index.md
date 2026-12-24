---
title: "About LocalStorage"
description: "LayaNative supports the use of LocalStorage, but has a format that requires the use of getItem(), setItem () to store values and take values. The correct usage is as follows:"
slug: "released/native/localstrorage"
---

LayaNative supports the use of LocalStorage, but has a format that requires the use of getItem(), setItem () to store values and take values. The correct usage is as follows:

```typescript
//Stores a keyname and a key, a string type.
Laya.LocalStorage.setItem("LayaBox","游戏引擎！");
//Gets the value of the given key name.
Laya.LocalStorage.getItem("LayaBox");
```

Incorrect usage:

The following usages are supported at the end of the PC or at the moving end (run naked), but not at the level of LayaNative:

```typescript
//Storage, not supported by LayaNative
localStorage.test = 100;
//Value, not supported by LayaNative
alert(localStorage.test);
```



