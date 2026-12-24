---
title: "Trailing"
description: "The Trail Renderer is used to create a trailing effect behind objects in the scene to represent them moving around. The afterimage that appears at the position of the moving path of the object is a trailing effect."
slug: "ide/component/trail"
---

<span id="一概述"></span>

## 1. Overview

The Trail Renderer is used to create a trailing effect behind objects in the scene to represent them moving around. The afterimage that appears at the position of the moving path of the object is a trailing effect.

<img src="/zh/3.0/ide/component-trail-1-1.webp" alt="img" style="zoom: 50%;" />   

(Animation 1-1)

As shown in the animation 1-1, this is a cube that rotates on its own, with a trailing effect around it. Let's take a look at how to create and use trailing in the IDE



<span id="二ide中创建与使用"></span>

## 2. Creation and use in IDE

<span id="21-创建拖尾对象"></span>

### 2.1 Create a trailing object

In the Hierarchy window of a 3D scene, you can create a trailing object under any node or in a blank position by right-clicking the mouse, as shown in animation 2-1.

<img src="/zh/3.0/ide/component-trail-2-1.gif" style="zoom: 43%;" /> 

(Animation 2-1)

You can’t see any effect on the trailing object created at this time. In fact, it creates an empty node and adds the Trail Renderer component. Let’s learn about the component information.



<span id="22-属性设置"></span>

### 2.2 Property settings

As shown in Figure 2-2, the trailing renderer has the following properties

<img src="/zh/3.0/ide/component-trail-2-2.png" style="zoom:50%;" /> 

(Figures 2-2)

Because `Trail Renderer` component is inherited from `Base Renderer` component, the drag-over renderer itself has some foundation, as shown in figure 2-3.

<img src="/zh/3.0/ide/component-trail-2-3.png" style="zoom:50%;" />  

(Figures 2-3)

Receive shadow `Receive Shadow`, generate shadow settings `Cast Shadow` and lightmap scale and deflection base



<span id="23-拖尾材质"></span>

### 2.3 Trailing material

The matrinal used for dragging ends, that is, to use `Laya.Trail` This Shader.

<span id="231-创建材质"></span>

#### 2.3.1 Create Material

First we build a new Material under Asset, and by default, the Shader of Material is BlinnPhong, and then we modify Shader, as shown in figure 2-4 of the figure.

<img src="/zh/3.0/ide/component-trail-2-4.webp" style="zoom: 50%;" /> 

(Animation 2-4)



<span id="232-材质贴图"></span>

#### 2.3.2 Material map

As shown in Figure 2-5, the material with Laya.Trail Shader has the following attributes:

<img src="/zh/3.0/ide/component-trail-2-5.png" alt="image-20221226104854987" style="zoom:50%;" /> 

(Figures 2-5)

Here we mainly focus on the texture map of the trailing effect, such as the effect in the example of animation 1-1. If you need to create a trailing effect, you need a texture map of the trailing effect, as shown in Figure 2-6.

![](/zh/3.0/ide/component-trail-2-6.jpg) 

(Figures 2-6)

We next drag the texture map into the material, as shown in Figure 2-7, so that the trailing map is configured

<img src="/zh/3.0/ide/component-trail-2-7.webp" style="zoom:50%;" />

(Animation 2-7)



<span id="233-纹理颜色"></span>

#### 2.3.3 Texture color

We want the trailing effect to be a gray smoke-like effect, then we need to set the color of the material, as shown in Figure 2-8, select the gray color and change the transparency to 55

<img src="/zh/3.0/ide/component-trail-2-8.png" alt="image-20221226105620269" style="zoom: 50%;" />  

(Figures 2-8)

That's how the color is set. And we need to change it. `Material Render Mode` Yes. `Additive` Mode to make black colors in texture Map pure and transparent and change `Cull` Yes. `Off` as shown in figures 2-9

<img src="/zh/3.0/ide/component-trail-2-9.png" alt="image-20221226115732845" style="zoom:50%;" /> 

