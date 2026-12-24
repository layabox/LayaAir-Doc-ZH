---
title: "Animation with LayaAir3D (part 1)"
description: "LayaAir 1.x documentation for Animation with LayaAir3D (part 1)."
slug: "layaair-as3/3d/beginners/animation1"
draft: true
---

At present, the LayaAir3D engine has made a lot of adjustments to the animation part, although the old version of the animation has been retained, but it is recommended that developers use the new animation component mode. The new animation Animator component integrates several types of old animation, without classification to create, save the development time, including skeletal animation, material animation, steel animation, camera animation, etc..

Animator animation component supports unity export animation, skeletal animation model can be integrated and edited after importing unity, material animation, steel body animation can be directly edited in unity, and then exported to use.



### Character skeleton animation

The game character skinning skeleton animation is widely used in 3D games. The character animation model can be imported into unity and edited, and then exported to LayaAir.

#### Animation editing steps in unity

1. Import model. In the unity explorer, right-click the (Import New Assets) FBX format model resources, map resources, and drag the model to the scene, adjust the texture map and save, in this case, save the scene name “monkey”。

2. Creating animation controllers. In the unity explorer, right-click the menu to create (Create) animation controller (Animator Controller), and named according to animation, this example named "monkeyAction"。

3. Edit animation controller. Double-click to open the animation controller, the view area will appear animation controller edit interface; point open import the right side of the model “small triangle”，In which the “play mark” file is the animation file of the model, the default name is “Take 001”, drag it to the animation controller editing interface (Figure 1), and save it.

![Picture 1](/zh/2.x/layaair-ts/3d-beginners-animation1-1-612d6aa1.png)<br>

（Picture 1）

4. Bind animation controller. Select the role model in the scene, and assign the role animation controller to the animation component of the selected model (Figure 2). If there is no animation component, you need to increase, otherwise the derived animation can not be played.

![Picture 2](/zh/2.x/layaair-ts/3d-beginners-animation1-2-bb3eb198.png)<br>（Picture 2）

Through the above steps, we completed the role animation in unity editing, click the unity button, then we can see the animation played. If there is no problem with animation playback, you can export the required resources for LayaAir by using the "unity plug-in tool" tutorial method.

**Tips：Other animations are handled the same way in unity, which requires the following steps: adding animated components on the scene model - creating animation controllers - adding animation to the animation controller - adding animation controllers to the animation component of the model**



#### Realization of the character animation

Exported in the resource copy to the project h5 directory, through the code to load the role of resources, will automatically play the animation created and loop (Figure 3), the reference code is as follows

```java
package {
	import laya.d3.component.Animator;
	import laya.d3.core.Camera;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.scene.Scene;
	import laya.d3.math.Vector3;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.utils.Handler;
	import laya.utils.Stat;

	public class LayaAir3D_Animator
	{
		public function LayaAir3D_Animator() 
		{
			//Initialize Engine
			Laya3D.init(1000, 500,true);
			
			//Fitting Mode
			Laya.stage.scaleMode = Stage.SCALE_FULL;
			Laya.stage.screenMode = Stage.SCREEN_NONE;

			//Enable statistical information
			Stat.show();
			
			//Preload role animation resources
			Laya.loader.create("monkey/monkey.lh",Handler.create(this,onModelOK),null,Sprite3D);
		}		
		
		private function onModelOK():void
		{
			//Add 3D scene
			var scene:Scene = new Scene();
			Laya.stage.addChild(scene);
			
			//Create a camera (Wide Ratio, Close Cut, Remote Cut)
			var camera:Camera = new Camera( 0, 0.1, 1000);
			//Load to scene
			scene.addChild(camera);
			//Rotate camera angle.
			camera.transform.rotate(new Vector3( -25, 0, 0), false, false);
			//Move the camera position.
			camera.transform.position=new Vector3(0, 5, 10);
			//Add camera mobile control script
			camera.addComponent(CameraMoveScript);
			
			//Add a masked animated role model
			var role3D:Sprite3D=Laya.loader.getRes("monkey/monkey.lh");
          	//Load to scene
			scene.addChild(role3D);
		}
	}
}
```

![Motion chart 3](/zh/2.x/layaair-ts/3d-beginners-animation1-3-9c448341.gif)<br>（Picture 3）



#### Control and decomposition of character animation

**Get the animation component**

Through the above example, we see animation automatically play, animation includes a few actions, then how to control the playback of animation? First of all, you need to get the animation components on the model before you can control, play, stop, and so on.

The 3D model of the LayaAir 3D engine Sprite3D class provides the getComponentByType () method to obtain components on the model. The animated model, when loaded, creates the Animator animation component by default, so we can get it and refer to the following code.

Open the.lh file to see that the animation component is bound to the child of the model, so the getChildAt (0) is used to obtain the child object model. The animation component is then obtained by using the getComponentByType (Animator) method

