---
title: "iOS-App Purchase"
description: "LayaAir 1.x documentation for iOS-App Purchase."
slug: "layanative/in-app-purchase-ios"
draft: true
---

IOS In-app purchases, Hereinafter referred to as IAP.

　　Because the App Store does not support third-party payment methods such as Alipay and WeChat payment,  so no matter what engine or tool development, eventually must be provided by Apple IAP to complete the transaction.

　　In order to help developers save time for debugging IAP related interfaces, Layabox encapsulates the relevant interfaces and provides JavaScript developers with direct calls or extensions.

　　IAP process is very simple, and the client communicates directly with the App Store to complete the transaction, as follows:

	![blob.png](/zh/2.x/layanative/in-app-purchase-ios-1-f51c9f6e.png) <br/>
	Picture（1）


  For a stand-alone game, the IAP process has been completed an IAP process, but considering the possibility of cheating, developers can also increase the verification steps, as shown below:

	![blob.png](/zh/2.x/layanative/in-app-purchase-ios-2-8728291a.png)<br/>
	Picture（2）

  The above methods can be a good way to prevent cheating, so it is recommended that the developer must increase the steps of validation.

  After you know the process of IAP, you can start to implement the functionality.

  Before using the IAP feature, some preparation need to be done:

  [IOS package release and publishing App detailed process](https://github.com/layabox/layaair-doc/tree/master/English/LayaNative/packagingReleases_IOS)

After the above operation is completed, the implementation of the IAP function can be completed with reference to the following example code.

### 1.  Application layer JavaScript coding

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

### 2.  Coding in Objective-C under IOS system

(Note: LayaNative sample consumer class IAPManager class is provided as a reference)

```javascript
// The LP_Recharge method in MarketAppStore.mm adds an in-sourcing code and calls ConchMarket.recharge in JavaScript to implement this method.
-(void)LP_Recharge:(NSString*) jsonParam
{
    // TODO Adds In-sourcing Relevant Codes.
}
```

IAP functionality in iOS can be done easily through the above steps.

### 3.  Recharge interface and parameter description: 

  `conchMarket.recharge(jsonParam,callBack);`

`jsonParam` argument is an input parameter, a json string, and the json object must provide the following properties

| Name           | type     | description                         |
| ------------ | ------ | --------------------------- |
| product_id   | string | Apple's ID (set in iTunesConnect) |
| amount       | number | Purchase quantity                       |
| order_id     | string | Order ID (standalone set empty string)           |
| callback_uri | string | Server authentication address (standalone set empty string)         |



`callBack` parameter is to buy the purchase callback function, which pass back a json string parameter, json attribute has the following:

| Name         | type     | describe                          |
| ---------- | ------ | --------------------------- |
| code       | number | The success is 0, and the failure is -1                |
| product_id | string | Apple's ID (set in iTunesConnect) |
| amount     | number | Purchase quantity                        |
| order_id   | string | Order ID                       |
| desc       | string | Successful "success", failure "error"    |
