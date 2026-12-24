---
title: "We're going to have to split up the little game."
description: "LayaAir 1.x documentation for We're going to have to split up the little game.."
slug: "wechat/ts/subpackage"
---

> author: charley

For some large games, the initial 4M package of the microscopic game is far from adequate, because JS alone will exceed 4M, so until the 2.1 base of the small game is rolled out, it can only be continuously cut down until JS is less than 4M. (Why not? Then go to some of the bases and look at this text.) The small base of the game starts with version 2.1, which supports the use of subcontracting to expand the uploaded package to 8M. How can it be subcontracted?

**This section will not only describe how subcontracting takes place, but also addresses common problems encountered during subcontracting of micro-credit games, and through examples of DEMOs, provides relevant presentations to help developers understand how subcontracting and attention to small games takes place.**



### One: Do you really need to subcontract?

Subcontracting can be problematic for a subcontracting process or for a development that is not familiar with the window domain. And, before we plan to subcontract, do we have to analyse our projects for what they really need to be subcontracted?

#### #1 Are UI loading or separation models used?

The developers of the LayaAir engine, UI, are mostly made through LayaAirIDE.

In the UI mode option for F9, as well as in the project manager, the export type option for each UI page setting the default properties can be seen in embedded mode, loading mode, separation mode, three options.

![Figure 1](/zh/2.x/minigame/wechat-ts-subpackage-1-81281778.png) 

**Default is embedded mode**, in this mode, when exporting a UI page, you export content such as configuration information to a project code file. The js file is eventually released into a small game. This takes up some valuable local package of games.**, reduce the size of the package of a small game to change the mode of export UI to loading or separation mode.**Both modes export page configuration information etc. to json files, which can be loaded remotely via URL dynamically, without occupying local package space.

> **Tips:**
>
> The difference between loading mode and separation mode is that the load mode is to export all UI pages to a json file, and the separation mode is to export each UI page to a separate json.
>
> 2. It is important to note that the loading and separation mode, because it is exported to json, needs to write code loading before it can be used. The embedded mode does not need to be used.

In any case, load and separation patterns reduce the size of the package JS. If this is done in this way, it may not need to be sub-contracted. Depending on the project.

#### **2. Remove unnecessary JS code**

In the absence of subcontracting, the JS quoted on HTML pages are merged into a js file (code.js), unless it is mentioned otherwise in the project. Other js not on HTML pages can be deleted directly, such as some unused engine js. They can be deleted directly under the project directory, and then they will not appear again when published.

#### 3, compression and confusion

By compressing the js code after confusion, the package is significantly reduced. If JS is not above 4M, you can not divide it. The resource, for example, can be loaded with the URL dynamic. After the first load, there will be a physical cache, which does not exceed 50M in the usual cache, which will not be loaded next time.



### II. Learning little game official subcontracting documents

It is very useful, however much you can understand, to try to understand the key points before you can understand the subcontract better. Please see the link below before you take the next step.

