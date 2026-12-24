---
title: "Detailed explanation of resource loading method of LayaAir engine"
description: "Resource loading is the core module of the game engine and a must-use function. The LayaAir engine provides the Loader class for loading text, JSON, binary, images and other resources."
slug: "basics/common/loader"
---

> Author: Charley   

Resource loading is the core module of the game engine and a must-use function. The LayaAir engine provides the Loader class for loading text, JSON, binary, images and other resources.

Next, we will thoroughly master the use of various resource loading in this document.

<span id="一加载单个资源"></span>

## 1. Load a single resource

<span id="11-常用资源的加载方式"></span>

### 1.1 How to load common resources

Usually, use `Laya.loader.load` The method of loading individual resources, by `.then("callback")` To handle the load logic.

```typescript
Laya.loader.load(url).then((res)=> {/** 不带类型，用于常规的资源 */});
```

The complete script example is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class LoaderDemo extends Laya.Script {

    onAwake(): void {
        this.loadTexture("resources/image/monkey2.png", 500);//Need to place resources/image
        this.loadTexture("https://layaair.com/3.x/demo/resources/res/apes/monkey2.png");
    }

    /**Load and show pictures*/
    loadTexture(url: string, x: number = 0, y: number = 0): void {
        Laya.loader.load(url).then((res: Laya.Texture) => {
            let img = new Laya.Image();
            img.texture = res;
            // img.skin = url; / ui direct setting skin can also be
            img.pos(x, y);
            this.owner.addChild(img);
        });
    }
}
```

<span id="12-带类型的加载方式"></span>

### 1.2 Typed loading method

Sometimes, network resources do not have a suffix, or the picture xxx.png is not used as a Texture and needs to be defined as a TextureCube. Therefore, these times need to be distinguished by type.

The usage is basically the same as without type, except that the second parameter of load is added: the type identification string.

```typescript
Laya.loader.load(url, type).then((res)=> {
    //The type used to distinguish between resources that have no suffix or that have different functions.
    //For example, photo xx.png is defined as TextureCube, with a load."xxx.png", Laya.Loader.TEXTURECUBE That's TextureCube.
});
```

The complete script example is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class LoaderDemo extends Laya.Script {

    onAwake(): void {
        //The URL below may expire in the future and be used only for illustrative reference
        this.loadHTMLImage("https://layaair.com/3.x/demo/resources/res/apes/monkey2.png");
    }

    /** Load URL no suffix */
    loadHTMLImage(url: string): void {
        Laya.loader.load(url, Laya.Loader.IMAGE).then((res: Laya.Texture) => {
            let sp = new Laya.Sprite();
            sp.texture = res;
            this.owner.addChild(sp);
        });
    }
}
```

**The following types are commonly used:**

| Engine Global Variables            | Type ID string | Type description                                                     |
| ----------------------- | -------------- | ------------------------------------------------------------ |
| Laya.Loader.TEXT        | text           | Text Type                                                     |
| Laya.Loader.JSON        | json           | JSON Type                                                     |
| Laya.Loader.XML         | xml            | XML Type                                                      |
| Laya.Loader.BUFFER      | arraybuffer    | binary Type                                                   |
| Laya.Loader.IMAGE       | image          | Texture Type                                                     |
| Laya.Loader.SOUND       | sound          | Sound Type                                                     |
| Laya.Loader.VIDEO       | video          | Video Type                                                     |
| Laya.Loader.ATLAS       | atlas          | Atlas type, return atlas json information after loading (and create atlas tabTexture) |
| Laya.Loader.HIERARCHY   | HIERARCHY      | HIERARCHY RESOURCES, E. g. scenario & prefab lh files                     |
| Laya.Loader.FONT        | font           | Bitmap Font Type                                                 |
| Laya.Loader.TTF         | ttf            | TTF Font Type                                                  |
| Laya.Loader.MESH        | MESH           | Mesh Resources                                                     |
| Laya.Loader.MATERIAL    | MATERIAL       | Material resources                                                 |
| Laya.Loader.TEXTURE2D   | TEXTURE2D      | Texture2D resources                                                |
| Laya.Loader.TEXTURECUBE | TEXTURE2D      | TextureCube Resource                                              |
| Laya.Loader.SPINE       | SPINE          | Spine Resources                                                    |



<span id="二加载多个资源"></span>

## 2. Load multiple resources

