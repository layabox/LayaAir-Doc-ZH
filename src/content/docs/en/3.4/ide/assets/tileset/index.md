---
title: "Tile Map"
description: "Tile maps (Tilemap) are composed of tiles and can be used to create the map layout of a game. Using tile maps to create game scenes is much more efficient than adding 2D nodes one by one in the scene, and larger maps can be created. Tile maps can also add more powerful functions such as collision, occlusion, and lighting."
slug: "ide/assets/tileset"
---

<span id="一前言"></span>

## 1. Preface

Tile maps (Tilemap) are composed of tiles and can be used to create the map layout of a game. Using tile maps to create game scenes is much more efficient than adding 2D nodes one by one in the scene, and larger maps can be created. Tile maps can also add more powerful functions such as collision, occlusion, and lighting.

Before we use the tile map, we first have to create a `TileSet`. `TileSet` is a collection of tiles that can include several tiles and their associated data.

In this section, we use the following tile sheet as an example:

<img src="/zh/3.3/ide/assets-tileset-1-1.png" alt="1-1" style="zoom:200%;" />

This picture is from [Pixel Line Platformer · Kenney](https://kenney.nl/assets/pixel-line-platformer). 



<span id="二使用tileset"></span>

## 2. Using TileSet

<span id="21-创建tileset"></span>

### 2.1 Creating TileSet

Create a TileSet in the project resource panel:

![2-1-1](/zh/3.3/ide/assets-tileset-2-1-1.png)

After creation, open the tile set panel in the panel bar:

![2-1-2](/zh/3.3/ide/assets-tileset-2-1-2.png)

We can set various properties of the TileSet in the tile set panel:

![2-1-3](/zh/3.3/ide/assets-tileset-2-1-3.png)

All the properties in the TileSet are related to tiles. Therefore, let's first learn how to create a tile set.

<span id="22-添加瓦片集"></span>

### 2.2 Adding Tile Sets

First, we need to prepare an atlas. Here we use the example image in the first section and drag this tilesheet to the tile area in the tile set panel, as shown in the figure:

![2-2-1](/zh/3.3/ide/assets-tileset-2-2-1.webp)

After adding the atlas, the tile set divided by attributes appears in the panel. We still need to create it as tiles to use it normally. Select the part to be created, right-click - Create Tile:

![2-2-2](/zh/3.3/ide/assets-tileset-2-2-2.webp)

Here let's understand the attributes related to creating tiles:

![2-2-3](/zh/3.3/ide/assets-tileset-2-2-3.png)

**`ID`**: One TileSet can create several tiles, which are indexed to each tiles.

**`Atlas`**: This tile collection uses atlas.

**`Texture Region Size`**: The size of the texture area, which means the size of each tile on the atlas.

**`Margin`**: Margins, atlas edges should not be selected as tiles to remove useless areas on the atlas edge.

**`Separation`**: Spacing, distance between each tile on atlas, used to remove useless areas such as assistive lines between tiles.



<span id="23-tileset的属性"></span>

### 2.3 Attributes of TileSet

The attributes of TileSet will act on each tile:

![2-3-1](/zh/3.3/ide/assets-tileset-2-1-3.png)

**`Tile Shape`**: tile shape. This profile determines the shape of tiles in the scene and the way the system divides atlas. The default tile shape is `TILE_SHAPE_SQUARE`, choose another version based on tile shape:`TILE_SHAPE_ISOMETRIC`，`TILE_SHAPE_HALF_OFFSET_SQUARE` and `TILE_SHAPE_HEXAGON`。

In the following graph, we set this program to `TILE_SHAPE_HEXAGON` and see the effect of this program:

![2-3-2](/zh/3.3/ide/assets-tileset-2-3-2.png)

![2-3-3](/zh/3.3/ide/assets-tileset-2-3-3.png)

**`Tile Size`**: The size of each tile in the scene, generally consistent with `Texture Region Size`.

**`Custom Layers`**: Custom layer, custom layer may be added by adding custom layer to tiles.

First, create `Custom Layers` and set the name and the type of production in the TeleSet:

![2-3-4](/zh/3.3/ide/assets-tileset-2-3-4.webp)

Then select a tile in the tile set panel and click to select. At the bottom of the panel, you can see the attributes we set. The attributes of each tile are independent, and developers can set the attribute values by themselves:

![2-3-5](/zh/3.3/ide/assets-tileset-2-3-5.webp)



**`Physics Layers`**: The physical layer. The property value of the tiles is as follows:

![2-3-6](/zh/3.3/ide/assets-tileset-2-3-6.png)

`Friction`: friction coefficient. `Restitution`: recovery factor. `Density`: density. `Group`: collision group. `Category`: Collision category. `Mask`: Collision mask.

After adding the physical layer, developers can add collision shapes to the tiles: Select a tile in the tile set panel, click to select, and at the bottom of the panel, you can add collision shapes to the tiles:

![2-3-7](/zh/3.3/ide/assets-tileset-2-3-7.webp)

If the physical effect is to be effective, the Physics Enable progress in Tile Map Layer component will also need to be opened

At this time, we set tiles in the scene and can see the physical effect:

![2-3-8](/zh/3.3/ide/assets-tileset-2-3-8.webp)



**`Light Info Layers`**: Light cover. The tiles map allows interaction with 2D lightcomponent.

Creates a `Light Info Layers` in TeleSet 's Inspecator and sets it with a name:

![2-3-9](/zh/3.3/ide/assets-tileset-2-3-9.webp)

Select a tile in the tile set panel, click to select, and at the bottom of the panel, you can add shapes to the tiles:

![2-3-10](/zh/3.3/ide/assets-tileset-2-3-10.webp)

If you want this program to be effective, you need to enable `Light Occluder Enable` production in Tile Map Layer.

Next, this tile will be added to the scene, and the section related to lighting will be referred to in the document [2D Lighting and Meshes](/ide/component/2d/baselight2d/), with the effect as follows:

![2-3-11](/zh/3.3/ide/assets-tileset-2-3-11.png)

You can see the shadow generated by the light.



<span id="24-瓦片属性"></span>

### 2.4 Tile Attributes

In this section, let's learn about the attributes of tiles. Select a tile in the tile set panel, and in the selection interface, you can see the attributes of this tile:

![2-4-1](/zh/3.3/ide/assets-tileset-2-4-1.png)

**`Size By Atlas`**: Set up a tile that will consist of several pieces of atlas.

Here we choose a tile, set the tile 's `Size By Atlas` profile to 2，3,

![2-4-2](/zh/3.3/ide/assets-tileset-2-4-2.webp)

As can be seen, an area of atlas 2 to 3 formed a tile, which was placed on the scene:

![2-4-3](/zh/3.3/ide/assets-tileset-2-4-3.webp)



Let's explain the usage of Animation in the tile map below:

To use Animation, first, we create a tile set, but do not create tiles, as shown in the figure:

![2-4-4](/zh/3.3/ide/assets-tileset-2-4-4.webp)

Next, we select a tile and create it. The animation information will be saved on this tile. Here we selected the picture in the first column of the fifth row:

![2-4-5](/zh/3.3/ide/assets-tileset-2-4-5.webp)

Select this tile and add frames for it. Here we added five frames. The tile map will automatically select five tiles to the right of this tile as animation frames starting from this tile. The parameter of the frame attribute is the duration of this frame:

![2-4-6](/zh/3.3/ide/assets-tileset-2-4-6.webp)

Add this tile to the scene and you can observe the effect:

![2-4-7](/zh/3.3/ide/assets-tileset-2-4-7.webp)

Next, let's introduce the rest of Animation.

**`Columns`**: Animated frames are selected from each line, and when the value is zero, the animated frames are selected from the same line. Otherwise, they are automatically turned.

**`Seperation`**: Number of frames to be jumped from the chosen tiles in the direction of X, Y.

<!--**`Speed`**：-->

**`Mode`**: Determines the animation mode of play.

`DEFAULT`: from the first frame;

`Random_Start_Times`: Start with random frames.



I'll introduce you to the program in Tile Data.

<!--**`ProBability`**：-->

**`Color Modulate`**: Control of tiles colour.

<!--**`Rotate Count`**：-->

**`Texture_origin`**: The centre position of the tiles. When the tiles are added to the scene, the centre of the tiles will remain at the centre of the tiles, but the position of the tiles can be changed.

![2-4-8](/zh/3.3/ide/assets-tileset-2-4-8.png)

![2-4-9](/zh/3.3/ide/assets-tileset-2-4-9.png)

As you can see, the position of the texture has shifted.

**`Material`**: The tile's matrinal.

**`Index`**: Index of tiles.

<!--**`Sort_Origin`**：-->

<!--**`Terrain_set`**：-->



<span id="25-创建备选瓦片"></span>

<span id="25-creating-alternate-tiles"></span>


### 2.5 Create alternative tiles

For an already created tile, developer can create an alternative tile:

![2-5-1](/zh/3.3/ide/assets-tileset-2-5-1.webp)

The alternate tile has three unique attributes:

![2-5-2](/zh/3.3/ide/assets-tileset-2-5-2.png)

**`Flip_h`**: Flip horizontally.

**`Flip_v`**: Flipped vertically.

**`Transpose`**: Flip mirrors along the diagonal.



<span id="三瓦片地图资源的应用"></span>

## 3. Application of Tile Map Resources

Specific application of tile map resources, please jump to document [The tile of tiles.](/ide/component/2d/tilemaplayer/) component



















