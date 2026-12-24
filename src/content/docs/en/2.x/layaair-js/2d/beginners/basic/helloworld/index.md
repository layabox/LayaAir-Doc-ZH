---
title: "First program: display text \"Hello Layabox\""
description: "LayaAir 2.x tutorial on First program: display text \"Hello Layabox\"."
slug: "layaair-js/2d/beginners/basic/helloworld"
draft: true
---

**Before reading this document, we must read " Building the Development Environment (TS code compiler) " and " Creating a TS project and elaborating the catalogue structure ".**



**Step one**: Opens a version of LayaAirIDE 2.0 or more, clicks on 'New', sets the path and the name of the project to select Ts language, and creates a 2D example item:

![Image](/zh/2.x/layaair-js/2d-beginners-basic-helloworld-01-ee90d4f6.png)<br/>

Then open the folder using VSCode and select the directory of the items just created:

![Image](/zh/2.x/layaair-ts/2d-beginners-basic-helloworld-02-3df05488.png)


**Step two**: Click to open Main.ts under src directory to start writing the following code:

```typescript
onConfigLoaded(): void {
		//Loading IDE-designated scenes
		GameConfig.startScene && Laya.Scene.open(GameConfig.startScene);

		console.log("Hello Layabox");//Write this line code and print Hello Layabox on the control table
	}
```

    

**Step three**: After encoded, press Ctrl+S to save Mac computer on Command+S, switch to LayaIDE editor, run on F6, and in the popup page is actually an example of a 2D ball game, and we need to see print information on the control board on Chrome browser on F12:

![Image](/zh/2.x/layaair-ts/2d-beginners-basic-helloworld-03-45ab2c09.png)<br/>
	Figure (2)



**Step four**: We can see that there is a printout of HelloLayabox, and when it is successful, the display window is closed. We continue to open the IDE editor, click on the top left-hand project field, the test folder under Scene, double-click 'TestScene.scene' (engine will default to start the current scene), create a 'Label' at the lower left level bar, such as the step in the graph, and set the text "elloLayabox ", font size and color, this example being white:

 ![Image](/zh/2.x/layaair-ts/2d-beginners-basic-helloworld-04-f8311ebf.png)

**Step five**: Once the production has been completed, it is again run as F6 and the results are shown in the following graphs:
![Image](/zh/2.x/layaair-ts/2d-beginners-basic-helloworld-05-ddec52de.png)<br/>
	Figure (3)

**So, if you can follow this introduction and complete the above chart, congratulate you on your successful introduction, we have already completed the first LayaAir engine HTML5 program developed using the TypeScript language.**

**For TypeScript knowledge, please visit[https://www.tslang.cn/docs/home.html](https://www.tslang.cn/docs/home.html) Chinese Network, this site is saved. It's a common feature. There's a lot of questions you can see.**
