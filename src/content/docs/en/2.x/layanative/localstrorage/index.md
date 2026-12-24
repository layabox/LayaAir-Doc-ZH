---
title: "On Local Storage"
description: "LayaAir 2.x tutorial on On Local Storage."
slug: "layanative/localstrorage"
---

LayaNative supports the use of Local Storage, but with formatting requirements, you must use getItem (), setItem () to store and fetch values.

### Usage under AS


```java

//Stores a keyname and a key, a string type.
LocalStorage.setItem("LayaBox","H5引擎！");
//Gets the value of the given key name.
LocalStorage.getItem("LayaBox");
```




### Usage under JS and TS


```java

//Stores a keyname and a key, a string type.
Laya.LocalStorage.setItem("LayaBox","H5引擎！");
//Gets the value of the given key name.
Laya.LocalStorage.getItem("LayaBox");
```




### Wrong usage:

The following usage of JS syntax is supported in PC browser or mobile (browser naked running), but not in Laya native


```java

//Storage, not supported by LayaNative
localStorage.test = 100;
//Value, not supported by LayaNative
alert(localStorage.test);
```
