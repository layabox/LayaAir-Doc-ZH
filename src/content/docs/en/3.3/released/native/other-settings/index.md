---
title: "Other instructions"
slug: "released/native/other-settings"
---

<span id="1-关于第三方地图"></span>

## 1. About third-party maps

The underlying rendering of LayaNative uses openGLES rendering, using the GLSurfaceView control of Android and the GLKView control of iOS, so it cannot support third-party maps, such as Baidu Maps.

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
    Debug = 5,
    Info = 4,
    Warn = 3,
    Error = 2,
    Fatal = 1,
    Close = 0,
};
```
In js script, developer can set the log level by using the following function, default value 5.

```javascript
if( window.conch )
{
	//Value 0: closes all log output
    //Value 1: only Fatal log output
    //Value 2: only Fatal and Error log output
    //n: only log output of LogLogLive < = n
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
| getRuntimeVersion()  | Get Runtime's version       | Return value is a string similar to ios-conch5-0.9.2, andandroid-conch5-0.9 |                                  |
| getOS()              | Get the current system             | Returns a value similar to "Conch-ios" "Conch-android" string      |                                  |
| getAppVersion()      | Get iOS-App version number      | Returns String 1.1                                | iOS-App version number. With this version number, you can make APP updates. |
| getAppLocalVersion() | Get iOS-App's Local version number | Returns string 1.2                                 | iOS-App version number. With this version number, you can make APP updates. |

These functions all belong to the conch.config class. Calling examples:

```javascript
if( window.conch )
{
    window.conchConfig.getRuntimeVersion();
}
```

**Tips**
*1. Conch can only be called in a LayaNative environment, and there is no conch definition in the web version, so it needs to be judged whether it exists.*

<span id="7-屏蔽项目中报错弹框"></span>

## 7. Block error pop-up boxes in projects

Sometimes some error prompts will pop up during the running of the project. These prompts are caused by incorrectly written code in the project. Our suggestion is to resolve the errors in these error pop-ups, and then block them if they cannot be resolved. The error popup code is as follows:

```java
window.showAlertOnJsException(false);
```

<span id="8-引擎初始化或加载启动脚本过程中的异常处理"></span>

## 8. Exception handling during engine initialization or startup script loading
In the LayaNative version, when the engine is initializing and loading the startup script, if an exception occurs (such as network instability), the engine will automatically call the window.onLayaInitError(error) function. This function is defined in config.js by default. The code is as follows :
```javascript
window.onLayaInitError=function(e)
{
	console.log("onLayaInitError error=" + e);
	alert("加载游戏失败，可能由于您的网络不稳定，请退出重进");
}
```
Developers can modify error reporting information and error reporting methods according to their own needs.

<span id="9-获取设备型号"></span>

## 9. Get device model
In LayaNative, iOS can obtain the device model by calling conch.config.getDeviceInfo(). It can be used for head curtain adaptation of iPhone X. The code is as follows:
```javascript
if( window.conch )
{
    var devInfo = JSON.parse(window.conchConfig.getDeviceInfo());

    if (devInfo.devicename === 'iPhone10,3' || devInfo.devicename === 'iPhone10,6')
    {
        // iPhone X fit.
    }
}
```