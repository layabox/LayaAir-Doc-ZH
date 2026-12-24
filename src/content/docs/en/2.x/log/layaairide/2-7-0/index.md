---
title: "LayaAirIDE 2.7.0 release notes"
description: "LayaAirIDE 2.7.0 release notes"
slug: "log/layaairide/2-7-0"
draft: true
---

This version updates the corresponding public article note:

https://mp.weixin.qq.com/s/Q3fXIslZRLYKRPrZmWIOcw

## 2D:

   mouse pointerbug fixed

   Physics richbody able bug fixed

   Sprite directly displays texture bug match

   Unfull text display under specific conditions of micro-mail


## 3D：

   Rendering:

   Add a spotlight shadowing SpotMap to enable developers to customize the spot shadow

   Increases the macro of the spotShadow effect to control the shadow mass and enhances the rendering effect

   Rehabilitate particles under safar browser and iOS resulting in a misdirection of buffer bug


## Physical:

   Physical addition of the Joant node base class to achieve a wide range of physical constraints

   Add interfaces to obtain binding force, Torque to facilitate access to binding forces

   Adding the unJointBreak event to the Script 3D category would break the constraints and call event when the binding exceeds the limits

   Physical components add binding query properties to the physical component constaintRigidbodyA and constaintRigidbodyB to facilitate the search for their relevant binding names.

   Supported cross-Joint constraint

   Support ConfigurableJoint constraint, which is self-defined and can be used by developers to set six degrees of freedom according to their own needs, and which achieves all binding functions

   Supports Unity's export of sixedJoint and ConfigurableJoint components, and developers can export one key to the laya engine

   Add a lightweight physical engine cannon.js to give developers more options

      (1) Cannon physical ray detection
    
      (2) Cannon physical collision detection
    
      (3) Cannon Physicsbox, space, compoundCollider
    
      (4) Cannon Physics Trigger Implementation
    
      (5) Cannon Physical Shape Scale Achieved
    
      (6) Physical collision event, trigger event realization
    
      (7) Cannon physical properties (ball, friction, etc.)    
    
      (8)CannonCollide Adds a localoffeste attribute      

## Unity plugin:

   1. Increase Export of Cast Shadow / Document Shadows Properties
      Cast Shadow Support On/ Off
The light-related light settings do not support export for the time being and need to be set separately in the engine

   2. Adding ios texture compression level settings (high-quality photo export would take a lot of time)

   3. Add a new export physical FixedJoint component

   4. Add a new export physical ConfigurableJoint component

   5. Rehabilitation of the initialization of Render Queue

   6. Add export support attribute table to be built in plugins where developers can find export properties supported by this version

   7. Increase Export of Skin MeshEner Properties

   8. Reconstructs the export process of the texture compression, which produces the output of the compressed texture progress

## IDE:

   Support vivo engine plugin

   Release, support direct use of Min engine library without manual changes in index.js

   New Project by Default Add.gitignore

   UI Editor, add Runtime Suffix

   Show clearer help menu version numbers

   Remove useless files from the new example demo

   UI Editor, hide unrelated files under Script  

   b Station, release panel ticking compiled failed bug fixed

   UI editor partial picture display bug fixed

   Release, micro-mail, qq engine plugin, comma, semi-bug fixed in js
