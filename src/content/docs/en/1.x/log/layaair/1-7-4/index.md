---
title: "2D"
description: "LayaAir 1.x documentation for 2D."
slug: "log/layaair/1-7-4"
draft: true
---

### New identity

Add automatic recognition of suffix when load of LoaderManager batch

LoaderManager increases setGroup and ClearResByGroup methods to facilitate group-based loading and management

Animation increased its support for IDE animations, and the first frame of the animation was shown by default when the animation was loaded

The Sprite class ' s GetGraphicBounds method adds parameters for using the real area of the picture

Whether or not increased voice release will be judged in ios, avoiding misreporting of attempts to release sound resources on non-ios platforms

Node removes all time listening while destroying it.

Optimize the display effect of 9 m3 when the width is less than the minimum value of 9 m3

Dialog adds onOpened and onClosed, triggers after opening animated and closing dialogue boxes, respectively

### Fix Bug

Fix some mobile browser mouseout triggering abnormal bugs



## 3D

### New identity

Adjust and optimize Transform3D.ookAt() interfaces to make them more rational and to restore their BUGs

Adjusting the hyperspace treatment of particle-related key frame properties to no more forced crashes, auto-repair to avoid producing related BUGs, and giving warning reminders

Adjust the Laya3Dinit initialization parameters to avoid an abnormal flash screen BUG from some low-end machines

Adjusting the skeletal super-engine rendering mechanism to no longer force multiple sub-Meshs, maintaining the original purpose of the art model, and making sense (to match the new U3D export plugin to be released)

### Fix Bug

Add or remove BUG by restoring active properties

Fixing the active properties of BUC caused by elf cloning methods

Fixing engine interior references for BUG caused by Transform3D.worldMatrix properties settings
