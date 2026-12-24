---
title: "Layout Containers"
description: "Author: Gu Zhu"
slug: "ide/uieditor/fairygui/layout"
---

Author: Gu Zhu

A layout container is another common mode when making UI interfaces that are self-adapted to resolution. A layout container generally refers to GBox, but its derivatives such as Gpanel and GList also have the same function.

<span id="一编辑器操作"></span>

### I. EDITOR OPERATION

<img src="/zh/3.3/ide/uieditor-fairygui-layout-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)


- `Type` Layout type
  - `None` Do not turn the layout on. Subnode is free to keep their original positions and dimensions.
  - `Single Column ` Every line of an intem, vertically arranged.
  - `Single Row` Each column is a unit, arranged horizontally.
  - `FlowX` Item is arranged horizontally and continues to be arranged automatically by the line break at the edge of the view, right side or by the number of columns specified.
  - `FlowY` Item is vertically organized, reaching the edge of the bottom of the eye or reaching the number of lines specified, and returning to the top to open a new row to continue the order.
- `Rows` This option only works for the style type layout. If a value greater than 0 is set, the number of columns reaches the set value before opening a new column.
- `Columns` This option only works for the styleX layout type. If a value greater than 0 is set, the number of rows reaches the set value.
- `Row Gap` Distance between rows. It can be negative.
- `Column Gap` Distance between columns. It can be negative.
- `Padding` Set the four-direction space within the container.
- `Align` Aligning in horizontal direction.
- `Valign` Aligns in vertical direction.
- `Fold Invisibles` If a tick is ticked, it will not leave a place for an item when it is invisible (visible=false) when it is laid, i.e. when it is typed; if it is not ticked, it will leave a place for the item, and the effect is a blank position.
- `Min Child Size` When the size of a sub node is automatically changed according to the layout parameter, it is not less than the value set here. For example, if there is a 30 here and a node is required to have a width of 10 when arranging, the last width of node is set to 30.
- `Scroll Item To View On Click` After ticking, when clicking on an item, if the item is in partial display state, it will automatically be rolled to the whole item display.
- `Stretch X` Scale operation in horizontal direction.
  - `None` Do not use scale. This means that it doesn't change its width.
  - `Stretch` Scale. For example, hypothetical layout type `Single Column`, i.e., there is only one item in each row, so the width of this item is set to the width of the visual mouth.
  - `Resize to Fit` Adjusts the width of the view to the maximum value of all antem width in the appropriate horizontal direction. For example, assuming that the layout type is `Single Column`, i.e. there is only one antem in each row, then the width of the antem will not change and the width of the watch will be set to the maximum for all antem.
- `Stretch Y` Operation scale in vertical direction. Reference `Stretch X`.
- `Stretch Params X` Parameters when scale is conducted horizontally. This is a array of columns corresponding to the same sequence for each element, i.e. the first element is applied to the layout of the first column, the second element is applied to the layout of the second column, and so on. Note that if a column is for `Fold Invisibles` This results in non-visibility and non-location and does not affect the correspondence of the array elements to the columns.
  - `Ratio` Sets the scale. Assuming a 0.5, the corresponding list is 50% width in the horizontal direction.
  - `Piority` Set priority. When running, this value is standardized to one of three values (-1, 0, 1). When the width of the unit is greater than or less wide than the width of the column, the width of the priority level is adjusted first. For example, assuming that there are two levels of the item in a row, their width is 100, their width is 300, and if there is no Pioority, the width of the two elements is 150; if the second element is 1 the width of the first element is 100 and the second is 200.
  - `Min` Sets the minimum value. The width of the item in this column is not less than this value.
  - `Max` Sets the maximum value. The width of the item in this column is not greater.
  - `Fixed` indicates that the width of this column is fixed. The width of the item will remain unchanged.
- `Stretch Params Y` Parameter when scale is carried in vertical direction.`Stretch Params X` 。

<span id="二常用api"></span>

### ii. Common API use

When you change the layout of the playout format, the layout container is automatically marked as dirty and updated before the next rendering, with one exception, we are required to set the dirty status manually when you set the two propertys, Stretch ParamsX and Stretch ParamsY.
```typescript
//No need to manually set a dirty state
aBox.layout.foldInvisibles = true;

//Requires a manual setting of a dirty state
aBox.layout.stretchParamsX.push(new StretchParam().setRatio(0.5));
aBox.setLayoutChangedFlag();

aBox.layout.stretchParamsX[0].ratio = 0.8;
aBox.setLayoutChangedFlag();
```
If you want to immediately access the correct coordinates of antem, the following code will be performed:
```typescript
aBox.layout.refresh();
```

