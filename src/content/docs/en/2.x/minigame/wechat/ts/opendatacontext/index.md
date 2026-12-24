---
title: "Wechat Open Data Domain Usage Guide"
description: "LayaAir 2.x tutorial on Wechat Open Data Domain Usage Guide."
slug: "minigame/wechat/ts/opendatacontext"
draft: true
---

:::note[Archived tutorial]
This guide is recovered from the original LayaAir 2.0.1 draft. Some sections of the original draft were unfinished.
:::

> *author：charley      language： typeScript   version:2.0.1  update：2019-02-15*

This paper is for the developers of the Layaair 2.0 engine and is read on the premise that they are familiar with the Layaair 2.0 engine and LayaAirIDE 2.0. There is some understanding of the basic development process of the microscopic game.

### I. What is a micro-trust open-area?

A friend-friend relationship chain that cannot be directly captured or stored in the main domain in a micro-message game based on the security protection of the data of the micro-relationship chain. Only the closed and independent JavaScript fields of the micro-relationships chain data or the logical code of the game associated with the running relationship chain can be used in the micro-resistance game, and then drawn to the off-screen sharad Canvas (shared canvass) and shown through the main area Canvas (paints) as shown in figure 1:

![Figure 1](/zh/2.x/minigame/wechat-ts-opendatacontext-1-e94aeb55.png)  (Figure 1)

This closed and independent JavaScript field is the open data area of the microsatellite game, usually called**Open Area**or**Subfield**. The part of the small game that is not open is the home domain.

### II. Open-area project using LayaAirIDE

After understanding the concept of open domain, we can understand that open domain is a closed and independent JavaScript (JS) field, which means that there is no way to quote JS in the main domain, so we'll just...**There's a need to create a completely independent open-area project.**。

In addition, in this independent project, because webGL is not supported in the open domain (the small game tech team is said to be supporting and is not supported anyway), the current performance of the open domain is poor, unless it is necessary to do a line-up, and we try not to put games functions or pages in the open domain. Of course, in the engine bank, the WebGL library, the physical engine library, and so on, are going to be lost. In the official versions of 1.8 and 2.0 and before, we have to do this manually (reduce the size of the local package by deleting the engine pool).

> Tips: If the developers do not want to use a streamlined engine library, they can also create a normal project to cut off the non-used engine bank.

#### Here is a new version of LayaAirIDE 2.0.1 to create an open domain project:

Some of the conventional base settings are left aside, and the options in the red box are not ticked, as shown in figure 2-1 below. This is used for fast-tracking in the micro-researcher tool. The open domain needs to be displayed in the micro-researcher tool for debugging effects in the main domain, so the function is not needed, so there is no need to tick it.

![Figure 2-1](/zh/2.x/minigame/wechat-ts-opendatacontext-2-1-9f099a5e.png) 

(Figure 2-1)



### III. Open-area project using LayaAirIDE

With a simple understanding of the underlying concept, we created an open-area project through LayaAirIDE.

Before being created, might one ask, is there any difference between the open domain project and what we normally create?

Yes, it is!

1、



Because of the open domain and the main domain















### How to enable open data fields?

 Add configuration items to the Game.json file in the little game item `openDataContext` and specify the directory of the open domain, which means that the small game has enabled the open domain.

```json
{
  "deviceOrientation": "landscape",
  "showStatusBar": "false",
  "networkTimeout": {
    "request": 10000,
    "connectSocket": 10000,
    "uploadFile": 10000,
    "downloadFile": 10000
  },
  "openDataContext": "myOpenDataContext"
}
```

**Key Configuration Description**: in the configuration code above`myOpenDataContext`For the open domain directory, the code and resources in the open domain are placed directly in the root directory of the small game item.



### III. API to acquire the content of the micro-relationship chain data

Open domain enabled the developers to access the micro-credit user chain data via API of the micro-message game. This data consists of two parts. In the current game, the user friend's user data and the user group member data of the user's group. The API is as follows:

- [wx.getFriendCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getFriendCloudStorage.html) Fetch Current User**A friend of the little game.**User Data
- [wx.getGroupCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getGroupCloudStorage.html) Fetch Current User**The one who plays that little game in some group.**User Data

The returns of both APIs are an object array, each element of which is an object that represents user data and is structured as follows:

⁇  Properties  ⁇  Type  ⁇  Description  ⁇
| --------- | ------ | ------------------ |
OpenId  ⁇ string user 's openId ⁇
⁇ vatarUrl ⁇ string
⁇ nickName  ⁇ string  ⁇
⁇ data ⁇ Object ⁇  Game data for users