[https://developers.weixin.qq.com/minigame/dev/tutorial/base/subpackages.html](https://developers.weixin.qq.com/minigame/dev/tutorial/base/subpackages.html)



### III. The official sub-contracting of micro-wet games

Although many developers have already read the official subcontracting documents, here's a little more focus.

#### #1 Configure sub-names and subcontract paths in game.json

```json
{
  ...
  "subpackages": [
    {
      "name": "stage1",
      "root": "stage1/" // 可以指定一个目录，目录根目录下的 game.js 会作为入口文件，目录下所有资源将会统一打包
    }, {
      "name": "stage2",
      "root": "stage2.js" // 也可以指定一个 JS 文件
    }
  ]
  ...
}
```

In subpackages, there can be multiple names and root, each group representing one subcontract, individual subcontracting, not more than 4M, and the initial package of all games is not more than 8M.

You can look at the structure of the subcontracting and the explanatory notes and get a preliminary understanding. If you still don't understand it, you can read it in conjunction with the actual configuration.

#### 2. Mainly game sub-package with example code

It's an official game. [wx.loadSubpackage()](https://developers.weixin.qq.com/minigame/dev/document/subpackages/wx.loadSubpackage.html) API triggers the subcontracting download, calls wx.load Subpackage, triggers the subcontracting download and loads, and, after loading, notifys load completion via wx.loadSubpackage's access callback. Example code is as follows:

```javascript
const loadTask = wx.loadSubpackage({
  name: 'stage1', // name 可以填 name 或者 root
  success: function(res) {
    // Subload successfully through access return
  },
  fail: function(res) {
    // Subloading failed by calling back
  }
})
```

When loading successfully, wx.load Subpackage returns one. [LoadSubpackageTask](https://developers.weixin.qq.com/minigame/dev/document/subpackages/LoadSubpackageTask.html). The following are the examples:

```javascript
loadTask.onProgressUpdate(res => {
  console.log('下载进度', res.progress)
  console.log('已经下载的数据长度', res.totalBytesWritten)
  console.log('预期需要下载的数据总长度', res.totalBytesExpectedToWrite)
})
```

This document deals mainly with subcontracting problems caused by subcontracting methods and the window domain, which developers often encounter. Downloading is easier to understand and does not meet developers' feedback problems, so it is not mentioned in the actual code, and if there is a problem, it can be raised in the community.



### IV. Downloading sample items

I have prepared two simpler examples for you, which, after downloading them, are examples before subcontracting under the defaultDemo directory, and after subcontracting under the subpackageDemo directory. Developers can help understand small games by comparing items before and after subcontracting while reading this document.

The download address is:[https://github.com/layabox/layaair-doc/raw/master/project/TS/TS_subPackage_Demo.zip](https://github.com/layabox/layaair-doc/raw/master/project/TS/TS_subPackage_Demo.zip)



### V. Operational subcontracting points

#### 1. Note on the micro-mail developers tool and release project

The first step in a field subcontract is to create a good little game item in a micro-player tool. Once subcontracted, the little game load mode is used, the browser can't run, and the debugging process is done in the micro-bugger tool. So download the example items that are ready for you, open the example under the defaultDemo directory, and publish a small game version. Run the basic debugging process.

> Tips: Here's what needs to be noted: the items that are downloaded must be posted to the actual local directory when they are published, because the default record is a previously published directory.

#### 2. Basehouse version

It is important to check the version of the debugging base of the micro-message developer tool, otherwise following this text and using a version that does not support subcontracting would cause the debugging problem.

The Developer Tool uses version 1.02.1806120 and above.

The base library uses 2.1.0 and above.

This document is used in 2.2.0. As shown in figure 1:

![Figure 2](/zh/2.x/minigame/wechat-ts-subpackage-2-e64b272f.png) 

(Figure 2)

#### 3. Operations related to subcontract catalogues

##### Change game.json

Before subcontracting, we need to plan for the subcontract catalogue and reflect it in game.json.

Here, we simply set a subcontract directoryb. You can first replace the game.json in the illustrative item under default Demo with the following code:

```json
{
  "deviceOrientation": "landscape",
  "showStatusBar": false,
  "networkTimeout": {
    "request": 10000,
    "connectSocket": 10000,
    "uploadFile": 10000,
    "downloadFile": 10000
  },
  "subpackages": [
    {
      "name": "subpackage",
      "root": "js/subpackage/"
    }
  ]
}
```

After you have planned and set up the subdirectories for the little game. We go to create subdirectories and files.

##### Watch the root path

TS Project`src`The project code under the directory is compiled and released, if`bin/index.html`. It is integrated with the engine bank into code.js. No.`bin/index.html`Quote to`js`Under the directory. So...`root`. As shown in figure 3.

![Figure 3](/zh/2.x/minigame/wechat-ts-subpackage-3-b537c925.png) 

(Figure 3)

##### An important compiler of the pit

The TS project also had an IDE-compiled pit where each TS project compiles a new js to the bin directory. However, each generation is automatically updated to the index.html. However, the references to the generated js are merged into code.js, which is the code of the subcontract, which we do not want to cod.js. So, after the compilation, before the little game is released. Open the index.html and see if the sub-js are quoted. If quoted, it is important to comment.

![Figure 4](/zh/2.x/minigame/wechat-ts-subpackage-4-a1c0d199.png) 

(Figure 4)

> Tips: In later versions, if there is time to consider IDE solutions, please be careful before they are resolved.

If this is not a good experience for each such release, it is suggested that developers, for subcontracted content, create a new project. It is equivalent to a main package, each subcontract. Load other subcontracts in the main package and use the window domain to interact.

> You can continue to look at the introduction to this paper on loading and window domain.



##### Create game.js

Although the root can specify a specific js file as an entry point, the default entry to the directory has been used in this document example, given that there may be multiple js in the subcontract.

Let's go straight to the bin directory and create it in the compiled subcontract catalogue.

```javascript
require('b.js');
```



#### Four, start subcontracting

The last step was to create the subcontracted directory and the subcontracted file so that the subcontracting code could be started.

First of all, in principle, if we're going to subcontract, then...**The logical correlation between the main package and the subcontract should be as little as possible.**。

Of course, some developers inevitably need some of the linkages between the main and sub-contracts. So the simple example that I've prepared for you is to put some of the logic that was in one of the main packages into the sub-contracts.

Opens the illustrative item under the defaultDemo directory, we only keep the generic UI display method showUI, retweets on the loded after the atlas is loaded, we keep the logic of first displaying UI. Put the logic of button listening, and page switching, etc. in b.ts.

The separated b.ts code is as follows:

```javascript
/**
* Subcontracts
*/
module subpackage{

	export class b{
        private GameMain:any;
        private ui:any;
		constructor(){
             //Listen to the button btnA click event, trigger the reprocessing
            this.GameMain.newUI.btnA.on(Laya.Event.CLICK, this, this.showB);
		}

            //Show Page B
        private showB():void
        {
            this.GameMain.showUI(this.ui.bUI,this.GameMain.newUI)

            //Listen to the button btnB click event, trigger the reprocessing
            this.GameMain.newUI.btnB.on(Laya.Event.CLICK, this, this.showA);
        }

        //Show page A
        private showA():void
        {
           this.GameMain.showUI(this.ui.aUI,this.GameMain.newUI)
        
            //Listen to the button btnA click event, trigger the reprocessing
            this.GameMain.newUI.btnA.on(Laya.Event.CLICK, this, this.showB);
        }
	}

}
//Example
new subpackage.b();
```

After the code is divided, let's not forget to call the subloading and return notification method provided by the micro-circle official in the main package. In the example item, we load the sub-pack directly in the roundup of the Atlas.`success`log. Example code:

```javascript
//Backup after the Atlas is loaded
private onLoaded():void
{
    this.showUI(ui.aUI);
    
	//The official sub-packing method of small games
    const loadTask = wx.loadSubpackage({
        name: 'subpackage', // name 可以填 name 或者 root
        success: function(res) {
            // Subload successfully through access return
            console.log("success");
        },
        fail: function(res) {
            // Subloading failed by calling back
            console.log("fail");
        }
    });       
}
```

At this point, in the case of small game official files, the subcontracting process should theoretically be over, so we can post little game codes and look at the effects in the microscopic developers' tool.

Don't be surprised. There's gotta be a mistake. We can keep looking at the files.

#### Five, window

In the browser, the default is all in the window domain. And the little game is not, so the call between the js of the little game is problematic, so to solve the problem, IDE will integrate all items js with the engine into code.js, and the subcontracted option will now face the window domain problem. So, when the main package and the subcontract have a call demand, the function or variable that is called must be first placed in the Window domain. Then, when the key word is used, we will have to bring the window to the field.

First, we place the ui and the main package categories in the main package, so that the subcontract can be taken directly from the window when it is needed, as follows.

```javascript
//Put what needs to be subcontracted into the window domain
window["ui"] = ui;
window["GameMain"] = new GameMain();
```

In sub-contracts b.ts, we want to remove the ui and GameMain classes from window.

```javascript
//Removed from window field
this.ui = window["ui"];
this.GameMain = window["GameMain"];
```

> In a specific battle, developers can compare the two illustrative items before and after subcontracting.   

By the same token, if the subcontracting class is used in the main package, it is also placed in the window field and then in the Window keyword. This is how it is used. By understanding the window domain, the window problems encountered in the subcontract can be solved.

### VI. THE DEVELOPMENTER'S ACTIVITY PROPOSAL

Developers can first sub-contract me and, if they have problems, look at the document and the difference between the two examples given by me. Run through the micro-wire game. After a true understanding of sub-contracting, they can subcontract free, operational games. If you have problems, send questions to the community and upload examples to the DEMO project, the group can provide links@ admin charley.

I will then refine the present document if it is discovered that the developers are facing new problems in subcontracting.



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
