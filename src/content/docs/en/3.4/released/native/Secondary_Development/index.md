---
title: "Use reflection mechanism to implement secondary development"
description: "LayaNative helps developer to easily redevelopment by providing a mechanism for reflection, and here's an example of how to redevelopment."
slug: "released/native/secondary-development"
---

LayaNative helps developer to easily redevelopment by providing a mechanism for reflection, and here's an example of how to redevelopment.  
HarmonyOS, Linux and Windows platforms do not support reflective mechanisms and follow-up recommendations prioritize secondary development using [Original platform communications](/released/native/platform-communication/)

<span id="1-调用静态函数"></span>

## 1. Call static function

Using LayaNative, you can call static functions written in the mobile terminal's native development language (Java under Android, Objective-C under iOS) in the JavaScript layer.

<span id="11-javascript层"></span>

###    1.1 JavaScript Layer

JavaScript Layer call: Before building public, use LayaAir-IDE to add the following code to the screent, after which TS compile will be JS:

```typescript
  var os = conchConfig.getOS();
  var bridge;
  var obj = {} as any;
  if (os == "Conch-ios") {
      bridge = PlatformClass.createClass("JSBridge");//Create Foot Proxy
  }
  else if (os == "Conch-android") {
    //Need a full class path, and be careful to look different from iOS.
    bridge = PlatformClass.createClass("demo.JSBridge");//Create Foot Proxy
  } 

  if (os == "Conch-ios") {
    //iOS signature for function, different from Android
    alert(bridge.call("testString:","hello"));
    alert(bridge.call("testNumber:",256.0));
    alert(bridge.call("testBool:",false));
    obj.value = "Hello OC!";
    bridge.callWithBack(function(value: any) {
      var obj = JSON.parse(value)
      alert(obj.value);
      },"testAsyncCallback:", JSON.stringify(obj));
  }
  else if (os == "Conch-android") {
    alert(bridge.call("testString","hello"));
    alert(bridge.call("testNumber",256.0));
    alert(bridge.call("testBool",false));
    obj.value = "Hello Java!";
    bridge.callWithBack(function(value: any) {
      var obj = JSON.parse(value)
      alert(obj.value);
    },"testAsyncCallback",JSON.stringify(obj));
  } 

```

>If the method in some native is not defined when the code is added, it may be stated as follows: `(window as any).xxxx`, e.g. `(window as any).conchConfig.getOS()`.



<span id="12-androidjava层"></span>

###     1.2 Android/Java Layer

After public, open the item using Android Studio and add the following functions to class `JSBridge`.

```javascript
    public static String testString(String value) {
        Log.d("JSBridge", "java: " + value);
        return "LayaBox";
    }
    public static double testNumber(double value) {
        Log.d("JSBridge", "java: " + value);
        return 512;
    }
    public static boolean testBool(boolean value) {
        Log.d("JSBridge", "java: " + value);
        return value ? false : true;
    }
    public static void testAsyncCallback(String json) {
        //js thread
        try {
            JSONObject root = new JSONObject(json);
            Log.d("JSBridge", "java: " + root.getString( "value" ));
        } catch (JSONException e) {
            e.printStackTrace();
        }
        m_Handler.post(
                new Runnable() {
                    public void run() {
                        //ui thread update ui
                        JSONObject obj = new JSONObject();
                        try {
                            obj.put("value", "Hello JS!");
                        } catch (JSONException e) {
                            e.printStackTrace();
                        }
                        ExportJavaFunction.CallBackToJS(JSBridge.class,"testAsyncCallback", obj.toString());
                    }
                });
    }
```

<span id="13-iosoc层"></span>

###     1.3 iOS/OC Level

After public, use XCode to open the item by adding the following functions to class `JSBridge`:

```javascript
    +(NSString*)testString:(NSString*)value
    {
      NSLog(@"OC: %@",value);
      return @"LayaBox";
    }
    +(NSNumber*)testNumber:(NSNumber*)value
    {
      NSLog(@"OC: %@",value);
      return @512;
    }
    +(NSNumber*)testBool:(NSNumber*)value
    {
      NSLog(@"OC: %d",value.boolValue);
      return [NSNumber numberWithBool:value.boolValue ? NO : YES];
    }
    +(void)testAsyncCallback:(NSString*)json
    {
      //js thread
      NSError* error = nil;
      NSData* jsonData = [json dataUsingEncoding:NSUTF8StringEncoding];
      NSDictionary* dict = [NSJSONSerialization JSONObjectWithData:jsonData options:NSJSONReadingMutableContainers error:&error];
      NSLog(@"OC: %@", [dict objectForKey:@"value"]);
      dispatch_async(dispatch_get_main_queue(), ^{
          //ui thread
          NSError* error = nil;
          NSDictionary* dic = [NSDictionary dictionaryWithObject:@"Hello JS!" forKey:@"value"];
          NSData* jsonData = [NSJSONSerialization dataWithJSONObject:dic options:NSJSONWritingPrettyPrinted error:&error];
          NSString* jsonStr = [[NSString alloc] initWithData:jsonData encoding:NSUTF8StringEncoding];
          [[conchRuntime GetIOSConchRuntime] callbackToJSWithClass:self.class methodName:@"testAsyncCallback:" ret:jsonStr];
      });
  }

```
Notice:

(1) The function parameter supports only the basic type of boolean, floating point, string, etc., and supports the return value. The original function runs on the script thread, updating the UI requires to go to the UI thread to support the anesthetic echo function.

(2) The OC source file suffix is to be changed to.mm, the OC method is to be used + for static class methods.




<span id="2-平台代码androidios主动执行js脚本"></span>

<span id="3-platform-code-androidios-actively-executes-js-scripts"></span>


##  2. Platform code (Android/iOS) active js script

iOS/ OC Execute JSscript:

```javascript
  [[conchRuntime GetIOSConchRuntime] runJS:@"alert('hello')"];
```

Android/Java executors JS privt:

```javascript
  ConchJNI.RunJS("alert('hello world')");
```

