---
title: "2D Line Renderer"
description: "Although the LayaAir engine provides graphics (Graphics) API for the drawing of lines and folding lines, LayaAir3.3 starts with a more advanced 2D line renderer (Line2DRender), which not only has Graphics paint line capability, but also supports the creation of dashed lines, and sets the line and texture for the line segments, so that 2D lines can also receive lighting and have more dazzling linear shape effects, such as ropes..."
slug: "ide/component/2d/2drender/line2drender"
---

<span id="一概述"></span>

## 1. Overview

Although the LayaAir engine provides the Graphics API for drawing line segments and polyline, starting from LayaAir 3.3, a more advanced 2D line renderer (Line2DRender) is provided. It not only has the ability to draw lines like Graphics but also supports creating dashed lines and setting materials and textures for line segments, enabling 2D lines to receive light and have more stunning line shape effects, such as ropes, gradient lines, line borders, and dynamic textures on the lines, etc.

Note: Considering performance, when it can be achieved with Graphics, it is recommended to use Graphics for drawing lines first.

![1-1](/zh/3.3/ide/component-2d-2drender-line2drender-1-1.png)

(Figures 1-1)

As shown in Figure 1-1, we have created ropes, gradient lines, and image borders in the scene through the line renderer. Let's start to introduce how to create and use the line renderer in the IDE.



<span id="二ide中创建与使用"></span>

<span id="2-creation-and-use-in-the-ide"></span>


## 2. Creation and use in IDE

<span id="21添加2d线渲染器组件"></span>

### 2.1 Adding the 2D Line Renderer Component

Select a 2D node and add a 2D line renderer component (Line2DRender) to the node in the property settings panel.

![2-1-1](/zh/3.3/ide/component-2d-2drender-line2drender-2-1-1.webp)

(Figure 2-1-1)

After the component is added to the node, a line segment will be created by default.

<span id="22属性设置"></span>

### 2.2 Property Settings

As shown in Figure 2-2-1, the 2D line renderer has the following properties:

![2-2-1](/zh/3.3/ide/component-2d-2drender-line2drender-2-2-1.png) 

(Figures 2-2-1)

| Attributes                                | Functions                                                         |
| ----------------------------------- | ------------------------------------------------------------ |
| Render Layer (layer)                     | Layer mask for 2D light component                         |
| material (sharedMaterial)                | Sets a custom 2D shadow matrix, without which the default engine will be used           |
| Line Data (positions)                 | Each set of data represents a segment on 2D node, of which `X,Y` values are the starting point of the segment, and `Z,W` values are the end point of the segment. Developer may also be the starting point and the end point of the visualized edit segment in the editing 2D segment state. |
| Width of the line lineWidth                 | The width of a segment is in pixels; the width of a segment will be scale as node changes in the default, and the constant width of a pixel will be maintained only after `screenSpaceWidth` (default closes). |
| linecolor                     | The colour of the segment determines the ultimate effect of the segment with the render texture and the material.     |
| Whether or not to activate dotted mode enableDashedMode  | Enables this section to become a dotted line.                               |
| Dotted Line Length dashedLength              | Enables the virtual mode to set up the program, which determines the length of each cycle of the dotted line. |
| Percentage of dotted line spacing dashedPercent     | The dotted non-minus blank area accounts for a percentage of each cycle length of the dotted line (dashedLength), with a range of 0 to 1. |
| Delusion offset dashedOffset            | Moves the distance to the left or to the right of each circle on the dotted line.                     |
| render texture (texture)                   | Texture applied to the segment, which will be explained in detail in the next step                       |
| Texture offset (tillOffset)              | Represents the deviation value of the texture on the segment and the scale value, of which `X,Y` is the offset value of the texture; `Z，W` is the value of the texture. |

<span id="23线段的渲染纹理"></span>

### 2.3 Render Texture of the Line Segment

The 2D line renderer can set the render texture (Texture) for the line segment to achieve effects such as gradient lines. Developers can set the texture of the line segment in the IDE.

Here, for ease of observation, we set the line width to 100.

![2-3-1](/zh/3.3/ide/component-2d-2drender-line2drender-2-3-1.webp)

(Figures 2-3-1)

