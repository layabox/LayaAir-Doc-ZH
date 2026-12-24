---
title: "A sub-contracting guide for the Mi fast game"
description: "LayaAir 2.x tutorial on A sub-contracting guide for the Mi fast game."
slug: "minigame/mi/subpack"
---

> author: Aaron    update: 2019-12-23

For some large games, the initial 5M package of the Mi-Quick game is far from adequate, because JS alone will be more than 5M, so until the quick game base in 2.5.0beta is rolled out, it can only be continuously cut down until JS is less than 5M. (If a newcomer doesn't know why that is. Then look at this text after learning some of the basics.) The fast game base starts to support sub-contracting in a 2.5.0beta format, so how can it be sub-contracted?

**This article describes how to subcontract and helps developers understand fast-track subcontracting.**

## One: Do you really need to subcontract?

Do we really have to analyze our projects before we're going to subcontract? For most products today, we can go online without subcontracting.

### #1 Are UI loading or separation models used?

The developers of the LayaAir engine, UI, are mostly made through LayaAirIDE.

In the UI mode option for F9, as well as in the project manager, the export type option for each UI page setting the default properties can be seen in embedded mode, loading mode, separation mode, three options.

![Figure 1](/zh/2.x/minigame/vivo-subpack-1-c012a69c.png) 

**Default is embedded mode**, the UI page is exported in this mode, and the configuration information and so forth is exported as a code file for the project. The js file is eventually released into a fast game. This takes up some valuable fast game local package size.**, reducing the package size of a fast game to change the mode of exporting UI to loading or separation mode.**Both modes export page configuration information etc. to json files, which can be loaded remotely via URL dynamically, without occupying local package space.

> **Tips:**
>
> The difference between loading mode and separation mode is that the load mode is to export all UI pages to a json file, and the separation mode is to export each UI page to a separate json.
>
> 2. It is important to note that the loading and separation mode, because it is exported to json, needs to write code loading before it can be used. The embedded mode does not need to be used.

In any case, load and separation patterns reduce the size of the package JS. If this is done in this way, it may not need to be sub-contracted. Depending on the project.

### **2. Remove unnecessary JS code**

In the absence of subcontracting, the JS quoted on HTML pages are merged into a js file (code.js), unless it is mentioned otherwise in the project. Other js not on HTML pages can be deleted directly, such as some unused engine js. They can be deleted directly under the project directory, and then they will not appear again when published.

### 3, compression and confusion

By compressing the js code after confusion, the package is significantly reduced. If JS is not above 5M, you can not divide it. The resource, for example, can be loaded with the URL dynamic. After the first load, there will be a physical cache, which does not exceed 50M, and no load is needed for next opening.



## II. Learning fast game official subcontracting documents

It is very useful, however much you can understand, to try to understand the key points before you can understand the subcontract better. Please see the link below before you take the next step.

[[https://dev.mi.com/console/doc/detail?pId=2067](https://dev.mi.com/console/doc/detail?pId=2067)]([https://dev.mi.com/console/doc/detail?pId=2067](https://dev.mi.com/console/doc/detail?pId=2067))



## Three, the official sub-contracting method of the Mi-Quick Game

Although many developers have already read the official subcontracting documents, here's a little more focus.

### 1. Configure subcontracting names and subcontracting paths in manifest.json

```json
{
  ...
  "subpackages": [
    {
      "name": "sub1Name",
      "root": "sub1/" // You can specify a directory where the main.js under the root directory will be the entry file, and all resources under the directory will be packaged uniformly.
    }, {
      "name": "sub2Name",
      "root": "sub2.js" // You can also specify a JS file
    }
  ]
  ...
}
```

This manifest.json can be generated automatically through the IDE publishing function and can be viewed with the release (over 2.5.0beta version) as a sub-contracting option, such as the following:

![Figure 1](/zh/2.x/minigame/vivo-subpack-1-c012a69c.png)



In subpackages, there are multiple names and roots, each group representing one subcontract, one subcontract, and not more than 5M, and the initial package of all games is not more than 10M.

Subcontract path specifies a directory where main.js under the root directory will be used as an entry file and all resources under the directory will be packaged in a uniform manner, such as diagrams:

![Figure 2](/zh/2.x/minigame/vivo-subpack-2-67dadb5c.png)

You can also specify a JS file.

![Figure 3](/zh/2.x/minigame/vivo-subpack-3-ad29d08f.png)



**The subcontracted files (bins) set here correspond to the files (bin folders) under the bin directory, where the configuration information is automatically generated in manifest.json and no folders or files are created. You must create files and folders manually**

The following figure is the bin directory file structure:![Figure 4](/zh/2.x/minigame/oppo-subpack-4-27a050d8.png)



 

### 2. Fast game official sub-package with example code

The fast game official provides qg.load Subpackage (Object object) API to trigger subcontract downloads, calls qg.load Subpackage, then triggers subcontract downloads and loads, and after loading is done, notifys load completes via qg.load Subpackage's access callback. Example code:

```javascript
const loadTaskA = qg.loadSubpackage({
name: 'sub1Name',
success: function (data) {
console.info('加载分包 sub1Name 成功')
       },
       fail: function (err) {
              console.info('加载分包 sub1Name 失败', err)
       }
}
)
```

qg.load Subpackage returns one. [LoadSubpackageTask](https://developers.weixin.qq.com/minigame/dev/api/base/subpackage/LoadSubpackageTask.html), you can get the sub-loading status from LoadSubpackageTask. Example:

```javascript
loadTaskA.onProgressUpdate(res => {
				console.log('sub1Name 下载进度', res.progress)
				console.log('sub1Name 已经下载的数据长度', res.totalBytesWritten)
				console.log('sub1Name 预期需要下载的数据总长度', res.totalBytesExpectedToWrite)
			}
			);
```

If this problem is encountered, it can be raised in the community.



## iv. Subcontracting points

### 1. Basehouse version

**Note that the developers need debuggers and platforms of 1.6.0.0 and above when debugging, otherwise they will follow this text and use versions that do not support subcontracting, and debugging will be problematic.**

Debugger and platform download address:

 [https://dev.mi.com/console/doc/detail?pId=1738](https://dev.mi.com/console/doc/detail?pId=1738)

The figure is as follows:

![Figure 2](/zh/2.x/minigame/vivo-subpack-5-6ee07883.png) 

(Figure 2)



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
