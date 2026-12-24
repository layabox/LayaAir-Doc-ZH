---
title: "Component Name Rule"
description: "LayaAir 1.x documentation for Component Name Rule."
slug: "layaair-as3/ide/component-detailed/namingrules"
draft: true
---

In LayaAirIDE, pictures and components, the editor will identify the corresponding components according to the resource prefix. For example, name btn_xx will be recognized as a button and named tab_xx will be recognised as a Tab component.

### Basic component naming rules:

The following are the default component resource matching rules for the editor (without case-sensitive):

`Label`Component (text frame): Labor_xxx；

`TextInput`Component (Input Box): input_xx or textinput_xxx；

`TextArea`Component (text domain with scrollbar): area_xx or texttarea_xxx；

`Button`Component (button): btn_xx or Button_xxx；

`CheckBox`Component (Multiple box): check_xx or checkbox_xxx；

`Radio`Component (single box): radio or radio_xxx；

`Tab`Component (label group): tab_xxx；

`RadioGroup`Component (single box button group): radiogroup_xxx；

`VSlider`Component (vertical slider): valider_xxx；

`HSlider`Component (hierarchical slider): hslider_xxx；

`Clip`Component (pixel slice):_xxx；

`ProgressBar`Component (Progress): progress_xx or progressbar_xxx；

`ComboBox`Component (down frame): combo_xx or combobox_xxx；

`VScrollBar`Component (vertical scrollbar): vscroll_xx or vscrollbar_xxx；

`HScrollBar`Component (Helster Scrollbar): hscroll_xx or hscrollbar_xxx；

`Image`Component (figured component): If it is not a rule above, it will be identified as an Image component.



The following is an illustrative component picture:

![1](/zh/1.x/layaair-as3/ide-component-detailed-namingrules-1-1d63b6f6.png)(Figure 1)

For example, the following should be shown in the resource manager:

![2](/zh/1.x/layaair-as3/ide-component-detailed-namingrules-2-d289daa7.png)(Figure 2)



### Special components:

Special components require multiple graphic compositions and the naming rules add a distinction between three components: Scroll Bar, Progress Bar, Slider, and the above rules.

The special component naming rules are shown in the following graphs:

![3](/zh/1.x/layaair-as3/ide-component-detailed-namingrules-3-9ea3c9c6.png)(Figure 3)

![4](/zh/1.x/layaair-as3/ide-component-detailed-namingrules-4-9bc09ec7.png)(Figure 4)

![5](/zh/1.x/layaair-as3/ide-component-detailed-namingrules-5-f743b8c2.png)(Figure 5)



### Packaging assembly

Packaging assemblies (Box, List, Tab, RadioGroup,ViewStack, Panel, HBox, VBox, Tree) by default do not require resources and can be converted using the shortcut Ctrl+B. As shown in the figure below:

![6](/zh/1.x/layaair-as3/ide-component-detailed-namingrules-6-bdfa95e3.png)(Figure 6)
