---
title: "IOS-App Buy-in"
description: "LayaAir 2.x tutorial on IOS-App Buy-in."
slug: "layanative/in-app-purchase-ios"
draft: true
---

In App Purchase is the in-app purchase of IOS, hereinafter referred to as IAP.

Since App Store does not support the payment of the three party like Alipay and WeChat, so no matter what engine or tool development is used, it will eventually need to complete the transaction through the IAP provided by Apple.

In order to help developers save debugging time of IAP-related interfaces, Layabox encapsulates these interfaces and provides them with direct calls or extensions through JavaScript language.

The IAP process is very simple. The client communicates with the app store directly to complete the transaction, as shown in the following figure:

![blob.png](/zh/2.x/layanative/in-app-purchase-ios-1-f51c9f6e.png)<br/>
Figure (1)


For stand-alone games, the above figure has completed an IAP process, but considering the possibility of cheating, developers can also add verification steps, as follows:

![blob.png](/zh/2.x/layanative/in-app-purchase-ios-2-8728291a.png)<br/>
Figure (2)

After the above way can be a good way to prevent cheating, so it is recommended that developers must increase the verification steps!

## Reference code

### 1. Coding in application-level JavaScript


```javascript

// Parameters associated with the assembly charge values in JavaScript. (The parameters are shown in Appendix 1 at the end of this paper)
var json= '{"order_id":"OriderID_20160824_9824","amount":1,"product_id":"Laya.joychina.test","callback_uri":"http://186.152.54.225:8800/Apple.pay"}';
 
// Call the charge function in JavaScript. (This is the LP_Login method that is used in the native development language)
conchMarket.recharge(json,function(jsonString) {
     var pJson = JSON.parse(jsonString);
     console.log("code:"+ pJson .code);
     console.log("product_id:"+ pJson.product_id);
     console.log("amount:"+ pJson.amount);
     console.log("order_id:"+ pJson.order_id);
     console.log("desc:"+ pJson.desc);
});
```


### 2. Coding in Objective-C under IOS

(Note: An example class IAPManager for consumable goods is provided in LayaNative for reference.)


```javascript

// The LP_CZ method in MarketAppStore.mm adds the code for the in-sourcing, and then calls ConchMarket.recharge in JavaScript to implement it.
//The previous version was LP_Recharge, and in fear of an apple scan, it was replaced with an unprofessional spelling.
-(void)LP_CZ:(NSString*) jsonParam
{
    // TODO Adds In-sourcing Relevant Codes.
}
```


Through the above steps, the IAP function in iOS can be easily completed.

### 3. Filling interface and parameter description:


  `conchMarket.recharge(jsonParam,callBack);`

`jsonParam`A parameter is an input parameter. For a JSON string, the JSON object must provide the following properties

| Name | Type | Description|
| -----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Product_id | string | Apple's commodity ID (set in iTunes Connect)|
| amount | number | purchase quantity|
| Order_id | string | order ID (set empty string for stand-alone version)|
| Callback_uri | string | Server Verification Address (single version set empty string)|



`callBack`The parameter is to buy the callback function and return a JSON string parameter. The JSON attribute has the following:

| Name | Type | Description|
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Code | number | Success is 0, Failure is - 1|
| Product_id | string | Apple's commodity ID (set in iTunes Connect)|
| amount | number | purchase quantity|
| order_id | string | order ID|
| desc | string | succeed in "success" and fail in "error"|

### 4. Notes:

The IAP function of iOS does not belong to the core function of LayaNative engine. This part of code is also open. Developers can modify it according to their own needs. If there is a recharge problem, LayaBox is not responsible for finding bugs, and does not undertake any legal issues.
