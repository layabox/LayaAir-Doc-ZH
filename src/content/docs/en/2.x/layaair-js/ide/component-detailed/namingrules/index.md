---
title: "Component Resource Naming Rules"
description: "LayaAir 2.x tutorial on Component Resource Naming Rules."
slug: "layaair-js/ide/component-detailed/namingrules"
---

In LayaAirIDE, images and components are identified as corresponding components by the resource prefix. For example, the name btn_xxx will be recognized as a button, and the name tab_xxx will be recognized as a Tab component.

### Naming rules for basic components:

| Basic Component Name | Chinese Name of Component | Resource Prefix (Full-Written, Case-insensitive) | Resource Prefix (Abbreviation, Case-insensitive)|
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Label | Text Box | Label | -- ___________|
| TextInput | input box | textinput | input_|
| TextArea | Textfield with scrollbar | textarea | area_|
| Button | Button | button | btn_|
| CheckBox | Multiple Choice Box | Checkbox | Check_|
| Radio | radio box | radio | -- ____________|
| Tab | Label | tab | -- ___________|
| Radio Group | Radio Box Button Group | Radio Group | -- ___________|
| VSlider | Vertical Slider | vslider | -- ___________|
| HSlider | Horizontal slider | hslider | ---.|
| Clip | bitmap slice | clip | --|
| fontclip | font slice | fontclip | --|
| ProgressBar | progress bar | ProgressBar | progress_|
| ComboBox | drop-down box | ComboBox | combo_|
| VScrollBar | Vertical scrollbar | vscrollbar | vscroll_|
| HScrollBar | Horizontal scrollbar | hscrollbar | hscroll_|
| Image | Bitmap | Image | img_|
| Sprite | Wizard | Names that do not follow component rules are considered sprite||

Here are the default component resource correspondence rules for the editor (case-insensitive):

`Label`Component (Text Box): label_xxx;

`TextInput`Components (input box): input_xxx or textinput_xx;

`TextArea`Components (text fields, with scrollbars): area_xxx or textarea_xxx;

`Button`Components (buttons): btn_xxx or button_xxx;

`CheckBox`Components (check boxes): check_xxx or check box_xx;

`Radio`Component (radio box): radio or radio_xxx;

`Tab`Component (label group): tab_xxx;

`RadioGroup`Component (radio box button group): radiogroup_xxx;

`VSlider`Component (vertical slider): vslider_xxx;

`HSlider`Component (horizontal slider): hslider_xxx;

`Clip`Component (bitmap slice): clip_xxx;

`ProgressBar`Components (progress bar): progress_xxx or progressbar_xx;

`ComboBox`Components (drop-down box): combo_xxx or combobox_xx;

`VScrollBar`Components (vertical scrollbar): vscroll_xxx or vscrollbar_xxx;

`HScrollBar`Component (horizontal scrollbar): hscroll_xxx or hscrollbar_xxx;

`Image`Components (graphics components): image_xxx;

Not all of the above rules will be recognized as Sprite.



The following is a sample component picture:

![1](/zh/2.x/layaair-ts/ide-component-detailed-namingrules-1-eec951d6.png)(Figure 1)


The corresponding display in resource manager is as follows:

![2](/zh/2.x/layaair-ts/ide-component-detailed-namingrules-2-1ff476d1.png)(Fig. 2)



### Special components:

Special components need to be composed of multiple pictures. Naming rules add $to distinguish them based on the above rules. There are three main components: ScrollBar, ProgressBar, Slider.

The naming rules for special components are shown in the following figure:

![3](/zh/2.x/layaair-ts/ide-component-detailed-namingrules-3-642f6d66.png)(Fig. 3)

![4](/zh/2.x/layaair-ts/ide-component-detailed-namingrules-4-d28ba80d.png)(Fig. 4)

![5](/zh/2.x/layaair-ts/ide-component-detailed-namingrules-5-ec17938c.png)(Fig. 5)



### Container components

Container components (Box, List, Tab, RadioGroup, ViewStack, Panel, HBox, VBox, Tree) do not need corresponding resources by default and can be converted by shortcut key Ctrl+B. As shown in the following figure:

![6](/zh/2.x/layaair-ts/ide-component-detailed-namingrules-6-b5efdbb5.png)(Fig. 6)