Many times, we need to preload a large amount of resources on the Loading interface. In this way, after entering the game after passing the loading progress bar, the resources will be displayed directly, and there will be no waiting for the resources to be loaded.

At this time, we need to use multiple resource loading methods.

<span id="21-省略类型的多资源加载方式"></span>

### 2.1 Multi-resource loading method that omits types

If we only load the more commonly used resources, which can be identified by the file suffix, then it is definitely more concise to omit the type.

Loading multiple APIs is basically the same as loading a single one, except that when loading multiple ones, the first parameter is an array of resource addresses.

```typescript
Laya.loader.load([url1, url2]).then((res:Array<any>)=> {  /** 加载多个，不带类型，用于常规的资源 */   });     
```

The complete script example is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class LoaderDemo extends Laya.Script {

    onAwake(): void {
        let resArr: Array<string> = [
            "image/bird.jpg",
            "image/cloud.png",
            "https://layaair.com/3.x/demo/resources/res/apes/monkey2.png"
        ];
        this.loadTextures(resArr);
    }

    /** Loading multiple resources 
     * @param url resource array
    */
    loadTextures(url: Array<string>): void {
        Laya.loader.load(url).then((res: Array<Laya.Texture>) => {
            let sp: Laya.Sprite = new Laya.Sprite();
            this.owner.addChild(sp);
            let i: number = 0;
            //Rewrite every second.
            Laya.timer.loop(1000, this, () => {
                i == res.length && (i = 0);
                //Clear all drawings (without subnode) of spnode
                sp.graphics.clear();
                //Rewrite on sp none
                sp.graphics.drawTexture(res[i]);
                i++;
            });
        });
    }
}
```

<span id="22-可带类型的多资源加载方式"></span>

### 2.2 Typed multi-resource loading method

If most resources do not need to be typed, and some resources need to be distinguished by type, how to use the loading method?

In the resource array, the type needs to be passed in, and the type that is not required can still be omitted.

```typescript
Laya.loader.load([url1, { url:url2, type: type }]).then((res:Array<any>)=> {  /** 加载多个，按需设置类型，满足各种需要 */   });     
```

The complete script example is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class LoaderDemo extends Laya.Script {

    onAwake(): void {
        let resArr: Array<any> = [
            "image/bird.jpg",
            "image/cloud.png",
            {
                url: "https://layaair.com/3.x/demo/resources/res/apes/monkey2.png",
                type: "image"
            },
            {
                url: "https://layaair.com/3.x/demo/resources/res/apes/monkey1.png",
                type: Laya.Loader.IMAGE
            }
        ];
        this.loadTextures(resArr);
    }

    /** Loading multiple resources 
     * @param url resource array
    */
    loadTextures(url: Array<string>): void {
        //Loading the type of return, if diverse, preferably any
        Laya.loader.load(url).then((res: Array<any>) => {
            let sp: Laya.Sprite = new Laya.Sprite();
            this.owner.addChild(sp);
            let i: number = 0;
            //Rewrite every second.
            Laya.timer.loop(1000, this, () => {
                i == res.length && (i = 0);
                //Clear all drawings (without subnode) of spnode
                sp.graphics.clear();
                //Rewrite on sp none
                sp.graphics.drawTexture(res[i]);
                i++;
            });
        });
    }
}
```

> The type of example is either string identification or engine-wide variable identification. Either type of developer can be used. Reference is made to the type identification table of 1.2.

<span id="23-统一类型的多资源加载方式"></span>

### 2.3 Unified multi-resource loading method

Sometimes, multiple resources loaded need to use type identifiers, and these types are all of the same type. For example, all resources loaded are URL resources without suffixes.

At this time, we can set the type identifier uniformly.

```typescript
Laya.loader.load([url1, url2], type).then((res:Array<any>)=> {  /** 加载多个，统一类型，简洁实用 */   });     
```

