---
title: "Zip update"
description: "LayaAir 2.x tutorial on Zip update."
slug: "layanative/zipupdate"
---

After the release of the game will inevitably encounter the problem of updating, where updates refer to the LayaNative packaged game after release, because modify bugs or add functions, want to modify some of the client code and pictures and other data.
Currently, LayaNative supports two resource updates:

### 1. User invisible updates (recommendations).

This is an ongoing, ongoing update. This approach is in line with the idea of web page updating: only when a resource needs to be used, will the process of resource updating be triggered. This whole-to-zero update mechanism allows users to enter the game immediately and complete the update unconsciously.
This update is based on LayaNative's DCC mechanism. Introduction and usage of LayaDCC[Here.](http://localhost/LayaAir2_Auto/%3C/p%3E%3Cp%3Ehttps://ldc.layabox.com/doc2/?nav=zh-as-6-2-0)。

### 2. Users can see the centralized updates before entering the game.

Most traditional app updates check to see if they need to be updated, and download a large zip file for overall updates if they need to be updated. The cost of updating is high, users need to wait longer to enter the game, and apparently violate Apple's policy of banning hot spots. Its advantage is that users can update where they have wifi, play where they don't have wifi, and avoid wasting data traffic when they don't have wifi.
Although LayaNative does not directly support this update, it can also do so through the following interfaces (note that these interfaces belong to internal interfaces and there is a possibility of future changes):
* Download BigFile, a large file download function that supports breakpoint continuation. (be careful not to use XMLHttpRequest to download large files, because Laya native will save the results in memory first in this way, so large files may cause memory explosion, and this function is stored on disk at any time. )


```javascript

    /**
    * @param url remote address
    * @param local to local files
    * @param onprog download progress echo
    * @param oncomp download completes the echo
    * @paramtrinum retry (0 infinite retry)
    * @param opttimeout timeout (advice big enough)
    */
    declare var downloadBigFile:(url:string,
        local:string,
        onprog:(total:number,now:number,speed:number)=>boolean,oncomp:(curlret:number, httpret:number)=>void,
        trynum:number,
        opttimeout:number)=>void;
    
```

* ZipFile class for processing zip files


```javascript

    interface ZipFile{
        setSrc(src:string):boolean;
        /**
        * Walk through files in zip.
        * id:
        * Name: Filename, Include Path
        * dir: Directory
        * sz: File Size
        */
        forEach(func:(id:number,name:string,dir:boolean,sz:number)=>void):void;
        /**
        * Reads the contents of the file in zip and returns an ArrayBuffer
        */
        readFile(id:number):ArrayBuffer;
        close():void;
        
        new ():ZipFile;
    }
    
    declare var ZipFile:ZipFile;    
```

* Manually update the function of DCC cache.


```javascript

    interface AppCache{
        ...
        /**
        * Update a file in the dcc cache
        * @paramnameid update id of the file.
        *   Path Rule: /, indicates an app root directory. For example: hashstr (`/index.html'), do not bring parameters, if with parameters -- ashstr ('/aa/bb.html?ff=2') leads to no one finding this file.
        * @paramchksum checksum. If 0, this function calculates itself. If external version control, this is the post-hashstr version number.
        * @parambuf ArrayBuffer
        * @param extversion Whether to use external version number
        * @returnboolean if returned to True is a success in updating, otherwise it means that the calibration code is inconsistent, i.e.
        *      It is important to update the dcc before it can work.
        */
        updateFile(nameid:number,chksum:number,buf:ArrayBuffer,extversion:boolean):boolean;        
        ...
    }
```


Through these functions, we can implement a centralized update function on layaDCC. For example, LayaNative provides an encapsulated update function updateByZip:

    


```javascript

    /**
    * Update with zip.
    * @param{string} url zip download address
    * @param{(event:string,downloadPercent: number, curfile:string)=void} on Event
    *      Among them, the event name is the event name, which may be as follows:
    *          'downloading' downloads, and it's worth it.
    *          'downloadError 'download error
    *          'downloadoke' download succeeded.
    *          'updating 'update, at which time Curfile has value, indicating that the document is being updated
    *          'updateError' curfile update error. Because Curfile is not on the dcc list, or the file content is not consistent with the dcc content. A small number of updates error can be ignored because it is still downloaded when actually used
    *          'unknownError' 
    * @param {fullfile:string: void} on End update completed return
    */
    function  updateByZip(url, onEvent, onEnd)
```

The implementation code of this function is in the index. JS of the engine. So if you have special needs, you can also refer to this function to achieve their own update function.
It's important to note that this function actually just downloads zip and updates every file in it to cache. In actual use, we also need to implement version management, interface, download progress hints and other functions. To implement these functions, you may need an interface for reading and writing files locally, using the following global functions (also internal interfaces, which may change):

    


```javascript

    declare var fs_readFileSync:(file:string)=>ArrayBuffer;    
    declare var fs_writeFileSync:(file:string,data:string|ArrayBuffer)=>boolean;
    declare var readFileSync:(file:string,encode:string)=>string;//This returns the string directly.
```
If you need to get the cache path, you need the appcache object inside LayaNative:

    


```javascript

     var cachepath = window.appcache.getCachePath()
```
