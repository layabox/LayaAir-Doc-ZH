---
title: "Option Box"
description: "In the classic UI system of the LayaAir engine, there are four components with different applications: the drop-down box ComboBox, the single box Radio, the single box group RadioGroup, and the checkbox CheckBox."
slug: "ide/uieditor/uicomponent/optionbox"
---

> Author: Charley

Yes.`LayaAir` A classic engine.`UI` system, the option box function has four different application settings, each with a component: drop down the option box `ComboBox` Single box `Radio` Single Box Group `RadioGroup`、 checkbox `CheckBox`。

<span id="1下拉选项框combobox"></span>

### 1. Drop-down options box `ComboBox`

Draws the option box to list all options through the drop-down list, from which the user selects an option to display the result and triggers the relevant logic.

A scenario that often needs to be selected in multiple settings, such as menu selection, difficulty selection, setting options, etc.

**For more information, see [Drop-down option box](/ide/uieditor/uicomponent/combobox/)》**



<span id="2单选框按钮radio"></span>

### 2, single box buttons (`Radio`)

The single box button is the status switch button that inherits the self-button component, acronym **Single Box**.

Single boxes are not usually used independently, but in conjunction with `RadioGroup`.

**Single Box** Can't switch the selected status by repeatedly clicking like **checkbox**.

Its selection status can be changed only by **Mouse Selection** (stay selected) or **Changes by code**.

**For more information, see [Single box](/ide/uieditor/uicomponent/radio/)》**



<span id="3单选框组容器radiogroup"></span>

### 3. Single box group packagings (`RadioGroup`)

The single box group is a container component to accommodate multiple single box buttons and achieve mutual rejection by internal logic. 

In the same **Single box group container**, the user can only select one single box button at a time, and the others automatically cancel the selection. Such an exclusive single selection logic achieves the **Select Only** effect without the manual preparation of the control code.

**For more information, see [Single box group container](/ide/uieditor/uicomponent/radiogroup/)》**



<span id="4复选框按钮checkbox"></span>

### 4. Checkbox button (`CheckBox`)

The checkbox button also inherits its own button, a status button that can be changed repeatedly to the selected state, short **checkbox**.

Unlike a single box that is hardly independent, the checkbox can be used either independently or in multiple combinations.

Users can do so by repeatedly clicking **Select to switch to unselected status**.

Checkbox applies to scenarios that require **Multiple** or **Free Switch**, such as game settings, options confirmation, etc.

Also known as **Multiple Box Buttons**, as it is often used for multiple operations.

**For more information, see [checkbox  component](/ide/uieditor/uicomponent/checkbox/)》**

