---
title: "webview"
slug: "released/native/webview"
---

> Delete from Layaair3.2

<span id="一介绍"></span>

## 1. Introduction

Since LayaNative does not support standard html, sometimes the project needs to display a complete html page. This can be achieved through an interface provided by LayaNative that displays the webview interface.  
<span id="1-接口定义"></span>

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

This function will display a new view on the top layer of the canvas, where the content of the URL will be displayed.

`canclose` The parameters are used to control whether this webview can be turned off:  
* Set to `false`:

    code show as below:

    ```typescript
    document.addEventListener('touchstart',()=>{
        if(conch){
            var l = 50;
            var t = 50;
            var w = window.innerWidth - l * 2;
            var h = window.innerHeight - t * 2;
            conch.setExternalLinkEx('http://www.layabox.com',l,t,w,h,false); // canclose set to false
            //conch.setExternalLink('http://www.baidu.com');
        }
    });
    ```

    After the webview is displayed, it cannot be closed. The effect is as follows:  

    ![ios webview](/zh/3.0/released/native-webview-1.png)

    Figure 1

* Set to `true`: 

    code show as below:

    ```typescript
    document.addEventListener('touchstart',()=>{
        if(conch){
            var l = 50;
            var t = 50;
            var w = window.innerWidth - l * 2;
            var h = window.innerHeight - t * 2;
            conch.setExternalLinkEx('http://www.layabox.com',l,t,w,h,true); // Canclose set to True
            //conch.setExternalLink('http://www.baidu.com');
        }
    });
    ```

 Under iOS, there will be a small close button. Click this button to close the webview. The effect is as follows:

![ios webview](/zh/3.0/released/native-webview-2.png) 
    
Figure 2

 Because closing the button will cover some of the page contents and the backsliding keys are provided on the Android device, the webview on the Android device does not turn off the button after showing it.**Back**Closes webview.

![android webview](/zh/3.0/released/native-webview-3.png)
    
Figure 3  

At this point you can click the back button to close the webview

<span id="2-限制"></span>

### 2. Restrictions
1. Webview is currently unable to interact with the app.
2. The Webview realization depends on the system and the low version of the adroid may not be visible.

**Tips**  
*1. Conch can only be called in a LayaNative environment, and there is no conch definition in the web version, so it needs to be judged whether it exists.*  


<span id="二如何在代码中动态关闭webview页面"></span>

## 2. How to dynamically close the webview page in code

Call the following code to dynamically close the webview page:

```javascript
conch.closeExternalLink();
```