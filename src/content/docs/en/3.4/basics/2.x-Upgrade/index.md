---
title: "Summary of variances in Laya Air2 engine upgrades"
description: "This document only applies to the previous 3.0 version of the old engine developer, which is familiar with some project differences and will be further summarized."
slug: "basics/2-x-upgrade"
---

:::note
This document only applies to the previous 3.0 version of the old engine developer, which is familiar with some project differences and will be further summarized.
:::

<span id="1layaair30-loader修改"></span>

<span id="1-layaair30-loader-modification"></span>


## 1, LayaAir3.0 Loader modified

<span id="11加载一个资源"></span>

<span id="11-load-a-resource"></span>


### 1.1 Loading of a resource

Example:

```typescript
var url = "xxx.png";
var type = Laya.Loader.IMAGE;
Laya.loader.load(url).then((res)=> {
    //Non-type, regular resources
});

Laya.loader.load(url, type).then((res)=> {
    //The type of resource used to distinguish between different functions of the same suffix.
    //For example, photo xx.png is defined as TextureCube, with a load."xxx.png", Laya.Loader.TEXTURECUBE That's TextureCube.
}); 
```

<span id="12-加载多个资源用数组"></span>

<span id="12-load-multiple-resources-use-array"></span>


### 1.2 Load multiple resources (by array)

```typescript
var url1 = "xxx.png";
var url2 = "xxxxx.png";
var type1 = Laya.Loader.IMAGE;
var type2 = Laya.Loader.TEXTURE2D;
Laya.loader.load([url1, url2]).then((res:Array<any>)=> {
    //Load more than one, no type   
});                      
Laya.loader.load([url1, url2], type).then((res:Array<any>)=> {
  //Load more than one. Setup Type
});                            
Laya.loader.load([{ url:url1, type: type1 }, { url:url2, type: type2 }]).then((res:Array<any>)=> {
	//Load more than one, set each type
});
```

<span id="13-加载多个文件组合"></span>

<span id="13-load-multiple-files-combination"></span>


### 1.3 Load multiple files (combined)

```typescript
let tasks:Array<Promise<any>> = [];
tasks.push(Laya.loader.load(url));
tasks.push(Laya.loader.load(url2));

Promise.all(tasks).then((res:Array<any>)=> {
    //Use for astride loading
});
```

<span id="14-texture和texture2d的问题"></span>

<span id="14-problems-with-texture-and-texture2d"></span>


#### 1.4 Texture and Texture2D issues

The same resource address, whether loaded with Texture or Texture2D, has only one share in the memory, but different types can be obtained.

```typescript
Laya.loader.load("1.png").then((res)=> { /* res是Texture */ });
Laya.loader.load("1.png", Loader.TEXTURE2D).then((res)=> { /* res是Texture2D */ });

Laya.loader.getRes("1.png"); //Res is Texture.
Laya.loader.getRes("1.png", Loader.TEXTURE2D); //Res is Texture2D.
Laya.Loader.getTexture2D("1.png"); //Res is Texture2D.
```

<span id="15-加载htmlimage"></span>

<span id="15-load-htmlimage"></span>


### 1.5 Load HTMLmage

```typescript
Laya.loader.fetch("1.png", Laya.Loader.IMAGE).then((res)=> { /* res是HTMLImage */ });
```

:::tip[Tips]

Cannot use Loader.getRes to get the fetch result because the fetch method is not cached
:::

<span id="16-使用options"></span>

<span id="16-using-options"></span>


### 1.6 Use of options.

```typescript
Laya.loader.load(url, { group:xx, priority:1 }); //Price does not limit 0-5. The higher the number is the number integer.
```

<span id="17-预制体场景的问题"></span>

<span id="17-prefabscene-issues"></span>


### 1.7 problem of prefab / scene

Load the three types of document `lh/ls/gltf` and download and load all dependent resources.

But no node will be created automatically. Neither is the cache.

```typescript
Laya.loader.load("1.lh").then(res=> { 
    /* Note that res are not node types! The type does not have to be concerned, just know that it has a create method.*/
        let node = res.create();
});
```

<span id="18-旧版本引擎load和create的兼容性问题"></span>

<span id="18-compatibility-issues-between-load-and-create-in-old-versions-of-engines"></span>


### 1.8 Compatibility of old versions of the engine load and record

