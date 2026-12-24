---
title: "Scene Editor"
description: "LayaAir 2.x tutorial on Scene Editor."
slug: "layaair-as3/ide/design-mode/scene"
draft: true
---

Scene Editor is the core work area of UI, animation and other content creation. As shown in Figure 1, we can select and place controls, composite containers and so on in Scene Editor. When we select the component in the scene editor, we can also modify the location, rotation, scaling, size and other properties of the component in the property setter to get a preview of the scene effect of WYSIWYG.

![Photo 1.png](/zh/2.x/layaair-ts/ide-design-mode-scene-1-977832b0.png)<br / >
(Fig. 1)



## 1. Introduction of Views

#### 1.1 View Operation

You can move and locate the view of the scene editor by doing the following:

1. Hold on`Right mouse button`Or hold down`Mouse Wheel`You can drag and drop a moving view.

2. Shortcut keys`Ctrl + +`or`Mouse Wheel Forward`The view can be enlarged.

3. Shortcut keys`Ctrl + -`Or the mouse wheel can be turned back to narrow the view.

4. Shortcut keys`Ctrl + 0`The original scale view can be restored to 100%.

When viewing, you can see the zoom scale prompt in the lower right corner of the UI Scene Editor. The related operations are shown in Figure 2.

![Motion Figure 2](/zh/2.x/layaair-ts/ide-design-mode-scene-2-6e985bbf.gif)  <br /> (Moved figure 2)







#### Constraint box for 1.2 components

Components can see the constraint box (red and nodal wireframe) when the mouse is selected, and the rectangular area of the constraint box represents the size attribute size of the component. Any node in a point can directly change the size of the component.

![Motion chart 3](/zh/2.x/layaair-ts/ide-design-mode-scene-3-8d529e3e.gif)<br/> (Motion 3)

**Tips**Even if the control does not contain an image rendering component (such as Sprite), you can set the size attribute for the control.



#### 1.3 Multiple Selected Nodes

Press and drag the left mouse button in the scene editor to draw a rectangular selection box with red lines. When the mouse button is released, the same layer components in the selection box will be selected. You can change the area of the selection box by sliding the mouse freely before releasing the mouse button. The operation effect is shown in Figure 4.

![Motion chart 4](/zh/2.x/layaair-ts/ide-design-mode-scene-4-43e2f17f.gif)<br/> (Motion 4)



#### 1.4 Arrangement of nodes using alignment tools

The core function of the scene editor is to edit and arrange the visible elements in the scene in a WYSIWYG manner. We can also quickly deploy scene nodes through a series of alignment tools above the main window toolbar.

![Picture 5](/zh/2.x/layaair-ts/ide-design-mode-scene-5-0208eade.png)<br> (Fig. 5)

**Tips**For an introduction to the use of specific alignment tools, please refer to`Introduction to Toolbars`File.
