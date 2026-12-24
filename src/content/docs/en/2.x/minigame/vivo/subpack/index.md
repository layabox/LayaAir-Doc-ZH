---
title: "Vivo Game Subcontracting Guide"
description: "LayaAir 2.x tutorial on Vivo Game Subcontracting Guide."
slug: "minigame/vivo/subpack"
---

> author: Aaron    update: 2020-01-02

For some large games, the initial 4M package of the vivo game is far from adequate, because JS alone will be more than 4M, so until the base of the 2.5.0beta game is rolled out, it can only be continuously cut down until JS is less than 4M. (If new people don't know why this is? Then look at this text after you know some of the basics.) The fast game base starts to support sub-contracting in 2.5.0beta and expands the upload package to 8M. How can it be subcontracted?

**This article describes how to subcontract and helps developers understand fast-track subcontracting.**

## One: Do you really need to subcontract?

Do we really have to analyze our projects before we're going to subcontract? For most products today, we can go online without subcontracting.

### #1 Are UI loading or separation models used?

The developers of the LayaAir engine, UI, are mostly made through LayaAirIDE.

In the UI mode option for F9, as well as in the project manager, the export type option for each UI page setting the default properties can be seen in embedded mode, loading mode, separation mode, three options.

![Figure 1](/zh/2.x/minigame/vivo-subpack-1-c012a69c.png) 

**Default is embedded mode**, the UI page is exported in this mode, and the configuration information and so forth is exported as a code file for the project. The js file is eventually released into a fast game. This takes up some valuable fast game local package size.**, reduce the size of the package of a small game to change the mode of export UI to loading or separation mode.**Both modes export page configuration information etc. to json files, which can be loaded remotely via URL dynamically, without occupying local package space.

> **Tips:**
>
> The difference between loading mode and separation mode is that the load mode is to export all UI pages to a json file, and the separation mode is to export each UI page to a separate json.
>
> 2. It is important to note that the loading and separation mode, because it is exported to json, needs to write code loading before it can be used. The embedded mode does not need to be used.

In any case, load and separation patterns reduce the size of the package JS. If this is done in this way, it may not need to be sub-contracted. Depending on the project.

### **2. Remove unnecessary JS code**

In the absence of subcontracting, the JS quoted on HTML pages are merged into a js file (code.js), unless it is mentioned otherwise in the project. Other js not on HTML pages can be deleted directly, such as some unused engine js. They can be deleted directly under the project directory, and then they will not appear again when published.

### 3, compression and confusion

By compressing the js code after confusion, the package is significantly reduced. If JS is not above 4M, you can not divide it. The resource, for example, can be loaded with the URL dynamic. After the first load, there will be a physical cache, which does not exceed 50M in the usual cache, which will not be loaded next time.



## II. Learning little game official subcontracting documents

It is very useful, however much you can understand, to try to understand the key points before you can understand the subcontract better. Please see the link below before you take the next step.

[https://minigame.vivo.com.cn/documents/#/lesson/base/subpackage](https://minigame.vivo.com.cn/documents/#/lesson/base/subpackage)

## III. The official sub-contracting of the vivo game

Although many developers have already read the official subcontracting documents, here's a little more focus.

### 1. Configure subcontracting names and subcontracting paths in manifest.json

```json
{
  ...
  "subpackages": [
    {
      "name": "package1",
      "root": "package1/" // You can specify a directory where the game.js under the root directory will be the entry file.
    }, {
      "name": "package2",
      "root": "package2.js" // You can also specify a JS file
    }
  ]
  ...
}
```

This manifest.json can be generated automatically through the IDE publishing function and can be viewed with the release (over 2.5.0beta version) as a sub-contracting option, such as the following:

![Figure 1](/zh/2.x/minigame/vivo-subpack-1-c012a69c.png)



In subpackages, there can be multiple names and root, each group representing one subcontract, individual subcontracting, not more than 4M, and the initial package of all games is not more than 8M.

Subcontract path can specify a directory where the entry file will be the game.js under the root directory, and all resources under the directory will be packaged in a uniform manner, such as diagrams:

![Figure 2](/zh/2.x/minigame/vivo-subpack-2-67dadb5c.png)

You can also specify a JS file.

![Figure 3](/zh/2.x/minigame/vivo-subpack-3-ad29d08f.png)



**The subcontracted files (bins) set here correspond to the files (bin folders) under the bin directory, where the configuration information is automatically generated in manifest.json and no folders or files are created. You must create files and folders manually**

The following figure is the bin directory file structure:![Figure 4](/zh/2.x/minigame/vivo-subpack-4-5d19a424.png)



 

### 2. Subpackage of little games with example code

The fast game official provides qg.load Subpackage (Object object) API to trigger subcontract downloads, calls qg.load Subpackage, then triggers subcontract downloads and loads, and after loading is done, notifys load completes via qg.load Subpackage's access callback. Example code:

```javascript
const loadTaskA = qg.loadSubpackage({
name: 'sub1Name',
       success: function (data) {
                console.info('加载分包 sub1Name 成功')
       },
       fail: function (err) {
              console.info('加载分包 sub1Name 失败', err)
       },
       complete: function(){
       // This callback will be carried out regardless of whether the sub-loading is successful or not.
      }
}
)
```

qg.load Subpackage returns one. [LoadSubpackageTask](https://developers.weixin.qq.com/minigame/dev/document/subpackages/LoadSubpackageTask.html), you can get the sub-loading status from LoadSubpackageTask. Example:

```javascript
loadTaskA.onProgressUpdate(res => {
				console.log('sub1Name 下载进度', res.progress)
				console.log('sub1Name 已经下载的数据长度', res.totalBytesWritten)
				console.log('sub1Name 预期需要下载的数据总长度', res.totalBytesExpectedToWrite)
			}
			);
```

If this problem is encountered, it can be raised in the community.



Debugger and platform download address:

[https://minigame.vivo.com.cn/documents/#/lesson/base/environment](https://minigame.vivo.com.cn/documents/#/lesson/base/environment)

[https://minigame.vivo.com.cn/documents/#/lesson/dev/dev-chrome](https://minigame.vivo.com.cn/documents/#/lesson/dev/dev-chrome)



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
