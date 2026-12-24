---
title: "LayaDCC 2.0 tool"
description: "LayaDCC 2.0 (Laya-Dynamic Contact Check) is a resource for LayNative hot update programme, an upgrade to LayaDCC, with the following main features:"
slug: "released/native/layadcc-tool"
---

> Version >= LayaAir 3.2

LayaDCC 2.0 (Laya-Dynamic Contact Check) is a resource for LayNative hot update programme, an upgrade to LayaDCC, with the following main features:

> DCC2.0 is completely reconstructed, completely different from 1.0.

1. The original directory is no longer used when the document is updated, and the name becomes the hash of the contents of the document to ensure that it will not be cached by the CDN.

2. Support App ' s packing of resources.

3. Supports the provision of variance updates through zip.

4. Support clean-up caches.

5. Ensure that the version is consistent and that the client uses only one version, without a mix of different versions of resources.

6. Other platforms such as web pages and mini game can be supported through expansion.



<span id="一概念"></span>

## I. Concepts

<span id="11-dcc服务器"></span>

### 1.1 DCC Servers

The DCC server is a static file server that saves all DCC objects. The DCC client downloads the corresponding files here when you need an object.

In the case of DCC, the game resources are obtained through the DCC server, and the original game resource server is rarely accessed (only resources that are not under the DCC directory tree can be downloaded from the original resource server).

<span id="12-dcc根文件"></span>

### 1.2 DCC root files

The DCC root document, also known as the DCC headline, has designated a resource tree for a certain version from which all of the resources are available.

In Layair, there is a head.json, a root file, under the dcc directory after IDE public.

<span id="13-映射地址"></span>

### 1.3 Map address

When LayaNative initiates a download request, it is intercepted by DCC, which filters the address according to the given map address, and, if it matches the map address, takes the DCC process.

For example, the map address is set `dcc.pathMapToDCC='http://layabox.com/game'`, when the request `http://layabox.com/game/res/skin1.png` When you're in the DCC process, you're going to turn into a relative address inside DCC.`res/skin1.png`, and then find the corresponding id to the relative address, download the specified id object.

If the address requested for download does not match the map address, the content of the original address is downloaded directly.



<span id="二界面"></span>

## II. Interface
LayaDCC works in the build-up phase. In the build-Windows (e.g., figure 2-1), iOS (Figure 2-2), there are DCC-related options when Android (Figure 2-3) projects are in place.`使用DCC` After setting `根文件` Loading address and `DCC服务器` address;can be set after ticking the DCC update `版本` and `版本描述`。

![2-1](/zh/3.2/released/native-layadcc_tool-2-1.png)

(Figure 2-1)

![2-2](/zh/3.2/released/native-layadcc_tool-2-2.png)

(Figures 2-2)

![2-3](/zh/3.2/released/native-layadcc_tool-2-3.png)

(Figures 2-3)

The following is a description of the parameters:

<span id="21-打包资源"></span>

### 2.1 Packing of resources

Whether to package the resources exported for the current platform (the resource directory) into the native project. The packaged resources will be placed in a specific directory for subsequent generation of Apps for different platforms. 

If you want to provide a single machine version, you must choose to package resources.

The essence of packing resources is to generate a complete DCC directory, which is placed under the specific directory of the project.

If the public is the original package (VS, XCode, Android Studio project), the respective paths for the different public platform are as follows:

