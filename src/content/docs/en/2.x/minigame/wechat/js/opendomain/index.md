---
title: "Wechat Open Domain"
description: "LayaAir 2.x tutorial on Wechat Open Domain."
slug: "minigame/wechat/js/opendomain"
draft: true
---

## I. Wechat Open Data Domain Display Component

Since LayaAir 2.0, Laya has officially given the UI component of the Open Data Domain of Wechat to solve the above problems, making it easier to use and more efficient.

Open Data Domain Components can be found in Basics > UI > WXOpenDataViewer in the Engineering Tree

![wx1](/zh/2.x/minigame/wechat-ts-opendomain-wx1-16f0a12d.png) 







### Use of Open Domain Display Components

1. First, design an open data domain program, such as 500*500 size.

2. Within the IDE of the main domain, pull out a WXOpenDataViewer component to the appropriate location and set the size to 500*500

![wx1](/zh/2.x/minigame/wechat-ts-opendomain-wx2-eb69461f.png) 




3. Viewing in the Wechat Debugger, you can see the content of the open data domain, and the performance and mouse events can be optimized.

![wx1](/zh/2.x/minigame/wechat-ts-opendomain-wx3-e99f18ab.png) 




Summary: With the new Open Domain Data Component, the Open Domain content can be displayed without encoding, and the performance and mouse events can be optimized.

## II. Use of Open Domain Transport Interface

In the open domain of Wechat, only local single image loading is supported, and atlas can not be used, which is very inconvenient to use. And the scenarios in 2.0 are automatically preloaded, which may lead to Wx open domain error. In order to solve this problem and facilitate the development of open domain, the transmission interface is provided in 2.0. This allows you to use json, atlas, and other files in subdomains.

At present, the file types that support passthrough include separate pictures, JSON files and Atlas files.

Correspond to the interface in MiniAdapter respectively:`sendSinglePicToOpenDataContext`,`sendJsonDataToDataContext`,`sendAtlasToOpenDataContext`。

Following is an example of using transmissions:

#### Excerpts from the main domain section:

Before using the corresponding files, you need to use these interfaces to pass the loaded information from the * main domain * to the sub-domain. These transparent interfaces are the interfaces provided by wechat to transmit information from the primary domain to the sub domain. For more information, see the source code of miniadapter and official wechat documents.


```typescript

if(Laya.Browser.onMiniGame){
    //Load a json and an atlas
Laya.loader.load(["json/reward.json","res/atlas/test.atlas"],Laya.Handler.create(null,function(){
    //Load complete
    //Use interface to pass the Atlas through to the sub-area
	Laya.MiniAdpter.sendAtlasToOpenDataContext("res/atlas/test.atlas");	
    //Use interface to send json urged messages to sub-domains
    Laya.MiniAdpter.sendJsonDataToDataContext("json/reward.json");
}));
}
```


#### Subdomain section excerpts:

This part of the code comes from version 2.0.1 bate**Open Domain Project**Sample code. There are simple modifications here, because two files are passed through, and it is necessary to confirm that both files are accepted for reuse.

Receiving transmitted files requires the use of micro-message subdomains`wx.onMessage`Interface. Details can be viewed via Wechat[Official Documents](https://developers.weixin.qq.com/minigame/dev/api/wx.onMessage.html)。


```typescript

//For counting
var mark = 0;
if(Laya.Browser.onMiniGame)
    Laya.Browser.window.wx.onMessage(function(data){//Can not open message
        if(data.url == "res/atlas/test.atlas" || data.url == "json/reward.json"){
        	mark ++;
            if(mark == 2)//Confirm all data received
            	Laya.loader.load([
               		"res/atlas/test.atlas",
                	"json/reward.json"],Laya.Handler.create(this,this.onComplete));
        }
	}.bind(this));
```


OnComplete method, pay attention to the original part of the revision.


```typescript

onComplete() {
    //Access to resources
    var testJosn = Laya.loader.getRes("json/reward.json");
    //Output pass through json.
    console.log('透传的json信息：', testJosn);
    //Loading IDE-designated scenes
    var big = new BigRank();
    big.init();
}
```


Tested in the Wechat environment, the effect is shown in Figure 1:

![](/zh/2.x/minigame/wechat-ts-opendomain-1-f7ae7575.png)<br> (Figure 1)