The set texture will loop on the display section, and the developer can set the texture offset (by itself) TillOffset, in texture offset `X，Y` Value used to control the deviation of texture,`Z,W` The value scale used to control texture. Here we use four examples of visualizing texture deviations.

When we change the value of the texture deviation `X` deviation, as shown in figure 2-3-2, the direction of the section along the texture is reversed:

![2-3-2](/zh/3.3/ide/component-2d-2drender-line2drender-2-3-2.webp)

(Figures 2-3-2)



When we change the value of the texture deviation `Y` rate, as shown in figure 2-3-3, the texture shifts vertically over the line segment:

![2-3-3](/zh/3.3/ide/component-2d-2drender-line2drender-2-3-3.webp)

(Figures 2-3-3)



When we change the value of the texture deviation `Z` rate, as shown in figure 2-3-4, we can see the direction of the section along the texture:

![2-3-4](/zh/3.3/ide/component-2d-2drender-line2drender-2-3-4.webp)

(figures 2-3-4)



When we change the value of the texture deviation `W` rate, as shown in figures 2-3-5, we can find the texture along the vertical line line line line:

![2-3-5](/zh/3.3/ide/component-2d-2drender-line2drender-2-3-5.webp)

(Figures 2-3-5)



<span id="24对比2d线渲染器和graphics绘制线段"></span>

### 2.4 Comparing the 2D Line Renderer and Graphics for Drawing Line Segments

There is another tool, Graphics, in the LayaAir engine that can be used to draw line segments.

![2-4-1](/zh/3.3/ide/component-2d-2drender-line2drender-2-4-1.webp)

Here's a comparison between the two.

The first is to create a dotted line. For 2D lines renderer, the line liner becomes a dotted line when you enable the dotted line mode to be enabled or not, whereas Graphics draws a line that cannot be drawn.

Second is render texture. A 2D line renderer can set a render texture for various effects (e. g. gradient lines, ropes, etc.), and Graphics can't set a render texture.

Third is that the objects of the profile are different. The 2D line renderer setup will function for all segments of the renderer, while each segment of the Graphics line has a separate property value.



<span id="三在代码中使用2d线渲染器组件"></span>

## Use of 2D lines in the code

During the game development, develpper can also create any graphic segment by creating a line through the script code dynamic. Example code is as follows:

**Example code:**

```typescript
const { regClass} = Laya;

@regClass()
/**
 * Example of a line based on 2D line reder
 * Note: Script events are based on the width of node, so the graphics are drawn within the width range.
 */
export class DrawLine extends Laya.Script {

    declare owner: Laya.Sprite;

    line2DRender: Laya.Line2DRender;
    lastMousePos: number[] = [];
    isDrawing: boolean = false; // Whether tags are being drawn

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onEnable(): void {
        // Add a 2D line renderer compont
        this.line2DRender = this.owner.addComponent(Laya.Line2DRender);
        // Set the width of the line
        this.line2DRender.lineWidth = 5;
    }

    // Draw when the mouse presses
    onMouseDown(evt: Laya.Event): void {
        this.isDrawing = true;
        // Log Start
        this.lastMousePos[0] = evt.stageX - this.owner.x;
        this.lastMousePos[1] = evt.stageY - this.owner.y;
    }

    // Stop drawing when the mouse is loose
    onMouseUp(): void {
        this.isDrawing = false;
        this.lastMousePos.length = 0; // Empty Last Dot
    }

    // Draw lines when the mouse moves (only when pressed)
    onMouseMove(evt: Laya.Event): void {
        if (!this.isDrawing || this.lastMousePos.length === 0) return;

        const x = evt.stageX - this.owner.x;
        const y = evt.stageY - this.owner.y;

        // Add a Segment
        this.line2DRender.addPoint(this.lastMousePos[0], this.lastMousePos[1], x, y);

        // Update the coordinates of the last point
        this.lastMousePos[0] = x;
        this.lastMousePos[1] = y;
    }
}
```

Saves the above code and drags it to the sprite node in the scene. Runs it. The effect is as follows:

![3-1](/zh/3.3/ide/component-2d-2drender-line2drender-3-1.gif)

(Figure 3-1)









































