---
title: "Scroll Support"
description: "Author: Gu Zhu"
slug: "ide/uieditor/fairygui/scroller"
---

Author: Gu Zhu

Scrolling support can be enabled for Gpanel and its derivatives, which we call Scroller. Note: Scroller and ScrollBar are different concepts. Scroller can automatically assemble scrollbars for containers, or not, or assemble but hide them. Whether to fit scrollbars does not affect normal scrolling functions.

<span id="一编辑器操作"></span>

### I. EDITOR OPERATION 

<img src="/zh/3.3/ide/uieditor-fairygui-scroller-1-1.png" alt="1-1" style="zoom:60%;" />

- `Direction` Rolling direction.
  - `Vertical` Vertical.
  - `Horizontal` Level.
  - `Both` Supports both vertical and horizontal directions.
- `Bar Display` Scrollbar Display Options.
  - `Default` Use the default value is `UIConfig2.defaultScrollBarDisplay`.
  - `Always` Always showing.
  - `OnOverflow` Show scrollbars only if the content exceeds the visual opening, otherwise they are hidden.
  - `OnScroll` Show scrollbars only when rolling is generated, otherwise they are hidden.
  - `OnOverflowAndScroll` Show scrollbars only when content exceeds the visual opening and creates a scroll, otherwise they are hidden.
  - `Hidden` Always hiding.
- `Bar On Left` Whether to show the scrollbar on the left.
- `Bar Floating` When ticked, the scrollbar does not occupy the position of the view, but directly over the view. For example, a scrollbar for a mobile phone, which is fine and semi-transparent, is shown only when rolling, and is used to point to the scrolling position. Then we set it as a " floating ", so that it does not crowd up the display space.
- `Bar Margin` The position of the scrollbar in the packaging may be set, which is a deviation value relative to the normal position.
- `Bounceback Effect` Whether to allow a slide/ drag to continue at a distance, displaying the effects of a bounce. Generally used on mobile platforms, less on PCs. **Some developer would argue why my scrolling container, which is not beyond the eye, can still be rolling, which is actually the impact of the edge.**
  - `Default` Use the default value is `UIConfig2.defaultScrollBounceEffect`.
  - `On` Open the bounce effect.
  - `Off` Closes the bounce effect.
- `Touch Effect` Touch the rolling effect. Whether the user is allowed to direct the contents of the drag scroll area. Generally used on mobile platforms, with fewer PCs, with PCs generally requiring drag scrollbars, or using mouse wheels.
  - `Default` Use the default value is `UIConfig2.defaultScrollTouchEffect`.
  - `On` Turns on the touch rolling effect.
  - `Off` Turn off the touch rolling effect.
- `Touch Effect Button` If you have ticked `Touch Effect`, you can select which mouse button to use.
- `Page Mode` page mode. The distance of each scroll is one page, depending on the size of the mouth. Usually used on mobile platforms, with fewer PCs, and the drag scrollbars clash with this mode.
- `Snap To Item` Scroll position automatically closes to the widget. When the scrolling is completed, the scroll position is guaranteed to coincide with the upper (or left) edge of any component.
- `Interia Disabled` Disable inertia. When the contents of your hand drag are taken a distance and the finger is released, the system calculates a rate based on the speed at which the finger moves, and then the rolling slows down to zero, which is called inertia. If this feature is not needed, it can be turned off. This function is used in conjunction with Touch Scrolling Effects.
- `Padding Mask Disabled` Disables the edges of the crop. Normally, a watch mouth does not include the part of the edge set, i.e. the empty section around the container set. If necessary, this option can be ticked so that the empty portion around the container is not trimmed.
- `Mouse Wheel Disabled` Disable scrolling by mouse.
- `H ScrollBar Res` `V ScrollBar Res` Resources for scrollbars. Generally, no setting is required. There is a global setting in the UI system field for Project Settings panel. If you want to use scrollbar resources that are different from the global setting, set here.
- `Header Res` `Footer Res` Header and Footer resources.

<span id="二常用api"></span>

### ii. Common API use

The API used to be used by Scroller is:

- `viewWidth` `viewHeight` Width and height of vision.
- `contentWidth` `contentHeight` Content height and width.
- `percX` `percY` `setPercX` `setPercY` Gets or sets a rolling position, calculated as a percentage, with a range of 0-1 values. If you want the scrollbar to have a dynamic change from the current value to the set value, you can use the Set method, which provides a parameter for whether to use a buffer.
- `posX` `posY` `setPosX` `setPosY` Gets or sets rolling positions for absolute pixel values. Values range 0-maximum rolling distance. Vertical maximum rolling distance = (high content - medium height) and horizontal maximum rolling distance = (content width - port width). If you want a dynamic process from the current value to the set value, you can use the Set method, which provides a parameter for whether to use a buffer.
- `pageX` `pageY` If you want to scroll to page mode, you can set or get the current page index by these methods. If you want to get the number of pages, you can use contactWidth/viewWidth or contactHeight/viewHeight。
- `scrollLeft` `scrollRight` `scrollUp` `scrollDown` Scrolls N*step in a specified direction. For example, if step=20, scrollLft (1) means rolls 20 pixels to the left, scrollLeft (2) A rolling 40 pixels to the left. Note: If a rolling property sets close to a widget, such as 41 pixels, a rolling distance of more than 20 pixels is required for a true rolling to occur, then a call to ScrollLeft (1), in the case of step = 20, would result in no effect being visible. If a rolling pattern is set to page mode, then these APIs also have the effect of "turning one page ".
- `scrollTo` Adjust the scrolling position so that the specified widget is visible.
- `step` This value refers to the distance of a rolling "one grid". This distance has three uses: (a) scrollUp/scrollDown/scrollLeft/scrollRight; (b) click on the arrow button of the scrollbar; (c) mouse wheel, where the mouse rolls at a step*2.
- `cancelDragging` When the rolling panel is rolling or about to enter the drag state, this method can be called to stop or prohibit this drag.

Scrolling changes can be detected, and in any case the rolling position changes trigger the event.

```typescript
aPanel.on(Laya.UIEvent.Scroll, ()=> {} );
```

