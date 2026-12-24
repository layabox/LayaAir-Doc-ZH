---
title: "Draw graphics"
description: "In LayaAir, you can draw various graphics by using graphics components in the Sprite object, as shown in the animation 1-1."
slug: "ide/uieditor/graphics"
---

<span id="一ide中绘制图形"></span>

<span id="1-drawing-graphics-in-ide"></span>


## 1. Draw graphics in IDE

In LayaAir, you can draw various graphics by using graphics components in the Sprite object, as shown in the animation 1-1.

<img src="/zh/3.3/ide/uieditor-graphics-1-1.webp" style="zoom: 80%;" />

(Animation 1-1)

Graphics can be drawn through these options in the IDE, as shown in Figure 1-2.

![1-2](/zh/3.0/ide/uieditor-graphics-1-2.png)

(Figures 1-2)

In the LayaAir engine. `laya.display.Graphics` class to see the different vector drawing methods of API.

- `drawRect`
- `fillText`
- `drawPath`
- `drawCircle`
- `drawPie`
- `drawLine`
- `drawLines`
- `drawPoly`
- `drawCurves`
- ......

These Graphics will be explained below.



<span id="二绘制矩形与圆角矩形"></span>

<span id="2-drawing-rectangles-and-rounded-rectangles"></span>


## 2. Draw rectangles and rounded rectangles

<span id="21-ide绘制矩形"></span>

<span id="21-drawing-rectangles-in-ide"></span>


