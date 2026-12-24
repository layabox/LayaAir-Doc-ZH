---
title: "Wayfinding system"
description: "LayaAir 2.x tutorial on Wayfinding system."
slug: "layaair-ts/3d/advance/pathfind"
---

##### *version :2.2.0bate4   Update:2019-9-11*

In LayaAir3D, a third party's Astar automatic search algorithm is used.[Deco Address](https://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Advance&name=AStarFindPath)）

In this example, we use topography elves x, the smallest point of z, as the original point, to be associated with the mask map. This is the point at the upper left corner of figure 1.

![](/zh/2.x/layaair-ts/3d-advance-pathfind-1-1a908746.png)(Figure 1)<br>

> Load complete, set the mask and

```typescript
private onLoadFinish():void{
    // ...for the front camera, the monkey elf-related operation ignored.
 	var heightMap = Laya.Loader.getRes("res/threeDimen/scene/TerrainScene/Assets/HeightMap.png");
    //Initialize MeshTerrainSprite3D
    this.terrainSprite = MeshTerrainSprite3D.createFromMeshAndHeightMap(meshSprite3D.meshFilter.sharedMesh as Mesh, heightMap, 6.574996471405029, 10.000000953674316);
    //Update of the terrain Sprite World Matrix (regional world matrix for viable)
    this.terrainSprite.transform.worldMatrix = meshSprite3D.transform.worldMatrix;
    //Read Wall Data
    this.aStarMap = Laya.Loader.getRes("res/threeDimen/scene/TerrainScene/Assets/AStarMap.png");
     //Generates asdar grid data by masking
     var aStarArr = this.createGridFromAStarMap(this.aStarMap);
     //Use asdar tissue data
     graph = new (window as any).Graph(aStarArr);
     opts = {};
     opts.closest = true;
     opts.heuristic = (window as any).astar.heuristics.diagonal;
     //......
 }
```

> Generate by mask map

```typescript
/**
* Astar grid is available through photo data calculations
*/
private createGridFromAStarMap(texture):void {
    var textureWidth = texture.width;
    var textureHeight = texture.height;
    //Read Picture Pixels
    var pixelsInfo = texture.getPixels();
    var aStarArr = [];
    var index = 0;
    //Pixels are black and impenetrable. White parts are accessible.
    for (var w = 0; w < textureWidth; w++) {
        var colaStarArr = aStarArr[w] = [];
        for (var h = 0; h < textureHeight; h++) {
            var r = pixelsInfo[index++];
            var g = pixelsInfo[index++];
            var b = pixelsInfo[index++];
            var a = pixelsInfo[index++];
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
Laya.stage.on(Laya.Event.MOUSE_UP, this, function() {
    this.index = 0;
    //Get every generation path
    this.getGridIndex(this.path[this.curPathIndex % this.pointCount].x, this.path[this.curPathIndex++ % this.pointCount].z, this.startPoint);
    this.getGridIndex(this.path[this.nextPathIndex % this.pointCount].x,this.path[this.nextPathIndex++ % this.pointCount].z, this.endPoint);
			
    //Start with endpoint data
    var start = this.graph.grid[this.startPoint.x][this.startPoint.z];
    var end = this.graph.grid[this.endPoint.x][this.endPoint.z];
    //Generate Path
    this._everyPath = (window as any).astar.search(this.graph, start, end, {
                  closest: this.opts.closest
                 });
    if (_everyPath && _everyPath.length > 0) {
         getRealPosition(start, this._everyPath);
    }
});
```
> Translating the corresponding grid index through 3D world x and converting it through the asar path to 3D world path

```typescript
/**
 * Get an in-number grid index
 */
private getGridIndex(x, z,out):void{
    var minX = this.terrainSprite.minX;
    var minZ = this.terrainSprite.minZ;
    var cellX = this.terrainSprite.width / this.aStarMap.width;
    var cellZ = this.terrainSprite.depth / this.aStarMap.height;
    var gridX = Math.floor((x - minX) / cellX);
    var gridZ = Math.floor((z - minZ) / cellZ);
    var boundWidth = this.aStarMap.width - 1;
    var boundHeight = this.aStarMap.height - 1;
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
private getRealPosition(start, path):void{
    this.resPathLength = path.length;
    var minX = this.terrainSprite.minX;
    var minZ = this.terrainSprite.minZ;
    var cellX = this.terrainSprite.width / this.aStarMap.width;
    var cellZ = this.terrainSprite.depth / this.aStarMap.height;
    var halfCellX = cellX / 2;
    var halfCellZ = cellZ / 2;
    
    resPath[0].x = start.x * cellX + halfCellX + minX;
    resPath[0].z = start.y * cellZ + halfCellZ + minZ;
    
   if(this.resPath.length < path.length ){//If the pre-prepared Vector 2 is not enough,
       var diff = path.length - resPath.length;
       for(var j = 0; j < diff; j++){
           var newPoint = new Laya.Vector2();
           this.resPath.push(newPoint);
       }
   }

    for (var i = 1; i < path.length; i++) {
        var gridPos = path[i];
        this.resPath[i].x = gridPos.x * cellX + halfCellX + minX;
        this.resPath[i].y = gridPos.y * cellZ + halfCellZ + minZ;
    }
}
```

The more detailed the path generated by the finer screen map, the more calculations are needed and the developers can choose according to their individual needs.


![](/zh/2.x/layaair-ts/3d-advance-pathfind-1-b770b253.gif)<br>(Figure 1)
