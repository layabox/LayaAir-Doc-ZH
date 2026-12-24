---
title: "Load Interface"
description: "LayaAir 1.x documentation for Load Interface."
slug: "layanative/loading-view-new"
---

To facilitate developers, customised LoaddingView, version 1.0 uses the new LoaddingView that is achieved with native functions  
Applications need to load the necessary html, js, images at start-up, and at this point progress will need to be shown by loading the interface, and LayaPlayer, while running the project, defaults to have a LoadingView interface, which will be available for a certain period of time to enter the game, as shown in figure I:  

![Figure 1](/zh/1.x/layanative/loading-view-new-1-bae5185d.png) <br/>
## 1. Progress bar control

The developers can control the background color, font color, Tips, etc. in config.js.  

The position of config.js:  
```
Android: 工程目录下的assets/scripts/config.js  
IOS:工程目录下的resources/scripts/config.js  
```

As described below in config.js, the developers can adapt to their needs:

```javascript
window.loadingView = new loadingView();
if(window.loadingView)
{
    window.loadingView.loadingAutoClose=true;//true代表引擎控制关闭时机。false为开发者手动控制
    window.loadingView.bgColor("#FFFFFF");//设置背景颜色
    window.loadingView.setFontColor("#000000");//设置字体颜色
    window.loadingView.setTips(["新世界的大门即将打开","敌军还有30秒抵达战场","妈妈说，心急吃不了热豆腐"]);//设置tips数组，会随机出现
}
```

## #2. Examples of progress bar control

In the actual development, it is usually intended to control precisely the hiding and display of LoadingView, so the developers can place the value of the loadingView.loadingAutoClose in Config.js
The following functions are then called in the project to set the progress of the progress bar based on the load completion:  
`loadingView.loading(nPercent);//参数为0-100的整数值，当值为100的时候LoadingView自动关闭`  

The false code in the project is as follows:
```javascript
var nPercent=0;
var image1 = document.createElement('img');
image1.onload=function()
{
    if(window.loadingView){
        nPercent+=33;
        window.loadingView.loading(nPercent);
    }
}
image1.src = "a.png";

var image2 = document.createElement('img');
image2.onload=function()
{
    if(window.loadingView){
        nPercent+=33;
        window.loadingView.loading(nPercent);
    }
}
image2.src = "b.png";

var image3 = document.createElement('img');
image3.onload=function()
{
    if(window.loadingView){
        nPercent+=33;
        window.loadingView.loading(nPercent);
    }
}
image3.src = "c.png";
```



## 3. Remove all text displays

You can remove all text displays, including tips and load percentages, modify config.js and set the showTextInfo to false.
```javascript
loadingView.showTextInfo=true;//改成false
```
## 4. Custom interfaces and functions
All codes are publicly available, so the developers can modify the code as necessary to achieve any required custom function.
