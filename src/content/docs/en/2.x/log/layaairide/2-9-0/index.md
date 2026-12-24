---
title: "LayaAirIDE 2.9.0 release notes"
description: "LayaAirIDE 2.9.0 release notes"
slug: "log/layaairide/2-9-0"
draft: true
---

This version updates the corresponding article for the public number:

https://mp.weixin.qq.com/s/WTaRqlMISvJQspGXR5MBqg



## 3D：

   Physico-ray detection adds more echo modes, such as positive-and-negative, negative-negative, etc.

   The bug that the Shacher string is cropped according to macro definition was restored and the engine is able to refine the Shacher size according to the Shader macro setup, optimizing the Shacher-compatible performance.

   Recompiled bugs with macro definition repaired

   Removes the photoglsl function from the particle Shader, optimizes the speed at which the particles are compiled and thins out the size of the particle Shader.

   Adjusting post-processing rendering processes to optimize the performance of the post-processing warehouse and restoring the post-processing warehouse with additional bugs that can become more cardy

   Add global Uniform interfaces where developers can directly set global uniform and in all shades significantly increase global Uniform ease and flexibility (specific use to see engines to provide examples from Command Buffer)_BlurryGlass）

   Increase half floating point number textures, optimized by developers to optimize floating point textures to half floating point number textures according to demand, to reduce memory and to accelerate sampling

   SimpleSkinned MeshSprite3D increases data compression mode and supports the use of semi-floating dot textures, optimizing resource size and memory

   The effect material was repaired to support the simpleAimation bug.

   Optimize the Shader code structure and reduce the Shader size

   Optimize bugs that are updated in a particle frame.

   Increased reflective probe function in engines

   Engine Adds Comand Buffer Rendering Structures

   Fixing non-effective bugs in the setup in Scene3D

   Fixing physics to get Gravity bugs

   Optimize the restoration macro definition to add removal code

   Fixing physical joint deleted bugs

   Fix textureCube Load bug

   Repair of bugs in PBR 's high margin peg algorithm

   Fix bugs in particles

   Fix bugs for cannon rotation speed

   Modify the bug with the particle blinking

   There's been an error in fixing the pixelLine line when it was zero.

   Fix the wrong bugs that were removed after the move

   Fix the lights

   Fix static combined line algorithms

## 2D:
   iOS set up mask causing blendmode chaos

   Repair of 2D physical motorjoint.angularoffffset initialization problems

   Fix the type of error that Loader loads the atlas to open texture compression

   The cache test for textureMap was removed from Loader.load execution.

   The debugtool attribute could not be updated.

## Unity plugin: 

   Supports the function to export reflection probe to reflectionProb node at playa

   Supports the export of BoxProject, size, offset, importance properties for ReferenceProbe

   CubeTexture resource to support the export of refractionProbe baking or a set reflective probe

   Adds the SimpleAnimatorTexture data compression mode to export a compressed pre-boiling animation (VIP function) by ticking the file compression in the animation settings

   Add a Laya particle editing page, where developers can only adjust the particle function supported by Laya to facilitate the development of an accurate lay particle in unity.

   I misreported the light-source shadow of the LayaPBR material in Unity.

   Fixing material from Skinned MeshRenderer cannot replace a key to a bug from LayaPBR

   Fix bugs when exporting animator Central Support Properties or missing objects

   Synchronising folder

## IDE:

   Publish function to support the retention of platform files

   Release function, es6toes5 compatible

   Released, restored failed bug call on windows on opensl

   Distribution function, add a Chinese hint when the release folder is occupied

   Compiling script updates, adding hints for error and facilitating developers ' positioning problems

   Fix. Bottom script at lata was wrongly updated bug

   Texture conversion, iOS pvr with weight control and pre-coupling alpha

   Fixing HTMLDivElement's wide display of inaccurate bugs

   View displays all zoom properties

   Texture conversion, compatible atlases

   Update adapter

   Update 3D Physicsdemo

   Fix OPPO pack and drop rpk bug

   Repair of the micro-letter open domain project bug

   No useless lata.js bugs were deleted from the repair ass project
