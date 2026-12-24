---
title: "Resource Release of LayaAir3D"
description: "LayaAir 2.x tutorial on Resource Release of LayaAir3D."
slug: "layaair-ts/3d/beginners/assetsdispose"
draft: true
---

##### Modified: 2019-4-24, version: 2.0.1

## Why release resources

In the development of LayaAir3D games, resource release is very important. 3D resources include model, texture, material, animation, etc. In order to achieve good picture effect, the file will be much larger than 2D. And basically all resources of 3D engine will be put into GPU for computing and rendering, so it occupies a lot of memory. When the game level is constantly loaded, the game continues to deepen, and more and more resources are put into the display memory. If the resources are not released, the game will eventually collapse.

Unlike memory, there is a garbage collection mechanism in memory, but unlike display memory, it must be released manually, so the resource release of display memory must be taken seriously.

Observe the display size in the statistical tools in Figures 1 and 2

Figure 1 shows the first scene loaded after the game starts. The area is 30527, occupying 69.2M of display memory.

![1](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-1-e55e2623.png)(Figure 1)</br>


Figure 2 shows the second scenario of game loading, with only 7455 faces, but 118.91M of display memory resources after loading. What is the reason for this? Facial familiar, small scene, mapping is actually much less than the scene in Figure 1, light mapping is much smaller, but the display and memory resources are much larger!

This is because the resources of the first pass scenario have not been released, and its resources are still in the display memory, so the occupancy of the display memory becomes larger. If not manually cleared, the game continues to switch other scenes, when a certain amount of mobile phone memory will be exhausted, game card death, flashback, fever and other phenomena will occur frequently.

![2](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-2-fe867875.png)(Figure 2)</br>







### Handling Principles When Loading Resources

Through the example above, we can see that LayaAir3D engine deals with the relationship between resources and memory. In order to achieve the goal of game performance optimization, we should pay attention to some principles when loading resources.

1. When loading resources, do not load all resources at one time, only the required resources (piecewise loading mode). After loading 3D resources, 3D display objects will be created directly according to the suffix names of resources. For example, Scene will be created by. ls and Sprite3D objects will be created by. lh. Even if the created object resources are not put on the stage, they will be directly put into the display memory. Therefore, too much resources will occupy a large amount of display memory.

2. Reasonable management of memory, resources that are often reused need not be released in memory, but resources that are not reused need to be released immediately after use to save performance overhead. For example, protagonist resources, 3D props resources, which are often used by players, can be stored in video memory all the time, with fast extraction speed; while for some large-scale scenes, resources can be released when switching, scene level mapping and model resources are large, and after release, tens of megabytes of video memory cost can be saved.



### Method of Releasing Display Storage Resources

There are two ways to release the memory resources. One is to release the memory resources through objects, but traversing the resource objects is too cumbersome to recommend. The other is to release the memory resources through the resource address. From the resource management point of view, the resource address method is more flexible, and JSON data table can be configured to manage.

#### Transitional interface for switching scenarios and releasing resources

When loading resources and switching scenarios, we create a progress display interface in IDE for transition, as shown in Figure 3.

![3](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-3-f57f1af3.png)(Figure 3)</br>


After the issuance of IDE, write a control class, the logical code reference is as follows:


```typescript

import {ui} from "../ui/layaMaxUI";
export default class loading extends ui.LoadingUI{
    constructor(){
        super();
    }
    public setValue(num:number):void{
        //Resource Load Progress
        this.pro.value = num;
    }
    public init():void{
        //Initialization, progress time
        this.pro.value =0;
        //Frame cycle of increased progress
        Laya.timer.loop(20,this,this.loop);
    }
    //Flow-in-progress mode (false progress)
    private loop():void{
        //Increased progress
        this.pro.value += 0.01;
        //Up to 100% Progress
        if(this.pro.value>=1){
            this.pro.value =100;
            Laya.timer.clearAll(this);
            this.removeSelf();
            // Laya.stage.event("");
        }
    }
}
```




#### Release explicit memory resources through resource address table

In the main class, we switch scenarios by double-clicking the stage with the mouse, release the display resources by using the resource address, and load new scenarios.

The method of resource path list is flexible, and it is convenient to add and delete resources in the table by configuring the table. For example, when art exports scenarios, create a new JSON table, put all the resource paths that are not needed after switching in this scenario into the J table. If the useful resources do not enter the table, the resources will not be released, such as some common NPC, props, special effects and other game element resources.

