---
title: "LayaTree Debugging Tools"
description: "The LayaTree is a Chrome Brosseser plugin tool designed by Leil specifically for the extensive developer of the LayaAir engine, which can be debuggered and modified during the project ' s operation."
slug: "basics/layatree"
---

> Author:                       

![](/zh/3.0/basics/layatree-logo.png) 

:::note

The LayaTree is a Chrome Brosseser plugin tool designed by Leil specifically for the extensive developer of the LayaAir engine, which can be debuggered and modified during the project ' s operation.
:::

<span id="一layatree安装"></span>

## 1. LayaTree installation

<span id="11-通过chrome应用商店添加"></span>

### 1.1 Add via Chrome App Store

:::tip[Tips]

Add a scientific connection to the Chrome application store (vpn flipping the wall)
:::

 LayaTree has been put on the chrome browser online store, just search for laya. As shown below:

> Shop address: https://chrome.google.com/webstore/

![](/zh/3.0/basics/layatree-1.png) 

You can also directly enter the installation address in Chrome: https://chrome.google.com/webstore/detail/laya-tree/jnmdcbmpmfhnlchjdkcngihpjmgofajm?hl=zh-CN&authuser=0

As shown below:

![](/zh/3.0/basics/layatree-2.png) 

<span id="12-手动下载并安装"></span>

### 1.2 Manual download and installation

If you already have the ZIP, follow the steps below. [Install LayaTree from the Chrome Web Store](https://chromewebstore.google.com/detail/laya-tree/jnmdcbmpmfhnlchjdkcngihpjmgofajm)

**Zip Package Installing Method**

Open Chrome Brownser to the **`chrome://extensions/` ** page

Turn on developer mode,

Drag the crx file to this page and restart the browser after the installation is successful.
![2020.11_.03_.png](/zh/3.0/basics/layatree-cec59bb76e8273018f3cdf7f34f6ab4b.png)

:::tip[Tips]

Note that if the page to be debuged is a file address, it needs to be opened to allow access to the file site. Otherwise, the current lata engine cannot be identified;
:::

![1604763750(1).jpg](/zh/3.0/basics/layatree-3.png) 

![](/zh/3.0/basics/layatree-4.png) 



<span id="二layatree-使用"></span>

## 2. LayaTree usage

<span id="21-使用的入口"></span>

### 2.1 Entrance used

On the project page that needs to be debugged (the code needs to be unobfuscated), open the developer tools page (F12 or Ctrl+Shift+I)

Select the LayTree pagemark, as shown in the figure below.
![231111.png](/zh/3.0/basics/layatree-17f7fef86c91cf45f6f30d302bfd0fe8.png)

<span id="22-使用技巧"></span>

### 2.2 Usage tips

<span id="221-更新节点树列表的方式"></span>

#### 2.2.1 How to update the node tree list

LayTree is designed to affect the game as little as possible and to be a quiet, quiet, behind-the-scenes operator. Therefore, it is not possible to update the current page in real time.
This requires **Manually click the `Capture and Refresh` button to update the list of node tree**. Or tick the option to automatically refresh node Tree. The following graph shows:

After turning on the automatic refresh node tree function, you can see the changes in the scene level in real time, without the need to manually capture the refresh. When there are many scene levels, it will slightly affect the accuracy of performance debugging. If you are performing performance tuning, it is recommended not to enable it (it is disabled by default). Daily debugging and development have not been affected.

<span id="222-运行时调整参数操作camera相机节点"></span>

#### 2.2.2 Adjust parameters at runtime: operate the Camera node

Example: To operate the Camera node, you can operate the node's displacement, rotation and scaling by dragging and dropping with the mouse or entering numerical values.

Switch the camera's clearFlag via a convenient drop-down box. Turn HDR on or off.
In addition, the camera's FOV, far and near cropping area and ratio can be quickly and dynamically modified, which greatly facilitates lens adjustment.
Added orthographic camera switch orthographic.

![GIF11.gif](/zh/3.0/basics/layatree-548fcd0fc601b3b4595279b83cf7c33d.webp)



<span id="223-运行时调整参数设置点击事件与穿透控制"></span>

#### 2.2.3 Adjusting parameters at runtime: setting click events and penetration control

Operation Sprite node, in addition to the general node shift, rotate and scale. It can also dynamically set the hierarchy relationship zOrder, ancor, dimension
In addition, there are settings that often need to be used to click events and penetrate controls.
![GIF22.gif](/zh/3.0/basics/layatree-bd0a3b48fc63a0d7c88d44a0bc29004b.webp)



<span id="224-运行时调整参数文本内容直接编辑"></span>

#### 2.2.4 Adjust parameters during runtime: edit text content directly

Operate text nodes and edit text content directly

Very easy to use color adjustment based on the color picker​

Use the drop-down boxes to select horizontal and vertical alignment of text

Font size, thickness, edge, overflow overaction
![GIF33.gif](/zh/3.0/basics/layatree-cee42e3b81fe56b3e4b98565b5881f67.gif)

<span id="225-基于aop的暂停与单帧调试运行"></span>

#### 2.2.5 AOP-based pause and single-frame debugging operation

AOP-based pause and single-frame debugging operation can control the engine cycle without modifying the source code (it should be noted that the properties modified during pause will not be updated until the next frame, so when modifying data, click after the single frame Check)
Support TimeScale time scaling, support up to 50 times speed, enjoy the ghost and silky smoothness

![GIF44.gif](/zh/3.0/basics/layatree-7031ceeb96da0a328bb5d1342b4e0ad7.webp)



<span id="226-cacheas优化技巧"></span>

#### 2.2.6 cacheAs optimization skills


cacheAs is "none" and no caching is done. When the value is "bitmap", caching the display object into a static image using renderTarget in webgl mode can greatly improve the rendering efficiency. However, the additionally created renderTarget object will increase the memory overhead. Through this Options allow you to easily switch modes and find optimization directions.

![2020.10_16_Li 铒.png](/zh/3.0/basics/layatree-ea4101d29d3c67db88bb995046fba0ff.png)

 

<span id="227-标记选中"></span>

#### 2.2.7 Mark selected

Added mark selection function. After checking, a red box mark will be displayed when a 2d node is selected.

[![GIF55.gif](/zh/3.0/basics/layatree-0cc12422fb5cbe07e7c8af074ed28b20.webp)](/zh/3.0/basics/layatree-0cc12422fb5cbe07e7c8af074ed28b20.webp)



 

<span id="三工具服务"></span>

## 3. Tool services

LayTreeQ Group: 200482074

[![LayaTree QQ group](/zh/3.0/basics/layatree-62008957133967fed312fd6b6a33ad24.jpg)](/zh/3.0/basics/layatree-62008957133967fed312fd6b6a33ad24.jpg)
