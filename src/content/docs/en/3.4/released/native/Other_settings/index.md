---
title: "Other instructions"
description: "LayaNative's bottom-line rendering using OpenGL ES rendering, GLSurfaceView control in Android and GLKView control in iOS, is therefore unable to support third-party maps, such as 100-degree maps."
slug: "released/native/other-settings"
---

<span id="1-关于第三方地图"></span>

## 1. About third-party maps

LayaNative's bottom-line rendering using OpenGL ES rendering, GLSurfaceView control in Android and GLKView control in iOS, is therefore unable to support third-party maps, such as 100-degree maps.

<span id="2-关于文件格式"></span>

## 2. About file format

**Text format files in the project (e.g., inini, xml, html, json, js, etc.) must be utf8 coded because the iOS device does not support documents that are not utf8 coded.**

<span id="3-日志级别"></span>

## 3. Log level

LayaNative's bottom LOG is divided into five categories:

```c
enum class LogType
{
    Debug,
    Info,
    Warn,
    Error,
    Fatal,
};
```
The log levels for each log are as follows:
```c
enum class LogLevel
{
    Debug = 5,  // 最详细 - 调试信息
    Info = 4,   // 一般信息
    Warn = 3,   // 警告
    Error = 2,   // 错误
    Fatal = 1,   // 致命错误
    Close = 0,   // 关闭所有日志
};
```

**Log level description:**
- Values are "List Details", and the larger the output, the more detailed.
- Set `g_nLogLevel = n` to output all `LogLevel` logs < = n
- default value is 5 (Debug), which means output of logs at all levels

In js script, developer can set the log level by using the following function, default value 5.

```javascript
if (window.conch)
{
    // Log level settings description:
    // Value 0: Close all log output
    // Value 1: Only output Fatal (lethal error) log
    // Value 2: Output Fatal + Error (Error) Log
    // Value 3: Output Fatal + Error + Warn (Warning) Log
    // Value 4: Output Fatal + Error + Warn + Info (Info) Log
    // Value 5: Output all logs, including Debug (debug) log (default value)
    // 
    // Filter rule: output all LogLevel < = n logs at n value
    window.conchConfig.setLogLevel(2);
}
```

**Tips**
*1. Conch can only be called in a LayaNative environment, and there is no conch definition in the web version, so it needs to be judged whether it exists.*

<span id="4关于ios对接微信"></span>

## 4. About iOS docking with WeChat

On iOS platform, the match to the micromail SDK, the micromail version 1.77 requires additional parameters -Objc - the default to allow an increase in the official document of the micro-letter `-Objc -all_load`, but this will result in a misreporting of the copile.
The parameters can be changed to `-Objc -force_load libWeChatSDK.a`, when this occurs, and when configured, as shown in figure 1:

![1](/zh/3.0/released/native-other_settings-1.png)

<span id="5-关于ios模拟器"></span>

## 5. About iOS Simulator

LayaNative supports the iOS simulator, but due to the low efficiency of the simulator, it is recommended that developers use iOS real machine debugging.

<span id="6-获取各种信息"></span>

## 6. Obtain various information

| Function Name                 | Function description               | Return value description                                    | Remarks                               |
| -------------------- | ------------------ | ---------------------------------------- | -------------------------------- |
| getTotalMem()        | Obtain total memory of running equipment          | Unit KB                                    |                                  |
| getUsedMem()         | Obtain memory occupied by the current application      | Unit KB                                    | Return value is not accurate, but it can be used as a reference                 |
| getAvalidMem()       | Get Available Memory            | Unit KB                                    | Return value is not accurate, but it can be used as a reference                 |
| getNetworkType()     | Get Network Status             | returns the int value, NET_NO = 0; NET_WIFI = 1; NET_2G = 2; NET_3G = 3; NET_4G = 4; NET_UNKNOWN = 5 |                                  |
| getRuntimeVersion()  | Get Runtime's version       | Returns the value is a string formatted in `平台-conch6-release-版本号`, similar to ios-conch6-release-3.4.0, android-conch6-release-3.4.0. The platform prefixes ios, android, window, oos, linux |                                  |
| getAppVersion()      | Get iOS-App version number      | Returns String 1.1                                | iOS-App version number. With this version number, you can make APP updates. |
| getAppLocalVersion() | Get iOS-App's Local version number | Returns string 1.2                                 | iOS-App version number. With this version number, you can make APP updates. |

These functions all belong to the conch.config class. Calling examples:

```javascript
if (window.conch)
{
    window.conchConfig.getRuntimeVersion();
}
```

**Tips**
*1. Conch can only be called in a LayaNative environment, and there is no conch definition in the web version, so it needs to be judged whether it exists.*

<span id="7-屏蔽项目中报错弹框"></span>

## 7. Block error pop-up boxes in projects

