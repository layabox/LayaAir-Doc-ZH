---
title: "The two development"
description: "LayaAir 2.x tutorial on The two development."
slug: "layanative/secondary-development"
---

Laya native provides reflection mechanism to help developers easily carry out secondary development. Here is an example to learn how to carry out secondary development.

## 1. Calling static functions

Using LayaNative, static functions written in native development languages (Java under Android and Objective-C under iOS) can be invoked at the JavaScript layer.

#### 1.1 JavaScript layer:

JavaScript layer calls:


```javascript


  var os = conchConfig.getOS();
  var bridge;
  var obj = {};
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
    bridge.callWithBack(function(value) {
      var obj = JSON.parse(value)
      alert(obj.value);
      },"testAsyncCallback:", JSON.stringify(obj));
  }
  else if (os == "Conch-android") {
    alert(bridge.call("testString","hello"));
    alert(bridge.call("testNumber",256.0));
    alert(bridge.call("testBool",false));
    obj.value = "Hello Java!";
    bridge.callWithBack(function(value) {
      var obj = JSON.parse(value)
      alert(obj.value);
    },"testAsyncCallback",JSON.stringify(obj));
  } 

```



#### 1.2 Android/Java Layer

Add the following functions to the class JSBridge:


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


#### 2.1.4 iOS/OC layer

Add the following functions to the class JSBridge:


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

Be careful:
Function parameters only support Boolean, floating point, string and other basic types, and support return values. Native functions run in script threads. Updating UI needs to go to UI threads to support asynchronous callback functions.
The suffix of OC source file should be changed to. mm. The method of OC is static class method with +.


Through the above method, it is very convenient to carry out secondary development of native code.


## 3. Platform Code (Android/ios) Actively Execute JS scripts

### 3.1 IOS/OC executes JS scripts


```javascript

  [[conchRuntime GetIOSConchRuntime] runJS:@"alert('hello')"];
```


### 3.2 Android/Java executes JS scripts


```javascript

  ConchJNI.RunJS("alert('hello world')");
```
