---
title: "LayaAirIDE 2.3.0 release notes"
description: "LayaAirIDE 2.3.0 release notes"
slug: "log/layaairide/2-3-0"
draft: true
---

This version updates the corresponding public article note:

[https://mp.weixin.qq.com/s/KtOJRbjvmDSFS-he8ZQxcw](https://mp.weixin.qq.com/s/KtOJRbjvmDSFS-he8ZQxcw)

## Public

   vivo launch new programme with additional vivo subcontracts
    
   Small game release options to add log level to facilitate developers debug

## 3D

- **Repair bug**

   Fixing bugs in the webport.project function source and ut for the same variable

   Fix the sky to show flash screen problems in some devices

   Rehabilitation of Pixel LineSprite 3D method removeLine()BUG

   There may be a bug in fixing the touch control mobile browser 

   Error repairing decomposeTrans RotMatScale function 

   Restoration of the ShurikenParticle Material Tilingoffest attribute

   Rehabilitate StaticBatch to combine multiple calls to BUGs with potential crashes

   Shader 3D adder copile ShaderbyDefinineNames pre-compiling Shader by macro-defined name

   Particle increases the simulationSpeed properties to adjust the particle launch speed

   Add SystemUtils.supportTextureFormat and SystemUtils. SupportRenderTextureFormat detection functions

   Shader add global_SunLight variable, with global solar light variable available

   The post is part of our special coverage "TextureFormat", "RenderTexttureFormat", "RenderTexttureDepthFormat" and "TextFormat's Texture".

   TextureFormat Adds R32G32B32A32Float Texture

   Increase the blendEquation hybrid equation to support ADD, SUBTRACT, REVERSE_SUBTRACT's three lists

   Add Pixel LineSprite to the box

   Add BaseRender to markAs UnStatic function

   Unlimitation of the StaticBatchManager. combine function must mark Stanic as true

   Simplify custom Shader processes and remove parameters associated with elf and material macro definition in SubShader construction functions

   Increase multi-luminescent support, and the scene can be accompanied by any number of multiple light sources of any type.

- **Information for promotion**
   Upgraded macro definition from original number to ShaderDefine type to original registerDefine function to Shader3D.getDefineByName static function using simpler means to refer to the latest custom Shader case of the Network of Officials

   Lighting.glsl amends three light structure properties to lower case

   Upgraded Shader pre-compiling suggests using copile ShaderbyDefinineNames that macro characters are more stable than compile Shader Mask values and do not change values due to registration order adjustments

   The new version of the engine will by default open multi-light rendering mode, which changes Config3D.enbaleMultiLight to false if you want to roll back to single-light mode

   The new version removes the limit that the IOS micro-player platform cannot combine GPU Instance

- **3DUnity**

   Export error to restore sequence frame image in particleTexttureSheetAimation

   Export aligment parameters for the tailings component triailRender

   Fixing the opposite of the particle material UV animation bug

   Export the Direction properties of the capsule physical encirclement box

- **Information for UPPlugin Upgrade**

   Recommended version upgraded to Unity2018.4.7 and version below Unity2018 may not support new version unity plugins

   Upgrade the old version Unity project to directly import Unity2018.4.7

   Exporting the light image requires the LightmapEncode of PlayerSetting in Unity to switch to noormal mode

## IDE

- **Add**

- vivo launch new programme with additional vivo subcontracts

- Small game release options to add log level to facilitate developers debug

- **Optimize**

- js Language, UI Editor Export Code Fits to Es6

- Optimize release of compressed js parameters

- **Repair**

- Fix UI editor known bug