(Figures 2-9)

After this modification, the effect will be as shown in the animation 2-10.

<img src="/zh/3.0/ide/component-trail-2-10.gif" style="zoom:50%;" /> 

(Animation 2-10)



<span id="24-拖尾过滤器"></span>

### 2.4 Trailing filter

The trailing material can specify the trailing texture effect, transparency method, etc., but the trailing filter can only set the trailing time, trajectory, length, etc., just like the 3D particle system, as shown in Figure 2-11

<img src="/zh/3.0/ide/component-trail-2-11.png" alt="image-20221226105829772" style="zoom:55%;" />  

(Figure 2-11)



<span id="241-淡出时间"></span>

#### 2.4.1 Fade out time

`Time`: The longer you fade, the longer you slip.

The default is 5 seconds, and it will disappear after 5 seconds, as shown in the animation 2-12.

<img src="/zh/3.0/ide/component-trail-2-12.webp" style="zoom:50%;" /> 

(Animation 2-12)

But we can adjust the time to 1 second, as shown in animation 2-13

<img src="/zh/3.0/ide/component-trail-2-13.gif" style="zoom:50%;" /> 

(Animation 2-13)



<span id="242-轨迹准线"></span>

#### 2.4.2 Track alignment

`Alignment`: Set the direction of the trajectory

​	`VIEW`: Track to camera

`TransformZ`: Trails are changing to it from component Z axis



<span id="243-最小距离"></span>

#### 2.4.3 Minimum distance

`Min Vertex Distance`: Get the minimum distance between the old and new vertexes, which is actually the minimum drag end segment distance, which corresponds to the length of the drag end

You can determine the distance (in world units) that the game object to which the trajectory is applied must travel before a new segment is added to the path. A smaller value like 0.1 will create track segments more frequently, resulting in a smoother track. Larger values ​​like 1.5 create track segments that are more jagged in appearance. Additionally, wider trajectories can suffer from visual artifacts when vertices are very close together and trajectories change direction significantly over short distances.

> Note: For performance reasons, it is advisable to use the maximum possible value to achieve the effect to be created



<span id="244-宽度设置"></span>

#### 2.4.4 Width setting

`Width`: The width and curve values control the width of the trajectory along its length.

The curve is sampled at each vertex, so its accuracy is limited by the number of vertices in the trajectory. The total width of the track is controlled by the width value.

As shown in the animation 2-9, we can add curve nodes by double-clicking the red line with the mouse, adjust the curve angle through the white rotation axis, and delete the red nodes by double-clicking the mouse.

<img src="/zh/3.0/ide/component-trail-2-14.webp" style="zoom:50%;" />  

(Animation 2-14)



<span id="245-颜色设置"></span>

#### 2.4.5 Color settings

`Color`: set up in colorGradient format, with two optional models

`Fixed` Fixed mode

​	`Blend`  blend mode

As shown in Figure 2-15, the color settings are from translucent to white, and finally to translucent.

<img src="/zh/3.0/ide/component-trail-2-15.png" alt="image-20221226111319095" style="zoom:50%;" />  

(Figures 2-15) 



<span id="246-纹理模式"></span>

#### 2.4.6 Texture mode

`texture Mode`: texture mode, same as normal texture mode

`Stretch`: The whole length of the track can be applied

`Tile`: Tilting the length of the trajectory

Usually we use Stretch mainly to apply the effect of a map change.

As shown in the animation 2-16, the effect of using Tile tiling is

<img src="/zh/3.0/ide/component-trail-2-16.webp" style="zoom:50%;" /> 

(Animation 2-16)

Finally, we chose Stretch as the trailing effect, as shown in animation 2-17

<img src="/zh/3.0/ide/component-trail-2-17.webp" style="zoom:50%;" /> 

(Animation 2-17)



At this point, the trailing renderer has been introduced. Combined with the use of the animation editor, the object can move in the scene, so that the trailing effect can be seen. Developers can make good use of the trailing renderer to create Effects like smoke, afterimages, etc.!







 