**Windows**: With `Export Project` selected, use `release\windows\project\resource\cache\dcc2.0\`; without project export, use `release\windows\release\resource\cache\dcc2.0\`.

**android**: release\android\android_project\app\src\main\assets\cache\dcc2.0\

**ios**: release\ios\ios_project\resource\cache\dcc2.0\



<span id="22-混淆资源"></span>

### 2.2 Confusion of resources

If checked, when packaging resources, they will be randomly obfuscated. The main purpose is to avoid certain sensitive functions being scanned by the platform when listed.



<span id="23-资源服务器url"></span>

### 2.3 Resource server URL

This setting determines the access point that you want to access at the start-up of the native. Therefore, when you fill out the address, you need to write the entry as well.

For example: http://192.168.31.109:9000/index.js



<span id="24-热更新dcc"></span>

### 2.4  hot update (DCC)

<span id="241-使用dcc"></span>

#### 2.4.1 Use of DCC

`根文件`: Set up the root file address of the DCC system, maintain a full directory tree and determine the content of a version.

For example: http://192.168.31.109:8000/head.json

`DCC服务器`: Sets the address of the DCC server. If it is empty, the address of the root file is the DCC server address.

For example: http://192.168.31.109:8000/

<span id="242-更新dcc"></span>

#### 2.4.2 Update of DCC

After ticking, the DCC resource is generated simultaneously at the time of build, and the resulting DCC resource can be placed on the DCC server to provide hot update content.

This directory is under the list of release/platforms/dcc and is structured as shown in figure 2-4.

![2-4](/zh/3.2/released/native-layadcc_tool-2-4.png)

(Figures 2-4)

The following parameters can then be configured:

`版本`: Generates a version number of the DCC resource, which affects the generation of the DCC root file. For example, set at 1.0.1, the DCC output directory produces a "version 1.0.1.json" root file, see Figure 2-4.

> Note that two root files will be updated when the DCC is generated.
>
> One is a specified version number, e.g., "version 1.0.1.json". The other refers to the latest version of "head.json".
>
> So if you choose head.json, you mean the latest DCC.

`版本描述`: The description of the current version. This information will be saved in the DCC root file.



<span id="三在layaair-ide中使用"></span>

## III. USE IN LAAYAIR-IDE

<span id="31-构建单机版app"></span>

### 3.1 Build single machine APP

In build public, check `打包资源` and keep `资源服务器URL` empty.

![3-1](/zh/3.2/released/native-layadcc_tool-3-1.png)

(Figure 3-1)

Thus, a single machine application out of build could not be able to update resource dynamics and the APP must be updated when resources change.



<span id="32-使用dcc更新流程"></span>

### 3.2 Update process using DCC

When building public, you can pack resources or not when setting the resource server URL.

![3-2](/zh/3.2/released/native-layadcc_tool-3-2.png)

(Figures 3-2)

As shown in figure 3-2, set `根文件` as the designated url, for example, " http://192.168.31.109:8000/head.json".

After public, there's a list of resources, as shown in figure 3-3.

![3-3](/zh/3.2/released/native-layadcc_tool-3-3.png)

(Figures 3-3)

Of these, the `.dcc` catalogue is required to be placed on a DCC server at the address of url (http://192.168.31.109:8000/head.json）；其余文件是资源，需要放在资源服务器上，地址为发布前设定的 " http://192.168.31.109:9000/index.js" designated before public.

This completes the project's first public launch, if it needs to be updated after the public.

Selected `更新DCC`, to generate DCC data.`更新DCC` Down `版本` After 1.0.1, click on build public, postlist, under the resources directory `.dcc` As shown in figure 3-4,

![3-4](/zh/3.2/released/native-layadcc_tool-3-4.png)

(Figures 3-4)

Place directory`.dcc` on the DCC server at url (http://192.168.31.109:8000/），即与上面的`根文件`一致。 designated before public

This allows the App of public to heat the resource on the basis of the specified root file. The App of previous public, if the same root file is specified, also triggers the heat after startup.

> N.B. If a root file with a fixed name is used, the latest file content may not be available due to the CDN cache, resulting in heat errors.
>
> The solution is usually to give root files a non-cdn address, or a dynamic page address. At this point, root files are not usually with the DCC server, and the DCC server address cannot be empty.



<span id="四通过代码的使用方法"></span>

## IV. Method of use by code

> Source address: https://github.com/layabox/layadcc2.git
>
> Branch: dccplugin

`LayaDCCClient` Interface definition:

```typescript
export class LayaDCCClient{
    
    onlyTransUrl:boolean;
    //Maps the address of the dcc directory, if not, according to http://*/算，所有的请求都裁掉主机地址
    pathMapToDCC:string;
    
    /**
     * 
     * @param frw file access interfaces. Different platforms need to be realized differently. If it is null, either the web page or the native platform is automatically selected
     * Server address for @param dccurl dcc
     */
    constructor(dccurl:string, frw:new ()=>IGitFSFileIO|null, logger:ICheckLog=null)

    enableLog(b:boolean)
    
