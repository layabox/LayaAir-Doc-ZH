---
title: "The LayaAir project released the Flash version"
description: "LayaAir 1.x documentation for The LayaAir project released the Flash version."
slug: "layaair-as3/2d/beginners/basic/release-flash"
draft: true
---

### I. Environmental preparedness

1. Download the latest stabilization version of LayaAirIDE.

Chile[http://ldc.layabox.com/index.php?m=content&c=index&a=lists&catid=27](http://ldc.layabox.com/index.php?m=content&c=index&a=lists&catid=27) 

2. Download the latest Adobe Flex Sdk.

Download address:[https://www.adobe.com/devnet/flex/flex-sdk-download.html](https://www.adobe.com/devnet/flex/flex-sdk-download.html)

3. Download the flash debug player required for Debug debug debugging.

Download address:[https://fpdownload.macromedia.com/pub/flashplayer/updaters/22/flashplayer_22_sa_debug.exe](https://fpdownload.macromedia.com/pub/flashplayer/updaters/22/flashplayer_22_sa_debug.exe)

 



### II. Compilation and publication settings

#### #2.1 Introduction of engine packages and Flash running library source

　　**Introduces the ActionScript 3.0 engine package and the Flash running library source in the project.**

　　AS3 version of the engine package address for LayaAir:[http://ldc.layabox.com/index.php?m=content&c=index&a=lists&catid=28](https://github.com/layabox/layaair/tree/master/bin/as/libs/src)

　　Flash running library source address:[https://github.com/layabox/layaair/tree/master/bin/as/LayaAirFlash/flash/src](https://github.com/layabox/layaair/tree/master/bin/as/LayaAirFlash/flash/src)

　　*Note: When you introduce a package path here, you need to introduce a software package for the LayaAir version as well as a flash package for the Flash version.*

#### #2.2 Add glsl2agal.swc to project

　　Finds a directory of flash introduction packages and adds the library under the directory to the item.
　　 Address:[https://github.com/layabox/layaair/blob/master/bin/as/LayaAirFlash/flash/glsl2agal.swc](https://github.com/layabox/layaair/blob/master/bin/as/LayaAirFlash/flash/glsl2agal.swc)

#### #2.3 Set up the flash debug player version of debug to start the connection

　　The current requirement is that the flash debug player version be above the minimum of 11.9.

　　FlashDevelop settings, as shown in figure 1:

        ![Photo 9.png](/zh/2.x/layaair-as3/2d-beginners-basic-release-flash-1-bd285926.png)<br/>
    Figure (1)

FlashBuilder settings, as shown in figure 2:

        ![Photo 10.png](/zh/2.x/layaair-as3/2d-beginners-basic-release-flash-2-9bf80f91.png)<br/>
    Figure (2)

#### #2.4 Add Playerglobal.swc file (FB environment only)

　　Project compiles a lot of line 3D-related categories that need to be over 11.9. `playerglobal.swc` This step applies only to Flash Builder. Locate playerglobal.swc in the Flash Builder installation folder, for example under sdks/4.6.0/frameworks/libs/player/12.0. If 11.9 is unavailable, copy the 12.0 folder as 11.9 and add playerglobal.swc.

        ![Photo 11.png](/zh/2.x/layaair-as3/2d-beginners-basic-release-flash-3-a3b388a7.png)<br/>
    Figure (3)



### III. Release of Flash

 

Copy the samples example provided by LayaAir into the newly created project and create a new file start-up class, where we take Main.as as an example.

Example source: Main.as

```java
package
{
 import flash.display.Sprite;
 import laya.flash.Window;
 public class Main extends Sprite
 {
  public function Main(){
   //Release the test example Animation_Altas as Flash by Windows.start
   Window.start(this,Animation_Altas);
  }
 }
}
```



**Note:**If this project is considered for release as H5 version, it needs to be added to the top of the Main class`/*[IF-FLASH]*/`Compose macros, the intention is to ignore such compilations when issuing H5 versions.

When H5 is needed, the source code is modified as follows:

```java
/*[IF-FLASH]*/package
{
 import flash.display.Sprite;
 import laya.flash.Window;
 public class Main extends Sprite
 {
  public function Main(){
  //Release the test example Animation_Altas as Flash by Windows.start
   Window.start(this,Animation_Altas);
  }
 }
}
```



### iv. Attention and common mistakes:

4.1 If the JS library is introduced within the project, the current item cannot be exported to the Flash version.

4.2 The Flash version issued must be 11.9 or more. Otherwise it may appear`Error: Definition flash.display3D:Context3D could not be found.`Wait for the wrong report.

4.3 Occasionally, during running a project, a situation occurs where the number of parameters called by the in-line function does not match the actual number of parameters.

```javascript
[Fault] exception, information=ArgumentError: Error #1063: Animation_Altas/createAnimation() 的参数数量不匹配。应该有 0 个，当前为 1 个。
```

This is because Flash has a stricter limitation on the use of functions than JS, and we can add a similar to: e:*=null parameter like this.

Changes the prototype parameter of the function to a default parameter, such as p=null, where the function is called less than the prototype parameter.

4.4 (Advanced function) If there is a custom LayaAir GLSL Shader in the project, the self-defined GSLS file Embed is required to enter the FlashMain file and to initialize the Shader before Windows. start, similar to the following code:


```javascript
public class FlashMain extends Sprite {
 [Embed(source = "./display/MutiAni/shader/aniShader.vs", mimeType = "application/octet-stream")]
 public static var anishader_vs:Class;
 [Embed(source = "./display/MutiAni/shader/aniShader.ps", mimeType = "application/octet-stream")]
 public static var anishader_ps:Class;
  
 public function FlashMain() {
  // Adds the shadow that the item relies on. The first string parameter corresponds to the parameter of _INCLUDESTR_ and the extension Shader must be used.
  FlashIncludeStr.addExtraShader("shader/aniShader.vs", new anishader_vs);
  FlashIncludeStr.addExtraShader("shader/aniShader.ps", new anishader_ps);
   
  // Project code entry
  Window.start(this, Main);
 }
}
```

4.5 When using the Laya.net.Socket class of Layair to use WebSocket, the parameter type in the corresponding message-processing function must be set as * No. Type, e.g.:

```javascript
private function onMessage(e:Event=null):void {}
```

It must be modified to read:

```javascript
private function onMessage(e:*=null):void {}
```

Otherwise, you will be prompted to change the type of error while running!
