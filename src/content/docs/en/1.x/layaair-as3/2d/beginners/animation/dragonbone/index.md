---
title: "DragonBone Animation"
description: "LayaAir 1.x documentation for DragonBone Animation."
slug: "layaair-as3/2d/beginners/animation/dragonbone"
draft: true
---

> For this section, a screenshot of version 1.7.6 of LayaAirIDE is used. If there are differences, please download the latest stable version of LayaAirIDE, whichever is the latest.

DragonBones, one of the most frequently used bone animations in the game, can be converted from DragonBones bone animation to a skeletal animation format supported by the LayaAir engine through the LayaAirIDE self-carried conversion tool.



### 1. Export of original DragonBones animations

#### 1.1 Texture settings at export must be texture sets

The DragonBones conversion tool of LayaAirIDE supports only the DragonBones bone animation in Atlas mode, so it must be exported using the DragonBones bone animating editing tool`纹理设置`It's...`纹理类型`Select in Options`纹理集`as shown in figure 1.

![Figure 1](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-1-8dd0abaa.png) 

(Figure 1)

#### #1.2 Exported DragonBones version

LayaAirIDE does not support the conversion of all DragonBones versions. Supported version numbers are at LayaAirIDE.`龙骨转换工具`The panel is shown as shown in figure 2.

![Figure 2](/zh/1.x/layaair-as3/2d-beginners-animation-dragonbone-2-088210e4.png) 

(Figure 2)

DragonBones, starting with version 4.5, has been supported to version 5.1 as of the time of the document. The subsequent LayaAirIDE updates the DragonBones version support, and the developers can be concerned about changes in the version number support status on the conversion tool panel.



### #2 Converting DragonBones animations to the format of LayaAir engine recognition

#### #2.1 Open conversion tool panel

At LayaAirIDE.`设计模式`, click in the menu bar `工具` —> `龙骨动画转换` , as shown in figure 3`DragonBones格式转换`Tools.

![Figure 3](/zh/1.x/layaair-as3/2d-beginners-animation-dragonbone-3-3200db23.png) 

(Figure 3)



#### #2.2 Generate skeletal animated files with.sk suffix

Open`龙骨格式转换`Resource directory to export DragonBones after tool panel`拖入`To convert panel, or click`浏览`button to select the resource directory that DragonBones exports. Then click`确定` , generate under the original resource directory`.png`and`.sk`. As shown in figure 4.

![Figure 4](/zh/1.x/layaair-as3/2d-beginners-animation-dragonbone-4-ca706e8f.png) 

(Figure 4)



### 3, DragonBones Animation Loaded

#### #3.1 Copy the converted DragonBones animated resources to the project-comparable directory.

The same name we created as the dragon bone conversion tool.`.sk`and`.png`, the suffix is copied to the project directory as shown in figure 5.*The original files derived from the dragon tool are not regulated and are used only for conversion tools.*）

![Figure 5](/zh/1.x/layaair-as3/2d-beginners-animation-dragonbone-5-c7a57ba1.png) 

(Figure 5)

#### 3.2 DragonBones Animation Example

The following example will be used:`laya.ani.bone.Skeleton` class, with specific API instructions to directly open links to view:[https://layaair.ldc.layabox.com/api/?category=Bone&class=laya.ani.bone.Skeleton](/docs/en/1.x/api/Skeleton.html)

Creates the document class DragonBonesDemo.as, with the following code:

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
The effects of the operation are shown in figure 6.

![Figure 6](/zh/2.x/layaair-ts/2d-beginners-animation-dragonbone-6-80a5e3fd.gif) 

(Moved figure 6)
