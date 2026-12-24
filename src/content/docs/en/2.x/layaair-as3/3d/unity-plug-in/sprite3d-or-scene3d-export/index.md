---
title: "Presupposition/scenario export"
description: "LayaAir 2.x tutorial on Presupposition/scenario export."
slug: "layaair-as3/3d/unity-plug-in/sprite3d-or-scene3d-export"
draft: true
---

Open the scenario we just previewed and configure the output scenario settings.

Click on the Laya Export button to export a Scene3D and Sprite3D folders, each with a folder directory structure as follows (Figure 1).

![](/zh/2.x/layaair-ts/3d-unity-plug-in-sprite3d-or-scene3d-export-1-57461658.png)<br> (Figure 1)

See the file resources above. After export, the data resources of. ls,. Lm,. Lmat, and mapping jpg, PNG are generated.

Their specific usage will be described in detail in the subsequent course documentation.

**Tips: It is necessary to use LayaAir3D material ball when exporting at the same time, otherwise there will be a big gap in display after exporting, and part of it can not be used. For the scene model that supports unity export, you can view it in the menu bar -- layaair3d -- help -- tutorial.**

In the menu bar -- LayaAir3D -- Shortcuts -- Switch to LayaAir3D shader, all materials in the project can be changed to the default material of LayaAir3D (BlinnPhong).

After the export is complete, we copy the file to the bin folder of the simple example.

Tips: This chapter only introduces simple loading applications, which will generate various formats after export. Their detailed description will be introduced in the "Resource Loading Chapter" in the 3D technical document.

The sample code for loading scenario. LS is as follows (here we modify the GameUI class directly).


```typescript

package script {
    import ui.test.TestSceneUI;
	import laya.d3.core.scene.Scene3D;
	import laya.d3.core.Camera;
	import laya.display.Stage;
	
	/**
	 * This example is done in a non-textual way, and uses the inheritance page base class to achieve page logic. The Runtime properties of the scene in the IDE are associated with the scene.
	 * In contrast to the script, the inheritance page class can directly use the properties defined by the page (defined by the properties of the IDE var), such as this.tipLbll, thisis.scoreLbl, which has code hint effect
	 * Recommendation: In the case of page-level logic, frequent access to multiple elements in the page, use of succession writing, and in the case of stand-alone small modules, single functions, recommend scripting
	 */
	public class GameUI extends TestSceneUI {
		public function GameUI():void {
			super();
			//Load scenes
	Scene3D.load('LayaScene_test/Conventional/test.ls',Handler.create(this,onComplete))
		}
		/**
		 * Load complete
		 */
		private function onComplete(scene:Scene3D):void{
			// Put the scene on the stage.
			Laya.stage.addChild(scene);
		}
	}
}
```


Operating effect (Figure 2):

![](/zh/2.x/layaair-ts/3d-unity-plug-in-sprite3d-or-scene3d-export-2-644fe624.png)<br> (Figure 2)
