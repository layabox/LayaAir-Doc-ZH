---
title: "Tab Attribute Details"
description: "LayaAir 2.x tutorial on Tab Attribute Details."
slug: "layaair-as3/ide/component-detailed/tab"
draft: true
---

> Since many component attributes are generic, common and generic component attributes are`Inspector`This is described in the document. Read the property setter documentation before reading this article.

## 1. Understanding Tab components

### 1.1 Role of Tab Components

Tab components are used to define tab button groups, such as multi-page switching display. As shown in Figure 1.

![Motion chart 1](/zh/2.x/layaair-ts/ide-component-detailed-tab-1-b2590d07.gif)<br/> (Fig. 1)

### 1.2 Skin Specification for Tab Components

The skin of the Tab component is`tab`Or to`tab_`Name the prefix. For skin design specifications, it is a bimorph or trimorph graph with vertical equivalence, as shown in Figure 2.

![Figure 2](/zh/2.x/layaair-ts/ide-component-detailed-tab-2-27875d5b.png)<br/> (Figure 2) Trimorphic Tab Skin

*Tips: The skin of the Tab component can't use the Nine-palace property, so it's important to determine the actual application size when designing the resource.*

### 1.3 Introduction to API of Tab Component

For an introduction to the API of Tab components, please refer to[http://layaair.ldc.layabox.com/api/index.html?category=Core&class=laya.ui.Tab](/docs/en/2.x/api/Tab.html)



## 2. Creating Tab Components through LayaAirIDE

### 2.1 Create Tab


Click Selection`Resource Manager`The Tab component resource in the page is dragged to the scene editor, which successfully creates a Tab component in the page. As shown in Figure 3.

![Motion chart 3](/zh/2.x/layaair-ts/ide-component-detailed-tab-3-b08737fc.gif)<br/>(Moved figure 3)







### 2.2 Add labels through labels

As shown in Figure 3, there are only two tags in the default Tab component. If you want to add a label, you just need to add a new label in the labels attribute. Modifying the text content of the labels is also set in the attribute. The operation is shown in Figure 4-1.

![Figure 4-1](/zh/2.x/layaair-ts/ide-component-detailed-tab-4-1-9609a58c.gif)<br/> (Motion 4-1)



### 2.3 Change Tab Component Layout Direction and Spacing

Tab components default to horizontal layout (* horizontal *), by changing the direction attribute, achieve vertical layout (* vertical *).**Setting distance**It can be implemented through the space attribute. As shown in Figure 4-2.
![Figure 4-2](/zh/2.x/layaair-ts/ide-component-detailed-tab-4-2-fb4bf3f9.gif) 

(Motion 4-2)

### 2.4 Set default options for radio box group Tab

The selectedIndex property is used to change the index value of the Tab component. When the default is not set, no option is selected. If you want to set the default label option of the Tab component, you can set the attribute value of selectedIndex, 0 is the first label, 1 is the second label... And so on. The operation effect is shown in Figure 4-3.

![Figure 4-3](/zh/2.x/layaair-ts/ide-component-detailed-tab-4-3-7c2cab71.gif) 

(Motion 4-3)



## 3. Custom Tab Components

In the previous example, we used the same Tab resource to generate three Tab components by setting labels. However, in the actual game, there are different requirements for Tag style in the same Tab component, so the way of setting up labels can not achieve the effect. At this time, we need to use the way of custom Tab component. For example, the effect shown in Figure 5.



![Photo 5.gif](/zh/2.x/layaair-ts/ide-component-detailed-tab-5-52166b49.gif)<br/> (Figure 5)







### 3.1 Preparing Art Resources

Next, we use three different two-state art resources to customize the Tab component. The image resources are shown in Figure 6.



 ![Photo 5.png](/zh/2.x/layaair-ts/ide-component-detailed-tab-6-e8aa681b.png)<br/> (Fig. 6)

**Tips**:

Special attention should be paid to the naming rules of pictures. In custom Tab components, we use a combination of button components, which can not be used directly.`Tab`Naming rules for components. have access to`Button`Component,`CheckBox`Component,`Radio`Naming rules for components. The BTN prefix used in Figure 6 is the naming rule for Button components.



### 3.2 Make buttons in IDE

Copy the resource to the resource manager folder of the project, then drag and drop the Button component from the resource manager to the scene editor one by one in the IDE. Modify the name attribute of each Radio component from left to right in order to "item0, item1, item2...". (If the name attribute is not added according to this rule, the generated Tab component is invalid and cannot be corrected. Frequent operation. In addition, since resources are bimorphic, the stateNum attribute value needs to be set to 2. When the text of the label attribute is set, the effect is shown in Figure 7.

![Photo 6.png](/zh/2.x/layaair-ts/ide-component-detailed-tab-7-1c0736c2.png)<br/> (Figure 7)



### 3.3 Converted to Tab Container Component

After adjusting the attributes, select three button components and press the shortcut key`Ctrl+B`Choice`Tab`Container components, Click`OK`Complete the transformation (Figure 8).

![Photo 7.png](/zh/2.x/layaair-ts/ide-component-detailed-tab-8-b495e0bc.png)<br/> (Figure 8)



After successful conversion, adjust the default index selectedIndex to 0 (the first Tab tag), the space between radio boxes to 4, and the direction can be set horizontally or not, as shown in Figure 9.

![Photo 8.png](/zh/2.x/layaair-ts/ide-component-detailed-tab-9-ebf34ed1.png)<br/> (Figure 9)

From the above steps, we can see that the custom Tab component has been successfully made. By default, the first check box is selected and switched to its third frame selection state, while the other check boxes are the first frame unselected state.