3.0 Prior to the engine, there were two methods of Laya.loader.load() and Laya. loader.create() methodology, which were used to load 2D and 3D resources, respectively.

In the 3.0 engine, use the `load()` method for all loading operations.

For resources such as lh/ls/gltf, the old version of the create method is equivalent to the load+createNodes of the 3.0 engine,

For other resources, there is no difference between the create and the laad method. The crete method for the old engine was eliminated in the 3.0 engine because the improper use of the method would result in a leak in memory, and therefore a change in the code could be forced by a bug.

<span id="19扩展loader能力"></span>

<span id="19-extend-loader-capabilities"></span>


### 1.9 Extension of Loader Capacity

The original parseMap, the original mapMap has been cancelled.

Prepare an IResourceLoader interface for a class, such as a simplest achievement:

```typescript
class MyLoader {
    load(task:ILoadTask) {
        return task.loader.fetch(task.url, "json", task.progress.createCallback()).then(data=> {
            let obj = /*解析data*/;
            return obj;
        });
    }
}
```

There is no need to consider whether to load one of these segments separately or in bulk, as the total progress can be best downgraded to 0-1.

Complex examples can be found in the engine of TextureLoader/MaterialLoader/MeshLoader etc.

You can then register this category using Loader.register Loader.

```typescript
Loader.registerLoader(["xyz"], YourLoader);
```



<span id="2关于动态加载ide里的资源说明"></span>

## 2. Resource description for dynamic IDE loading

Whatever resources are loaded, whatever the filename is in the editor, the path is filled in. You do not need to put it in the bin directory, you need to put it directly in thesets directory, and you need to use theassets as the root path.

For example:

1. Use laad after dragging in FBX or GLTF ("xxx.FBX", Laya.Loader.HIERARCHY)

Fbx or gltf in the loaded editor. You do not need to make it manually. The editor will automatically use the result of the conversion.

2. Loading blueprints with load xxxx.lbp"and not."xxx.shader"。



<span id="3layaair30-输入处理模块修改"></span>

<span id="3-layaair30-input-processing-module-modification"></span>


## 3, LayaAir3.0 Changes in the input processing module

The original MouseManager and KeyboardManager are merged into InputManager. MouseManager should have been rarely directly used in the game, so it would have been of little impact. KeyboardManager had only one interface: hasKeyDown, now call InputManager.hasKeyDown.

The features of the new input processing system are:

<span id="31-2d和3d统一接口"></span>

<span id="31-2d-and-3d-unified-interface"></span>


### 3.1 2D and 3D unified interfaces,

You can process the input via an event listening and a Laya.Script naming function. For example:

```typescript
this.aNode.on(Laya.Event.CLICK, ()=> {
console.log("clicked");
});

class MyScript extends Laya.Script {
    //Script Events
    onMouseClick(e:Event) {
        console.log("clicked");
    }
}
aNode.addComponent(MyScript);
```

The above two approaches are equivalent and can be used normally in both cases of pure 2D or 2D/3D mixing.



<span id="32-2d能对3d正确遮挡"></span>

<span id="32-2d-can-correctly-block-3d"></span>


### 3.2 2D is correct to shield 3D.

When you enter the process, 2D is the correct shield for 3D.

<span id="33-新增-mouse_drag和mouse_drag_end"></span>

<span id="33-added-mouse_drag-and-mouse_drag_end"></span>


### 3.3 New MOUSE_DRAG and MOUSE_DRAG_END

Two new events were added: Mouse_DRAG and Mouse_DRAG_END.

On a mouse-click and move (whether above or not) on an object, a continuous discharge of MoUSE_DRAG will be carried out on the object.

The object is sent to MoUSE_DRAG_END after the mouse is loose (whether or not above the object).

<span id="34--删除了right_mouse_down和right_mouse_up"></span>

<span id="34-removed-right_mouse_down-and-right_mouse_up"></span>


### 3.4 Delete RIGHT_MOUSE_DOWN and RIGHT_MOUSE_UP

 Delete RIGHT_MOUSE_DOWN and RIGHT_MOUSE_UP, and send MOUSE_DOWN and MOUSE_UP, which can be distinguished by Event.button from the right-left mouse button.

<span id="35-事件汇总"></span>

<span id="35-event-summary"></span>


### 3.5 Summary of events

The relevant input processing functions in Laya.Script are:

