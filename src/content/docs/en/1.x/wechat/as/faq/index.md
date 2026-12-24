---
title: "Summary of problems common to the microplay"
description: "LayaAir 1.x documentation for Summary of problems common to the microplay."
slug: "wechat/as/faq"
---

> author: charley

#### #1 Why put it in a small game local bag, some of the resources cannot be loaded properly.

Since the local package has a white list of extension names for documents, the extension file that is not on the white list cannot be uploaded successfully and will not naturally be available. However, it can be used via the URL dynamically, so that it is not uploaded in the local package.

White lists of known document types are: png, jpg, jpeg, jif, svg, js, json, cer, obj, dae, fbx, mtl, stl, 3ds, mp3, pvr, wav, plist, tttf, fnt, gz, ccz, m4a, mp4, bmp, alas, swf, ani, part, proto, bin, ssk, mipmaps, txt, zp, tt, map, og, silk, dbbin, dbmv, etc, lmat, lm, ls, lh, lani, lav, Lsani, ltc.



#### #2 Why is the exactfit fit model not available for full-screen stretching?

The microsatellite game does not allow the engine to control the size of Canvas. The size of the small game is automatically stretched. And the stage width of the exactfit mode has always been designed to be wide, and when Canvas is out of control, the approximation of the exactfit is ineffectual. Here is a suggestion to use a cross-cutauto, or full, without consideration of design, automatically alters the stage-wide fit model and then to try it in conjunction with other appropriate formulations.

For example, using a fit-up mode, or full-scale, to set to zero the Top, Bottom, left, and right properties of the background map.



#### The effect under H5 is normal, reporting errors begins after the little game and the false tip is related to JSON.

Since the local resources code is checked in the game, and the vast majority of non-photo files in the project are coded as ASCII, the default board tells the small game code to ASCII when the engine calls the local interface to read the file, and the local initial package (such as the json file) is coded in a non-ASCII format, which is wrong. So the developers need to check the file code and then pass.`MiniAdpter['getUrlEncode']`Tell the little game what the real code is so that the little game can be verified according to the correct code.

```js
//Tell the little game what your file code is.
MiniAdpter['getUrlEncode'] = getUrlAndEncode;//假如getUrlAndEncode是开发者识别文件编码的方法
```

Example of the method of encoding of the developers' identification file (AS3 version):

```javascript
//Examples of this methodology are provided for reference purposes only and are self-modified or expanded depending on the project
public static var getUrlAndEncode:Function = function(url:String,type:String):String
{
	if (url.indexOf(".fnt") != -1 || url.indexOf("xxx.json") != -1) 
    {
		return "utf8";
	} else if (type == "arraybuffer") 
    {
		return "";
	}
	return "ascii";
}
```



Also, there are no encoding check limits for dynamic readings from the network. So you can also load json dynamic readings into the network.



#### 4. Sound cannot be preloaded with loader

In audio, because of the difference between the way in which the microsatellite game is used and the HTML5 primary browser is used, the bottom environment of the small game does not support the use of the interfaces that create sound examples for example storage. Therefore, the audio files of the network cannot be preloaded directly using loader.

Audio files can be played directly by the SoundManger audio management class.

Alternatively, if there is a preloading requirement, you can download the file to the local cache through the cached LoadFile, first by downloading the file to the local cache, confirming the existence of the cache, and then directly playing the audio files in the local cache, or by preloading them.



#### 5 The Mater physical engine was misreported in a small game and no event response was found under the screen mode.

Because of problems with the Window field of play, it's gonna happen.`Matter is not defined` , or in a screen mode, the mouse did not occur. These problems have been repaired in the engine library version 1.7.20. Please use 1.7.20 and later versions to solve these problems. It should be noted, however, that the Layabox team has modified the matter.

You can go to the community before the engine is updated.[Download](https://ask.layabox.com/question/15055)(Link below). In the annex to the best answer, matter.zip. Replace matter.js.

[https://ask.layabox.com/question/15055](https://ask.layabox.com/question/15055)



### Follow-up update:

This document summarizes and answers some of the minor problems that developers encounter when they develop micro-message games.

This document is updated on an ad hoc basis in response to a common problem with small games that developers in the community have responded to.

Community web site:https://ask.layabox.com/



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
