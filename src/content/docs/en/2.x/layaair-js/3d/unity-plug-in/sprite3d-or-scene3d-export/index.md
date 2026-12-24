---
title: "Presupposition/scenario export"
description: "LayaAir 2.x tutorial on Presupposition/scenario export."
slug: "layaair-js/3d/unity-plug-in/sprite3d-or-scene3d-export"
draft: true
---

Open the scenario we just previewed and configure the output scenario settings.

Click the Laya Export button to export one scene3d and one sprite3d respectively. The structure of the merged folder directory is as follows (Figure 1).

![](/zh/2.x/layaair-ts/3d-unity-plug-in-sprite3d-or-scene3d-export-1-57461658.png)<br> (Figure 1)

See the file resources above. After export, the data resources of. ls,. Lm,. Lmat, and mapping jpg, PNG are generated.

Their specific usage will be described in detail in the subsequent course documentation.

**Tips: It is necessary to use LayaAir3D material ball when exporting at the same time, otherwise there will be a big gap in display after exporting, and part of it can not be used. For scenario models that support Unity export, you can view them in the menu bar -- LayaAir3D -- Help -- Tutorial.**

In the menu bar -- LayaAir3D -- Shortcuts -- Switch to LayaAir3D shader, all materials in the project can be changed to the default material of LayaAir3D (BlinnPhong).

After the export is complete, we copy the file to the bin folder of the simple example.

Tips: This chapter only introduces simple loading applications, which will generate various formats after export. Their detailed description will be introduced in the "Resource Loading Chapter" in the 3D technical document.

The sample code for loading scenario. LS is as follows (here we modify the GameUI class directly).


```javascript

export default class GameUI extends Laya.Scene {
    constructor(){
        super();
        //Load Scene Files
        this.loadScene("test/TestScene.scene");
        //Load scenes
        		Laya.Scene3D.load('LayaScene_test/Conventional/test.ls',Laya.Handler.create(this,this.onComplete))
    }
    /**
	 * Load complete
	 */
    onComplete(scene){
        // Put the scene on the stage.
        Laya.stage.addChild(scene);
    }
}
```


Operating effect (Figure 2):

![](/zh/2.x/layaair-ts/3d-unity-plug-in-sprite3d-or-scene3d-export-2-644fe624.png)<br> (Figure 2)
