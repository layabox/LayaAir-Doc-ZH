---
title: "LayaAir3D Animation II"
description: "LayaAir 2.x tutorial on LayaAir3D Animation II."
slug: "layaair-as3/3d/beginners/animation2"
draft: true
---

In the last chapter of the course, we learned about the unit processing and export of skeletal animation. In this section, we will continue to introduce the production and use of material animation and rigid animation, which are widely used in the special effects of 3D games.

### Material animation

Skeletal animation mainly produces animation by changing the vertex of the model, while material animation produces animation by changing the color and mapping of the material.

In three-dimensional software, such as 3ds max, although material-related animation can be produced, when it is exported to FBX format, unit can not recognize, nor can it be derived to material-related animation recognized by LayaAir 3D engine. Therefore, the material animation of the game model must be made in unity and some settings must be exported before it can be used by the layaair 3D engine.

Next we will use neon material animation (Figure 1) effect to explain how to create animation in Unity and derive the use method, the steps are as follows.

![Figure 1](/zh/2.x/layaair-ts/3d-beginners-animation2-1-842e019a.gif)<br> (Fig. 1)

#### Import model, modify material type

After exporting the air-conditioning chassis and neon bands made in 3ds Max to FBX, they are imported into unty (developers can try to make material animation in 3ds Max and export it to use, and it can be found that unit can not play).

Drag and drop into the scene, select the animation model that needs to be made, modify its material in the right interface, Shader type is Particles/Additive (currently only supporting animation of this material type, other shader types will report errors when exported).

![Figure 2](/zh/2.x/layaair-ts/3d-beginners-animation2-2-36421f9d.png)<br>(Figure 2)



#### Creating Material Animation

1. After modifying the material type, choose the same model to make animation, click Animation under the menu bar window to open the animation editing interface, and the shortcut key Ctrl+6.

2. Click the Create button to create the animation and name it. In this case, it is named uvAnimation. After saving, the animation file uvAnimation will be generated in the resource manager.

3. Select the time on the time axis, modify the X direction in the UV attribute Offset of the material, adjust the position of the UV 0.25 every 0.05 seconds (equivalent to 25% width of the map moving to the left), you can see that the material of the neon model has changed, and adjust it in turn according to the time, forming an animation cycle.

4. Modify the curve change of the animation frame, default is linear sliding animation, which does not meet our animation needs. Modify it to constant change, play and view. Material animation is completed as required. Of course, if you need to make animations of running water and floating clouds, you can use the linear mode.

**Tips: Making material animation using standard Shader type is also possible, but note that if there are attributes that LayaAir does not support in the left box of the animation editing interface, such as material Emission attribute, when resources are exported, an error will be reported, and it can be removed by right-click to export normally.**

This method of animation production is basically the same as that in 3ds max, which allows art designers to edit directly in unit (Figure 3).

![Figure 3](/zh/2.x/layaair-ts/3d-beginners-animation2-3-2ab83a19.gif)<br>(Figure 3)







#### Create an Animation Controller

Similar to previous animation controllers, right-click in Explorer to create an animation controller, named uvAction, double-click open, drag and drop the animation file uvAnimation created in the previous step into the animation controller.

Select the model, drag the animation controller into the animation component of the model, click Unity to run, we can see that the animation is playing according to our needs (Figure 4).

![Figure 4](/zh/2.x/layaair-ts/3d-beginners-animation2-4-732ad89a.gif)<br> (Figure 4)



#### Export and use animation resources

Edit the animation in unit, export Sprite3D type.lh resources with LayaAir plug-in. If there is no error when exporting, copy the resources to the project's H5 directory, then you can directly use Sprite3D. load () method to load or preload in the project.

Referring to the following code, the animation stops after loading the animation for 2000 milliseconds (Figure 1).


```java

//Create animated model of loaded material
Sprite3D.load("h5/LayaScene_CeShiDemo/Cube.lh",Handler.create(this,function(sp:Sprite3D):void{
					var box :Sprite3D   = scene.addChild(sp)as Sprite3D;
					//Get animated components on the model
					ani = sp.getChildAt(0).getComponent(Animator)as Animator;
					//2,000 milliseconds to animated.
					Laya.timer.once(2000,this,onLoop);
			}));
		}
		public function onLoop():void{
			//Animation pause (change the animated frame speed to zero)
			ani.speed = 0;
		}		
```




### Rigid Body Animation (Transform Animation)

Rigid animation, also known as transformation animation, refers to the animation that only rotates, scales and displaces the model without changing the vertex and material of the model. This animation is often used in games, such as foot halo, knife light, etc. Of course, rigid animation and material animation are often used together.

Rigid animation is different from material animation in production. Material animation must be made in unit, otherwise it can not recognize and play animation. Rigid animation can be produced in 3D software and then imported into unit, which can be recognized.

It is suggested to edit animation in unty, combine rigid animation with material animation, and add particle special effect animation. The effect is better. Three-dimensional software only provides basic model import.

The following is the rigid animation effect (Fig. 5). Different materials are used for the four model films, and then the model is rotated and scaled to produce animation.

![Figure 5](/zh/2.x/layaair-ts/3d-beginners-animation2-5-366c1396.gif)<br> (Fig. 5)



### Camera animation

The camera can be exported to the engine for use. If the camera animation is made in Unity, it can also be used in the game after export.

Its animation method in Unity is consistent with rigid animation, and its attributes can be modified by animation. The same loading method is used.
