---
title: "About network status monitoring"
description: "Since the network environment of mobile devices is not stable, when the network changes, the project often needs to give users some prompts. There are two methods in LayaNative to obtain changes in the network environment."
slug: "released/native/network"
---

Since the network environment of mobile devices is not stable, when the network changes, the project often needs to give users some prompts. There are two methods in LayaNative to obtain changes in the network environment.

<span id="1监听方式"></span>

## 1. Monitoring method

Developers can use registered listening functions to monitor network changes. The code is as follows:

```javascript
if( conch )
{
    conch.setNetworkEvtFunction(function(type)
    {
	    alert(type)
    });
}
```

Notice:

1. Conch can only be called in a LayaNative environment, and there is no conch definition in the web version, so it needs to be judged whether it exists.  

> If you add a code to the script in LayaAir-IDE, if there is no definition, you can write as follows: `(window as any).conchConfig.xxxx`.

2. The judgement may also be made using `if(Render.isConchApp)`.  

**Returns the value class to the int type**

```java
NET_NO = 0;
NET_WIFI = 1;
NET_2G = 2;
NET_3G = 3;
NET_4G = 4;
NET_YES = 5;
```
```java
	/**
	 * Embrace Network Status
	 * NET_NO: No network
	 * NET_2G: 2g network
	 * NET_3G: 3g network
	 * NET_4G: 4g network
	 * NET_WIFI:wifi
	 * NET_UNKNOWN: Unknown network
	 */
```



<span id="2查询方式"></span>

## 2. Query method

Developers can also query the network status through active query. The code is as follows:

```javascript
if( conch )
{
    var nType = conchConfig.getNetworkType();
}
```

**Returns the value class to the int type**

```java
NET_NO = 0;
NET_WIFI = 1;
NET_2G = 2;
NET_3G = 3;
NET_4G = 4;
NET_YES = 5;
```

For example, add a script to LayaAir-IDE and add the following code:

```typescript
    onStart(): void {
        var nType = (window as any).conchConfig.getNetworkType();
        console.log("network type: " + nType);
    }
```

After the public Android project, the network environment used for testing was the WiFi environment, so the information printed on the Android Studio Console was: `network type: 1`.