    /**
     * Initialize, download to require information 
     * @paramheadfile dcc root file, which is used as an entry to synchronize local caches. If it is null, use only local caches
     * @param cachePath This temporary setup is enough 
     * @returns 
     */
    async init(headfile:string|null,cachePath:string):Promise<boolean>;
    
    /**
     * Whether a file is cached in the current cache
     *
     */
    async hasFile(url: string):Promise<boolean>;

    /**
     *  Read a file in the cache, URL is the relative address
     * @paramurl user knows the address. If the address is absolute and the map address is set, calculate the relative address. If the address is relative, use it directly.
     * @returns 
     */
    async readFile(url:string):Promise<ArrayBuffer|null>

    /**
     * Convert an original address to a cache server object address
     * Original resource address for @param url
     * @returns 
     */
    async transUrl(url:string)

    /**
     * Synchronizes all files in this version with the DCC server.
     * This function is used to achieve a centralized download.
     * 
     * @paramprogress progress echo from 0 to 1
     * Note: There may be some delay before synchronisation starts, and downloads of the directory node will take place during this period. However, this is done at the time of the completion of the process.
     * 
     */
    async updateAll(progress:(p:number)=>void);
        
    /**
     * Updates the local cache to the specified Zip file.
     * This Zip file can be generated through a patch-generation tool for DCC plugins.
     * 
     * This will modify the local saved root
     * @paramzipfile zip file for patches, mindful that this must be a local directory, so this function will not be called until you have to download Zip locally.
     * @paramprogress progress hint, not achieved yet.
     */
    async updateByZip(zipfile:string,zipClass:new()=>IZip, progress:(p:number)=>void);

    /**
     * Update with a pack file, this pack contains idx, file contents.
     * @param pack: an url or buffer
     * @param unpacker: Unpackage. Disassemble the contents of the package into a list
     */
    async updateByPack(pack: string | ArrayBuffer, unpacker?: new () => IDCCPackR);

    /**
     * Walk through all node.
     * Including those not downloaded
     */
    async visitAll(treecb: (cnode: TreeNode,entry:TreeEntry) => Promise<void>, blobcb: (entry: TreeEntry) => Promise<void>)；

    /**
     * Clear the cache.
     * Remove cache files that are not part of this version, based on root files running through files that depend on all versions
     */
     async clean()
     
    //Insert to the loga engine download process to achieve download take-over
    injectToLaya();
    //Cancel insertion of the loga download engine
    removeFromLaya();
}
```

Common usages are as follows:

<span id="41-生成dcc"></span>

### 4.1 Generation of DCC

```typescript
    let srcPath = '资源的绝对路径'
    let dcc = new LayaDCC();
    //Configure Parameters
    let param = new Params();
    param.version = '1.0.0';
    param.dccout = '输出的绝对路径'
    dcc.params = param;
    //Start generating dcc data
    await dcc.genDCC(srcPath);