```typescript
/**
     * Execute when mouse click
     */
    onMouseDown?(evt: Event): void;

    /**
     * Execute when the mouse is lifted
     */
    onMouseUp?(evt: Event): void;

    /**
     * Execute when the mouse moves on node
     */
    onMouseMove?(evt: Event): void;

    /**
     * Execute when mouse enters node
     */
    onMouseOver?(evt: Event): void;

    /**
     * Execute when mouse leaves node
     */
    onMouseOut?(evt: Event): void;

    /**
     * When the mouse holds on an object, do it when you drag it.
     */
    onMouseDrag?(evt: Event): void;

    /**
     * Mouse presses an object at a distance, and the mouse key is released and executed
     */
    onMouseDragEnd?(evt: Event): void;

    /**
     * Execute on mouse click
     */
    onMouseClick?(evt: Event): void;

    /**
     * Execute when mouse double-click
     */
    onMouseDoubleClick?(evt: Event): void;

    /**
     * Execute on click
     */
    onMouseRightClick?(evt: Event): void;

    /**
     * Execute on keyboard press
     */
    onKeyDown?(evt: Event): void;

    /**
     * Execute when keyboard produces a character
     */
    onKeyPress?(evt: Event): void;

    /**
     * Execute when the keyboard is lifted
     */
    onKeyUp?(evt: Event): void;
```

Compared to the old version, the following changes have been made:

1) onClick Change name to onMouseClick

2) onDoubleClick Change name to onMouseDoubleClick

3) Deleted onStageMouseDown, onStageMouseUp, onStageClick, onStageMouseMove

4) Deleted onMouseEnter, it repeated with onMouseOver.





<span id="4layaair30-组件系统修改"></span>

<span id="4-layaair30-component-system-modification"></span>


## 4.LayaAir3.0 component modification

4.1 The LayaAir2 Component system has three basic classes of component, Component, Script and Script 3D.

1.  LayaAir3.0 merges Script and Script3D, which means only Script is available. Script3D is still available, but it is only a Script alias. Script can mount a 2D object or a 3D object.

4.2 In LayaAir2, the distinction between Component and Script is that Compont writes logic mainly through inheritance, and Script is a more pure component mechanism.

1.  In LayaAir 3.0, Component has a full life cycle, i.e., onAwake, onStart, onEnable, onUpdate, onLateUpdate, onDisable, onDestroy, no longer using _onEnable, _onDisable, etc., delineating functions. _onEnable, _onDisable, etc., are still used internally

2.  Compares Compont, Script adds interactive behavior, i.e., onTriggerEnter, onCollisionEnter, onMouseClick, on KeyDown and other returns related to input output. Besides this, Script is not fundamentally different from Component. Develpper usually uses Script.

4.3 Whether the Update/LateUpdate method of Component or Script runs under IDE editing mode is determined by their runInEditor compliance. Developer is usually done by attaching decoration to Script@runInEditor. Default does not run.

With regard to the use of modifiers, refer to the following example:

```typescript
const { regClass, property } = Laya;
//@regClass() to be recognized as the Script class
@regClass()
export class Script extends Laya.Script {
    //If you have @property() on it, you will be identified as exposed in IDE, and if you need it, you will need to add @property().
    @property( { type : String } )
    public text: string = "";

    constructor() {
        super();
    }
}
```





<span id="5runtime的使用差异"></span>

<span id="5-differences-in-the-use-of-runtime"></span>


## 5. Differences in use of Runtime

The scene of 3.0 is not a concept at all with 2.0.

3.0 Runtime can only be set up on 2D root node scene2D or prefab root node, other sublevel node, no longer support Runtime, and if code requires, use Script script.

3.0 UI does not have var production, name merged with var, default only requires name, and if a runtume accesses through this.xx is required in the context of the scene succession category, then the declare Var behind the name is ticked to export the profile to the frame of the scene.

3.0 The scenario class is no longer integrated into a file, but rather generated into the same level directory of the Runtime class, which automatically produces the same file name, but with different base types. The background class is suffixed with the name xx.generated.ts

If developer does not want to see.generated.ts files, you can add the base type generated by the.generated.ts suffix to the configuration file in vscode.



<span id="62d动画"></span>

## 6, 2D animation

2D Animation no longer supports the ai format, using the state machine in combination with the animated file



