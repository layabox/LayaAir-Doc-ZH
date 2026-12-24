---
title: "Preset use"
description: "LayaAir 1.x documentation for Preset use."
slug: "layaair-as3/ide/use-ide/presetuse"
draft: true
---

In project development, this is often the case:

1. In setting the item, art defines a series of standard font colours, character numbers, applied in various UIs, and one day art suddenly says that it is necessary to change the default font colours, numbering, and the bitter UI maker needs to modify all interfaces once, which would be very cumbersome.**In such cases, the default attribute settings or presets can be easily addressed and one place can be changed to affect the global picture.**

2. Different interfaces, where there are local modules and the logical code is the same,**Use page embedded +runtime (page logic class) to handle it easily**

3. Different interfaces have the same layout in part and want to be modified once, and multiple interfaces change the same layout.**Use of page nests and presets to respond to this situation is easy to cope with**

In response to similar needs, LayaAirIDE offers three options:

**1. Resource Default Properties Settings** (Default values set for individual components, global changes effective)

**2.UI component preset** (Save local UI layouts as presets, drag to another page, modify preset properties, global effect)

**Page nesting** (Save local UI as page, then drag into another page and runtime, and re-use logic)

This paper will describe how these three presets are used.

### I. Resource Default Properties Settings

1. Select a resource in the resource panel and double-click to open the resource attribute settings panel, as shown in moving figure I:

![1](/zh/1.x/layaair-as3/ide-use-ide-presetuse-1-5a73705b.gif)(Figure 1)

2. Preset component attribute values in the default global context, as illustrated by the example, directly to attribute setting values (**Note: No spaces available before and after the equal =**As shown in Figure 2:

![2](/zh/1.x/layaair-as3/ide-use-ide-presetuse-2-5c1654de.png)(Figure 2)

The effects are shown as follows:

![3](/zh/1.x/layaair-as3/ide-use-ide-presetuse-3-234c5b7b.png)(Figure 3)

If a place does not want to use preset information, you can drag the preset component directly to the UI page and change the properties value in the property bar to overwrite the default value.

**Advantages: you can set a nine-mode grid and a picture type for a component, set a font color, a number, and then drag into more than one place**

**Disadvantage: Only individual components can be preset, not custom elements of a combination.**



### Pre-set of components II.UI

1. Here we produce a custom Box preset component that sets the properties to be used for the elements on the page that are to be made into the predefined component, and selects and presses the shortcut Ctal+B to the Box component (the developers can convert to the corresponding component according to their own needs). As shown in figure 4:

![4](/zh/1.x/layaair-as3/ide-use-ide-presetuse-4-dac65c5d.png)(Figure 4)

2. Drag the converted Box component from the hierarchical directory into the resource list to generate the preset component. As shown in figure 5 below:

![5](/zh/1.x/layaair-as3/ide-use-ide-presetuse-5-b252b7b8.gif)</br>(Figure 5)

It can be seen from figure 5 that when custom components are made into predefined components, a component with a.prefab as a suffix will be generated in the resource panel, and the color of the Box component in the UI interface will change (this color represents the component as a custom preset).

3. If you want to change the properties of a preset component in a interface, you can double-click on the component on the UI interface. As shown in Figure 6:

![6](/zh/1.x/layaair-as3/ide-use-ide-presetuse-6-3abcdd58.png)(Figure 6)

**Advantages: The properties can be modified by clicking directly on the current page to sublevel; components are still displayed on the UI interface after the preset**

**Disadvantages: The component has been predefined within which no new elements can be added and only the values in the component properties panel can be modified**



### iii. Page nesting

In project development, there is sometimes a UI page that is used in multiple locations (without code addition). In LayaAirIDE, you can drag a UI page directly to another UI page.

As shown in figure 7, figure 8:

![7](/zh/1.x/layaair-as3/ide-use-ide-presetuse-7-c1d2ae85.png)(figure 7)

![8](/zh/1.x/layaair-as3/ide-use-ide-presetuse-8-206d6b00.gif)(Figure 8)

In figure 8, we put the UI page directly in drag-and-drop form in another UI page, which is the UI page nesting

**Excellent: New elements can be added to the page at random**

**Poor: The properties of the components cannot be modified on a page, only double-click into the UVIEW page to modify them; once modified, all the places used change.**



**Concluding remarks**

**The three common advantages of preset are to reduce the operation of duplicate changes. If preset components (or pages) are used at different interfaces, direct changes are made to preset components (or pages), where they are used.**
