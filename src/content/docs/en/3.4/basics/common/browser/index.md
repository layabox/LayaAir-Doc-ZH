---
title: "Browser interface"
description: "In project development, we often have to deal with the outside operating environment, such as running in the browser or running on some mini game platforms, and all these interfaces are called through Laya. Browser.Laya.Browser It is the browser proxy that covers some of the functions provided by the browser and the original JavaScript, including information on the mini game and so on..."
slug: "basics/common/browser"
---

<span id="一概述"></span>

## 1. Overview

In project development, we often have to deal with external operating environments, such as running in the browser or in some minigame platforms, and need to obtain equipment information. The interfaces for these functions are called through `Laya.Browser`. `Laya.Browser` is the browser proxy, which covers some of the functions provided by the browser and the original JavaScript, including information on the minigame and other operating environments. This chapter will describe what the functions of `Laya.Browser`:

- **Get screen-related data**
- **Call Original Object**
- **Determining the operating environment**

Below we will explain each in detail



<span id="二获得屏幕相关数据"></span>

## 2. Obtain screen related data

Usually we use browsers such as Chrome or MS Edge to develop projects. These browsers provide very convenient DevTools tools for debugging. You can refer to the link below

https://learn.microsoft.com/zh-cn/microsoft-edge/devtools-guide-chromium/overview 

As shown in Figure 2-1, the browser provides device emulation mode to facilitate viewing and debugging.

<img src="/zh/3.0/basics/common-browser-2-1.png" alt="Shows this text on a analog phone DevTools." style="zoom: 80%;" /> 

(Figure 2-1)

The iPhone 6/7/8 Plus device is selected in the above picture, but taking iPhone as an example, as the model increases, the resolution of the screen device is also constantly changing, as shown in Figure 2-2

<img src="/zh/3.0/basics/common-browser-2-2.png"  /> 

(Figures 2-2)

As you can see, physical width, `DPR` is different.

Therefore, to obtain the relevant information on the screen, the `Laya.Browser` class provides us with the following methods, and we look at the relevant APIs `Laya.Browser`:

```typescript
    /**
     * The width of the browser window.
     * The information is obtained by analysing the browser information. Browser has several property values of priority: window.innerWidth (including scrollbar width) > document.body.clientWidth (not including scrollbar width), and if the former is 0 or empty, select the latter.
     */
    static get clientWidth(): number {
        if (this._clientWidth != null)
            return this._clientWidth;
        else
            return PAL.browser.getClientWidth();
    }

    static set clientWidth(value: number) {
        Browser._clientWidth = value;
    }

    /**
     * The browser window is visible.
     * This is obtained by analysing the browser information. The browser priority for multiple values is: window.innerHeight (including the height of the scrollbar) > document.body.clientHeight (not the height of the scrollbar) > document.documentElement.clientHeight (not the height of the scrollbar), and if the first is 0 or empty, the latter is selected.
     */
    static get clientHeight(): number {
        if (this._clientHeight != null)
            return this._clientHeight;
        else
            return PAL.browser.getClientHeight();
    }

    static set clientHeight(value: number) {
        Browser._clientHeight = value;
    }

    /** 浏览器窗口物理宽度。考虑了设备像素比。*/
    static get width(): number {
        return ((ILaya.stage && ILaya.stage.canvasRotation) ? Browser.clientHeight : Browser.clientWidth) * Browser.pixelRatio;
    }

    /** 浏览器窗口物理高度。考虑了设备像素比。*/
    static get height(): number {
        return ((ILaya.stage && ILaya.stage.canvasRotation) ? Browser.clientWidth : Browser.clientHeight) * Browser.pixelRatio;
    }

    /** Get device pixel ratio.*/
    static get pixelRatio(): number {
        return PAL.browser.getPixelRatio();
    }
```



<span id="21-逻辑宽高"></span>

### 2.1 Logical width and height

The LayaAir engine can obtain the width of the logical resolution by `Laya.Browser.clientWidth` and the high resolution by `Laya.Browser.clientHeight`.

In the portrait mode of mobile devices such as mobile phones, the narrow side is width and the long side is height. If the screen is flipped to landscape mode, the long side is the width and the narrow side is the height.

In PC browsers, it is the visible width and height of the browser window obtained.

Most of the browser is called by JavaScript `window.innerWidth` to obtain the browser window visual width, but some special browser differs, so `Laya.Browser` these issues are well sealed, and only `Browser.clientWidth` and `Browser.clientHeight` are called.



<span id="22-物理宽高屏幕宽高"></span>

### 2.2 Physical width and height (screen width and height)

The physical width is also called the screen width. `Laya.Browser.width` I can get a picture of how many pixels on the width of the screen.`Laya.Browser.height` We can get a screen high on how many pixels.

The screen width and height are the hardware screen width and height only in full screen mode. Developers need to understand that the screen width and height actually refers to the width and height of the running environment window. For example, when running on a browser, it is the width and height of the browser display window.

The physical width of the LayaAir engine is by logic.*`DPR` I'm not sure what I'm doing.`DPR` This is the device that will be described below.



<span id="23-设备像素比"></span>

### 2.3 Device pixel ratio

The DPR in Figure 2-2 is the device pixel ratio, available through `Laya.Browser.pixelRatio`



Through logical width. Physical width, equipment pixel ratio, we can do better to fit the screens, and we want to know more about the screens, please refer to them.[Screen Fitness](/basics/common/adaptscreen/) Document 



<span id="三调用原生对象"></span>

## 3. Call native objects

Usually native objects include the following:

- **document Dom**
- **window**
- **canvas**

