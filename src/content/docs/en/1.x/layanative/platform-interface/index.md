---
title: "Channel docking"
description: "LayaAir 1.x documentation for Channel docking."
slug: "layanative/platform-interface"
---

LayaNative provides ,through the reflection mechanism for developers, a docking channel interface. The following contents introduce in detail how to use reflection mechanism to complete the work of docking channel by implementing docking channel Mall (conchMarket).

### 1.Docking channel mall

LayaNative has implemented JavaScript and native development languages through reflection mechanisms (Android under Java, iOS under Objective-C) Call each other, Developers only need to complete the rest of the native development language part of the development work.

#### 1.1 iOS system docking channel Mall to achieve:

##### Part.1 - Class name reflection:

 In the iOS project project built through LayaNative, we will see that there are automatically created MarketAppStore classes in the PlatformInterface directory, class inherits from the LayaPlatformInterface class, And set in the resource/config.ini platformClassName=MarketAppStore. In this way, we take the login method as an example, and only need to rewrite the LP_Login method in the MarketAppStore.mm, and we have completed the two development of the login method.

##### Part.2 - JavaScript call OC:

 Taking the above login method as an example, in JavaScript, the login method invoked by conchMarket class is actually calling the LP_Login method in LayaPlatformInterface, which is actually the process of JavaScript calling OC.

##### Part.3 - OC transfer JavaScript:

 To continue with the above login method, for example, in JavaScript, call through the conchMarket class login method is executed after the implementation of the callback method, the callback method is declared in LayaPlatformCallback, and then call LayaPlatformCallback LP_LoginCallback method in Lay_PlatformInterface LP_Login to achieve OC Call JavaScript.

##### Part.4 - code segment:

```javascript
// Call in JavaScript: conchmarket.login ([parameters], [back-call function];
var sData={type:"test"};
window.conchMarket.login(JSON.stringify(sData),function(data){
console.log(data);
// TODO data processing.
});
```

```javascript
// The MarketAppStore.mm file adds code to the LP_Login method according to its own needs, and JavaScript calls conchMarket.login to implement the LP_Login method.
-(void)LP_Login:(NSString*)jsonParam{
// TODO Call the third-party platform landing interface
// OC level calls login to end callback.
[[LayaPlatformCallback GetInstance] LP_LoginCallback:pJsonString];
}
```

#### 1.2 Android docking channel under the system is realized :

##### Part.1 - Class name reflection:

 In the Android project built through LayaNative, we will see the layaair.game.Market package automatically created MarketTest class

##### Part.2 - JavaScript call Java:

 Taking the above login method as an example, in JavaScript, the login method invoked by conchMarket class is actually calling the LP_Login method in LayaPlatformInterface, which is actually the process of JavaScript calling Java. Which is: conchMarket.login => LayaPlatformInterface from LP_Login method.

##### Part.3 - Java call JavaScript:

 To continue with the above login method in JavaScript, through the conchMarket class executes after the callback method, the callback method in a LayaPlatformCallback statement. Then call the LP_LoginCallback method in LayaPlatformInterface LP_Login LayaPlatformCallback to achieve Java call JavaScript. Which is : LayaPlatformInterface from LP_Login => LayaPlatformCallback from LP_LoginCallback.

##### Part.4 - code snippets:

```javascript
// Call in JavaScript: conchmarket.login ([parameters], [back-call function];
var sData={type:"test"};
window.conchMarket.login(JSON.stringify(sData),function(data){
console.log(data);
// Data processing
});
```

```javascript
// The MarketTest.java file adds code to the LP_Login method according to its own needs, and JavaScript calls conchMarket.login will implement the LP_Login method.
public void LP_Login(final String jsonParam)
{
// Arrival interface for third-party platforms
// Java, call login to finish the callback.
LayaPlatformCallback.GetInstance().LP_LoginCallback(objCallBack.toString());
}
```

### 2.API integration of docking channels

　　Through the reflection mechanism provided by LayaNative, developers can make some common APIs (such as login, share, reload, etc.) in different layers to make a unified interface in the JavaScript layer, and then use the native language of the system. LayaNative uses conchMarket The global class integrates the APIs that interface with the channel to facilitate the use of developers, as shown in the following table:

Note: the coding of the interface corresponding to the native development language (Android with Java, iOS with Objective-C) is done by reference to the sample code in the second development.

| API Name                 | API description     | API prototype                                   |
| --------------------- | ---------- | ---------------------------------------- |
| init                  | Initialize Market  | `conchMarket.init(JSON.stringify(sData),function(data));` |
| login                 | -         | `conchMarket.login(JSON.stringify(sData),function(data));` |
| logout                | -         | `conchMarket.logout(JSON.stringify(sData),function(data));` |
| switchUser            | -      | `conchMarket.switchUser(JSON.stringify(sData),function(data));` |
| enterPlatform         | A platform into the third party   | `conchMarket.enterPlatform(JSON.stringify(sData),function(data));` |
| enterBBS              | Into the forum       | `conchMarket.enterBBS(JSON.stringify(sData),function(data));` |
| enterFeedback         | -        | `conchMarket.enterFeedback(JSON.stringify(sData),function(data));` |
| enterAccountMgr       | Entry into account management     | `conchMarket.enterAccountMgr(JSON.stringify(sData),function(data));` |
| authorize             | -         | `conchMarket.authorize(JSON.stringify(sData),function(data));` |
| refreshToken          | -    | `conchMarket.refreshToken(JSON.stringify(sData),function(data));` |
| recharge              | -         | `conchMarket.recharge(JSON.stringify(sData),function(data));` |
| buyProps              | Purchase props       | `conchMarket.buyProps(JSON.stringify(sData),function(data));` |
| setRechargeInfo       | -     | `conchMarket.setRechargeInfo(JSON.stringify(sData),function(data));` |
| enterShareAndFeed     | share it         | `conchMarket.enterShareAndFeed(JSON.stringify(sData),function(data));` |
| enterInvite           | -         | `conchMarket.enterInvite(JSON.stringify(sData),function(data));` |
| getGameFriends        | Get friends list     | `conchMarket.getGameFriends(JSON.stringify(sData),function(data));` |
| sendToDesktop         | -      | `conchMarket.sendToDesktop(JSON.stringify(sData),function(data));` |
| sendMessageToPlatform | -       | `conchMarket.sendMessageToPlatform(JSON.stringify(sData),function(data));` |
| canSendToDesktop      | whether can pushicon | `conchMarket.canSendToDesktop(JSON.stringify(sData),function(data));` |
| openTopicCircle       | Open the topic circle      | `conchMarket.openTopicCircle(JSON.stringify(sData),function(data));` |

**Annex:**

[Docking channel demo for Eclipse (Android) example Download](http://ldc.layabox.com/download/tools/SampleForEclipse.zip)

[Docking channel demo for AndroidStudio (Android) example Download](http://ldc.layabox.com/download/tools/SampleForAndroidStudio.zip)
