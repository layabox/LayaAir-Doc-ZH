---
title: "Level Manager"
description: "LayaAir 2.x tutorial on Level Manager."
slug: "layaair-as3/ide/design-mode/hierarchymanager"
draft: true
---

The hierarchy manager is one of the core components of the design pattern, all of which are`Scene Editor`The components in the`Hierarchy`Hierarchical structure is used to show.



### 1. Hierarchical structure

#### The 1.1 level

Unless you choose Dialog when creating UI pages, the root level is View and the ID is 1 for both UI and animation. As shown in Figure 1.

![Figure 1](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-1-83793c1d.png)<br / > (Fig. 1)

#### 1.2 Multilayer Nesting

Hierarchy Manager allows multi-tier nesting. Each parent level begins with a gray triangle label. Clicking on the triangle label expands the hierarchy, as shown in Figure 2.

![Figure 2](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-2-a3272a01.png)<br / > (Fig. 2)

#### 1.3 Hierarchical Structure Optimization

In the hierarchical manager, there are dots of different colors in front of the component icon. The same color represents the same set of nodes. If the color values are different, as shown in Figure 3, then optimization is needed.

![Figure 3](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-3-9c2db0d2.png)< br /> (fig. 3) When the dots of different colors are crossed, they need to be optimized.

The way to optimize is very simple, so that the same color dots in the same level can be arranged together, here is a little trick to note, when dragged to a component, for a straight line, it is at the same level to change the order. If the display is a box when dragging a component, it is dragged to the sublevel of the target component. In addition, the hierarchical order can be changed by shortcut keys.`ctrl+Arrow Key Up`To move up a level,`ctrl+Arrow Down`Move to the next level.

![Figure 4](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-4-fe33967b.png)<br/> (Figure 4)

When the color of the dots is the same after changing the display order of the layers, the optimization goal can be achieved. As shown in Figure 5.

![Figure 5](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-5-83081fcd.png)<br/> (Fig. 5)



### 2. Functions of Hierarchical Manager Panel

#### 2.1 Display and Hide Components

When selected`Hierarchy`Click on the right side of the component`Eye Icon`Meeting**hide**`Scene Editor`Medium**Corresponding components**Click again to unhide. The effect is shown in Figure 6.

![Figure 6](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-6-551dd697.gif)<br/> (Motion 6)

#### 2.2 Locking Components and Unlocking

Selection`Hierarchy`Click on the right side of the component`Lock Icon`Meeting**locking**`Scene Editor`The corresponding component in the lock will be unlocked by clicking again. The effect is shown in Figure 7.

![Motion chart 7](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-7-9ceda375.gif)<br/> (Figure 7)



#### 2.3 Bottom Function Button

The bottom function button of the hierarchy manager is to operate on the whole hierarchy list.

click`Refresh`Button, will refresh the entire hierarchy manager list;

click`Eyes`Buttons will hide or display all the components of the hierarchical manager.

click`Lock`The button will lock or unlock all the components of the hierarchical manager.

The specific effect is shown in Figure 8.

![Figure 8](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-8-e43e8773.gif)<br> (Motion 8)



#### 2.4 Component Finding and Filtering

Components can be found in the hierarchical manager. They can be filtered either by keywords of the original name of the component or by aliases of the component. The effect is shown in Figure 9.

![Figure 9](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-9-2b8de860.png)<br/> (Figure 9)

**Tips: An alias for a component, set by the name attribute of the property setter. It is convenient to find and locate components after setting aliases.**



### 3. Right-click menu operation of hierarchical Manager

#### 3.1 Copy, Paste, Delete Components

After selecting the components in the hierarchical manager, right-click can perform common operations such as copy, clip, delete and paste. As shown in Figure 10.

![Figure 10](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-10-8339f172.png)<br/> (Fig. 10)

**Tips:**You can also use shortcuts`ctrl+c`Reproduction,`ctrl+x`Shearing,`ctrl+v`Paste.`Delete`Delete.

#### 3.2 Conversion and Dispersion Containers

After selecting one or more components, right-click can`Convert to Packaging`As shown in Figure 11.

![Figure 11](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-11-9a83c36e.png)<br/> (Fig. 11)

**Tips:**You can also use shortcuts`ctrl+B`Components`Convert to Packaging`。

Select Container Component, Right-click Select`Disperse containers`The container hierarchy can be released as shown in Figure 12.

![Figure 12](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-12-f079c70f.gif)<br/> (Motion 12)

**Tips:**You can also use shortcuts`ctrl+U`Disintegrate the container.

#### 3.3 Full collection and development

Click on the triangle before the icon to expand or retrieve the components under the current container. Right-click`Put all of it away`and`Expand All`Components at the entire root level can be expanded or retracted, as shown in Figure 13.

![Figure 13](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-13-a6f5736d.gif)<br/> (Figure 13)

#### 3.4 Create Component Nodes

After selecting components, you can quickly create common components by right-clicking menu, right-clicking menu`Create 2D`You can directly create 2D infrastructure components.`Graphics`You can create vector graphics components.`Create UI Component`You can create common UI components that create components in the corresponding component library, as shown in Figure 14.

![Figure 14](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-14-1d64d02f.png)< br / > (Figure 14)

**Tips**:*Right-click component creation corresponds to component libraries, so component creation can also be done through component libraries.*



### 4. Other operations

#### 4.1 Multiple Operations

By holding down Shift, multiple adjacent components at the same level can be selected simultaneously.

Press Ctrl to select multiple adjacent or separated components at the same level at the same time.

#### 4.2 Adding Component Operations

In addition to creating components directly from the right-click menu, you can also create components from`Component Library`as well as`Resource Manager`Components are created in drag-and-drop mode. When multiple components are overlapped in the scene editor for complex scene design, they are directly created by drag-and-drop mode.`Hierarchy`Creating and managing components is a more efficient way of development. Component addition operations are shown in Figure 15.

![Motion chart 15](/zh/2.x/layaair-ts/ide-design-mode-hierarchymanager-15-af07cdf8.gif) <br /> (Model 15)
