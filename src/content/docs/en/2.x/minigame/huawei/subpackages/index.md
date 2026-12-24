---
title: "Guide to subcontracting for fast games"
description: "LayaAir 2.x tutorial on Guide to subcontracting for fast games."
slug: "minigame/huawei/subpackages"
---

> *update: 2020-08-20  LayaAirIDE-Version >= 2.8.1*

By using the subcontracting strategy, developers can specify to download and load specific sub-contracts without necessarily downloading and loading all packages in one time.

## One: Do you really need to subcontract?

Do we really have to analyze our projects before we're going to subcontract? For most products today, we can go online without subcontracting.

### **1. Remove unnecessary JS code**

In the absence of subcontracting, in **index.js** and **html** The JS quoted on the page is packaged to the last rpk, unless it is mentioned otherwise in the project. Unused js files can be deleted directly, such as some unused engine reservoirs js and third-party libraries, which can also effectively reduce the size of the package.

### 2. Compression and confusion

By compressing the js code after confusion, the package is significantly reduced. If JS is not above 4M, you can not divide it. The resource, for example, can be loaded with the URL dynamic. After the first load, there will be a physical cache, which does not exceed 50M in the usual cache, which will not be loaded next time.



## II. Learning little game official subcontracting documents

It is very useful, however much you can understand, to try to understand the key points before you can understand the subcontract better. Please see the link below before you take the next step.

https://developer.huawei.com/consumer/cn/doc/development/quickApp-Guides/quickgame-develop-base



## III. Subcontracting and loading sub-contract code using LayaAirIDE

### 1. LayaAirIDE release settings

When we intend to subcontract, we need to check the relevant sub-contract options at the time of publication, as shown in the figure below:
![img](/zh/2.x/minigame/huawei-subpackages-7-cabd36f1.png) 

And then, click`Subcontract options +` . Sets the sub-name and the corresponding sub-contract folders.

![img](/zh/2.x/minigame/huawei-subpackages-8-299546fc.png) 



### #2. Subcontract configuration code

In addition to the release settings, a statement of subpackages sub-fields is required in the manifest.json file, in the following form:

> N.B. When you subcontract manually, resources ends with '/ '(ide subcontract to ignore this step).

```json
subpackages:[
    {
        "name":"subpackageName1",//Subcontract Name
        "resource":"subpackagePath1"//Subcontract Folder
    },
    {
        "name":"subpackageName2", //Subcontract Name
        "resource":"subpackagePath2"//Subcontract Folder
    }
]
```

A detailed description of the manifest.json files is available for the fast-track game:https://developer.huawei.com/consumer/cn/doc/development/quickApp-Guides/quickgame-develop-runtime-game#h2-1579762192275



### 3. Example code used for subcontracting

The following is an example code for the use of subcontracts:

```javascript
var task = qg.loadSubpackage({
	subpackage:'subpackageName1',        
	success : function () {
   	 	console.log("loadSubpackage success" );
    },        
    fail:function(){
    	console.log("loadSubpackage fail");
    },        
    complete:function() {
   		console.log("loadSubpackage complete");
    }
});

task.onprogress(
    callback(res) {
    	console.log("onProgress" + JSON.stringify(res)); 
	}
);
```