#### Business data on the chain of relationships must be hosted for access

Because the chain is only available in open domain, it cannot be stored in a local or game database. [wx.setUserCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.setUserCloudStorage.html) Host to the micro-mail backstage.

Because only users of data that have been hosted will be considered `Yes, I did.` The user of the little game will show up. [wx.getFriendCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getFriendCloudStorage.html) and [wx.getGroupCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getGroupCloudStorage.html) Returns the object array (data).

API can be called if you want to access the current user's own hosting data, except for the friend-group chain data [wx.getUserCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getUserCloudStorage.html) 

#### Remove Host Fields

Developer can call API if data from user-hosted data are removed from the specified field [wx.removeUserCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.removeUserCloudStorage.html) 

#### The chain of relationships API is called only in open domain.

API can only be called in the open domain if you have yourself, a friend, a group member's relationship chain data.

[wx.getUserCloudStorage](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getUserCloudStorage.html)、[wx.getFriendCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getFriendCloudStorage.html) and [wx.getGroupCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.getGroupCloudStorage.html) 

#### API that can be called in both the main and open data fields

APIs removed from data hosting and hosting data assignment fields may be called in either the main or open domain, respectively:

[wx.setUserCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.setUserCloudStorage.html) and [wx.removeUserCloudStorage()](https://developers.weixin.qq.com/minigame/dev/api/open-api/data/wx.removeUserCloudStorage.html) 

> **Tips：**For more details on API use and return parameters, go to the official document of the Witmail public platform and see the API document in the micro-mail game.



### IV. Many constraints associated with open data fields

Before we do it, we also need to know the many constraints that exist before we open the domain and the domain. Here we have some of the key points that we often encounter.

1. In open domain, only Canvas 2D rendering is supported. The WebGL model used by developers at the time of H5 development is not supported in open domain. Therefore, open area projects need to enter project settings under the LayaAirIDE 2.0 design mode, press F9 to check default in library settings`laya.webgl.js`The library check state is removed. As shown in Figure 3:

   ![Figure 3](/zh/2.x/minigame/wechat-ts-opendatacontext-3-d3bf314c.png) 

   (Figure 3)

   > Tips: If you delete the micro-trust game environment, you also report a misdirection "[GameOpenDataContext] sub-area only supports the use of 2D rendering mode, the developers will ignore this warning. The error does not affect normal open domain use, which is the engine's use of the webGL test method. The next version will be optimized after urgent task processing.

2. Since the JavaScript field in the open domain is closed, the code before the open domain and the main domain is not allowed to interact with each other`require()`Quoted. The Open Area project must be a complete stand-alone project, and the library that is not available for use in the project has to be ticked off to minimize the size of the engine package.

3. Resources in an open domain are not allowed to be loaded from the network, but only from the open domain or local path resources in the main domain. If you want to use the resources in the network, you need to load them in the main domain, and then pass them to the open domain through the dialysis method provided by the Layaair engine.

4. Open domain cannot send messages to the main domain. The main domain can send messages to the open domain.



### V. PRE-Development Preparations

> Starting with example development, only key links are highlighted, e.g. if there is no engine development base, please read the underlying documents.
>
> This document provides an example of the project DEMO, which can be compared to the details of the study.

#### 1. Project structure

For this example, three catalogues of items are required: main domain project, open domain project, micro-business project.

The main domain project is the source of the micro-message game.

The closed nature of open domain also requires the creation of an open domain project to publish an open domain directory in small games.

The micro-wet game project is used for the use and uploading of the micro-wet developers tool to the micro-Wet public platform.

If the developers open the compressed package of this example DEMO, they will see three project catalogues as shown in figure 4.

![Figure 4](/zh/2.x/minigame/wechat-ts-opendatacontext-4-4b48066e.png) (Figure 4)

#### 2. Creation of master and open domain projects and publication as small game items

First we create a micro-game project, as a home area project. Then we'll put the local package on it.
















### Communications in the main and open data fields





In figure 1

and the main domain`game.js`The difference for the entry file is under the open domain root directory.`index.js`As the entry file for the open domain.`Open Data Fields for Micro-Credit Project`This option, as shown in figure 2. Once published, the project code is automatically generated and named as`index.js`。

![Figure 2](/zh/2.x/minigame/wechat-ts-opendatacontext-2-7dbf4d15.png) 
(Figure 2)



## I appreciate it.

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
