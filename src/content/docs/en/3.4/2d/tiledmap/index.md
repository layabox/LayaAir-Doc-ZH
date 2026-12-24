---
title: "Use TiledMap map"
description: "Tiled Map Editor is a free map editor that can be used to edit 2D game maps. The LayaAir engine supports parsing maps exported by Tiled Map. This article will introduce how to use maps exported by Tiled Map Editor in LayaAir engine development."
slug: "2d/tiledmap"
---

<span id="一概述"></span>

## 1. Overview

Tiled Map Editor is a free map editor that can be used to edit 2D game maps. The LayaAir engine supports parsing maps exported by Tiled Map. This article will introduce how to use maps exported by Tiled Map Editor in LayaAir engine development.

*Note: This is only for developers familiar with and using the Tiled Map map tool. In this text, you can describe how the map produced by Tiled Map Editor is used in the Layair engine project. For the Tiled Map Editor tool, find your own third-party tutorial document.*



<span id="二导出引擎支持的tiled-map地图"></span>

## 2. Export the Tiled Map supported by the engine

<span id="21-tiled-map-editor下载安装"></span>

### 2.1 Download and install Tiled Map Editor

Open the official home page (http://www.mapeditor.org/）后，直接点击`DownLoad at itch.io `button into download link https://thorbjorn.itch.io/tiled）。

<img src="/zh/3.0/2d/tiledmap-2-1.png" alt="image-20221222102655189" style="zoom:40%;" /> 

(Figure 2-1) 

If the official website is revised, you can also find the download link directly from the download page http://www.mapeditor.org/download.html.

The corresponding system version link is found, and the installation is simply downloaded (*The version used in this document is Tiled 1.9.2*).

**Tips**：

*Opens the download and ejects the fee page that sponsors the software. If you do not want to pay, you can just click on me to the downloads and take you into a free download link.*



<span id="22-导出引擎支持的tiled-map地图格式"></span>

### 2.2 Tiled Map format supported by the export engine

The specific usage of the Tiled Map tool will not be discussed in this article. You can search for relevant tutorial documents on Baidu or Google. What has a lot to do with the engine is the format. Developers need to pay special attention. Generally, problems arise because they did not pay attention here.

<span id="221-创建地图时对图块层格式的要求"></span>

#### 2.2.1 Requirements for tile layer format when creating a map

Click to create a new map. After setting the initial parameters such as map size and block size, click Save As to save it in the location you specified to complete the creation.

However, the pattern of the layer requires particular attention, as**The LayaAir engine does not support the Tiled Map as a layer format for Base64.**So when creating the new map,**Yes.**Yes.`CSV格式` as shown in figure 2-2.

<img src="/zh/3.0/2d/tiledmap-2-2.png" alt="image-20221222103428230" style="zoom: 50%;" /> 

(Figures 2-2)

If you made the wrong choice when creating, you can also change the tile layer format to CSV or XML in the properties panel, as shown in Figure 2-3. Base64-related formats are not supported.

<img src="/zh/3.0/2d/tiledmap-2-3.png" alt="image-20221222103707000" style="zoom:60%;" /> 

(Figures 2-3)



<span id="222-导出为json格式"></span>

#### 2.2.2 Export to json format

In this example, we directly open the illustrative map of Tiled Map orthogonal- outside.tmx (*Under the examples directory for the Tiled Map map*), as shown in figure 2-4.

<img src="/zh/3.0/2d/tiledmap-2-4.png" alt="image-20221222104447474" style="zoom:50%;" /> 

(Figures 2-4)

When exporting, we need to choose the json format.

In the file menu of the Tiled tool, click save as, save the completed Tiled map to the json file type, this example is named `orthogonal.json` (file name developer as you like, with subsequent consistency) and click save to **In Project Directory** (this example is the project root directory \assets\resources\TiledMap), as shown in figures 2-5.

<img src="/zh/3.0/2d/tiledmap-2-5.png" alt="image-20221222104657547" style="zoom:50%;" /> 

(Figures 2-5)



<span id="223-修改图集路径和复制tiled资源"></span>

#### 2.2.3 Modify the album path and copy Tiled resources

Just saving it as a json file is not enough, we also need to change the absolute path of the image to a relative path.

Through IDE, we open the newly saved `orthogonal.json` and search for keywords `image` and we find the default atlas path in the Tiled installation directory. As shown in Figure 2-6.

<img src="/zh/3.0/2d/tiledmap-2-6.png" alt="image-20221222110030369" style="zoom:50%;" /> 

(Figures 2-6)

The path must not be in the Tiled installation directory.

So we need to copy this image to the project directory, and save it with the previous one.`orthogonal.json` By the same level,

As shown in Figure 2-7.

<img src="/zh/3.0/2d/tiledmap-2-7.png" alt="image-20221222111025554" style="zoom:60%;" /> 

(Figures 2-7)

At the same time, we need to modify the format of the image file in the IDE to support transparent channels.

<img src="/zh/3.0/2d/tiledmap-2-8.png" alt="image-20221222113237225" style="zoom:50%;" /> 

(Figures 2-8)

Then change the alas path in `orthogonal.json` to relative path, as shown in Figure 2-9

<img src="/zh/3.0/2d/tiledmap-2-9.png" alt="image-20221222113834115" style="zoom:50%;" /> 

(Figures 2-9)

The preparation phase is over and the coding phase begins...



<span id="三layaair引擎使用tiled-map-地图"></span>

## 3. LayaAir engine uses Tiled Map map

<span id="31-ide勾选layatiledmap组件"></span>

### 3.1 IDE selects laya.tiledmap component

<img src="/zh/3.0/2d/tiledmap-3-1.png" alt="image-20221222112120899" style="zoom:50%;" /> 

(Figure 3-1)

As shown in Figure 3-1, the engine class library only supports tiledmap after checking the laya.tiledmap component.



<span id="32-创建tiledmap地图"></span>

### 3.2 Create TiledMap map 

<span id="321-createmap-api-说明"></span>

#### 3.2.1 createMap API Description

In the lata. TiledMap class `createMap` The method can create `TiledMap` Maps. The basic parameters are described in figure 3-2.

 <img src="/zh/3.0/2d/tiledmap-3-2.png" style="zoom: 50%;" />

(Figures 3-2)



<span id="322-创建地图示例"></span>

#### 3.2.2 Create map example

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {

    private tMap:Laya.TiledMap;

    onEnable() {

		//Create Map Object
		this.tMap = new Laya.TiledMap();
        //Create Rectangle instance, view the port area
        var viewRect:Laya.Rectangle = new Laya.Rectangle(0, 0, Laya.stage.designWidth, Laya.stage.designHeight);
        //Create TiledMap Map
        this.tMap.createMap("resources/TiledMap/orthogonal.json", viewRect, new Laya.Handler(this, this.completeHandler));
    }

    //Add Map to Scene2D
	private onLoaded(): void {
		this.tMap.mapSprite().removeSelf();
		this.owner.addChild(this.tMap.mapSprite());
	}

	//Map loaded backbacks
	private completeHandler(e: any = null): void {
		this.onLoaded();
	}
}
```

Compile and run the code, and the effect is as shown in Figure 3-3, indicating that the map has been created successfully.

![image-20221222115834524](/zh/3.0/2d/tiledmap-3-3.png)

(Figures 3-3)



<span id="33-控制地图"></span>

### 3.3 Control map

To control the map, you must first load the json of the map, and then control it in the callback method. Below we will learn how to use it with examples.

<span id="331-地图的缩放"></span>

#### 3.3.1 Map zoom

`laya.map.TiledMap` Category `scale` Property controls the scale of the map. We follow the previous example, in `createMap` method, add echoes and then use `scale` Profile to scale.

The sample code is as follows:

```typescript
private onLoaded():void
{
	this.tMap.mapSprite().removeSelf();
	this.owner.addChild(this.tMap.mapSprite());
	//Zoom in twice the original map.
	this.tMap.scale = 2;
}
```

The running effect is shown in Figure 3-4.

<img src="/zh/3.0/2d/tiledmap-3-4.png" style="zoom: 33%;" /> 

(Figures 3-4)



<span id="332-设置地图缩放的中心点"></span>

#### 3.3.2 Set the center point of map zoom

Obviously, the effect in Figure 3-4 is not what we want. After zooming in. Some parts are not shown. This is caused by the default zoom center point being in the center area of ​​the viewport.

<span id="视口区域与默认的缩放中心点位置"></span>

##### Viewport area and default zoom center point position

The view area is set in the second parameter of the method of creating the map (`createMap`),

```typescript
//Create Map Object
this.tMap = new Laya.TiledMap();
//Create Rectangle instance, view the port area
var viewRect:Laya.Rectangle = new Laya.Rectangle(0, 0, Laya.stage.designWidth, Laya.stage.designHeight);
//Create TiledMap Map
this.tMap.createMap("resources/TiledMap/orthogonal.json", viewRect, new Laya.Handler(this, this.completeHandler));
```

By looking at the code, we find that the view mouth is set to (`Laya.stage.designWidth, Laya.stage.designHeight`). The method of controlling the scale `setViewPortPivotByScale` default value is 0.5. The centre position is as shown in Figure 3-5.

![Figure 9-1](/zh/3.0/2d/tiledmap-3-5.png) 

(Figures 3-5)

When the map is doubled (`this.tMap.scale = 2;`), it is expanded to produce the effect of figures 3-6, as it is scale, which is performed at the centre of the x-y axis in the visual area.

![Figure 9-2](/zh/3.0/2d/tiledmap-3-6.png) 

(Figures 3-6)

Next, we will further understand the center point of the scale attribute through the animation 3-7, which shows the scaling effect from 0.1 to 2 times the original image ratio.

![Figure 9-3](/zh/3.0/2d/tiledmap-3-7.webp) 

(Animation 3-7)



<span id="用setviewportpivotbyscale方法设置缩放中心点"></span>

##### Set up scale centre using `setViewPortPivotByScale` method

The default scale central point effect is described earlier. How do you set and change scale central point? The `setViewPortPivotByScale()` method in the `laya.map.TiledMap` category can set the centre of the view. The API base description is shown in Figure 3-8.

<img src="/zh/3.0/2d/tiledmap-3-8.png" alt="image-20221222121322690" style="zoom:50%;" /> 

(Figures 3-8)

`setViewPortPivotByScale()` First parameter of the method `scaleX` is the scale of the scale coordinates in the direction of the X axis,`scaleY` is the scale of the scale coordinates in the direction of the Y axis.

For example:

```
this.tMap.setViewPortPivotByScale(0.1,0.5);
```

**Code description**：

Let's assume the mouth size is 1136*640.

- `scaleX` Value `0.1` for x-axis scale central point coordinates 113.6 (1136*0.1)
- `scaleY` Value `0.5` indicates that the coordinates of the y-axis scale central point are 320 (640*0.5)

When the code is running, the x-axis 113.6 and the y-axis 320 are used as the center point coordinates of the viewport for scaling.



<span id="将缩放中心点设置为视口的左上角"></span>

##### Set the zoom center point to the upper left corner of the viewport

The upper left corner of the visual port is set when the scale central point of `setViewPortPivotByScale` is set as `0,0`. Follow the previous example and code as follows:

```typescript
//Add Map to Scene2D
private onLoaded(): void {
    this.tMap.mapSprite().removeSelf();
    this.owner.addChild(this.tMap.mapSprite());
    //Sets the top left corner of the view point for the scale centre
    this.tMap.setViewPortPivotByScale(0,0);
    //Zoom in twice the original map.
    this.tMap.scale = 2;
}
```

Set the zoom center point to the upper left corner of the viewport, and then zoom in 2 times, the effect is as shown in Figure 3-9.

<img src="/zh/3.0/2d/tiledmap-3-9.png" alt="image-20221222121558879" style="zoom: 33%;" /> 

(Figures 3-9)



<span id="34-拖动地图"></span>

### 3.4 Drag the map

When the map is enlarged, it cannot be fully displayed. At this time, you need to drag the map to view all.

In addition to the methods described in the preceding paragraphs, the map of Drag needs to be used in the methodology `moveViewPort()` (mobile vision) and the method `changeViewPort()` (resize view).The base notes for these two APIs are shown in figures 3-10 and 3-11.

<img src="/zh/3.0/2d/tiledmap-3-10.png" alt="image-20221222121903934" style="zoom: 50%;" /> 

(Figures 3-10)

<img src="/zh/3.0/2d/tiledmap-3-11.png" alt="image-20221222121947758" style="zoom:50%;" /> 

(Figures 3-11)

Check the code directly below to understand the use of these two methods.

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {

    private tMap:Laya.TiledMap;
    private MapX:number = 0;
    private MapY:number = 0;
    private mLastMouseX:number;
    private mLastMouseY:number;

    onEnable() {

		//Create Map Object
		this.tMap = new Laya.TiledMap();
        //Create Rectangle instance, view the port area
        var viewRect:Laya.Rectangle = new Laya.Rectangle(0, 0, Laya.stage.designWidth, Laya.stage.designHeight);
        //Create TiledMap Map
        this.tMap.createMap("resources/TiledMap/orthogonal.json", viewRect, new Laya.Handler(this, this.completeHandler));
    }

    //Add Map to Scene2D
	private onLoaded(): void {
		this.tMap.mapSprite().removeSelf();
		this.owner.addChild(this.tMap.mapSprite());
        //Sets the top left corner of the view point for the scale centre
        this.tMap.setViewPortPivotByScale(0,0);
        //Zoom the original map in three times.
	    this.tMap.scale = 3;

        Laya.stage.on(Laya.Event.RESIZE,this,this.resize);
        Laya.stage.on(Laya.Event.MOUSE_DOWN, this, this.mouseDown);
        Laya.stage.on(Laya.Event.MOUSE_UP, this, this.mouseUp);
        this.resize();
	}

	//Map loaded backbacks
	private completeHandler(e: any = null): void {
		this.onLoaded();
	}

    /**
     * Move Map View
     */
    private mouseMove():void{
        var moveX:number = this.MapX - (Laya.stage.mouseX - this.mLastMouseX);
        var moveY:number = this.MapY - (Laya.stage.mouseY - this.mLastMouseY)
        //Move Map View
        this.tMap.moveViewPort(moveX, moveY);
    }
    private mouseUp():void
    {
        this.MapX = this.MapX - (Laya.stage.mouseX - this.mLastMouseX);
        this.MapY = this.MapY - (Laya.stage.mouseY - this.mLastMouseY);
        Laya.stage.off(Laya.Event.MOUSE_MOVE, this, this.mouseMove);
    }
    private mouseDown():void
    {
        this.mLastMouseX = Laya.stage.mouseX;
        this.mLastMouseY = Laya.stage.mouseY;
        Laya.stage.on(Laya.Event.MOUSE_MOVE, this, this.mouseMove);
    } 

    /**
     *  Resize View
     *  Reset Map View Area
     */    
    private resize():void
    {
        //Resize View
        this.tMap.changeViewPort(this.MapX, this.MapY, Laya.stage.designWidth, Laya.stage.designHeight);
    }
}
```



The code running effect is shown in Figure 3-12.

<img src="/zh/3.0/2d/tiledmap-3-12.webp" style="zoom: 33%;" /> 

(Animation 3-12)



<span id="四tiled-map-使用优化"></span>

## 4. Tiled Map usage optimization

<span id="41-销毁地图"></span>

### 4.1 Destroy the map

When the Tiled Map is no longer used, it needs to be destroyed using the destroy() method to recycle the occupied memory.

For example:

```
this.tMap.destroy();
```



<span id="42-缓存相关"></span>

### 4.2 Cache related

<span id="421-开启和关闭自动缓存"></span>

#### 4.2.1 Turn on and off automatic caching

When the LayaAir engine is used `TiledMap`, the default automatically caches unanimated plots and the default type of cache is nooral.

```typescript
//Automatically cache land without animations
this.tMap.autoCache = true;
//Type of auto-cached, recommend use of normal when maps are larger
this.tMap.autoCacheType = "normal";
//Remove the gap caused by scale, that is to go to the dark side
this.tMap.antiCrack = true;
```

The above code attributes are the default values ​​of the engine. In most cases, you can keep the default values ​​without additional settings.

So why introduce it again?

Because sometimes the cached Tiled map has a black edge (boiling). Although there is `antiCrack` compliance, it can eliminate the vast majority of the black edges caused by the normal cache. If the occasional black edge problem remains unresolved, the black edge problem can be solved by closing the automatic cache.



<span id="422-设置缓存区块大小"></span>

#### 4.2.2 Set cache block size

<span id="缓存区块的设置推荐"></span>

##### Recommended settings for cache blocks

`TiledMap` The map is made up of a single block. If the cache is kept in its original size, it will have an impact on performance when there are many small blocks. It is therefore recommended that the cache block settings be opened and set around 512 pixels to the size of the cache, which must be maintained in integer times the original small block.

For example, in the example of this paper, single-chart blocks are of `16*16` size, so that the cache blocks can be set at 16 32 times the size of the 16, i.e. `512*512`.

If the picture is...`15*15`, the Cacheable Block can be set as `510*510` (34 times) and so on, set it around 512, as far as possible, to the extent that the original block is multiple. `512*512`。

<span id="缓存区块的具体设置方法"></span>

##### Specific setting method of cache block

Sets the cache blocks to be set when `createMap` (maps are created). Set the fifth parameter `gridSize`, for example:

```typescript
//Create Rectangle instance for the second parameter, with a view area
var viewRect:Laya.Rectangle = new Laya.Rectangle(0, 0, Laya.Browser.width, Laya.Browser.height);
//Creates an example of a Point object of 512*512 size for the fifth parameter
var gridSize:Laya.Point = new Laya.Point(512, 512);
//Create TiledMap Map
this.tMap.createMap("res/TiledMap/orthogonal.json",viewRect, Laya.Handler.create(this,this.onMapLoaded), null, gridSize);
```



<span id="43-合并图层"></span>

### 4.3 Merge layers

<span id="431-开启合并图层"></span>

#### 4.3.1 Turn on merged layers

When there are multiple layers in `TiledMap`, the power`enableMergeLayer` that opens the merged layer allows the layer to be combined and it improves performance.

The way to turn it on is:

```typescript
//Enable Layer Merge
this.tMap.enableMergeLayer = true;
```

**Tips**:

It should be noted that if you need to operate on the layers before merging, you cannot merge them directly. Because after merging, the layers before merging cannot be operated.



<span id="432-图层合并分组"></span>

#### 4.3.2 Layer merging and grouping

If the layer is not grouped in `TiledMap`, the layer is merged and all layers are combined. Therefore, multiple layers are required and are operated separately. The layer can be grouped in `TiledMap`.

<span id="tiledmap图层分组方式"></span>

<span id="tiledmap-layer-grouping-method"></span>


##### `TiledMap` Layer grouping

Opens the `TiledMap` map editor, selects the layer to be grouped, adds a `string` type of map to the custom column of the layer, called `layer`. The operation is shown in Figure 4-1.

![Figure 14-1](/zh/3.0/2d/tiledmap-4-1.png) 

(Figure 4-1)

Click OK. After the addition is completed, all layers with custom attribute layers added will be added. Set the group name.

For example, we set the group name of block 2 and block 3 as layaAir Then it's called layaAir Layers on. `enableMergeLayer` , then merges to the same layer. The operation is shown in figure 4-2.

![Figure 14-2](/zh/3.0/2d/tiledmap-4-2.png) 

(Figures 4-2)

When merging layers is turned on, the layer attribute can be added to the layer attributes. At runtime, adjacent layers with the same layer attributes will be merged to improve performance.



<span id="44-移除被覆盖的格子"></span>

### 4.4 Remove covered grids

If the underlying grid is occluded, and the occluded plot is not transparent, then the occluded part is directly removed without being rendered, which can improve performance.

The method to enable removal of overwriting is:

```
//Remove part covered by opaque plots
this.tMap.removeCoveredTile = true;
```

**Tips**：

If it is opened, it is impossible to operate the removed part. Therefore, you must confirm before turning on this function and no longer operate on the removed part.

<span id="removecoveredtile-开启的前提"></span>

##### `removeCoveredTile` Preconditions for opening

If there is no graphic set in Tiled Map `type` Property, so even if it's turned on, `removeCoveredTile` , and it's not working. So, before it starts, it needs to be. `TiledMap` in the editor, add a custom type to the figure and set it to 1.

<span id="tiled-map中设置图块type的操作方式"></span>

##### How to set the tile type in Tiled Map

In the tile panel, click tile editing to open the tile terrain editing panel. The operation is shown in Figure 4-3.

![Figure 15-1](/zh/3.0/2d/tiledmap-4-3.png) 

(Figures 4-3)

Select the topography in the map edit panel, click on the custom column `+` icon, add `int` Type `type` perfect. Then click OK and complete the addition. The operation is shown in Figure 4-4.

![Figure 15-2](/zh/3.0/2d/tiledmap-4-4.png) 

(Figures 4-4)

After completing the addition, set the value `type` compliance to 1. The operation is shown in figure 4-5.

![Figure 15-3](/zh/3.0/2d/tiledmap-4-5.png) 

(Figures 4-5)

As long as a custom type is set to a topography of 1, it will be removed when the `removeCoveredTile` is opened.