### 2.1 IDE draws rectangle

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`. Select the first option `创建 矩形（DrawRectCmd）`, created as shown in Figure 2-1.

<img src="/zh/3.3/ide/uieditor-graphics-2-1.png" alt="2-1" style="zoom:80%;" />

(Figure 2-1)

`Offset`: Rectangular offset to Sprite objects, X axis, Y axis.

`Size`: The size of the rectangle, default use of percentage, or cancel the percentage tick, using pixel value settings.

`Percent`: When ticking, the rectangle is a percentage of the Sprite object size and, when not ticked, the rectangle is a pixel size.

`Line Width`: Draws the border width of a rectangle.

`Line Color`: Draws the border colour of the rectangle.

`Fill Color`: Color of rectangle fill.

Animation 2-2 demonstrates the operation process of these properties:


 <img src="/zh/3.3/ide/uieditor-graphics-2-2.webp"alt="2-2" style="zoom:50%;" /> 


(Animation 2-2)



<span id="22-代码绘制矩形"></span>

<span id="22-drawing-rectangles-with-code"></span>


### 2.2 Code to draw a rectangle

In the LayaAir engine. `drawRect()` method to draw a vector rectangle. The method is described in detail below:

```typescript
    /**
     * Draws a rectangle.
     * @paramx starts drawing the X axis position.
     * @param y started drawing the Y axis position.
     * @paramwidth rectangle width.
     * @param height rectangular height.
     * @param fillColor Fills a colour or a gradient object of the drawing.
     * @param lineColor (optional) border colour or gradient object filled with drawings.
     * @param lineWidth (optional) border width.
     * @parampercent location and size is a percentage value.
     */
    drawRect(x: number, y: number, width: number, height: number, fillColor: any, lineColor: any = null, lineWidth: number = 1, percent?: boolean): DrawRectCmd {
        return this.addCmd(DrawRectCmd.create(x, y, width, height, fillColor, lineColor, lineWidth, percent));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw a rectangle
sp.graphics.drawRect(20, 20, 100, 50, "#ffff00", "#00ff00", 5, false);
this.owner.addChild(sp);
```

20 in the example, 20 is the starting point coordinates of the rectangle, 100 is the width to the right, if it is a negative number, it is the width to the left. 50 is the downward height, if it is a negative number it is the upward height.

running result:

<img src="/zh/3.0/ide/uieditor-graphics-2-3.png" alt="2-3" style="zoom:50%;" />

(Figures 2-3)



<span id="23-用drawpath绘制矩形"></span>

<span id="23-drawing-rectangles-with-drawpath"></span>


### 2.3 Draw a rectangle using drawPath

The method of drawing the path for the LayaAir engine `laya.display.Graphics` class `drawPath()` can be used to draw vector graphics based on the path:

```typescript
/**
* Draws the path.
* @paramx starts drawing the X axis position.
* @param y started drawing the Y axis position.
* @param paths path sets with the following format:[] moveTo",x,y],["lineTo",x,y],["arcTo",x1,y1,x2,y2,r],["closePath"]]。
* @parambrush (optional) brush definition to support the following settings {fillStyle: #FF0000}.
* @parampen (optional) brush definition, supports the following settings {strokeStyle, lineWidth, lineJoin:"bevel|round|miter", lineCap:"butt|round|square", miterLimit}。
*/
drawPath(x: number, y: number, paths: any[], brush: any = null, pen: any = null): DrawPathCmd {
	return this.addCmd(DrawPathCmd.create(x, y, paths, brush, pen));
}
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Custom Paths
let path:Array<any> =  [
["moveTo", 0, 0], //画笔移到A点
["lineTo", 100, 0],//画到B点
["lineTo", 100, 50],//再画到C点
["lineTo", 0, 50], //继续画到D点
["closePath"] //闭合路径
];
//Draw a rectangle
sp.graphics.drawPath(20, 20, path, {fillStyle: "#ff0000"});
this.owner.addChild(sp);
```

The coordinate points "20,20" in the first and second digits of drawPath are the starting positions that control the overall position, and the third digit is the path parameter.

Description: MoveTo moves the brush to the initial position, but does not start drawing at this time. "0,0" is relative to the starting position of "20,20", so point A is still at the origin of the starting position. The description information lineto is the coordinate of the path point drawn, and "100, 0" is the coordinate of the point B drawn. Points C and D are deduced in the same way, and finally they are closed through the description information closePath and the starting position of MoveTo, otherwise they will not be closed.

From the perspective of drawing a rectangle, the drawPath method is definitely not more convenient than the drawRect method. But developers can understand the related parameter usage through this example.

Running effect (the four points A, B, C, and D are not displayed during operation. They are added after the screenshot for the convenience of description):

<img src="/zh/3.0/ide/uieditor-graphics-2-4.png" alt="2-4" style="zoom:50%;" />  

(Figures 2-4) 



<span id="24-ide绘制圆角矩形"></span>

<span id="24-drawing-rounded-rectangles-in-ide"></span>


### 2.4 IDE draws rounded rectangle

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`, and select `创建 圆角矩形（DrawRoundRectCmd）` to draw a rounded rectangle, as shown in Figure 2-5.

<img src="/zh/3.3/ide/uieditor-graphics-2-5.png" alt="2-5" style="zoom: 70%;" />

(Figures 2-5)

`Offset`: Distortion of the round rectangle relative to Sprite objects, X axis, Y axis.

`Size`: The size of a rounded rectangle, which by default is used as a percentage, can also be removed from the percentage ticking, using pixel value settings.

`Border Radius`: Radius of the corneres. X: Top left corner, Y: Top right corner, Z: Bottom left corner, W: Bottom right corner.

`Percent`: When ticking, the size of the round rectangle is a percentage of the Sprite object size and, when not ticked, the corner rectangle is pixel size.

`Line Width`: Draws the border width of a rounded rectangle.

`Line Color`: Draw the border colour of a rounded rectangle.

`Fill Color`: Color of rounded rectangle filled.



<span id="25-代码绘制圆角矩形"></span>

<span id="25-drawing-rounded-rectangles-with-code"></span>


### 2.5 Code to draw rounded rectangle

The `drawRoundRect()` method in the LayaAir engine is used to draw rounded rectangles. Details of this method are as follows:

```typescript
    /**
     * Draw a rounded rectangle
     * @paramx starts drawing the X axis position.
     * @param y started drawing the Y axis position.
     * @paramwidth rounded rectangle width.
     * @param height round rectangular height.
     * @param lt Top Left Corner
     * @param rt Top Right Corner
     * @param lb Bottom Left Corner
     * @param rb Bottom Right Corner
     * @param fillColor Fills a colour or a gradient object of the drawing.
     * @param lineColor (optional) border colour or gradient object filled with drawings.
     * @param lineWidth (optional) border width.
     * @parampercent (optional) location and size is a percentage value.
     * @returns 
     */
    drawRoundRect(x: number, y: number, width: number, height: number, lt: number, rt: number, lb: number, rb: number, fillColor: any, lineColor: any = null, lineWidth: number = 1, percent?: boolean, minNum?: number, segPixel?: number) {
        return this.addCmd(DrawRoundRectCmd.create(x, y, width, height, lt, rt, lb, rb, fillColor, lineColor, lineWidth, percent, minNum, segPixel));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
sp.graphics.drawRoundRect(200, 200, 300, 300, 20, 20, 20, 20, "#ffff00", "#00ff00", 5, false);
this.owner.addChild(sp);
```

200 in the example, 200 is the starting point coordinate of the rectangle, the first 300 is the width to the right, if it is a negative number, it is the width to the left. The second 300 is the downward height, if it is a negative number it is the upward height. The four 20's are the radius of each fillet. "#ffff00" is the fill color, and "#00ff00" is the border color. 5 is the border width, false means that the position and size do not use percentage values, but use pixels.

running result:

<img src="/zh/3.0/ide/uieditor-graphics-2-6.png" alt="2-6" style="zoom:80%;" />

(Figures 2-6)

In addition to using LayaAir's own method to draw a rounded rectangle, you can also use straight lines and arcs to splice a rounded rectangle.



<span id="26-用drawpath绘制圆角矩形"></span>

<span id="26-drawing-rounded-rectangles-with-drawpath"></span>


### 2.6 Use drawPath to draw a rounded rectangle

Use graphics in LayaAir engines `drawPath` The method of drawing a rounded or arc takes three steps to a specific operation and specifies the starting point of the drawing path [' ' ' ' ' ']. moveTo", x, y," draw a horizontal line."lineTo", x, y," draw arc ["] arcTo", p1.x, p1.y, p2.x, p2.y, r]。

<span id="261-参数示例"></span>

#### 2.6.1 Parameter Example

```
["moveTo", 50, 50],["lineTo", 150, 50],["arcTo", 200, 50, 200, 100, 50],
```

The operating effect of the above parameters is shown in Figure 2-7:

![2-7](/zh/3.0/ide/uieditor-graphics-2-7.png)

(Figures 2-7)

We can see it through figure 2-7.`["moveTo", 50, 50]` Position the beginning of the brush to `"50,50"` This position.`["lineTo", 150, 50]` Draws a straight line from the starting point to the current end point ("150, 50").`["arcTo", 200, 50, 200, 100, 50]` A segment of the r (radio) is drawn to 50 arcs.

<span id="262-弧线绘制原理"></span>

#### 2.6.2 Arc drawing principle

In making this arc, this arc actually uses the current endpoint `"150, 50"`, endpoint 1 `"200, 50"`, endpoint 2 `"200, 100"`, which creates a corner with a radius of 50 px and a circle cut to both sides.

