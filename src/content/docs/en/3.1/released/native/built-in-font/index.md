---
title: "Embed fonts"
slug: "released/native/built-in-font"
---

<span id="1-字体介绍"></span>

<span id="1-font-introduction"></span>


## 1. Introduction to fonts

As a result of the variety of andriod devices and the inconsistent font files, the default Chinese font path for each system varies (and, in addition, many manufacturers customize it), reading the Font.ttf is a challenge.

The policy of LayaNative is based on the system version number android, which lists the path of the font files, using the system default font if loading is successful, and downloading a font from the LayaBox site to local storage if loading is not successful, and reading the local font directly on second entry.

When packaged, developer defaults to package fonts to the app, which affects the user's experience if you download 4MB TTF fonts on the network.

<span id="2如何嵌入字体"></span>

## 2. How to embed fonts

1. Build goodandroid project, find the setts directory, create a font directory, and rename the font file to be implanted as "layabox.ttf" under that directory. As shown in figure 1:

![Figure 1](/zh/3.0/released/native-built_in_font-1.jpg)


**Tips:** 

The template project defaults that the tttf font is embedded, which will increase the apk volume and remove the font file setts/font/layabox.ttf if you care about the apk size.

<span id="3ios嵌入字体"></span>

<span id="3-ios-embedded-fonts"></span>


## 3.iOS embedded fonts

1. LayaNative supports iOS embedding default fonts, by creating a font directory under the resources, as shown in figure 2 below, by renameing the font to be embedded to playabox.ttf as follows:   

![Figure 2](/zh/3.0/released/native-built_in_font-2.png)


<span id="31版本后字体修改"></span>

<span id="font-modification-after-version-31"></span>


## Text changes after version 3.1

Version 3.1 optimizes the font system by default giving priority to system fonts. If you need to embed a custom font, you need to register to the system before you can use it. The following examples show two embedded ways.


<span id="1读取本地assets目录字体文件然后代码通过registerfont注册后续通过注册时传入的字体名称layabox使用关联字体"></span>

### 1. Read the localassets directory font file and then the code is registered through register Font, followed by the font name at the time of registration with the associated font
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


<span id="2通过ttfloader下载远程字体文件注册时传入的字体名称为ttf文件名"></span>

<span id="2-download-remote-font-files-through-ttfloader-the-font-name-passed-in-during-registration-is-the-ttf-file-name"></span>


### 2. Downloads a remote font file through ttfloader, with a font name ttf file name to enter when registered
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