---
title: "readme"
description: "After the game is released, you will inevitably encounter update problems. The update here refers to the fact that after the game packaged with LayaNative is released, you want to modify some of the client's code, pictures and other data because of bug fixes or added functions."
slug: "released/native/zipupdate"
---

<span id="layanative的资源更新方法"></span>

## LayaNative’s resource update method
After the game is released, you will inevitably encounter update problems. The update here refers to the fact that after the game packaged with LayaNative is released, you want to modify some of the client's code, pictures and other data because of bug fixes or added functions. 

At present, LayaNative supports two approaches to resource renewal based on the LayaDCC:  

> LayaDCC document reference [Here.](/released/native/layadcc-tool/).

<span id="1-用户不可见的更新推荐"></span>

## 1. Unseen updates by users (recommended)

Resource hot update program. This is an ongoing, up-to-date update. This approach is consistent with the idea of website updates: a resource update process is triggered only when a resource is needed. This zero-up mechanism allows users to immediately access the game, and the update is done without knowing it.



<span id="2-用户可见的进入游戏前的集中更新"></span>

## 2. User-visible, centralized updates before entering the game

Most of the traditional app updates check whether they need to be updated and download a large Zip file if they need to be updated as a whole. The maintenance costs of such updates are high, and users need to wait longer to enter the game, and are clearly violating Apple's policy of banning heat and heat. The advantage is that users can update where Wifi exists, play where Wifi does not exist, and avoid wasting data traffic when Wifi does not exist.
While LayaNative does not directly support this update, this function can also be achieved through several interfaces provided by LayaDCC:  

> These interfaces are internal interfaces with the possibility of later changes.

* Supports the large file download function that runs out of slots.

> Caution: Do not download large files with XMLHttpRequest, because in this way LayaNative will save the results first in the memory, so that the big file may cause the memory to explode, a function that is always stored on the disk.

```typescript
/**
 * @param url remote address
 * @param local to local files
 * @param onprog progress echo
 * @param oncomp completes the echo
 * @paramtrinum retries (0 infinity retries) 
 * @paramopttimeout
 * Note that if it works, it won't return to ArrayBuffer. Do not use this parameter. It may be too big.
 */
declare var downloadBigFile:(url:string,
	local:string,
	onprog:(total:number,now:number,speed:number)=>boolean,oncomp:(curlret:number, httpret:number)=>void,
	trynum:number,
	opttimeout:number)=>void;
```
* ZipFile class for Zip files.

```typescript
interface ZipFile{
    /**
     * Note that this document is not too big, because it needs to be unbundled in the memory, and it is too big to lead directly to a breakdown.
     */
    setSrc(src:string):boolean;
    /**
     * Walk through files in zip.
     * id:
     * Name: Filename, Include Path
     * dir: Yes or no
     * sz: File Size
     */
    forEach(func:(id:number,name:string,dir:boolean,sz:number)=>void):void;
    /**
     * Don't use it.
     */
    readFile1():void;
    /**
     * Reads the contents of the file in zip and returns an ArrayBuffer
     */
    readFile(id:number):ArrayBuffer;
    close():void;
    readAsTextByName(name:string):string;
    readAsArrayBufferByName(name:string):ArrayBuffer;
    new ():ZipFile;
}

declare var ZipFile:ZipFile;
```
* Manually updates the dcc cache function.  

```typescript
interface AppCache{
    ...
    
    delAllCache():void;
    /**
     * Update one of the dcc files
     * @paramnameid update file, calculate yourself.
     *   Path Rule: /, indicates an app root directory. For example: hashstr (`/index.html'), do not bring parameters, if with parameters -- hashstr ('/aa/bb.html?ff=2') leads to no one finding this file.
     * @paramchksum checksum. If 0, this function calculates itself. If external version control, this is the post-hashstr version number.
     * @parambuf ArrayBuffer file contents.
     * @param extversion Whether to use external version number
     * @returnboolean if returned to True is a success in updating, otherwise it means that the calibration code is inconsistent, i.e.
     *      It is important to update the dcc before it can work.
     */
    updateFile(nameid:number,chksum:number,buf:ArrayBuffer,extversion:boolean):boolean;
    
    ...
}
```

With these functions, you can achieve a centralized update function above the ladaDCC.

For example, a sealed update function provided by LayaNative:

```javascript
    /**
     * Updates the local cache to the specified Zip file.
     * This Zip file can be generated through a patch-generation tool for DCC plugins.
     * 
     * This will modify the local saved root
     * @paramzipfile zip file for patches, mindful that this must be a local directory, so this function will not be called until you have to download Zip locally.
     * @paramprogress progress hint, not achieved yet.
     */
    async updateByZip(zipfile: string, zipClass: new () => IZip, progress: (p: number) => void) {
        let zip = new zipClass();
        zip.open(zipfile);
        //TODO Control and distribution of data when too much data
        zip.forEach(async entry => {
            if (entry.entryName == 'head.json') {
            } else {
                await this.addObject(entry.entryName, entry.getData())
            }
        })
        //Write head. There may be no head.json in zip, for example, just a directory, so don't update root at this point.
        try {
            let buf = zip.getEntry('head.json');
            await this._frw.write('head.json', buf.getData().buffer, true);
            //Update your own root
            let localHeadStr = await this._frw.read('head.json', 'utf8', true) as string;
            let localHead = JSON.parse(localHeadStr) as RootDesc;
            await this._gitfs.setRoot(localHead.root);
        } catch (e) {

        }
    }
```
When actually used, you also have to perform version management, interface, download progress alerts, etc.. To achieve these functions, you may need local interfaces to read and write files, using the following global functions:

>These interfaces are internal interfaces with the possibility of later changes.

```typescript
declare var fs_readFileSync:(file:string)=>ArrayBuffer;
declare var fs_writeFileSync:(file:string,data:string|ArrayBuffer)=>boolean;
declare var readFileSync:(file:string,encode:string)=>string;//This returns the string directly.
```