If the principles of the arc are understood, it will also be found that the core elements of the arc are two sides and the top point with which the angle is formed (end point 1 in the above example), that end point 2 in figure 2-7 is better understood for the x-axis forming from end point 1, that the current endpoint and end point 1 are already forming the y-axis, and that the starting point of the current end point at the same y-axis can be removed, which is not. The pen must exist, but the lineto that draws the straight line can be removed, if it is not.`["lineTo", 150, 50],` Noted. When arcTo draws arcs, the starting point is the current end point, and when arcTo cannot find the line it draws, it automatically adds a straight line from the starting point to the starting point of the arc, so that when a rounded rectangle is drawn, the lineTo can be omitted.

<span id="263-绘制圆角矩形示例"></span>

#### 2.6.3 Example of drawing a rounded rectangle

Next draw a rounded rectangle with a rounded arc radius of 30. The sample code is as follows:

```typescript
let sp = new Laya.Sprite();
//Custom Paths
var path:any[] =  [
    ["moveTo", 0, 0], //画笔的起始点
    ["lineTo",400,0],
    ["arcTo", 500, 0, 500, 30, 30], //p1（500,0）为夹角B，（500,30）为端点p2
    ["lineTo",500,200],
    ["arcTo", 500, 300, 470, 300, 30],//p1（500,300）为夹角C，（470,300）为端点p2
    ["lineTo",30,300],
    ["arcTo", 0, 300, 0, 270, 30], //p1(0,300)为夹角D，（0,270）为端点p2
    ["lineTo",0,100],
    ["arcTo", 0, 0, 30, 0, 30],//p1(0,0)为夹角A，（30,0）为端点p2
];
//Draw a rounded rectangle
sp.graphics.drawPath(100, 100, path, {fillStyle: "#ff0000"});
this.owner.addChild(sp);
```

Code running effect: 

<img src="/zh/3.0/ide/uieditor-graphics-2-8.png" alt="2-8" style="zoom:50%;" />

(Figures 2-8) 

In the above code, there seems to be no problem. In fact, the starting point of moveTo needs to be on the straight line between the arcs. Next, we only need to add a border line when drawing the drawPath to clearly see the error. The drawing method graphics.drawPath is modified to:

```typescript
//Draw a rounded rectangle
sp.graphics.drawPath(100, 100, path, {fillStyle: "#ff0000"},{"strokeStyle":"#ffffff","lineWidth":"10"});
```

The modified running effects are shown in figures 2-9, and are not the result we want because the line starts at the beginning of the brush `0,0`.

<img src="/zh/3.0/ide/uieditor-graphics-2-9.png" alt="2-9" style="zoom:50%;" />

(Figures 2-9) 

Modify the example to the correct code below:

```typescript
let sp = new Laya.Sprite();
//Custom Paths
var path:any[] =  [
    ["moveTo", 30, 0], //画笔的起始点
    ["lineTo",400,0],
    ["arcTo", 500, 0, 500, 30, 30], //p1（500,0）为夹角B，（500,30）为端点p2
    ["lineTo",500,200],
    ["arcTo", 500, 300, 470, 300, 30],//p1（500,300）为夹角C，（470,300）为端点p2
    ["lineTo",30,300],
    ["arcTo", 0, 300, 0, 270, 30], //p1(0,300)为夹角D，（0,270）为端点p2
    ["lineTo",0,100],
    ["arcTo", 0, 0, 30, 0, 30],//p1(0,0)为夹角A，（30,0）为端点p2
];
//Draw a rounded rectangle
sp.graphics.drawPath(100, 100, path, {fillStyle: "#ff0000"},{"strokeStyle":"#ffffff","lineWidth":"10"});
this.owner.addChild(sp);
```

The running effect is shown in Figure 2-10:

<img src="/zh/3.0/ide/uieditor-graphics-2-10.png" alt="2-10" style="zoom:50%;" />

(Figure 2-10) 



<span id="三绘制圆形椭圆与扇形"></span>

<span id="3-drawing-circles-ellipses-and-pie-sectors"></span>


## 3. Draw circles, ellipses and sectors

<span id="31-ide绘制圆形"></span>

<span id="31-drawing-circles-in-ide"></span>


