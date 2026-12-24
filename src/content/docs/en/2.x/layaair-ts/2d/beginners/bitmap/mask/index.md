---
title: "Set Matte"
description: "LayaAir 2.x tutorial on Set Matte."
slug: "layaair-ts/2d/beginners/bitmap/mask"
---

> LayaAir's mask can set up an object (supporting bitmaps and vector maps), and then display the mask according to the shape of the object.
>



## Introduction of Mask API



　　Mask Properties[laya.display.Sprite](/docs/en/2.x/api/Sprite.html#m-get-mask)Within the API, the description of this property is shown in Figure 1.

![1](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-1-db274273.jpg)<br/> (Fig. 1)



## 2. Simple examples of masks

### 2.1 Let's first display a bitmap with the LayaAir engine

Create a`MaskDemo.ts`Entry class, write the code as follows:


```typescript

// Program entrance
class MaskDemo{
    private Res:string;
    private img:Laya.Sprite;
    constructor()
    {
        Laya.init(1336,640);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        //Asset path
        this.Res = "res/img/monkey1.png";
        //Loading of photo resources first, drawing of pictures by echo and adding to the stage after loading of images successfully
        Laya.loader.load(this.Res,Laya.Handler.create(this,this.graphicsImg));
    }
    private graphicsImg():void{
        this.img = new Laya.Sprite();
        //Get a picture resource, draw to canvas
        this.img.graphics.drawTexture(Laya.loader.getRes(this.Res),150,50);
        //Add to stage
        Laya.stage.addChild(this.img);
    }
}
new MaskDemo();
```


The operation effect is shown in Figure 2.

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-2-16343c5c.jpg)<br/> (Figure 2)

### 2.2 Create a circular mask area

Create a circular mask area with code. The masking effect can be achieved by mask attributes. Continuing with the code and comments, we changed the 2.1 sample code to the following code:


```java

// Program entrance
class MaskDemo{
    private Res:string;
    private img:Laya.Sprite;
    private cMask:Laya.Sprite;
    constructor()
    {
        Laya.init(1336,640);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        //Asset path
        this.Res = "res/img/monkey1.png";
        //Loading of photo resources first, drawing of pictures by echo and adding to the stage after loading of images successfully
        Laya.loader.load(this.Res,Laya.Handler.create(this,this.graphicsImg));
    }
    private graphicsImg():void{
        this.img = new Laya.Sprite();
        //Get a picture resource, draw to canvas
        this.img.graphics.drawTexture(Laya.loader.getRes(this.Res),150,50);
        //Add to stage
        Laya.stage.addChild(this.img);

        //Create Mask Object
        this.cMask = new Laya.Sprite();
        //Draw a circular mask area
        this.cMask.graphics.drawCircle(80,80,50,"#ff0000");
        //Coordinate the position of the circle
        this.cMask.pos(120,50);
        
        //To achieve mask effect on the img display object
        this.img.mask = this.cMask;
    }
}
new MaskDemo();
```


The operation effect is shown in Figure 3.

![Figure 3](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-3-32898650.jpg) <br />(Figure 3)


By comparing the codes, we find that the implementation of masking is very simple. The masking effect of img display object is realized by assigning the created display object cMask to the mask attribute of img object as the masking object.





## 3. Setting up masks in Laya AirIDE

>In addition to setting masks directly in the code, you can also easily set masks for objects through Laya air ide. Now let's follow the lead step by step.

Step 1: Create a UI page`maskDemo.ui`Import resources.*(If you are not familiar with this step, please go to the IDE section to see the documents related to UI creation and resource import.)*



Step 2: Drag in a resource panel`Image`Components to the scene editing area, as shown in Figure 4

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-4-ac758099.png)<br/> (Figure 4)



Step 3: Double-click Enter`Image`Inside the component, then drag one into the component panel`Sprite`Components, as shown in Figure 5.

![Figure 5](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-5-1d6e429e.png)<br/> (Fig. 5)





Step 4: Select`Sprite`Components, in the right-hand property panel, will share properties`renderType`Set to`mask`As shown in Figure 6.

![Figure 6](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-6-8a43f609.png)<br/> (Fig. 6)



Step 5: Double-click Enter`Sprite`Inside the component, then drag one into the component panel`Graphics`Round components, adjust the position and size. The hierarchical relationship is shown in Figure 7.

![Figure 7](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-7-25cfdf37.png)<br/> (Figure 7)



Step 6: Continuously double-click the blank area of the editing area to exit`Image`Inside the component, you can see the effect of the mask, as shown in Figure 8.

![Figure 8](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-8-7a81a171.png)<br/> (Figure 8)





## 4. Applying the masks set by LayaAirIDE in the project

### 4.1 release UI

On the IDE interface, press`F12`Publish UI pages for masking effects, which will`src/ui`Generate UI classes under the directory, as shown in Figure 9.

![Figure 9](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-9-784ff0e8.png) <br />(Figure 9)







### 4.2 Use class and Atlas generated by IDE to achieve masking effect

Press F9 to set up engine preview in editing mode and start the scene as maskDemoUI

![Figure 9](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-10-19bdfe6a.png)



The main class code is as follows:


```java

import GameConfig from "./GameConfig";
import { ui } from "./ui/maskDemoUI";
class Main {
	constructor() {
		//Initialize engines based on IDE
		if (window["Laya3D"]) Laya3D.init(GameConfig.width, GameConfig.height);
		else Laya.init(GameConfig.width, GameConfig.height, Laya["WebGL"]);
		Laya["Physics"] && Laya["Physics"].enable();
		Laya["DebugPanel"] && Laya["Physics"].enable();
		Laya.stage.scaleMode = GameConfig.scaleMode;
		Laya.stage.screenMode = GameConfig.screenMode;

		//Open debug panel (debug panel can be opened by setting debug mode through IDE, or by adding debug=true parameters to the URL)
		if (GameConfig.debug || Laya.Utils.getQueryString("debug") == "true") Laya.enableDebugPanel();
		if (GameConfig.stat) Laya.Stat.show();
		Laya.alertGlobalError = true;

		//Activate resource version control, automatically generated by the IDE release function, without or without impacting the follow-up process
		Laya.ResourceVersion.enable("version.json", Laya.Handler.create(this, this.onVersionLoaded), Laya.ResourceVersion.FILENAME_VERSION);
	}

	onVersionLoaded(): void {
		//When the size map is activated and the small picture is loaded, if the small picture is found in the large set, the large set is preferred instead of the small one.
		Laya.AtlasInfoManager.enable("fileconfig.json", Laya.Handler.create(this, this.onConfigLoaded));
	}

	onConfigLoaded(): void {
		//Loading IDE-designated scenes
		GameConfig.startScene && Laya.Scene.open(GameConfig.startScene);
	}
}
//Activate start class
new Main();

```


The operation effect is shown in Figure 10. We quickly realized the effect of the mask.

![Figure 10](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-10-be3187ec.jpg)<br/> (Fig. 10)
