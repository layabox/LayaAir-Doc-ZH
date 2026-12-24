---
title: "The first program \"Hello Layabox\" in Flash Builder"
description: "LayaAir 2.x tutorial on The first program \"Hello Layabox\" in Flash Builder."
slug: "layaair-as3/2d/beginners/basic/flashbuilder-helloworld"
draft: true
---

>**This article uses AS3 language to display text Hello Layabox in Flash Builder environment. After learning this article, it is the first program to complete the LayaAir engine. Make sure you read this article first: Configuration of Flash Builder development environment**
>
> If you have read "Creating AS3 Project with LayaAirIDE and Explaining the Directory Structure" and have already established the project, you can skip the first step. We recommend that you use LayaAirIDE to build the project.
>



## The first step is to build a new project

**Step one**:

Open Flash Builder, click "File" in the menu bar, then select "New" and click "ActionScript Project" to enter the window to create the project. As shown in Figure 1

![1](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-1-6c9d7fce.jpg)<br / >
(Fig. 1)



**Step two**:

Enter the project name in the "Project Name" input field, and then enter the project storage directory in the "Folder" input field or click "Browse" to select the storage directory. Then click Next to enter the Build Path window for Engine Compilation and Engine Library Configuration. As shown in Figure 2

![2](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-2-8adf9789.jpg)<br / >
(Fig. 2)



**Step three**:

In the build path configuration "library path" window, first delete the built-in compilation SDK of the system (in order to avoid wrong package import).

Then click "Add SWC" and add "player global. swc" in the engine package.

If the project needs to release Flash version, add "LayaAirFlash. swc" in LayaAirFlash. As shown in Figure 3

![Motion chart 3](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-3-a431d4ce.gif) <br /> (Moved figure 3)




***Tips**Under the Engine Pack Directory`LayaAirFlash/flash`In folder`glsl2agal.swc`It's also for Flash releases, but the reference`glsl2agal.swc`Then you need to refer to the library that publishes Flash at the source path of the project. Layaairflash.swc integrates libraries, so there is no need to refer to them repeatedly. Notice that`LayaAirFlash.swc`and`glsl2agal.swc`Only one of the files can be imported.



**Step four**:

After introducing swc, it is recommended that the output folder be defaulted`bin-debug`Set to`bin`As shown in Figure 4. Because the default release directory of LayaAirIDE is the bin directory after the project is created, since LayaAirIDE is usually used in game design such as UI, animation, etc., it is recommended that the uniform settings be set to the bin directory when creating the project.`bin`。

![Figure 4](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-4-91fd38d5.png)<br/> (Figure 4)



**Step five**:

In the build path configuration“`Source Path`” Click in the window“`Add Folder`"Enter the directory where the engine library is located" or click "Browse" to select "the directory where the engine library is located" (Note: the directory where the engine library is located is the SRC file under the LIBS folder), and then click OK to complete the import of the engine library. As shown in Figure 5

![Motion chart 5](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-5-25673fc8.gif)<br/> (Fig. 5)

If we need to publish Flash, and the previous library path refers to`glsl2agal.swc`When referring to the source path, you also need to add the source libraries needed to publish flash (* refer to LayaAirFlash. SWC without adding *). The flash source libraries are located in“`Engine library directory\as\Layaairflash\flash\src`” In the directory, as shown in Figure 5-2.

![Figure 5-2](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-5-2-5b549f78.png)<br/> (Fig. 5-2)



**Finally, click the "Finish" button at the bottom to end the boot of the new project.**

　　



## The second step shows the text "Hello Layabox"

**Step one**:

In the menu bar File, select New, click ActionScript Class, and open the window for the new class file. As shown in Figure 6

![5](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-5-4e6fb548.jpg)<br/> (Fig. 6)



*Tips: A new ActionScript project will have an ActionScript class with the same name as the project name. If you need to use this class, you need to delete the Sprite package inside, because it's Flash's native package. If you don't delete it, you will get an error.*



**Step two**:

Enter Hello Layabox in the name bar and click Finish to create a new ActionScript class. As shown in Figure 6-1

![6](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-6-4ab5d15f.jpg)<br / >
(Fig. 6-1)



**Step three**:

Set HelloLayabox. as as the default application. As shown in Figure 7

![7](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-7-f03cf0fa.jpg)<br / >
(Fig. 7)



**Step four**:

Double-click to open Hello Layabox. as and start coding. Add a text of "Hello layabox" to the stage. The code is as follows:


```typescript

package
{
	import laya.display.Text;
	public class HelloLayabox
	{
		public function HelloLayabox()
		{
			//Initialize Engine
			Laya.init(600, 300);
			var txt:Text = new Text();
			//Set text content
			txt.text = "Hello Layabox";
			//Set text color to white, default color to black
			txt.color = '#ffffff';
			//Add text content to stage
			Laya.stage.addChild(txt);
		}
	}
}
```




**Step five**:

After the code is written, use the compiler configured in the previous article and click the button to start compiling. After compiling, the chrome running code will start automatically. As shown in Figure 8

![8](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-8-70303be4.jpg)<br / >

(Fig. 8)


The results of the operation are shown in Figure 9.

![9](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-9-8af36d0f.jpg)<br / >
(Fig. 9)



**Step six**:

"Hello Layabox" has been shown, but it's too simple. Now let's make "Hello Layabox" look better. The code is as follows:


```typescript

package
{
	import laya.display.Text;
	public class HelloLayabox
	{
		public function HelloLayabox()
		{
			//Initialize Engine
			Laya.init(600, 300);
			var txt:Text = new Text();
			txt.text = "Hello Layabox";
			//Set text color
			txt.color = '#FF0000';
			//Set text font size in pixels
			txt.fontSize = 66;
			//Set Fontside
			txt.stroke = 5;
			//Five pixels on the side.
			txt.strokeColor = '#FFFFFF';
			//Set to Bold
			txt.bold = true;
			//Set the starting position for textX,Y
			txt.pos(60, 100);
			//Set the stage background color
			Laya.stage.bgColor = '#23238E';
			//Add text content to stage
			Laya.stage.addChild(txt);
		}
	}
}
```




The results are shown in Figure 10.

![10](/zh/2.x/layaair-as3/2d-beginners-basic-flashbuilder-helloworld-10-86f80178.jpg)<br / >
(FIG. 10)



So far, if you can follow this introductory tutorial to complete the display above, congratulations on your success in introducing, we have completed the first HTML5 program developed in AS3 language, which also shows that LayaAir's development environment configuration is correct. For more information on how to use the API for LayaAir engine development, please visit the Layabox Developer Center on the official website to view the online API and online DEMO.