### 3.1 IDE draws a circle

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`. Select `创建 圆形（DrawCircleCmd）` to draw a circle, as shown in figure 3-1. 

<img src="/zh/3.3/ide/uieditor-graphics-3-1.png" alt="3-1" style="zoom: 70%;" />

(Figure 3-1)

`Offset`: Distortion of circle relative to Sprite objects, X axis, Y axis.

`Radius`: Circle size relative to Sprite objects.

`Percent`: When ticking, the circle size of Offfest and Radius is a percentage of Sprite object size, and when not ticked, the circle size is pixel size.

`Line Width`: Width of circular lines.

`Line Color`: Color of circular lines.

`Fill Color`: Color of circle fill.



<span id="32-代码绘制圆形"></span>

<span id="32-drawing-circles-with-code"></span>


### 3.2 Code to draw a circle

In the LayaAir engine. `drawCircle()` The method is used to draw a vector circle. Details of the method are as follows:

```typescript
    /**
     * Draws a circle.
     * @param x dotX axis position.
     * @param y round point y axis position.
     * @paramradius radius.
     * @param fillColor Fills a colour or a gradient object of the drawing.
     * @param lineColor (optional) border colour or gradient object filled with drawings.
     * @param lineWidth (optional) border width.
     * @parampercent (optional) location and size is a percentage value.
     */
    drawCircle(x: number, y: number, radius: number, fillColor: any, lineColor: any = null, lineWidth: number = 1, percent?: boolean): DrawCircleCmd {
        return this.addCmd(DrawCircleCmd.create(x, y, radius, fillColor, lineColor, lineWidth, percent));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw Circle
sp.graphics.drawCircle(80,80,50,"#ff0000");
this.owner.addChild(sp);
```

Drawing a circle is relatively simple, "80, 80" is the coordinates of the center point of the circle. 50 is the radius, and "#ff0000" is the circle fill color value.

running result:

<img src="/zh/3.0/ide/uieditor-graphics-3-2.png" alt="3-2" style="zoom:50%;" />

(Figures 3-2)



<span id="33-ide绘制椭圆"></span>

<span id="33-drawing-ellipses-in-ide"></span>


### 3.3 IDE draws ellipse

In the Graphics component of Sprite objects, you can create a graphic command by clicking `+`. Select `创建 椭圆形（DrawEllipseCmd）` to draw an ellipse, as shown in Figure 3-3. 

<img src="/zh/3.3/ide/uieditor-graphics-3-3.png" alt="3-3" style="zoom:70%;" />

(Figures 3-3)

`Offset`: Ellipse offset to Sprite objects, X axis, Y axis.

`Width`: Horizontal radius of ellipse vis-à-vis Sprite.

`Height`: Ellipse longitudinal radius relative to Sprite.

`Percent`: When ticking, the ellipse Offfeset, Width, Height are the percentage size of Sprite objects, and when not ticking, the round size is pixel size.

`Line Width`: Width of ellipse line.

`Line Color`: The color of the ellipse line.

`Fill Color`: The color of the ellipse fill.



<span id="34-代码绘制椭圆"></span>

<span id="34-drawing-ellipses-with-code"></span>


### 3.4 Code to draw ellipse

In the LayaAir engine. `drawEllipse` The method is used to draw a vector ellipse. Details of the method are as follows:

```typescript
    /**
     * Draw Ellipse
     * @param x dotX axis position.
     * @param y round point y axis position.
     * @paramwidth Horizontal Radius.
     * @param height vertical radius.
     * @param fillColor Fills a colour or a gradient object of the drawing.
     * @param lineColor (optional) border colour or gradient object filled with drawings.
     * @param lineWidth (optional) border width.
     * @parampercent (optional) location and size is a percentage value.
     */
    drawEllipse(x: number, y: number, width: number, height: number, fillColor: any, lineColor: any, lineWidth: number, percent?: boolean): DrawEllipseCmd {
        return this.addCmd(DrawEllipseCmd.create(x, y, width, height, fillColor, lineColor, lineWidth, percent));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw Ellipse
sp.graphics.drawEllipse(200, 200, 50, 100, "#ff0000", "#ffffff", 5);
this.owner.addChild(sp);
```

Among them, "200, 200" is the coordinates of the center point of the ellipse. 50, 100 are the horizontal and vertical radii of the ellipse. "#ff0000" is the fill color value, "#ffffff" is the ellipse border color, and 5 is the border width.

running result:

<img src="/zh/3.0/ide/uieditor-graphics-3-4.png" alt="3-4" style="zoom:50%;" />

(Figures 3-4)



<span id="35-代码绘制扇形"></span>

<span id="35-drawing-pie-sectors-with-code"></span>


### 3.5 Code to draw a sector

The following is a continuation of the presentation of the sector painting method `drawPie()`, which is described in detail below:

```typescript
    /**
     * Draws a fan.
     * @paramx starts drawing the X axis position.
     * @param y started drawing the Y axis position.
     * @paramradius sector radius.
     * @param startAngle Start angle.
     * @paramendAngle End angle.
     * @param fillColor Fills a colour or a gradient object of the drawing.
     * @param lineColor (optional) border colour or gradient object filled with drawings.
     * @param lineWidth (optional) border width.
     */
    drawPie(x: number, y: number, radius: number, startAngle: number, endAngle: number, fillColor: any, lineColor: any = null, lineWidth: number = 1): DrawPieCmd {
        return this.addCmd(DrawPieCmd.create(x, y, radius, Utils.toRadian(startAngle), Utils.toRadian(endAngle), fillColor, lineColor, lineWidth));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw a fan
sp.graphics.drawPie(80, 80, 50, 90, 180, "#ff0000");
this.owner.addChild(sp);
```

The effect of the code running is shown in the figure below:

<img src="/zh/3.0/ide/uieditor-graphics-3-5.png" alt="3-5" style="zoom:50%;" />

(Figures 3-5) 

Drawing a sector is similar to a circle, and the first three parameters are used in the same way, except that the starting and ending angles of drawing are increased. In order to give everyone a better understanding, the fan-shaped drawing code and parameters follow the circular code example. Except for the change of the method name, only two angle parameters of 90 and 180 are added. You can adjust the parameters during the coding process to gain a deeper understanding.



<span id="四绘制三角形多边形及根据数据绘制图案"></span>

<span id="4-drawing-triangles-polygons-and-data-based-shapes"></span>


## 4. Draw triangles, polygons and patterns based on data

<span id="41-ide绘制三角形多边形"></span>

<span id="41-drawing-trianglespolygons-in-ide"></span>


### 4.1 IDE draws triangles and polygons

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`. Select `创建 多边形（DrawPolyCmd）` to draw triangles, polygons, and create them as shown in figure 4-1.

<img src="/zh/3.3/ide/uieditor-graphics-4-1.png" alt="4-1" style="zoom:60%;" />

(Figure 4-1)

`Offset`: Polygons are in pixels relative to Sprite objects, x-axis, Y-axis offset.

`Points`: The polygon of points, the triangle of which is also a polygon, is just 3 points.

`Line Width`: The width of the polygonal frame.

`Line Color`: The color of the polygonal frame.

`Fill Color`: Color for polygon fill.

Animation 4-2 demonstrates how to create a polygon:

<img src="/zh/3.0/ide/uieditor-graphics-4-2.gif" style="zoom:50%;" /> 

(Animation 4-2)



<span id="42-代码绘制三角形"></span>

<span id="42-drawing-triangles-with-code"></span>


### 4.2 Code to draw triangles

Draw triangles, polygons and drawing patterns based on specified path data, using the LayaAir engine laya.display.Graphics Classes `drawPoly()` The method is achieved. The method is described in detail below:

```typescript
    /**
     * Draws a polygon.
     * @paramx starts drawing the X axis position.
     * @param y started drawing the Y axis position.
     * @parampoints point collection of polygons.
     * @param fillColor Fills a colour or a gradient object of the drawing.
     * @param lineColor (optional) border colour or gradient object filled with drawings.
     * @param lineWidth (optional) border width.
     */
    drawPoly(x: number, y: number, points: any[], fillColor: any, lineColor: any = null, lineWidth: number = 1): DrawPolyCmd {
        return this.addCmd(DrawPolyCmd.create(x, y, points, fillColor, lineColor, lineWidth));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw a triangle
sp.graphics.drawPoly(30, 28, [0, 100, 50, 0, 100, 100], "#ffff00");
this.owner.addChild(sp);
```

running result:

<img src="/zh/3.0/ide/uieditor-graphics-4-3.png" alt="4-3" style="zoom:50%;" />  

(Figures 4-3) 

In `drawPoly`, the third argument specifies A at (0,100), B at (50,0), and C at (100,100). Connecting the three points and filling with the fourth argument’s color produces the yellow triangle above. All coordinates in the third argument are relative to the first two coordinates (30,28); changing (30,28) moves the entire shape.



<span id="43-代码绘制多边形"></span>

<span id="43-drawing-polygons-with-code"></span>


### 4.3 Code to draw polygons

Continue with the above example of the code, by adding the coordinates of the third parameter `drawPoly`, to achieve polygonal drawings, with the following modified code:

```typescript
let sp = new Laya.Sprite();
//Draw polygons
sp.graphics.drawPoly(30, 28, [0, 100, 50, 0, 100, 100, 75, 150, 25, 150], "#ffff00");
this.owner.addChild(sp);
```

The effect of the code running is shown in the figure below:

<img src="/zh/3.0/ide/uieditor-graphics-4-4.png" alt="4-4" style="zoom:50%;" /> 

(Figures 4-4)

In the modified code, the coordinates of point D "75, 150" and point E coordinates "25, 150" are added. By connecting each coordinate point and filling it with color, the polygon we want is drawn. To draw a polygon with more sides, just add coordinate points as described above.



<span id="44-根据指定的路径数据绘制出图案"></span>

<span id="44-drawing-shapes-based-on-path-data"></span>


### 4.4 Draw a pattern based on the specified path data

Let's use an example to introduce in depth how to specify a path to draw a five-pointed star. The sample code is as follows:

```typescript
let sp = new Laya.Sprite();
//Draw the pentagon.
var path: Array<number> = [];
path.push(0, -130);//Five Point Star A coordinates.
path.push(33, -33);//Five Point Star B coordinates.
path.push(137, -30);//Five Point Star C coordinates.
path.push(55, 32);//Five Point Star D coordinates
path.push(85, 130);//Five Point Star E point coordinates.
path.push(0, 73);//Five Point Star F coordinates.
path.push(-85, 130);//Five Point Star G coordinates.
path.push(-55, 32);//Five Point Star H coordinates.
path.push(-137, -30);//Five Point Star I coordinates.
path.push(-33, -33);//Five Point Star J point coordinates.
sp.graphics.drawPoly(Laya.stage.width / 2, Laya.stage.height / 2, path, "#FF7F50");
this.owner.addChild(sp);
```

The effect of the code running is shown in the figure below:

<img src="/zh/3.0/ide/uieditor-graphics-4-5.png" style="zoom:50%;" /> 

 (Figures 4-5)

Through the way of writing the above example code, do you feel that the readability of the code has been enhanced? You can also change the previous triangle or polygon to this way to experience it. Mastering these basics can derive many flexible usages. .



<span id="五绘制线段与折线"></span>

<span id="5-drawing-lines-and-polylines"></span>


## 5. Draw line segments and polylines

<span id="51-ide绘制线段"></span>

<span id="51-drawing-lines-in-ide"></span>


### 5.1 IDE draws line segments

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`. Select `创建 线段（DrawLineCmd）` to draw a line segment, which is created as shown in figure 5-1.

<img src="/zh/3.3/ide/uieditor-graphics-5-1.png" alt="5-1" style="zoom:50%;" />

(Figure 5-1)

`From`: The starting point of the line, offset to Sprite objects, x-axis, Y-axis.

`To`: End of line, offset to Sprite object, X axis, Y axis.

`Percent`: When ticking, the starting point and end point of the line is the percentage of the Sprite object size and, when not ticked, the starting point and end point of the line is the pixel point.

`Line Width`: Width of the line.

`Line Color`: The color of the line.



<span id="52-代码绘制线段"></span>

<span id="52-drawing-lines-with-code"></span>


### 5.2 Code to draw line segments

In the Laya engine. `laya.display.Graphics` Category `drawLine()` method. The method is described in detail below:

```typescript
    /**
     * Draws a line.
     * @param fromX X axis start position.
     * @paramfromY start of Y axis.
     * @paramtoX X axis end position.
     * @paramtoY End of Y axis.
     * @param lineColor Colour.
     * @param lineWidth (optional) line width.
     */
    drawLine(fromX: number, fromY: number, toX: number, toY: number, lineColor: string, lineWidth: number = 1): DrawLineCmd {
        return this.addCmd(DrawLineCmd.create(fromX, fromY, toX, toY, lineColor, lineWidth));
    }

```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw a straight line
sp.graphics.drawLine(10, 58, 146, 58, "#ff0000", 3);
this.owner.addChild(sp);
```

running result:

<img src="/zh/3.0/ide/uieditor-graphics-5-2.png" alt="5-2" style="zoom:50%;" />

(Chart 5-2)



<span id="53-ide绘制折线"></span>

<span id="53-drawing-polylines-in-ide"></span>


### 5.3 IDE draws polyline

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`. Select `创建 折线（DrawLinesCmd）` to draw a line, which is created as shown in figure 5-3. 

<img src="/zh/3.3/ide/uieditor-graphics-5-3.png" alt="5-3" style="zoom:50%;" />

(Figures 5-3)

`Offset`: The deviation of the line segment from the Sprite object, X-axis, Y-axis, in pixels.

`Points`: Points for the segment.

`Line Width`: Width of the line.

`Line Color`: The color of the line.



<span id="54-代码绘制折线"></span>

<span id="54-drawing-polylines-with-code"></span>


### 5.4 Code to draw polyline

In the Laya engine. `laya.display.Graphics` Category `drawLines()` method. This method is used to draw lines. `drawLine` More like, do not miss "s" at the end of the code.`drawLines` The parameters are as follows:

```typescript
    /**
     * Draws a series of segments.
     * @paramx starts drawing X-axis locations.
     * @param y starts drawing the Y axis position.
     * @param points cluster. Format: [x1, y1, x2, y2, x3, y3]
     * @paramlineColor line color, or a gradient object filled with the drawing.
     * @param lineWidth (optional) width of the line.
     */
    drawLines(x: number, y: number, points: any[], lineColor: any, lineWidth: number = 1): DrawLinesCmd | null {
        if (!points || points.length < 4) return null;
        return this.addCmd(DrawLinesCmd.create(x, y, points, lineColor, lineWidth));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
//Draw Lines
sp.graphics.drawLines(20, 88, [0, 0, 39, -50, 78, 0, 120, -50], "#ff0000", 3);
this.owner.addChild(sp);
```

running result:  

<img src="/zh/3.0/ide/uieditor-graphics-5-4.png" alt="5-4" style="zoom:50%;" />

(Figures 5-4) 

Through the code, we can see that the difference in parameters between drawing polylines and drawing straight lines starts from the third digit. The third parameter is a collection of polyline points of Array type, where "0, 0" is the starting coordinate of vertex A. . "39,-50" is the starting coordinate of vertex B. "78, 0" is the starting coordinate of vertex C, and "120, -50" is the coordinate of end point D. But what everyone needs to understand and pay attention to here is that all coordinates in the third parameter are relative coordinates, and will be affected by "20, 88" in the first and second parameters. Once "20,88" changes, the entire polyline will be affected.



<span id="六绘制曲线"></span>

<span id="6-drawing-curves"></span>


## 6. Draw curve

Compared with straight lines, the drawing and coordinate relationships of curves are more difficult to understand. Since the LayaAir engine draws Bezier curves, this article first explains the basics of Bezier curves, and then explains it in conjunction with the engine's API.

<span id="61-贝塞尔曲线的基础"></span>

<span id="61-bézier-curve-basics"></span>


### 6.1 Basics of Bezier Curve

The Bezier curve is called the Bezier curve in Hong Kong, Macao, Taiwan and other places, and it is called the Bezier curve in Singapore, Malaysia and other places. General vector graphics software uses it to accurately draw curves. Bezier curves are composed of line segments and nodes. The nodes are draggable fulcrums, and the line segments are like stretchable rubber bands. The pen tool we see on the drawing tool is Make this kind of vector curve.

Bezier curves are mathematical curves used in two-dimensional graphics applications. A curve is defined by four points: the starting point, the ending point (also called the anchor point), and two mutually separated intermediate points. Slide the two intermediate points and the shape of the Bezier curve changes.

Based on different formulas such as linear, quadratic, and cubic, Bezier curves are also called linear, quadratic, and quintic Bezier curves. Some articles also call them first-order, second-order, and so on. One thing. Let everyone understand it intuitively through the animation below:

<span id="611-一次贝塞尔曲线"></span>

<span id="611-linear-bézier-curve-1st-order"></span>


#### **6.1.1 One Bézier Curve**

 ![1.gif](/zh/3.0/ide/uieditor-graphics-6-1.webp)

(Animation 6-1)

Note: The above figure is a continuous point from P0 to P1, describing a linear Bezier curve. t in a linear Bezier function passes through the curve described by B(t) from P0 to P1. For example, when t=0.25, B(t) is one-quarter of the path from point P0 to P1. Just like the continuous t from 0 to 1, B(t) describes a straight line from P0 to P1.

<span id="612-二次贝塞尔曲线"></span>

<span id="612-quadratic-bézier-curve-2nd-order"></span>


#### 6.1.2 Quadratic Bezier Curve

 ![2.gif](/zh/3.0/ide/uieditor-graphics-6-2.webp)

 (Animation 6-2)

 ![blob.png](/zh/3.0/ide/uieditor-graphics-6-3.png)

 (Animation 6-3)

Note: In order to construct a quadratic Bezier curve, the continuous point Q0 from P0 to P1 in the above figure describes a linear Bezier curve. The continuous point Q1 from P1 to P2 describes a linear Bezier curve. The continuous point B(t) from Q0 to Q1 describes a quadratic Bezier curve.

<span id="613-三次贝塞尔曲线"></span>

<span id="613-cubic-bézier-curve-3rd-order"></span>


#### 6.1.3 Cubic Bezier Curve

 ![3.gif](/zh/3.0/ide/uieditor-graphics-6-4.webp)

 (Animation 6-4)

 ![blob.png](/zh/3.0/ide/uieditor-graphics-6-5.png)

 (Animation 6-5)

Note: For a cubic curve, it can be constructed by the intermediate points Q0, Q1, Q2 described by the linear Bezier curve, and the points R0, R1 described by the quadratic curve.

<span id="614-高阶贝塞尔曲线"></span>

#### 6.1.4 Higher-order Bezier curve

Since high-order Bezier curves are not common, this article will not explain them in detail. If you want to know more about the principles of Bezier curves, you can check other related articles.

 ![4.gif](/zh/3.0/ide/uieditor-graphics-6-6.webp)

 (Animation 6-6) Cubic Bezier Curve

 ![5.gif](/zh/3.0/ide/uieditor-graphics-6-7.webp)

 (Animation 6-7) Quintic Bezier Curve



<span id="62-代码绘制二次贝塞尔曲线"></span>

<span id="62-drawing-quadratic-bézier-curves-with-code"></span>


### 6.2 Code to draw quadratic Bezier curve

The curves of the LayaAir engine are drawn using a secondary Bézier curve, and the curve can be drawn using a `drawCurves()` class of laya.display.Graphics methods. The following is a detailed description of this method:

```typescript
    /**
     * Draws a series of curves.
     * @paramx starts drawing the X axis position.
     * @param y started drawing the Y axis position.
     * @param points point collection, formatting [controlX, controlY, anchorX, anchorY...]。
     * @paramlineColor line color, or a gradient object filled with the drawing.
     * @param lineWidth (optional) width of the line.
     */
    drawCurves(x: number, y: number, points: any[], lineColor: any, lineWidth: number = 1): DrawCurvesCmd {
        return this.addCmd(DrawCurvesCmd.create(x, y, points, lineColor, lineWidth));
    }
```

Below we use the LayaAir engine to draw vector curves. The sample code is as follows:

```typescript
let sp = new Laya.Sprite();
//Draw Lines
sp.graphics.drawCurves(10, 58, [0, 0, 19, -100, 39, 0], "#ff0000", 3);
this.owner.addChild(sp);
```

The running effect is as follows:

<img src="/zh/3.0/ide/uieditor-graphics-6-8.png" alt="6-8" style="zoom:50%;" />

(Figures 6-8)

By adding the parameters for the third point points pool in `drawCurves`, we can make the curve more complex, with the following modified example code:

```typescript
//Add 58, 100 and 78, 0 coordinates make the curve a little more complicated.
sp.graphics.drawCurves(10, 58, [0, 0, 19, -100, 39, 0, 58, 100, 78, 0], "#ff0000", 3) ;
```

The running effect is as follows: 

<img src="/zh/3.0/ide/uieditor-graphics-6-9.png" alt="6-9" style="zoom:50%;" />

(Figures 6-9)

If you want to draw a more complex curve, you can adjust the parameters in `drawCurves` and read in conjunction with the second Bézier curve principle.

Finally, a reminder, just like drawing a polyline, all the coordinates in the third parameter are relative coordinates, and will be affected by the "10, 58" of the first and second parameters. Once "10,58" changes, the overall curve will be affected.



<span id="七绘制文本"></span>

<span id="7-drawing-text"></span>


## 7. Draw text

<span id="71-ide绘制文本"></span>

<span id="71-drawing-text-in-ide"></span>


### 7.1 IDE drawing text

In the Graphics component of Sprite objects, you can create a graphic command by clicking `+`. Select `创建 文本（FillTextCmd）` to draw text, as shown in figure 7-1.

<img src="/zh/3.3/ide/uieditor-graphics-7-1.png" alt="7-1" style="zoom:80%;" />

(Figure 7-1)

`Text`: displayed text content.

`Offset`: Offset value of text from the coordinates of the Sprite original point (0,0).

`font`: Font settings for text.

`Font Size`: Text font size.

`Bold`: Is the text bold?

`Italic`: Is the text in italics?

`fillColor`: Text colour.

`Stroke`: Text is painted in width, 0 means no.

`Stroke Color`: Text side colour.



<span id="72-代码绘制文本"></span>

<span id="72-drawing-text-with-code"></span>


### 7.2 Code to draw text

The method `fillText()` is used to draw text in class`laya.display.Graphics` of the Laya engine. The method is described in detail below:

```typescript
    /**
     * Draws text on canvas.
     * @param text output on canvas.
     * @paramx starts drawing the x-coordinate position (as opposed to the canvas) of the text.
     * @param y starts drawing the y-coordinate position of the text (as opposed to the canvas).
     * @paramfont defines fonts and fonts such as "20px Ariel".
     * @param color defines text colours such as "#ff0000".
     * @paramtextAlign Text alignment, optional value: "left", "center", "right".
     */
    fillText(text: string, x: number, y: number, font: string, color: string, textAlign: string): FillTextCmd {
        return this.addCmd(FillTextCmd.create(text, x, y, font, color, textAlign, 0, ""));
    }
```

Code example:

```typescript
let sp = new Laya.Sprite();
// Draw text
sp.graphics.fillText("LayaAir", 100, 100, "20px Arial", "#ff0000", "center");
this.owner.addChild(sp);
```

running result:

![7-2](/zh/3.0/ide/uieditor-graphics-7-2.png)

(Figures 7-2)



<span id="八绘制填充纹理"></span>

<span id="8-drawing-filled-textures"></span>

<span id="9-drawing-9-slice-textures"></span>


## 8. Draw fill texture

<span id="81-ide绘制填充纹理"></span>

<span id="81-drawing-filled-textures-in-ide"></span>


### 8.1 IDE draws fill texture

In the Graphics component of Sprite objects, you can create a drawing command by clicking `+`. Select `创建 填充纹理（FillTextureCmd）` to draw filled texture, as shown in figure 8-1. 

<img src="/zh/3.3/ide/uieditor-graphics-8-1.png" alt="8-1" style="zoom: 80%;" />

(Figure 8-1)

`Texture`: Set up texture image.

`Position`: texture relative to Sprite objects.

`Size`: The size of the texture, default percentage use, can also remove the percentage ticking, using pixel value settings.

`Percent`: When ticking, texture is the size of a percentage of Sprite objects and, when not ticked, texture is the size of pixels.

`Type`: Type of texture fill: Repeat, x-axis only, y-axis only, non-repetition.

`Offset`: Texture is a deviation from Sprite objects, X axis, Y axis, in pixels.

`Color`: Color of texture.



<span id="82-代码绘制填充纹理"></span>

<span id="82-drawing-filled-textures-with-code"></span>


### 8.2 Code to draw fill texture

In the Laya engine. `laya.display.Graphics` Category `fillTexture()` The method is used to draw filled texture. Details of this method are as follows:

```typescript
    /**
     * Fill with texture.
     * @param texture		 texture 。
     * @paramxxxaxial Offset.
     * @param y y y axle offset.
     * @paramwidth (optional) width.
     * @paramhight (optional) height.
     * @param type (optional) fill type repeat | repeat-x | repeat-y | no-repeat
     * @param mostfset (optional)
     * @paramcolor (optional) colour
     *
     */
    fillTexture(texture: Texture, x: number, y: number, width: number = 0, height: number = 0, type: string = "repeat", offset: Point | null = null, color: string = null, percent: boolean = false): FillTextureCmd | null {
        if (texture && texture.bitmap)
            return this.addCmd(FillTextureCmd.create(texture, x, y, width, height, type, offset || Point.EMPTY, color, percent));
        else
            return null;
    }
```

Code example:

```typescript
Laya.loader.load("resources/layaAir.png").then((res: Laya.Texture) => {
    let sp = new Laya.Sprite();
    // Draw Fill
    sp.graphics.fillTexture(res, 0, 0, 500, 500, "repeat");
    this.owner.addChild(sp);
});
```

running result:

<img src="/zh/3.0/ide/uieditor-graphics-8-2.png" alt="8-2" style="zoom:50%;" />

(figures 8-2)



<span id="九绘制九宫格纹理"></span>

## 9. Draw the nine-square grid texture

<span id="91-ide绘制九宫格纹理"></span>

<span id="91-drawing-9-slice-textures-in-ide"></span>


### 9.1 IDE draws nine-square grid texture

In the Graphics component of Sprite objects, you can create a graphic command by clicking `+`. Select `Create Nine-slice Texture (Draw9GridTextureCmd)` to draw nine mesh textures, as shown in figure 9-1.

<img src="/zh/3.3/ide/uieditor-graphics-9-1.png" alt="9-1" style="zoom: 80%;" />

(Figure 9-1)

`Texture`: Set up texture image.

`Position`: texture relative to Sprite objects.

`Size`: The size of the texture, default percentage use, can also remove the percentage ticking, using pixel value settings.

`Percent`: When ticking, texture is the size of a percentage of Sprite objects and, when not ticked, texture is the size of pixels.

`Size Grid`: Effective scale mesh data for bitmap: upper margin, right distance, lower margin, left margin, whether to fill again.

`Color`: Color of texture.



<span id="92-代码绘制九宫格纹理"></span>

<span id="92-drawing-9-slice-textures-with-code"></span>


### 9.2 Code to draw the nine-square grid texture

In the Laya engine. `laya.display.Graphics` Category `draw9Grid()` The method is used to draw nine mesh textures. Details of the method are as follows:

```typescript
    /**
     * @private
     * Draw pictures with nine mesh
     * @param	texture
     * @param	x
     * @param	y
     * @param	width
     * @param	height
     * @param	sizeGrid
     * @param	color
     */
    draw9Grid(texture: Texture, x: number = 0, y: number = 0, width: number = 0, height: number = 0, sizeGrid: any[], color?: string): void {
        this.addCmd(Draw9GridTextureCmd.create(texture, x, y, width, height, sizeGrid, false, color));
    }
```

Code example:

```typescript
Laya.loader.load("atlas/comp/image.png").then((res: Laya.Texture) => {
    let sp = new Laya.Sprite();
    // Draw Nine Mts
    sp.graphics.draw9Grid(res, 0, 0, 1024, 626, [0, 0, 0, 0, 1]);
    this.owner.addChild(sp);
});
```

running result:

<img src="/zh/3.0/ide/uieditor-graphics-9-2.png" alt="9-2" style="zoom:50%;" />

(Figures 9-2)



<span id="十消除矢量图绘制"></span>

## 10. Eliminate vector drawing

On PC browsers, we often find that the vector graphics drawn by the LayaAir engine will have some aliasing. This is due to the optimization processing done by the LayaAir engine based on performance considerations. Since the pixel density of mobile phones is relatively large, so on PC The seemingly obvious aliasing problem is actually basically invisible on mobile devices.

If there are developers who pursue perfection, they can turn on Laya.Config.isAntialias=true or turn it on in the project settings, as shown in Figure 10-1.

![10-1](/zh/3.0/ide/uieditor-graphics-10-1.png)

 (Figure 10-1)