The complete script example is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class LoaderDemo extends Laya.Script {

    onAwake(): void {
        let resArr: Array<any> = [
            "image/bird.jpg",
            "https://layaair.com/3.x/demo/resources/res/apes/monkey2.png",
            "image/cloud.png",
            "https://layaair.com/3.x/demo/resources/res/apes/monkey2.png",
        ];
        this.loadTextures(resArr);
    }

    /** Loading multiple resources 
     * @param url resource array
    */
    loadTextures(url: Array<string>): void {
        //Loads the type of return, if not specified
        Laya.loader.load(url, Laya.Loader.IMAGE).then((res: Array<Laya.Texture>) => {
            let sp: Laya.Sprite = new Laya.Sprite();
            this.owner.addChild(sp);
            let i: number = 0;
            //Rewrite every second.
            Laya.timer.loop(1000, this, () => {
                i == res.length && (i = 0);
                //Clear all drawings (without subnode) of spnode
                sp.graphics.clear();
                //Rewrite on sp none
                sp.graphics.drawTexture(res[i]);
                i++;
            });
        });
    }
}
    
```



<span id="三不解析不缓存的加载资源"></span>

## 3. Do not parse or cache loaded resources

Engines.`load()` The method of loading resources may be used to encrypt some of the contents after the analysis.

For example, we're going to have to load a json data in a `load()` method to get the data in the json file in the data.

Use the `load()` method, for example:

```typescript
onEnable(): void {
    const jsonPath: string = "json/bagList.json";
    Laya.loader.load(jsonPath).then((json) => {
        let _json = json.data;
        if (_json.bagList && _json.bagList.length > 0) {
            //Data source for passing json data to List component
            this.bagList.array = _json.bagList;
        }
    });
}
```

We use the `fetch()` method to get the data directly from the json file. But it is important to note that the resource loaded with the fetch will not be cached, but only in the return of the load done, and cannot be read from the getRes.

Use the `fetch()` method, for example:

```typescript
onEnable(): void {
    const jsonPath: string = "json/bagList.json";
    //Fetch got the original data, but no cache, not the getRes.
    Laya.loader.fetch(jsonPath, "json").then((_json) => {  
        if (_json.bagList && _json.bagList.length > 0) {
            //Data source for passing json data to List component
            this.bagList.array = _json.bagList;
        }
    });
}
```

**Fetch's load is limited to the following types**：

| Type ID string | Type of resources                      |
| -------------- | ----------------------------- |
| text           | string                        |
| json           | any                           |
| xml            | XML                           |
| arraybuffer    | ArrayBuffer                   |
| image          | HTMLImageElement \ImageBitmap |
| sound          | HTMLAudioElement              |

When using it, just fill in the corresponding type identification string in the second parameter.

For more case-in-the-box code examples, please refer to document [Use binary image](/2d/usebinaryimage/)

> **Tips**​
>
> The use of developer is not recommended unless it is clearly understood that the use of the fetch is used.



<span id="四option参数"></span>

## 4. Option parameters

When resources are loaded using the `load()` method or the `fetch()` method, an Open parameter, such as a code, can be used:

```typescript
//Organisation
let option:any = {};
option.blob = this.imgBlob;
//Get HTMLmageElement by passing on the blob object
Laya.loader.fetch("" ,"image", null, option).then((res)=>{
});
```

Specify `fetch()` method for transferring blob objects to get HTMLpageElement through the Open Parameter

Currently supported Option parameters:

```typescript
export interface ILoadOptions {
    type?: string; //Type of resource. For example: Loader.IMAGE.
    priority?: number; //(default = 0) The higher the number, the higher the priority.
    group?: string; //Grouping to facilitate resource management.
    cache?: boolean; //Cache
    noRetry?: boolean; //Whether to retry loading
    silent?: boolean; //Failed to load hint
    useWorkerLoader?: boolean; //Whether to load (default = false) with a worker (only for IMAGE and ATLAS types, and effective if supported by browser)
    constructParams?: TextureConstructParams; //Picture Property, see below
    propertyParams?: TexturePropertyParams; //texture production, see below
    blob?: ArrayBuffer; //Pass blob objects for HTMLLimeElement
    [key: string]: any;
}
    
//TextureConstructParams is a set of construction parameters for Texture2D (by location, non-object literal)
//type TextureConstructParams = ConstructorParameters<typeof Texture2D>;
TextureConstructParams = [
    width: number,
    height: number,
    format: TextureFormat,
    mipmap?: boolean,
    canRead: boolean,
    sRGB?: boolean,
    premultiplyAlpha?: boolean,
]
    
TexturePropertyParams {
    wrapModeU?: number,
    wrapModeV?: number,
    filterMode?: FilterMode,
    anisoLevel?: number,
    premultiplyAlpha?: boolean,
    hdrEncodeFormat?: HDREncodeFormat,
}
```



