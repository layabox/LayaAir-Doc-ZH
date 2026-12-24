---
title: "Original language to JavaScript"
description: "Sometimes we need to expand some of the native language functions in Natalie, so how do we communicate with the JS language project of the LayaAir engine, which will be presented in a comprehensive manner."
slug: "released/native/platform-communication"
---

Sometimes we need to expand some of the native language functions in Natalie, so how do we communicate with the JS language project of the LayaAir engine, which will be presented in a comprehensive manner.

# 1. JSend execution

<span id="11-在-js端向原生端发送消息"></span>

<span id="11-sending-messages-from-js-to-the-native-side"></span>


### 1.1 Messages sent to original at JS end

 The script interface used in JS is as follows:

```javascript
//Sync
postSyncMessage(eventName: string, data: string): string;
//Step
postAsyncMessage(eventName: string, data: string): Promise<string>;
```
The simple test cases in JS are as follows:  
```javascript
var ret = conch.postSyncMessage("syncMessage", "syncMessage from js");
alert(ret);
conch.postAsyncMessage("asyncMessage", "asyncMessage from js").then(function (data) {
alert(data);
})
```
<span id="12-在原生端中主动执行js端脚本"></span>

<span id="12-executing-js-code-from-the-native-side"></span>


### 1.2 Actively execute JSend script in original

iOS/ OC Execute JSscript:

```javascript
  [[conchRuntime GetIOSConchRuntime] runJS:@"alert('hello')"];
```

Android/Java executors JS privt:

```javascript
  ConchJNI.RunJS("alert('hello world')");
```



# 2. Original message processing
Caution: The code parts of the native processing message function must return the corresponding value or message to avoid causing a lock-down.

### 1. HarmonyOS
Add message processing code to libSysCapabilites/src/main/ets/event/HandleMessageUtils.ts
```typescript
    /**
    * Sync Events
    * @param eventName Event name
    * @paramdata data
    */
    static handleSyncMessage(eventName: string, data: string): string {
        if (eventName == "syncMessage") {
            return "sync message from platform";
        }
        return "default sync result";
    }

    /**
    * Assemble event
    * @param eventName Event name
    * @paramdata data
    * @param cb callback
    */
    static async handleAsyncMessage(eventName: string, data: string, cb: Function): Promise<void> {
        if (eventName == "asyncMessage") {
            cb("async message from platform");
        }
    }
```
### 2. Android
Add message processing code to app/src/main/java/demo/HandleMessageUtils.java
```java
    public static String handleSyncMessage(String eventName, String data) {
        Log.d(LOG_TAG, eventName +" " + data);
        if (eventName.equals("syncMessage")) {
            return "sync message from platform";
        }
        return "default sync result";
    }
    public static void handleAsyncMessage(String eventName, String data, HandleMessageCallback cb) {
        Log.d(LOG_TAG, eventName +" " + data);
        if (eventName.equals("asyncMessage")) {
            cb.callback("async message from platform");
        }
    }
```
### 3. iOS
Add message processing code to HandleMessageUtils.mm  
```c
+(NSString*)handleSyncMessageWithEventName:(NSString*)eventName data:(NSString*)data {
    NSLog(@"%@ %@", eventName, data);
    if ([eventName isEqualToString:@"syncMessage"]) {
        return @"sync message from platform";
    }
    return @"default sync result";
}
+(void)handleAsyncMessageWithEventName:(NSString*)eventName data:(NSString*)data callback:(void (^)(NSString *))cb {
    NSLog(@"%@ %@", eventName, data);
    if ([eventName isEqualToString:@"asyncMessage"]) {
        cb(@"async message from platform");
    }
}
```
### 4. windows
ConchSetHandleMessageCallback Function Setback to Process Asynchronous and Synchronous Messages  
ConchSendHandleMessageResult transmits the data back to JS by the name of the event    
For more details, see Runtime/x64/include/Exports.h  

```c
CONCH_EXPORT void CONCH_CDECL conchSetHandleMessageCallback(handleSyncMessageCallback handleSyncMessageCb,
                                                            handleAsyncMessageCallback handleAsyncMessageCb);
CONCH_EXPORT void CONCH_CDECL conchSendHandleMessageResult(const char *eventName, const char *result);
```
Message Processing  
```c
int WINAPI wWinMain(HINSTANCE hInstance, HINSTANCE hPrevInstance, LPWSTR lpCmdLine, int nShowCmd)
{
    conchSetHandleMessageCallback(
        [](const char *eventName, const char *data) -> void {
            if (strcmp(eventName, "syncMessage") == 0)
            {
                conchSendHandleMessageResult(eventName, "sync message from platform");
            }
        },
        [](const char *eventName, const char *data) -> void {
            if (strcmp(eventName, "asyncMessage") == 0)
            {
                conchSendHandleMessageResult(eventName, "async message from platform");
            }
        });
    return conchMain(hInstance, hPrevInstance, lpCmdLine, nShowCmd);
}
```
### 5. Linux
Same as windows.
ConchSetHandleMessageCallback Function Setback to Process Asynchronous and Synchronous Messages  
ConchSendHandleMessageResult transmits the data back to JS by the name of the event    
For further details, see Runtime/x86_64/include/ Exports.h  
```c
CONCH_EXPORT void CONCH_CDECL conchSetHandleMessageCallback(handleSyncMessageCallback handleSyncMessageCb,
                                                            handleAsyncMessageCallback handleAsyncMessageCb);
CONCH_EXPORT void CONCH_CDECL conchSendHandleMessageResult(const char *eventName, const char *result);
```
Message Processing 
```c
int main(int argc, char *argv[])
{
    conchSetHandleMessageCallback(
        [](const char *eventName, const char *data) -> void {
            if (strcmp(eventName, "syncMessage") == 0)
            {
                conchSendHandleMessageResult(eventName, "sync message from platform");
            }
        },
        [](const char *eventName, const char *data) -> void {
            if (strcmp(eventName, "asyncMessage") == 0)
            {
                conchSendHandleMessageResult(eventName, "async message from platform");
            }
        });
    return conchMain(argc, argv);
}
```