Tips: Resources include: scene light map, material. lmat, model. lm, various types of mapping. png or. jpg, animation. lani, skeleton. LAV and other resources.

Let's introduce the resource table method. Firstly, we set up JSON files in the directory of exported resource files and edit the path resources to be released to form a Json array with the same name as. LS files to make logical calls. In this case, loveScene. json. Figures 5 and 6.

![5](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-5-926b8029.png)(Fig. 5) </br>

![6](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-6-db7ea1ff.png)(Fig. 6) </br>

After the Json edit is completed, you can use the checking tool to check whether the format is correct. Then create the main class code as follows:


```typescript

// Program entrance
import loading from "./view/loading";
class Main {
  //Load Interface
  private load:loading;
  private scene:Laya.Scene3D;
  constructor() {
    //Initialize Engine
    Laya3D.init(0, 0);

    //Fitting Mode
    Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
    Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

    //Enable statistical information
    Laya.Stat.show();
    //Load 2d resources
    Laya.loader.load("res/atlas/comp.atlas",Laya.Handler.create(this,this.Complete2D));
  }
  //2D resources are loaded to complete the repatriation;
  private Complete2D():void{
    //Exampleally Load Progress Page
    this.load = new loading();
    Laya.stage.addChild(this.load);
    this.load.init();
    //Loading of 3D resource for first-level scenario (not all loads, otherwise too visible)
    Laya.loader.create(["LayaScene_test/test.ls","LayaScene_twonScene/twonScene.ls"],Laya.Handler.create(this,this.Complete3D));
  }
  //Retrieval completed by loading 3D resources
  private Complete3D():void{
    //Example scene
    this.scene = Laya.loader.getRes("LayaScene_test/test.ls");
    Laya.stage.addChild(this.scene);
    Laya.stage.setChildIndex(this.scene,0)
    //Click to switch scenes
    Laya.stage.on(Laya.Event.MOUSE_DOWN,this,this.changeScene);
  }
  //Load second level scenario resources, switch scenes
  private changeScene():void{
    //Remove click event listening
    Laya.stage.off(Laya.Event.MOUSE_DOWN,this,this.changeScene);
    this.scene.removeSelf();
    // this.load.setValue(0);
    this.load.init();
    Laya.stage.addChild(this.load);
    this.scene.destroy();

    //Loading second level scene resources into the game
    this.scene = Laya.loader.getRes("LayaScene_twonScene/twonScene.ls");
    Laya.stage.addChild(this.scene);
    Laya.stage.setChildIndex(this.scene,0);
    console.log("现在在显存中的资源:",Laya.Loader.loadedMap);
    this.assetsDispose();                

  }

  private assetsDispose(){
    //Loading Resource Release Table
    Laya.loader.load("loveScene.json",Laya.Handler.create(this,this.onAssetOK)); 
  }
  //After loading the release table
  private onAssetOK():void{
    //Get loaded data (Json data converted into arrays)
    var arr:any = Laya.Loader.getRes("loveScene.json");
    for(var i:number=arr.length -1;i>-1;i--){
      //Access to resources according to resource path
      var resource:Laya.Resource = Laya.loader.getRes(arr[i].url) as Laya.Resource;
      if(resource)
        //Resource release
        resource.destroy();
      else
        console.log(arr[i].url);
    }
  }
}
new Main();
```


Observe the code assetsDispose (assetsUrl: String) method mentioned above. After loading the configuration table, we get the object generated by the resource directly by Laya. loader. getRes (arr [i]. url) method (when created, different types of objects are generated according to the suffix name of the url, which can be read directly by getRes method). LayaAir 2.0 has been unified to call the resource. destroy () method to release resources.

After releasing the resources, you can also view the resources in the existing cache through the Loader. loadeMap attribute.

Compiling and running the above code, we can see the effect of Figure 4. When the release is completed and the new scene is loaded, the memory occupancy is much smaller than before. Previous unreleased resources were 118.91M, and only 59.68M was released.

![4](/zh/2.x/layaair-ts/3d-beginners-assetsdispose-4-046dd35f.png)

### Automatic release of resources

LayaAir2.0 adds a more convenient way for developers to release 3D resources.

After the scene (or wizard) is destroyed (destory notes here that ontology is destroyed rather than its clone destroyed), call`Laya.Resource.destroyUnusedResources()`Unused resources are automatically released.


```typescript

//Automatic release of unused resources
Laya.Resource.destroyUnusedResources();
```
