---
title: "50M Physics Cache Management for 100-degree games"
description: "LayaAir 1.x documentation for 50M Physics Cache Management for 100-degree games."
slug: "baidu/as/50m"
draft: true
---

> author: charley

### The meaning of a physical cache

In addition to local packages, 100-degree games allow developers to use 50-M ' s physical cache space. That is, after the first load, resources in the physical cache do not need to be loaded remotely and directly use local cache resources. This not only saves players a lot of download traffic, but also has the same opening speed as the original APP game.



### The default cache management mechanism for the LayaAir engine

In the LayaAir engine, the engine layer has automatically helped developers to put in place a mechanism for the management of the cache, which was activated by default.

In the management mode of auto-cached,**If the resources are detected not to be stored locally, the remote resources are automatically cached. Note that only the images and sound files are cached under the automatic cache mode**, if there is a file in another format that needs to be cached, it can be downloaded and cached via a manual cache interface.

If the cache file exceeds 50 M, the first cache will automatically be cleared and the space of 5M will be cleaned up each time, so that it will be written in such a way as to guarantee that the cache memory will always be the latest downloaded 50M file.



### LayaAir engine manually manages cache interfaces

#### 1. Unautomated Cache

If the common resources of the game exceed 50 m, the automatically managed cache document may not meet the developers' expectations. In particular, the early load of resources, if the resource is commonly used, will clean up the early cache after the later loads exceed 50 m, and then reload it again the next time the common use is used. So when the common use of resources is more than 50M, it is recommended that developers weigh which resources are more meaningful and better experienced by users. At this point, automatic cache mode can be removed.

If there is no need for auto-managing caches, you can set BminiAdpter.autoCacheFile as false. Note that, after the auto-cacheFile closes, since there will be no automatic clean-up, more than 50M will lead to write-in failure, it is important to have a good cache policy in place to decide which documents are to be cached and which will need to be manually cleaned.



#### 2. Manual download of files and cache of local

When it is not intended to use the automatic cache function, or in automatic cache mode, caches such as json can be used to download the target file and cache to the local location using the DownLoadFile method.

```javascript
/**
* Download File
* @paramfileUrl file address (full path)
* @paramfileType file type (image, textt, json, xml, arraybuffer, sound, atlas, font)
* @param callbackBack file loads back, echoes content [errorCode code (0 successful, 1 failed, 2 loaded progress)
* @param encoding file encoding default ascill, non-photo file loading requires the corresponding encoding, binary encoding is empty string
*/             
public static function downLoadFile(fileUrl:String, fileType:String = "",callBack:Handler = null,encoding:String = "ascii"):void
```



#### #3, Clear cache files

The cache size for each cleanup is assumed to be 5M, if you want to change the default value for each cache cleanup, by modifying it.

BminiAdpter.minClearSize properties are sufficient.

You can use remove or removeAll if you want to delete a specified cache file or all cache files.

```javascript
/**
* Delete the specified cache file
* Path to @paramfileUrl file (absolute address)
* @param call Back Deletes the echo function
*/
public static function remove(fileUrl:String,callBack:Handler):void {}
```

```javascript
/**
* Empty all file contents of the cache
*/  
public static function removeAll():void{}
```



If you have questions about this document, ask questions in the online community and send links to the official group of QQ

Community web site:https://ask.layabox.com/



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
