---
title: "Loading interface"
slug: "released/native/loading-view-new"
---

In order to facilitate developers to customize LoadingView, LayaNative uses native functions to implement a new LoadingView.

When the application starts, it needs to load the necessary html, js, and images. At this time, the progress needs to be displayed through the loading interface. When LayaNative runs the project, there is a LoadingView interface by default. After a period of time, you can enter the game, such as Figure 1 shows:  

<img src="/zh/3.0/released/native-loading_view_new-1.png" alt="1" style="zoom:50%;" />

(Figure 1)

<span id="1进度条控制"></span>

## 1. Progress bar control

The developer can control the background color, font colour, Tips, etc. in the contact.js.  

Location of config.js (also direct search of config.js files in the project):  
```
Android: 工程目录下的assets/scripts/config.js  
IOS:工程目录下的resources/scripts/config.js  
```

The content in config.js is as follows, developers can modify it according to their own needs:

```javascript
window.loadingView = new loadingView();
if(window.loadingView)
{
    window.loadingView.loadingAutoClose=true;//True represents animated games that are automatically played.
    window.loadingView.bgColor("#FFFFFF");//Set background color
    window.loadingView.setFontColor("#000000");//Set Font Colour
    window.loadingView.loading(-1);
}
```

We'll have a different one. `\app\src\main\res\values` and `\app\src\main\res\values-en` Strings.xml files found under directory can be added here to display in `loadingView` Tips on interface, in `RuntimeProxy.java` File Changes `private int[] mTips`, you can decide which Tips will appear on the interface.

<span id="2进度条控制实例"></span>

## 2. Progress bar control example

In actual development, it is often intended to control precisely the hiding and display of LoadingView, so the develpper can place the value of the loadingView.loatingAutoClose in Config.js.

Then in the project, according to the loading completion status, set the display progress of the progress bar, and call the function as follows:  

```javascript
window.loadingView.loading(nPercent);//The integer value of 0-100 is automatically turned off by LoadingView when the value is 100.
```

The specific steps are as follows:

**Step 1:** Set in `config.js` the value `loadingView.loadingAutoClose` is `false`.

```javascript
window.loadingView = new loadingView();
if(window.loadingView)
{
    window.loadingView.loadingAutoClose=false; // Set the value to level, manually control the close of loading interface
    ...
}

```

After the build project, the following code will exist in Config.js, `loadingView.hideLoadingView()` the method will close the loaded interface, and if developer wishes to manually control the loading off the interface, this code will need to be deleted.

```typescript
window.hideSplashScreen = function() {
    window.loadingView.hideLoadingView();
}
```

**Step 2:** Call `loadingView.loading(nPercent)` to update the progress bar.

The pseudocode is as follows:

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

**Tips：**

When the value of the `loadingView.loading(nPercent)` function is passed on equal to 100, loads the interface will automatically close. You can also close the loading interface by calling `loadingView.hideLoadingView()`.

<span id="3去掉所有文字显示"></span>

## 3. Remove all text display

You can remove all text displays, including tips and load percentages, modify config.js, and turn `showTextInfo` value set to `false`, the code is as follows:

```javascript
window.loadingView = new loadingView();
if(window.loadingView)
{
    ...
    window.loadingView.loading(-1);

    window.loadingView.showTextInfo=false; // Value set to false

}
```

<span id="4自定义界面和功能"></span>

## 4. Customized interface and functions
All code is public, so developers can modify the code as needed to implement any desired custom functionality.

<span id="5特别说明"></span>

## 5.Special instructions
Start the image, the Android version is developed using the original Java, the iOS version is developed using the Open-C, the code is open-source, and the developer can modify itself if customised interface is needed.

LayaBox will have a whitelist mechanism in the future. If the developer purchases the authorization, the LayaBox logo can be removed. If not, the LayaBox logo needs to be forcibly added. There will be a detection mechanism inside the engine. Random detection will occur. If the detection fails, it will Force Crash application.

LayaNative is not an open source engine, but it is free for developers to use. If you want to remove the LayaBox logo, you need to pay. Developers can contact LayaBox Business through LayaBox official account, official website, etc. to purchase.