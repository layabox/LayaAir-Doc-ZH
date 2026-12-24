---
title: "We're going to have to split up the little game."
description: "LayaAir 1.x documentation for We're going to have to split up the little game.."
slug: "wechat/as/subpackage"
draft: true
---

> author: charley

For some large games, the initial 4M package of the microscopic game is far from adequate, because JS alone will exceed 4M, so until the 2.1 base of the small game is rolled out, it can only be continuously cut down until JS is less than 4M. (Why not? Then go to some of the bases and look at this text.) The small base of the game starts with version 2.1, which supports the use of subcontracting to expand the uploaded package to 8M. How can it be subcontracted?

**This section will not only describe how subcontracting takes place, but also addresses common problems encountered during subcontracting of micro-credit games, and through examples of DEMOs, provides relevant presentations to help developers understand how subcontracting and attention to small games takes place.**



### One: Do you really need to subcontract?

If we subcontract the micro-wire game process or how the AS project subcontracts and uses a developer who is not familiar with it, we have some confusion and obstacles to subcontracting. So, before we plan to subcontract, do we have to analyse the fact that our project has a sub-contract demand?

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

#### 2. Compression and confusion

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

The download address is:[https://github.com/layabox/layaair-doc/raw/master/project/AS3/AS_subPackage_Demo.zip](https://github.com/layabox/layaair-doc/raw/master/project/AS3/AS_subPackage_Demo.zip)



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
      "name": "b",
      "root": "js/subpackage/"
    }
  ]
}
```

After you have planned and set up the subdirectories for the little game. We are going to create subcontract files and directories for the AS projects.

##### Create AS subcontract file module.def

Yes.**Root Directory of Projects**, create a normal empty text file with a name`module.def` , enter the following text in the document:

```json
module:"subpackage/b"
path:"src/subpackage"
```

**The values in the module represent the new js name and path generated by the subcontract.**In the example above, subpackage is a subdirectorate name and b is a file name for js. If you do not want a directory, only fill out b, then a b.js without a catalogue is generated.

Here's what needs to be mentioned: whether there's a catalogue or not, it's generated.`bin/h5/js`Under the directory. As in the previous case, the path actually generated is`bin/h5/js/subpackage/b.js`. So it corresponds to the path planned in the game game.json`js/subpackage/`。

**The value in the path represents the corresponding AS source directory of the module**And what you need to say is, path.`src/subpackage`If there are more than one ass file, it is compiled and translated into the same js (value specified by the module) as long as there is a citation relationship between each document.

> The values of the module and the path are placed in quote marks, and no symbols are required for the end, but the line must be changed.

##### Especially important reference relationships

Subcontract classes, in the main package, must be quoted, if not. No subcontracting documents will be required`module.def`Internal`path`Specifies that the code in the path is compiled to`module`directory and file specified. The same applies between subcontracting and subcontracting, whether or not the current code is used. It must be quoted.

For example, in the illustrative item, we introduce category B in the subpackage package.

```typescript
import subpackage.b;
```

 

#### 4. Subcontracting code use

The last step is to complete the creation and planning of subcontracting files and directories, so that subcontracting coding can begin.

First of all, if we're going to subcontract, then...**The logical correlation between the main package and the subcontract should be as little as possible.**。

In addition, it has to be mentioned that TS and JS in subcontracting are project modifications for the window domain, while AS does not need modifications for the window domain because the compiler has already been processed by the developers.

So, let's focus here on how to use the sort and method of subcontracting. As for the example of subcontracting, you can download the example of DEMO that I'm offering.

```javascript
//Backup after the Atlas is loaded
private function onLoaded():void
{

    showUI(aUI);
	//Sub-loading method provided by the micro-wire game
    const loadTask = __JS__('wx').loadSubpackage({
        name: 'b', // name 可以填 name 或者 root
        success: function(res) {
            // Subload successfully through access return
            console.log("success");

            //Classes for exemplifying subcontracting
            b = __JS__('new subpackage.b()');

            //Send exemplifying UI to subcontracting classes
            b.newUI = newUI;

            //Initialized subcontracting, listening button events
            b.init();
        },
        fail: function(res) {
            // Subloading failed by calling back
            console.log("fail");
        }
    });

}
```

Let's take a look at the method of onloading, using the sub-loading method officially provided by the microscopic game after calling down to show howUI. After the sub-package was successful, we started to pass.`__JS__（'new subpackage.b()'）；`To exaggerate the sub-contracting approach. Why do you use the JS approach to the sub-contracting approach? Because it's directly using the sub-contracting content, because it is compiled in different js and it's not possible to find the corresponding category in the same document, and it's wrong to use the sub-contracting categories and methods.`__JS__（'XXX'）；` , xxx is js code.

#### Five, wrap it up

Subcontracts for AS projects, on the basis of official examples, would be enough to use subcontracts for AS projects. For developers who would have subcontracted before, the sub-contracts for AS games would be very smooth. So this is actually a combination of small games, and we'll talk again about how AS projects are subcontracted.

**Highlights of AS subcontracts review** ：

1. Creates a module.def file in the project root directory;

2. The correct post-subcontract path with the js filename (module) and the correct corresponding source file path (path);

3. Create sub-code files for subcontracting codes;

The sub-contracting category is cited in the main package;



### VI. THE DEVELOPMENTER'S ACTIVITY PROPOSAL

Developers can first sub-contract me and, if they have problems, look at the document and the difference between the two examples given by me. Run through the micro-wire game. After a true understanding of sub-contracting, they can subcontract free, operational games. If you have problems, send questions to the community and upload examples to the DEMO project, the group can provide links@ admin charley.

I will then refine the present document if any new problems are identified with the developers in subcontracting.



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
