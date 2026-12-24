---
title: "2D"
description: "LayaAir 1.x documentation for 2D."
slug: "log/layaair/1-7-0"
draft: true
---

Add a new debug tool, a clearer node tree, and change node properties to take effect immediately (test version)

![debugpanel](/zh/1.x/log/layaair-debugpanel-369c3e06.jpg)

Increased support from Woker Loader, when the worker Loader is turned on, the images are loaded using Woker to load them, which can significantly reduce the Carton phenomenon in the game, and open by setting the worker Loader.enable()

More help please look at the curriculum.

## Enhanced Dialog function:

Add an asymmetric Dialog class to allow dialog to load the Atlas resource or network request before opening

Eject a custom waiting interface when adding an astral load to Dialog

Add to prevent double-clicking from popup through windows

Adds animated support for popup and closing dialogue boxes with effects that can be customised or closed

Increase mode window clicks on edge areas to achieve closing dialogue box function (can close)

Increase display order by mouse click between dialogue boxes (can close)

Add dialogue box based on sorter sorting support

Increases the grouping of dialogue boxes, which can be based on the group management dialogue box

Improve the algorithms of the GetBounds process textture with cropping to make it more accurate

And then when it started, it started playing the background music that was already running.

Fixing the bug at Timer's start may not be accurate

When the stage focus is no longer on stage, stage does not receive the keyboard event.

Fix Tween.from first scintillation bug

Repair of WebGL selected bugs

### 3D

Add Shader pre-recording and debugging mode

Dynamically optimize the total particle Shader code to solve the problem of the low-end GPU Shader capacity hyperbole

Add the AttchPoint component complete back

Optimize Transform3D performance

Unified Mathematical Library Clone Interface

Rehabilitate light from elf clones

Rehabilitation of BoundFrustum Mathematics Library BUG
