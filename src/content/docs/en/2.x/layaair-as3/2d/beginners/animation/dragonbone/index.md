---
title: "DragonBone Animation"
description: "LayaAir 2.x tutorial on DragonBone Animation."
slug: "layaair-as3/2d/beginners/animation/dragonbone"
draft: true
---

> This article uses screenshots of LayaAirIDE version 2.0.0 to illustrate. If there are any differences, please download the latest stable version of LayaAirIDE, whichever version is the latest.

DragonBones (DragonBones) skeleton animation is one of the most frequently used skeleton animation in games. DragonBones skeleton animation format can be transformed into the skeleton animation format supported by LayaAir engine through the conversion tool provided by LayaAirIDE.



### 1. Introduction of Dragon Bones Skeletal Animation

#### 1.1 Texture settings for export must be texture sets

Laya AirIDE's DragonBones conversion tool only supports DragonBones skeleton animation conversion in atlas mode, so when using DragonBones skeleton animation editing tool to export, you must`Texture Settings`Of`Texture Type`Choose from Options`Texture Set`As shown in Figure 1.

![Figure 1](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-1-8dd0abaa.png) 


(Fig. 1)

#### 1.2 Exported version of Dragon Bones

Not all dragonbones versions of Laya air ide support transformations. The supported version number is in LayaAirIDE`Dragon bone conversion tool`The panel is displayed, as shown in Figure 2.

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-2-1bdfc557.png) 


(Fig. 2)

As of this document, dragonbones started from version 4.5 and has been supported to version 5.1. Subsequent Laya AirIDE updates DragonBones version support from time to time, and developers can focus on changes in version number support status on the transformation tool panel.



### 2. Converting DragonBones Animation to LayaAir Engine Recognition Format

#### 2.1 Open the Conversion Tool Panel

At Laya air IDE`Design Mode`In turn, click on the menu bar`Tools`>`Dragon Animation`Open as shown in Figure 3`DragonBones format conversion`Tools.

![Figure 3](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-3-53e60552.png) 


(Fig. 3)



#### 2.2 Generate skeleton animation file with.Sk suffix

open`Dragon Format Conversion`After the toolbar, export the DragonBones resource directory`Drag`Go to the conversion panel, or click`Browse`Button to select the resource directory exported by DragonBones. Then click`OK`It can be generated under the original resource directory`.png`and`.sk`Two files of the same name with suffixes. As shown in Figure 4.

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-4-62da8af3.png) 


(Fig. 4)



### 3. Loading and Displaying DragonBones Animation

#### 3.1 Copy the converted DragonBones animation resources to the corresponding directory of the project.

We generated the same name for the keel conversion tool`.sk`And`.png`Files with suffixes are copied into the project directory, as shown in Figure 5. (* the original file exported by keel tool does not need to be processed, and is only used by conversion tool. *)

![Figure 5](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-5-29ff65e7.png) 


(Fig. 5)

#### 3.2 DragonBones Animation Play Example

The following example will be used`laya.ani.bone.Skeleton`Class. The specific API description can be viewed directly through the link:[https://layaair.ldc.layabox.com/api/?category=Bone&class=laya.ani.bone.Skeleton](/docs/en/2.x/api/Skeleton.html)

Create the document class dragonbonesdemo.as, and write the code as follows:


```java

package
{
	import laya.ani.bone.Skeleton;

	public class DragonBonesDemo
	{
		public function DragonBonesDemo()
		{
			//Initialize stage
			Laya.init(1334, 750);
			
			//Creates a Skeleton object.
			var skeleton:Skeleton = new Skeleton();
			 //Add to stage
			Laya.stage.addChild(skeleton);
			
			skeleton.pos(600,350);
			
			//Create animation directly by loading
			skeleton.load("res/DragonBones/rooster/Rooster_Ani.sk");
		}
	}
}
```

The operation effect is shown in Figure 6.

![Figure 6](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-6-80a5e3fd.gif) 


(Fig. 6)
