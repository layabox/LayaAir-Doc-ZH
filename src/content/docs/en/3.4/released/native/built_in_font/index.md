---
title: "Embed fonts"
description: "As there is a wide variety of Android devices and the font files of Android are not uniform, the default Chinese font path varies from system to system (and, in addition, many manufacturers customize it), reading the Font.ttf is a challenge."
slug: "released/native/built-in-font"
---

<span id="1-字体介绍"></span>

<span id="1-font-introduction"></span>


## 1. Introduction to fonts

As there is a wide variety of Android devices and the font files of Android are not uniform, the default Chinese font path varies from system to system (and, in addition, many manufacturers customize it), reading the Font.ttf is a challenge.

The LayaNative strategy is based on Android's system version number, which lists the path to the font file, using the system default font if loading is successful, downloading a font to local storage if loading is not successful, and reading the local font directly on second entry.

When packaged, developer defaults to package fonts to the app, which affects the user's experience if you download 4MB TTF fonts on the network.

<span id="2-android嵌入字体"></span>

## 2. Android embedded fonts

Build good Android project, find the sets directory, create a font directory, and rename the font file to be implanted as "layabox.ttf" under that directory. As shown in Figure 1:

![Figure 1](/zh/3.0/released/native-built_in_font-1.jpg)

<span id="3-ios嵌入字体"></span>

<span id="2-how-to-embed-fonts"></span>


## 3. iOS embedded fonts

LayaNative supports iOS embedding the default fonts by creating the font directory under the resources and renameing the font to be embedded as the playabox.ttf, as shown in figure 2 below:   

![Figure 2](/zh/3.0/released/native-built_in_font-2.png)


<span id="4-layaair31版本后的字体修改"></span>

<span id="font-modification-after-version-31"></span>


## 4. Font modification after version LayaAir3.1

Version LayaAir3.1 optimizes the font system by default giving priority to system fonts. If you need to embed a custom font, you need to register to the system before you can use it. The following examples show two ways of embedding:

<span id="41-方法一"></span>

### 4.1 Methodology I

Reads the font file for the localassets directory, and then the code is registered through the register Font, followed by the font name " Layabox ", which is transferred at the time of registration.

```javascript
function registerFont() {
    var assetFontData = conch.readFileFromAsset('font/layabox.ttf', 'raw');
    if (assetFontData) {
        if (conch.registerFont("layabox", assetFontData)) {
            log('字体注册成功');
        }
        else {
            log('字体注册失败');
        }
    }
}
```
Or send it directly to the Asets directory font file path for registration
```javascript
function registerFont() {
    if (conch.registerFont("layabox", 'font/layabox.ttf')) {
        log('字体注册成功');
    }
    else {
        log('字体注册失败');
    }
}
```
<span id="42-方法二"></span>

### 4.2 Methodology II

Downloads a remote font file through ttfloader, and the font name that you enter when you register is tttf file name.

```javascript
Laya.loader.load("res/maobi.ttf", Loader.TTF).then(() => {
	var label: Label = new Label();
	label.font = "maobi";
	label.text = "自定义嵌入字体";
	label.fontSize = 30;
	label.color = '#FFFFFF';
		
	this.Main.box2D.addChild(label);
	label.pos(30, 50)
});
```