```

<span id="42-使用dcc"></span>

### 4.2 Use of dcc

For dcc, the basic process is to initialize the root file and then insert the bottomloader of the laia engine, and then download it and be taken over by dcc.
```typescript
//Create a DCC client with a DDC server address
let dcc = new DCCClient('http://localhost:7788/' );
//Set the resource for this address to load DCC mode
dcc.pathMapToDCC= 'http://localhost:8899/';
//Initializeddcc client through DCC root files
let initok = await dcc.init('http://localhost:7788/version.3.0.0.json',null);
//Insert dcc into the lata engine.
dcc.injectToLaya();
```

<span id="43-native端使用dcc"></span>

### 4.3 Use dcc for native end

```javascript
var appUrl = "http://stand.alone.version/index.js";
var dccHead = "http://10.10.20.26:6666/head.json";
var dccUrl = null;
var mapToDCC = null;
let layadcc = require('layadcc.js').layadcc;
let dcc = new layadcc.LayaDCCClient(dccUrl || getBaseUrl(dccHead));
dcc.pathMapToDCC = mapToDCC || getBaseUrl(appUrl);
dcc.init(dccHead, null).then((ok) => {
    if (ok) {
        //If initialization succeeds, take over the native download process
        dcc.injectToNative3();
    }
    window.layadcc = layadcc;
    window.dcc = dcc;
    loadApp(conch.presetUrl || appUrl);
});
```
Now the code is already included in native (in index.js) and the object exported from dcc library can be accessed through layadcc, and the LayaDCclit created by native is accessed through dcc

<span id="44-集中更新所有资源避免边运行边下载"></span>

### 4.4 Centralize all resources and avoid running and downloading

```typescript
let dcc = new DCCClient('http://localhost:7788/' );
dcc.pathMapToDCC= 'http://localhost:8899/';
let initok = await dcc.init('http://localhost:7788/version.3.0.0.json',null);
await dcc.updateAll((p)=>{/*进度提示*/})
```

<span id="45-使用zip更新"></span>

### 4.5 Update with zip

```typescript
    async function downloadBigZip(url:string):Promise<string|null>{
        let cachePath = conch.getCachePath();
        let localfile =  cachePath+url.substring(url.lastIndexOf('/'));
    
        return new Promise((resolve,reject)=>{
                downloadBigFile(url, localfile, (total, now, speed) => {
                    console.log(`downloading:${Math.floor((now / total) * 100)}`)
                    return false;0
                }, (curlret, httpret) => {
                    if (curlret != 0 || httpret < 200 || httpret >= 300) {
                        resolve(null);
                    }
                    else {
                        resolve(localfile);
                    }
                }, 10, 100000000);        
            }
        );
    }

    let zipfile = await downloadBigZip('http://10.10.20.26:8899/update/dccout1.zip')
    let client = new DCCClient('http://101.10.20.26:6677/dccout2');
    let iniok = await client.init(dccurl+'/head.json', null);
    
    await client.updateByZip(zipfile, Zip_Native,null);
```
Note that Zip is a Zip file generated through a dcc plugin, with a specific file format.

<span id="46-清理本地缓存"></span>

### 4.6 Cleaning of local caches

```typescript
let dcc = new DCCClient(null);
await dcc.clean();
```

<span id="47-生成版本之间的差异zip"></span>

### 4.7 Differences in generation version zp

```typescript
    let zipfile = await LayaDCCTools.genZipByComparePath(老的dcc目录, 新的dcc目录, 输出目录);
    //Zipfile is the path to the returned output Zip file

```
Zip contains root, which can be updated by updatebyzip.
The interface for the specific LayaDCCtools is available at source.

<span id="48-根据文件列表生成pack包"></span>

### 4.8 Packet generated from file list

```typescript
import {layadcctools} from './dist/layadcctools.js'
const {LayaDCCTools,LayaDCC,Params,PackRaw} = layadcctools;

layadcctools.LayaDCCTools.genPackByFileList( [
    'D:/work/ideproj/DCCPlugin/release/web/internal/sky.jpg',
    ],
    'd:/temp/ddd1.pack', layadcctools.PackRaw)

```
Here, PackRaw is a default packager, see the source code.

Updates can be obtained by:

```typescript
    dcc.updateByPack(buffer, DCCPackR);
```
The DCCPackR here is the corresponding decoder for PackRaw.

<span id="49-其他功能"></span>

### 4.9 Other functions
`enableLog:boolean`: If you print a log, set to True, more printed information will be available to help debug.

`onlyTransUrl:boolean`: Only address conversion functions, i.e., to convert an url request to a cache object, will not store the object locally. For example, on the web end, just wants to make sure that the file resources are correct and can be set to this True.

Fitting to other platforms: The new platform can be supported by users who can achieve a `IGitFSFileIO` interface and transmit it to a tectonic function `DCCClient`, primarily to provide a reading and writing function for local files.



<span id="五常见问题"></span>

## 5. Frequently Asked Questions

- **Could DCC read the packaged resources in the apk, requiring special settings?**

  Readable, without special settings, is directly available.



- **Can the web user use the layadcc2?**

  The Layadcc project can be included in its own project, or it can be loaded with the Layadcc.js and then used on the web page.

  The web page will be used to save resources via indexdb. The disadvantage is that you can only take over the townloader of the system, so you cannot take over the system xhr and only work when the initialization of the system is completed.



- **Do you support WeChat Mini Game?**

  This can be done by expanding itself.



- **Can the previous version of the native use dcc2?**

  No, laladcc2 relies on a new interface with native.



- **Can you take over the start of js downloads on the web?**

  The dcc on the web end is currently dependent on the lata engine. The native end can not be relied on.





