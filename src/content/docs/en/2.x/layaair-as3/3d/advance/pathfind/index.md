---
title: "Wayfinding system"
description: "LayaAir 2.x tutorial on Wayfinding system."
slug: "layaair-as3/3d/advance/pathfind"
draft: true
---

##### *version :2.2.0bate4   Update:2019-9-11*

In LayaAir3D, a third party's Astar automatic search algorithm is used.[Deco Address](https://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Advance&name=AStarFindPath)）

In this example, we use topography elves x, the smallest point of z, as the original point, to be associated with the mask map. This is the point at the upper left corner of figure 1.

![](/zh/2.x/layaair-ts/3d-advance-pathfind-1-1a908746.png)(Figure 1)<br>

> Load complete, set the mask and

```typescript
 private function onLoadFinish():void {
     .......//The front camera, the monkey elf-related operation is missing.
 	var heightMap:Texture2D = Loader.getRes("res/threeDimen/scene/TerrainScene/Assets/HeightMap.png") as Texture2D;
    //Initialize MeshTerrainSprite3D
    terrainSprite = MeshTerrainSprite3D.createFromMeshAndHeightMap(meshSprite3D.meshFilter.sharedMesh as Mesh, heightMap, 6.574996471405029, 10.000000953674316);
    //Update of the terrain Sprite World Matrix (regional world matrix for viable)
    terrainSprite.transform.worldMatrix = meshSprite3D.transform.worldMatrix;
    //Read Wall Data
    aStarMap = Loader.getRes("res/threeDimen/scene/TerrainScene/Assets/AStarMap.png");
     //Generates asdar grid data by masking
     var aStarArr:Array = createGridFromAStarMap(aStarMap);
     //Use asdar tissue data
     graph = new Browser.window.Graph(aStarArr);
     opts = {};
     opts.closest = true;
     opts.heuristic = Browser.window.astar.heuristics.diagonal;
     ......
 }
```

> Generate by mask map

```typescript
/**
* Astar grid is available through photo data calculations
*/
private function createGridFromAStarMap(texture:Texture):Array {
    var textureWidth:int = texture.width;
    var textureHeight:int = texture.height;
    //Read Picture Pixels
    var pixelsInfo:Uint8Array = texture.getPixels();
    var aStarArr:Array = new Array();
    var index:int = 0;
    //Pixels are black and impenetrable. White parts are accessible.
    for (var w:int = 0; w < textureWidth; w++) {
        var colaStarArr:Array = new Array();
        aStarArr[w] = colaStarArr;
        for (var h = 0; h < textureHeight; h++) {
            var r:int = pixelsInfo[index++];
            var g:int = pixelsInfo[index++];
            var b:int = pixelsInfo[index++];
            var a:int = pixelsInfo[index++];
            if (r == 255 && g == 255 && b == 255 && a == 255)
                colaStarArr[h] = 1;
            else {
                colaStarArr[h] = 0;
            }
        }
    }
	return aStarArr;
}
```


> Listen to mouse events and translate path data from the corresponding 3D world through A-star path data

```typescript
//Listen to the mouse lift
Laya.stage.on(Event.MOUSE_UP, this, function():void {
    index = 0;
    //Get every generation path
    getGridIndex(path[curPathIndex % pointCount].x, path[curPathIndex++ % pointCount].z, startPoint);
    getGridIndex(path[nextPathIndex % pointCount].x,path[nextPathIndex++ % pointCount].z, endPoint);
			
    //Start with endpoint data
    var start:Object = graph.grid[startPoint.x][startPoint.z];
    var end:Object = graph.grid[endPoint.x][endPoint.z];
    //Generate Path
    _everyPath = Browser.window.astar.search(graph, start, end, {
                  closest: opts.closest
                 });
    if (_everyPath && _everyPath.length > 0) {
         getRealPosition(start, _everyPath);
    }
});
```
> Translating the corresponding grid index through 3D world x and converting it through the asar path to 3D world path

```typescript
/**
 * Get an in-number grid index
 */
private function getGridIndex(x:int, z:int,out:Vector2):void{
    var minX:int = terrainSprite.minX;
    var minZ:int = terrainSprite.minZ;
    var cellX:Number = terrainSprite.width / aStarMap.width;
    var cellZ:Number = terrainSprite.depth / aStarMap.height;
    var gridX:int = Math.floor((x - minX) / cellX);
    var gridZ:int = Math.floor((z - minZ) / cellZ);
    var boundWidth:int = aStarMap.width - 1;
    var boundHeight:int = aStarMap.height - 1;
    (gridX > boundWidth) && (gridX = boundWidth);
    (gridZ > boundHeight) && (gridZ = boundHeight);
    (gridX < 0) && (gridX = 0);
    (gridZ < 0) && (gridZ = 0);
   	out.x = gridX;
	out.y = gridZ;
}

/**
 * Get the real coordinates under the world's coordinates.
 */
private function getRealPosition(start, path):void{
    var resPath:Array = new Array();
    var minX:Number = terrainSprite.minX;
    var minZ:Number = terrainSprite.minZ;
    var cellX:Number = terrainSprite.width / aStarMap.width;
    var cellZ:Number = terrainSprite.depth / aStarMap.height;
    var halfCellX:Number = cellX / 2;
    var halfCellZ:Number = cellZ / 2;
    
    resPath[0].x = start.x * cellX + halfCellX + minX;
    resPath[0].z = start.y * cellZ + halfCellZ + minZ;
    
   if(resPath.length < path.length ){//If the pre-prepared Vector 2 is not enough,
       var diff:int = path.length - resPath.length;
       for(var j:int = 0; j < diff; j++){
           var newPoint:Vector2 = new Vector2();
           this.resPath.push(newPoint);
       }
   }

    for (var i:int = 1; i < path.length; i++) {
        var gridPos = path[i];
        resPath[i].x = gridPos.x * cellX + halfCellX + minX;
        resPath[i].y = gridPos.y * cellZ + halfCellZ + minZ;
    }
}
```

The more detailed the path generated by the finer screen map, the more calculations are needed and the developers can choose according to their individual needs.


![](/zh/2.x/layaair-ts/3d-advance-pathfind-1-b770b253.gif)<br>(Figure 1)
