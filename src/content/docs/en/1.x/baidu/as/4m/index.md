---
title: "Loading of a 5M local package and dynamic resources for 100 degrees of small game"
description: "LayaAir 1.x documentation for Loading of a 5M local package and dynamic resources for 100 degrees of small game."
slug: "baidu/as/4m"
draft: true
---

> author: charley 

When we develop projects, we use local paths directly, for example, where local paths are cited in the example.

```json
Laya.Texture2D.load("res/layabox.png");
```

If the entire size of the project catalogue is not greater than 5M, it is no problem to write it as long as local resources are available.

But,

The local package of 100-degree small games has a 5M limit, and once it is exceeded, uploading and previewing of the real machine is not allowed.

So, ours.**What if the project is more than 5M?**

One option is subcontracting, starting with version 2.0 of the base of the small game, which can be made up of 10M by subcontracting. For subcontracting, a separate document will be detailed. Here's another.

Another option is to load the web dynamic.

We have to put the JS code in the local package, because JS is not allowed to load dynamic creation of the network. So if the local package is more than 5M, the first thing to think about is how to optimize the JS size, like confusing compression, and separating the UI code. Or, if not, it can only be done by sub-contracting small games. If JS does not exceed 5M, it can also preload basic resources, as appropriate.

In short, for the vast majority of small games, network dynamics are a means that must be used.

There.**What about the web dynamic loading path?**. Loaded locally`load()`Used after methodology`URL.basePath`Method.

For example:

```java
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
box.meshRender.material = material;
Laya.URL.basePath = "https://XXXX.com";//请把XXXX换成自己的真实网址；
//Under this scenario, you automatically add the URL to the URL site using the load of the load resource.
```

Use`URL.basePath`The method is then used to load local paths and automatically add the URL.basePath. This allows local integration with network loading.

**Is that it? No!**

I'm not sure what I'm doing.`res/layabox.png`It's been uploaded to the local directory of 100-degree games, but if it's working,`URL.basePath`After that, load it again.`res/layabox.png`And it's not going to be local, it's going to be online. That's not what we want.

So, the engine is for use.`URL.basePath`And then how to load it locally again, and it's done.**Processing of special directories and documents**This is the local white list mechanism.

```json
BMiniAdpter.nativefiles =  [
    "wxlocal",
    "res/atlas/houzi.atlas",
    "res/atlas/houzi.png",
    "common/tishi.png",
    "common/bg.png",
    "ui.json",
    "newLb/bg031.png"
];
```

**As long as there is a directory name or file in BminiAdpter.nativefiles, the engine automatically treats the directory as a local directory**, even with the use of URL.basePath, the directory name or file included in the white list of nativefiles is not loaded from network dynamics and only from local sources.



If you have questions about this document, ask questions in the online community and send links to the official group of QQ

Community web site:https://ask.layabox.com/



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
