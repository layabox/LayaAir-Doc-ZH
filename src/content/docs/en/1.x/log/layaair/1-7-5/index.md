---
title: "2D"
description: "LayaAir 1.x documentation for 2D."
slug: "log/layaair/1-7-5"
draft: true
---

### New identity

- **Animation**

  Bones Mesh animated, increased Canvas simulated. Now Canvas can play the skin-skeletal animated.

  Note: A lot of Mesh animation reduces performance.

  ![mesh](/zh/1.x/log/layaair-mesh-c2b0532e.jpg)

  In the Canvas model, by setting Skeleton. use SimpleMeshInCanvas = true, you can open up a quadrilateral instead of a triangle mesh, which may not have the same effect as the original, but the performance is significantly enhanced.

  

  The loadAimation method of the Animation class increases the Atlas address parameter settings to facilitate the loading of Atlas resources for animations at the same time

  ```java
  public function loadAnimation(url:String, loaded:Handler = null, atlas:String = null):Animation
  ```

  Fixing the editor's frame animation with an ancchanic animated effects

  

- **Fitness**

  New SCALE for screen fit_FIXED_AUTO adaption mode, using the minimum width ratio to automatically use a crossedwidth or sixedheight mode

  It's a combination of the showall and the cross-referenced model, which ensures that there's no dark side to the screen, and that it shows the whole story.

  

- **Mouse**

  MouseManager add multi-TouchEned switches to control whether to turn on multi-touch function, default switch

  Addressing the possible irregular distribution of the mouseout incident in the absence of the Touchmove




- **UI**

  Add a new FontClip component to provide a simplified version of the bitmap font that can be used as a font by setting only a photo and corresponding text set

  	The editor has the following effects:

  ![fontclip](/zh/1.x/log/layaair-fontclip-0678f2f3.png)

  All UI components are added to playoutEnabled to control the validity of node relative layout properties

  Tab and RadioGroup add labelFont to facilitate changes in label fonts

  To improve List's refresh realization, it's anaray=_♪ Array now is startIndex ♪_StartIndex, less consumption of refersh.

  List's secreted Index properties change and re-rewrew immediately.

  List's selecteHandler was supposed to be untriggered when the selectedIndex did not change, and now just click on one of the cases will trigger it.

  Dialog class adds popupEffect and closeEffect properties to modify the impact of each dialogue box pop-up and close

### Other

	Resolve iphone micro-bugs for wide and incorrect bugs

	We can't solve the problem of HTMLpageElement using a map of concentration.



## 3D

- **Engine:**

  Aligning the light image structure from the material to the scene and making it more rational, while maintaining compatibility with the old pattern

  Add site file concept to be loaded using Scene.load(), as detailed in API documents, to be used with the latest Unity export plugin 1.01

  Optimizes the Mesh rendering performance by using the latest Unity Export Plugin 1.01.

  Increased lighting support for topography

  Remove VRScene, use VR mode only for VRCamera, use simpler

  Fixing lights to remove failed Bug from the scene

  

- **Unity plugin:**

  	Optimizing performance and significantly increasing operational efficiency

  	Distinguishing scene from sprite3d

  Add skeletal functions to auto-delete useless bones

  Convert textures to automatically convert resources in exr, dds,tga, psd, gif, bmp, depending on the selection

  Treatment of illegal characters in additional resources

  Fix several Bugs such as SizeOverLifeTime Export Data Error
