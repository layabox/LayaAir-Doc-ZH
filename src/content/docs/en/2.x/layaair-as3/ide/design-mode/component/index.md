---
title: "Component library"
description: "LayaAir 2.x tutorial on Component library."
slug: "layaair-as3/ide/design-mode/component"
draft: true
---

### 1. Overview of Component List

The component library of LayaAirIDE stores common components that come with IDE. They are 2D basic components, Graphics vector components and UI common components. Figures 1, 2 and 3 are shown.

![Figure 1](/zh/2.x/layaair-ts/ide-design-mode-component-1-6de750db.png) <br />


(Figure 1) 2D Foundation Components

![Figure 2](/zh/2.x/layaair-ts/ide-design-mode-component-2-d51a3e66.png)<br / >

(Figure 2) Graphics Vector Component

![Figure 3](/zh/2.x/layaair-ts/ide-design-mode-component-3-bba29855.png)<br / >

(Figure 3) Common UI components



### 2. The Difference between Component Library and Resource Manager

#### 2.1 Storage Location Difference

All components in the component library are stored in the directory where layaairide is located, and belong to the common components of all projects.

Components in Resource Manager are stored in the project directory and are only used by the current project.

#### 2.2 Skin Differentiation

Components stored in the component library are skin-free by default. Set the skin manually as needed after putting it into the scene editor.

The component skin resource is stored in the resource manager. After being put into the scene editor, the corresponding component is identified and distinguished by the prefix of the resource, and the dragged resource is used as the component skin resource.

#### 2.3 Component Type Difference

Component library includes UI component, Graphics vector component and 2D basic (display object) component.

Only UI components are stored in Resource Manager.



### 3. Document reference related to other components

Custom components can also be stored and displayed in component libraries.`Create with IDE`Classified`Production and Use of Custom Components`。



An introduction to each component in the component library is given in`Design model base`Classified`Properties Settings Document`as well as`IDE Component Properties Detailed`The classification is described in detail.



`Resource Manager`There are also introductions related to UI components, such as component naming rules, etc. in the document.`Design model base`Classified`Resource Manager Introduction`。