```java
	//Get role animated components
	var ani:Animator=role3D.getChildAt(0).getComponentByType(Animator) as Animator;
```

**Tips：Sometimes there are multiple parent-child hierarchies in.Lh or.Ls files, and animation components can't all be on the first level, possibly every two layers, possibly third layers. So before you can get the animation component, you can open.Ls or.Lh to see the hierarchical relationship of the animation component model, and then obtain the model by getChildAt (), or getChildByName () and other methods, and then get the animation component. Otherwise, the program will be wrong!!**



**Play control**

With animation components, how do you only play one of these actions? There are two ways to control and switch actions.

1. Play animation frame mode.

For example, in unity did not split the animation, we use the default animation model Take 001 plug-in, only derived animated cartoon files in a .lani format.

Therefore, it is necessary to set the “start frame” and “end frame” mode to play a part of the animation.

See the play () method in the Animator animation component, and the specific method parameters are as follows:

```java
		/**
		 * Play animated.
		 * @paramname Plays default animations if they are null, otherwise you can play animated clips by name.
		 * @paramlop does not play in loops.
		 * @paramplaybackRate
		 * @paramstartFrame started the frame rate.
		 * @paramendFrame is the maximum end frame rate.
		 */
	play(name:String=null,loop:Boolean=true,playbackRate:Number=1.0,startFrame:int=0,endFrame:int=-1)
```

**To play an animation frame to a certain frame, based on the original animation to create an animation clip (clip) AnimationClip, the latest Animator class provides addClip () instance method that allows developers to create animation clips and Define the name and play it by the play (movie clip name) method. **

```java
/**
* Adds animated footage.
* @paramclip Animation.
* @param playName Animated Segment Plays a name, and if null, use clip.name as the name of the play.
* @param Start Frame Rate.
* @param end frame rate.
*/
public function addClip(clip:AnimationClip, playName:String = null, startFrame:int = 0, endFrame:int = 4294967295
```

The code in the modified example is as follows:

```java
		......
          
			//Add a masked animated role model
			var role3D:Sprite3D=Laya.loader.getRes("monkey/monkey.lh");
          	//Load to scene
			scene.addChild(role3D);
			//Get role animated components
			var ani:Animator=role3D.getChildAt(0).getComponentByType(Animator) as Animator;
			//Animation of an animation in a play controller (stand-out-breathing animated from frames 0 to 34)
			ani.play(null,true,1,0,34);
		}
	}
}
```

After compiling and running, the effect is as follows: only 0-34 frames of standing animation are cycled.

![Motion chart 4](/zh/2.x/layaair-ts/3d-beginners-animation1-4-c0a26370.gif)<br>（Picture 4）



2. The name of the animation clip (animation clip)

In unity, you can segment the animation and name the clips. The exported resources can be animated by name in control, which is convenient for developers to use. (In this way, the animation parsing file is added to the resource export to increase the number of Http accesses, and in which way developers can consider themselves according to the situation)

Unity animation fragment segmentation method is as follows：

1. In the “Resource Manager”, select the model file, select the Animations in the right inspector interface, appear the default animation Take 001, click Edit custom name, click the plus sign to increase the animation fragment, and modify the start and end frames of the fragment (Figure 5).

![Figure 5](/zh/2.x/layaair-ts/3d-beginners-animation1-5-af4c158c.png)<br>（Picture 5）

In this example, a total of four actions, according to art to provide the number of animation frames, modified to increase into 4 animation sequences  (Figure 6).

![Figure 6](/zh/2.x/layaair-ts/3d-beginners-animation1-6-9d4a4bd3.png)<br>（Picture 6）

2. After the modification is completed, the corresponding animation files will be added in the Explorer model, so it is necessary to modify the animation controller and add the newly generated animation fragments into the animation controller, otherwise, the complete animation resource parsing file can not be exported (Fig. 7).

![Figure 7](/zh/2.x/layaair-ts/3d-beginners-animation1-7-c02993d7.png)<br>（Picture 7）

After the above steps are completed, 4 parsing files of .lani animation are generated in the derived resource.

Modify the sample code, use the animation name method, the effect is as follows (Figure 8).

```java
		......
          
			//Add a masked animated role model
			var role3D:Sprite3D=Laya.loader.getRes("monkey/monkey.lh");
          	//Load to scene
			scene.addChild(role3D);
			//Get role animated components
			var ani:Animator=role3D.getChildAt(0).getComponentByType(Animator) as Animator;
			
			//Play a stand-up animation after listening to default animations
			ani.on(Event.COMPLETE,null,function():void{
						//Toggle Stand Animation
						ani.play("stand");
					});
			//Play Attack Animation
			ani.play("attack");
		}
	}
}
```
![Figure 8](/zh/2.x/layaair-ts/3d-beginners-animation1-8-3128c1bd.gif)<br>（Picture 8）