`Laya.Browser` Also encrypt for us the calls to these objects, look at API:

```typescript
    /**Quotes for raw document objects. Read-only.*/
    static document: Document = typeof document !== undefined ? document : null;

	/**See the reference to the browser original window object. Read-only.*/
    static window: Window & typeof globalThis = typeof window !== undefined ? window : null;
    
   	/**画布容器，用来盛放画布的容器。方便对画布进行控制。只读。*/
    static get container(): HTMLElement {
        return Browser.mainCanvas.source.parentElement || document.body;
    }
```

### 3.1 document Dom

The LayaAir engine can get original document objects through `Laya.Browser.document`.

Also `Laya.Browser` provides the use of Dom node elements:

```typescript
    /**
     * Creates a raw node of the specified type of browser.
     * @param tagName Node type to create.
     * @return created node object reference.
     */
    static createElement<K extends keyof HTMLElementTagNameMap>(tagName: K): HTMLElementTagNameMap[K] {
        return PAL.browser.createElement(tagName);
    }

    /**
     * Get HTMLELEMENT via id.
     * @paramid element id.
     * @return got the elements.
     */
    static getElementById(id: string): HTMLElement {
        return PAL.browser.getElementById(id);
    }

    /**
     * Removes the specified HTML element.
     * @paramele to remove elements.
     */
    static removeElement(ele: HTMLElement): void {
        PAL.browser.removeElement(ele);
    }
```

The interaction with the original Dom can solve some of the problems, for example, LayaAir Use HTML DOM elements [iframe](https://www.w3school.com.cn/jsref/dom_obj_frame.asp)。

When inserting some third-party websites, we generally use iframes, and even third-party channels basically use iframes to embed an application. We will also encounter the use of iframes in our projects. The following example demonstrates the application of iframe in the project.

The code looks like this:

```typescript
var iframe:any = Laya.Browser.document.createElement("iframe");
iframe.style.position ="absolute";//Set up layout positioning. This can't be less.
iframe.style.zIndex = 100;//Setup Hierarchy
iframe.style.left ="100px";
iframe.style.top ="100px";
iframe.src = "http://ask.layaair.com/";
Laya.Browser.document.body.appendChild(iframe);
```

What developers need to remind here is to remember to set the positioning and level. Many developers are not careful and cause the iframe to go under the game layer and become invisible.



<span id="32-window--窗口"></span>

### 3.2 window window

The LayaAir engine can get raw window objects through `Laya.Browser.window`.

For example, we want to use window.open(url) in the project to open another web page to transfer data. The sample code is as follows:

```typescript
//Get Sending Data
Laya.Browser.window.open("https://layaair.com/");

//Post Sending Data
//url has to be real, content indicates the data to send.
let win2 = Laya.Browser.window.open(url);
win2.postMessage(content, url);// It's better to have a delay here.

//Listener registration
Laya.Browser.window.addEventListener("click", (event: any) => {
	console.log(event.type);
})
```

> [Window.open()](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/open) Methods, [window.postMessage()](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/postMessage) methodologies, [Window.addEventListener()](https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener) methodologies



<span id="33-container-画布"></span>

### 3.3 container canvas

In the LayaAir engine, the canvas container can be obtained through `Laya.Browser.container`.

For example, we can hide the canvas and only display the Dom page:

```typescript
Laya.Browser.container.style.display = "none";
```

>[Style display](https://www.w3school.com.cn/jsref/prop_style_display.asp)  property



<span id="四判断运行环境"></span>

## 4. Determine the operating environment

In developing cross-platform projects, the compatibility of different platforms is often addressed and different operating environments are treated differently. The `Laya.Browser` group has judged these operating environments. For us, determining the operating environment is simply a direct call for interfaces in the `Laya.Browser` group, which are available to date.

```typescript
    /** 表示是否在移动设备，包括IOS和安卓等设备内。*/
    static onMobile: boolean;
    /** Indicates whether it is in IOS equipment.*/
    static onIOS: boolean;
    /** Indicates whether the Mac device is in place.*/
    static onMac: boolean;
    /** Indicates whether it is in IPhone equipment.*/
    static onIPhone: boolean;
    /** Indicates whether it is in IPad equipment.*/
    static onIPad: boolean;
    /** Indicates whether it is in the Android device.*/
    static onAndroid: boolean;
    /** Indicates whether it is inQQ browser.*/
    static onQQBrowser: boolean;
    /** Indicates whether it is in the mobile end QQ or QQ browser.*/
    static onMQQBrowser: boolean;
    /** Indicates whether it is in Safari.*/
    static onSafari: boolean;
    /** Indicates if it is in Chrome*/
    static onChrome: boolean;
    /** */ inIE
    static onIE: boolean;
    /** Indicate if it's in micromail*/
    static onWeiXin: boolean;
    /** Indicates whether it is at the end of PC.*/
    static onPC: boolean;
    /** WeChat Mini Game  **/
    static onMiniGame: boolean;
    /** Mini game**/
    static onKGMiniGame: boolean;
    /** OPPO mini game  **/
    static onQGMiniGame: boolean;
    /** VIVO mini game  **/
    static onVVMiniGame: boolean;
    /** Douyin Mini Game */
    static onTTMiniGame: boolean;
    /** @private */
    static onFirefox: boolean;//TODO: additional
    /** @private */
    static onEdge: boolean;//TODO: additional
    /** @private */
    static onLayaRuntime: boolean;
```

For example, we can judge in code like this:

```typescript
//If it's Chrome Brownser,
if (Laya.Browser.onChrome) {
	console.log("Chrome");
}
```

