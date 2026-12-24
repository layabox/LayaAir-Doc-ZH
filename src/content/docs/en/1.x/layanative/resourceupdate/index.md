---
title: "zip update"
description: "LayaAir 1.x documentation for zip update."
slug: "layanative/resourceupdate"
---

After the game is released, it is bound to encounter new problems. The update here refers to the game that is packaged after LayaNative is released. Because of modifying bug or adding function, we want to modify some parts of the client's code and pictures：  

### 1. Updates that are not visible to the user (recommended).

This is a continuously update. This method is in line with the updated idea of the webpage: Only when need to use a resource, update process of the resource will be triggered. This rounding is zero update mechanism, allow users to immediately enter the game, imperceptibly completed the update.
This update is based on the LayaNative's DCC mechanism, See LayaDCC introduction and usage [here](
/layanative/layadcc-tool/)。

### 2. Visible to the user before entering the game focused update. 

*Required version LayaNative:>=0.9.7*  
Most of the traditional app updates, just check to see if it needs updating, if need to update to download a large zip file for the overall update. This update is more costly to maintain, It takes a long time to wait for player to enter the game, and it's also a clear violation of Apple's policy. His advantage is that users can update wherever wifi is available, play in places where there is no wifi, void wasting data traffic without wifi.
Although LayaNative does not directly support this update, but through the following few interfaces（Note that these interfaces belong to the internal interface, the possibility of change later）Can also achieve this function: 
* Large file support HTTP download function downloadBigFile.(Be careful not to use XMLHttpRequest download large files, because this way LayaNative will save the results in memory, so large files may cause the memory burst, and this function is saved at any time)   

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
* ZipFile class that processes zip files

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
* Manually update dcc cache functionality.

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

Through these several functions, you can implement a centralized update function above layaDCC. For example, LayaNative provides updateByZip, an encapsulated update function:
    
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
The implementation code of this function is in the engine's index.js. So if there is a special need, you can also refer to this function to realize own update function.
    
It is important to note that this function is actually just download zip, and then update each file inside the cache things. Actual use, but also to achieve their own version management, interface, download progress tips and other functions. In order to achieve these functions may require the local interface to read and write files, you can use the following global function (the same is the internal interface, may change) :
    
```javascript
    declare var fs_readFileSync:(file:string)=>ArrayBuffer;    
    declare var fs_writeFileSync:(file:string,data:string|ArrayBuffer)=>boolean;
    declare var readFileSync:(file:string,encode:string)=>string;//这个直接返回字符串。
```    
If you need to get the cache path, you need the appcache object within the LayaNative ：
    
```javascript
     var cachepath = window.appcache.getCachePath()
```
