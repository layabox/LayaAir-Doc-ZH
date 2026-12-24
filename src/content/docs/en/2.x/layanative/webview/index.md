---
title: "WebView"
description: "LayaAir 2.x tutorial on WebView."
slug: "layanative/webview"
---

## I. Introduction

Because LayaNative does not support standard html, sometimes a project needs to display a complete HTML page, which can be achieved through an interface provided by LayaNative to display the WebView interface.
### 1. Interface definition


```typescript

    /**
     * Show a webview
     * @paramurl{string} the URL to show.
     * @param posx{number} upper left corner position for the view
     * @param posy {number} webivew top left corner
     * @paramwidth{number}widview width
     * @param height {number}webview height
     * @param canclose {boolean} whether webview can be turned off.
     */ 
    setExternalLinkEx(url:string,posx:number,posy:number,width:number,height:number,canclose:boolean):void;
```


This function displays a new view at the top of the canvas, where the contents of the URL are displayed.

`canclose`Parameters are used to control whether the WebView can be turned off:
* set to`false`Time:

The code is as follows:



    
```typescript

    document.addEventListener('touchstart',()=>{
        if(conch){
            var l = 50;
            var t = 50;
            var w = window.innerWidth - l * 2;
            var h = window.innerHeight - t * 2;
            conch.setExternalLinkEx('http://www.layabox.com',l,t,w,h,false; / canclose set to false
            //conch.setExternalLink('http://www.baidu.com');
        }
    });
```


When the WebView is displayed, it cannot be turned off. The effect is as follows:



![ios webview](/zh/3.0/released/native-webview-1.png)

Figure 1

* set to`true`Time:

The code is as follows:



    
```typescript

    document.addEventListener('touchstart',()=>{
        if(conch){
            var l = 50;
            var t = 50;
            var w = window.innerWidth - l * 2;
            var h = window.innerHeight - t * 2;
            conch.setExternalLinkEx('http://www.layabox.com',l,t,w,h,true; / canclose set to true
            //conch.setExternalLink('http://www.baidu.com');
        }
    });
```




* Under ios, there will be a small closing button, click this button, you can close webview. The results are as follows:



![ios webview](/zh/3.0/released/native-webview-2.png)

Figure 2

* Because the closing button covers part of the page content, and the back button is provided on the Android device, there is no closing button after the WebView is displayed on the Android device.**Backspace**Close webview. The following picture:





![android webview](/zh/3.0/released/native-webview-3.png)

Figure 3 At this point, you can click the Back button to close WebView

### 2. limitation
1. At present, web view can not interact with app.
2. The implementation of WebView depends on the system, and the low version of Android may not be displayed.

**Tips**  
* 1. Conh can only be invoked in LayaNative environment. There is no conch definition in the web version, so we need to judge whether it exists or not. *
*2. If you use as language to develop, you can`Browser.window['conch'] `This way you get conch objects.*


## 2. How to dynamically close WebView page in code

Calling the following code can dynamically close the WebView page:


```javascript

conch.closeExternalLink();
```
