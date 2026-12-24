---
title: "Wechat small game open domain"
description: "LayaAir 2.x tutorial on Wechat small game open domain."
slug: "minigame/wechat/as/opendomain"
draft: true
---

> Language: ActionScript3

## I. Wechat Open Data Domain Display Component

Since LayaAir 2.0, Laya has officially given the UI component of the Open Data Domain of Wechat to solve the above problems, making it easier to use and more efficient.

Open Data Domain Components can be found in Basics > UI > WXOpenDataViewer in the Engineering Tree

![wx1](/zh/2.x/minigame/wechat-ts-opendomain-wx1-16f0a12d.png) 







### Use of Open Domain Display Components

1. First, design an open data domain program, such as 500*500 size.

2. In the ide of the main domain, pull out a wxopenidataviewer component to the appropriate location, and set the size to 500 * 500.

![wx1](/zh/2.x/minigame/wechat-ts-opendomain-wx2-eb69461f.png) 




3. Viewing in the Wechat Debugger, you can see the content of the open data domain, and the performance and mouse events can be optimized.

![wx1](/zh/2.x/minigame/wechat-ts-opendomain-wx3-e99f18ab.png) 




Summary: With the new Open Domain Data Component, the Open Domain content can be displayed without encoding, and the performance and mouse events can be optimized.


## II. Use of Open Domain Transport Interface

In the open domain of Wechat, only local single image loading is supported, and atlas can not be used, which is very inconvenient to use. And the scenarios in 2.0 are automatically preloaded, which may lead to Wx open domain error. In order to solve this problem and facilitate the development of open domain, the transmission interface is provided in 2.0. This allows you to use json, atlas, and other files in subdomains.

Currently, the file types that support transparent transmission include separate image, JSON file and Atlas file.

Correspond to the interface in MiniAdapter respectively:`sendSinglePicToOpenDataContext`,`sendJsonDataToDataContext`,`sendAtlasToOpenDataContext`。

Following is an example of using transmissions:

#### Excerpts from the main domain section:

Before using the corresponding files, you need to use these interfaces to pass the loaded information from the * main domain * to the sub-domain. These transmissions interfaces are the main domain to sub-domain transmissions provided by Wechat. More information can be viewed from the MiniAdapter source code and official documents of Wechat.


```typescript

if(Browser.onMiniGame){
    //Load a json and an atlas
Laya.loader.load(["json/reward.json","res/atlas/test.atlas"],Handler.create(this,function(){
    //Load complete
    //Use interface to pass the Atlas through to the sub-area
	MiniAdpter.sendAtlasToOpenDataContext("res/atlas/test.atlas");	
    //Use interface to send json urged messages to sub-domains
    MiniAdpter.sendJsonDataToDataContext("json/reward.json");
}));
}
```


#### Subdomain section excerpts:

This part of the code comes from version 2.0.1 bate**Open Domain Project**Sample code. There are simple modifications here, because two files are passed through, and it is necessary to confirm that both files are accepted for reuse.

Receiving transmitted files requires the use of micro-message subdomains`wx.onMessage`Interface. Details can be viewed via Wechat[Official Documents](https://developers.weixin.qq.com/minigame/dev/api/wx.onMessage.html)。


```typescript

//For counting
var mark:int = 0;
if(Browser.onMiniGame)
    Browser.window.wx.onMessage(function(data:*):void{//Can not open message
        if(data.url == "res/atlas/test.atlas" || data.url == "json/reward.json"){
        	mark ++;
            if(mark == 2)//Confirm all data received
            	Laya.loader.load([
               		"res/atlas/test.atlas",
                	"json/reward.json"],Handler.create(this,onComplete));
        }
	}.bind(this));
```


OnComplete method, pay attention to the original part of the revision.


```typescript

private function onComplete():void() {
    //Access to resources
    var testJosn:* = Laya.loader.getRes("json/reward.json");
    //Output pass through json.
    console.log('透传的json信息：', testJosn);
    //Loading IDE-designated scenes
    var big:BigRank = new BigRank();
    big.init();
}
```


Test in wechat environment, the effect is as shown in Figure 1:

![](/zh/2.x/minigame/wechat-as-opendomain-1-7e1c10af.png)<br> (Figure 1)