Sometimes, the project runs with false hints, which are coded wrongs in the project. Our advice is to solve the errors in these error frames, if they can't be solved again.  
Whether or not to show the bug box in IDE `Project Settings`--> `Miscellaneous`--> `Show Global Errors in a Popup` Options are set, as shown in figure 2:

![2](/zh/3.4/released/native-other_settings-2.png)


<span id="8-引擎初始化或加载启动脚本过程中的异常处理"></span>

## 8. Exception handling during engine initialization or startup script loading
In the LayaNative version, when the engine is initializing and loading the startup script, if an exception occurs (such as network instability), the engine will automatically call the window.onLayaInitError(error) function. This function is defined in config.js by default. The code is as follows :
```javascript
window.onLayaInitError = function(e)
{
	console.log("onLayaInitError error=" + e);
	alert("加载游戏失败，可能由于您的网络不稳定，请退出重进");
}
```
Developers can modify error reporting information and error reporting methods according to their own needs.

## 9. conch.getWindowInfo
> Version >= LayaAir 3.4
Similar to the WeChat Mini Game interface, which captures window information, including screen size, window size, status bar height, safe area, etc.

<span id="返回值"></span>

### Return value

Returns an object containing the following aspects:

| Attributes | Type | illustrate |
| --- | --- | --- |
| pixelRatio | number | Device pixel ratio |
| screenWidth | number | Screen Width, Unitpx |
| screenHeight | number | Screen height, unit of px |
| windowWidth | number | Available window width, units of px |
| windowHeight | number | Useable window height, units of px |
| statusBarHeight | number | The height of the status bar, in px. LayaNative does not have a status bar in the mini game, returns the upper edge of the safe area (safeTop), consistent with SafeArea.top |
| safeArea | Object | Safe area under the screen. Some aircraft do not have a security zone concept and do not return the safeArea field, which is compatible with the developer. |
| safeArea.left | number | Top left corner and horizontal coordinates of the security area |
| safeArea.right | number | Lower right corner and horizontal coordinates of the safe area |
| safeArea.top | number | Top left corner and vertical coordinates of the security area |
| safeArea.bottom | number | Lower right corner vertical coordinates of the security area |
| safeArea.width | number | Width of safe area, unit logical pixels |
| safeArea.height | number | height of safe area, unit logic pixels |
| screenTop | number | y on the edge of the window |

<span id="示例代码"></span>

### Sample code

```javascript
if (window.conch)
{
    const windowInfo = window.conch.getWindowInfo();
    
    console.log("设备像素比:", windowInfo.pixelRatio);
    console.log("屏幕宽度:", windowInfo.screenWidth);
    console.log("屏幕高度:", windowInfo.screenHeight);
    console.log("窗口宽度:", windowInfo.windowWidth);
    console.log("窗口高度:", windowInfo.windowHeight);
    console.log("状态栏高度:", windowInfo.statusBarHeight);
    console.log("窗口上边缘y值:", windowInfo.screenTop);
    if (windowInfo.safeArea) {
        console.log("安全区域:", JSON.stringify(windowInfo.safeArea));
    }
}
```

## 10. conch.getDeviceInfo
> Version >= LayaAir 3.4

Similar to the WeChat Mini Game interface, which captures basic equipment information, including equipment brands, models, operating systems, etc.

<span id="返回值-1"></span>

### Return value

Returns an object containing the following aspects:

| Attributes | Type | illustrate |
| --- | --- | --- |
| abi | string | Apply binary interface type (android HarmonyOS support only) |
| deviceAbi | string | Device binary interface type (android HarmonyOS support only) |
| brand | string | Equipment brand |
| model | string | Equipment type. The new model will be shown in unknown for a while and will be ready as soon as possible. |
| system | string | Operating systems and versions |
| platform | string | Client platform, valid value, as shown in the table below |
| cpuType | string | Device CPU model (Android only) |
| memorySize | string | Device Memory Size, Unit MB |

**legal value:**

| Value | illustrate |
| --- | --- |
| ios | iOS Platforms (including iPhone, iPad) |
| android | Android Platform |
| ohos | HarmonyOS Cellular platform |
| ohos_pc | HarmonyOS PC Platform |
| windows | Windows Platform |
| linux | Linux Platform |

<span id="示例代码-1"></span>

### Sample code

```javascript
if (window.conch)
{
    const deviceInfo = window.conch.getDeviceInfo();
    
    console.log("应用二进制接口类型:", deviceInfo.abi);
    console.log("设备二进制接口类型:", deviceInfo.deviceAbi);
    console.log("设备品牌:", deviceInfo.brand);
    console.log("设备型号:", deviceInfo.model);
    console.log("操作系统:", deviceInfo.system);
    console.log("客户端平台:", deviceInfo.platform);
    console.log("CPU型号:", deviceInfo.cpuType);
    console.log("设备内存:", deviceInfo.memorySize, "MB");
}
```