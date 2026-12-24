---
title: "Drawing triangles, polygons and patterns based on data"
description: "LayaAir 2.x tutorial on Drawing triangles, polygons and patterns based on data."
slug: "layaair-js/2d/beginners/graphics/poly"
draft: true
---

Drawing triangles, polygons and patterns based on specified path data can be realized by using the "drawpoly ();" method of LayaAir engine laya.display.Graphics class. A detailed description of the method is shown in the following figure:

![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-1-5a00c3e2.png)<br/>
(Fig. 1)



### I. drawing triangles

Let's start by drawing a triangle with the LayaAir engine. The sample code is as follows:


```javascript

(function()
{
    var Sprite = Laya.Sprite;
    var Stage  = Laya.Stage;
    var WebGL  = Laya.WebGL;
    var sp;
  
    (function()
    {
        //Initialize the stage and switch automatically to Canvas when we don't support WebGL
        Laya.init(500, 300, WebGL);
        drawSomething();
    })();
  
    function drawSomething()
    {
        sp = new Sprite();
        Laya.stage.addChild(sp);
        //Draw a triangle
        sp.graphics.drawPoly(30, 28, [0, 100, 50, 0, 100, 100], "#ffff00");
    }
})();
```


The code runs as shown in the following figure:

![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-2-ad98cbcc.png)<br/>
(Figure 2)

From the code, we can see that the "0,100" of the third parameter of drawPoly is the coordinate of point A. "50, 0" is the coordinate of point B. "100, 100" is the coordinate of C point. After connecting the three coordinate points, fill in the color value of the fourth parameter, that is to say, draw the yellow triangle of the picture above. But what we need to understand and pay attention to here is that all coordinates in the third parameter are relative coordinates, which will be affected by the first and second coordinate parameters "30,28". Once the "30, 28" changes, the overall shape and position will be affected.





## **Drawing Polygons**

We continue to use the above code example to draw polygons by adding coordinates of the third parameter of drawPoly. The modified code is as follows:


```javascript

//Draw polygons
sp.graphics.drawPoly(30, 28, [0, 100, 50, 0, 100, 100, 75, 150, 25, 150], "#ffff00");
```


The code runs as shown in the following figure:

![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-3-7c611d99.png)<br/>
(Figure 3)

In the revised code, the D-point coordinates 75, 150 and E-point coordinates 25, 150 are added. By connecting the coordinate points and filling the color, we can draw the polygon we want. To draw polygons with more edges, add coordinate points in the above way.



## **3. Drawing patterns according to specified path data**

Through the triangles and polygons above, we have mastered the drawing usage of drawPoly. Next, we will show you how to draw a Pentagon by specifying a path through an example. The sample code is as follows:


```javascript

(function()
{
    var Sprite = Laya.Sprite;
    var Stage  = Laya.Stage;
    var WebGL   = Laya.WebGL;
    var sp;
     
    (function()
    {
        //Elimination of carpentry, but increased performance consumption
        Laya.Config.isAntialias=true;
         
        //Initialize stage
        Laya.init(500, 300, WebGL);
        drawSomething();
    })();
  
    function drawSomething()
    {
       var canvas = new Sprite();
        Laya.stage.addChild(canvas);
 
        var path = [];
        path.push(0, -130);//Five Point Star A.
        path.push(33, -33);//Five Point Star B.
        path.push(137, -30);//Five Point C.
        path.push(55, 32);//Five Point Star D.
        path.push(85, 130);//Five Point Star E.
        path.push(0, 73);//Five Point Star F Point
        path.push(-85, 130);//Five Point Star G Point
        path.push(-55, 32);//Five Point Star H point.
        path.push(-137, -30);//Five Point Star I Point
        path.push(-33, -33);//Five Point Star J Point.
 
        canvas.graphics.drawPoly(Laya.stage.width / 2, Laya.stage.height / 2, path, "#FF7F50");   
    }
})();
```


The code runs as shown in the following figure:

![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-4-7c153d4b.png)<br/>
(Figure 4)

Through the above example code writing, do you feel that the readability of the code has been enhanced, you can also change the previous triangle or polygon into this way to experience, grasp these foundations, can derive a lot of flexible usage, such as data from the server.



### 4. Drawing irregular graphics (including triangles and polygons) by using LayaAirIDE control



**Step one:**Open our Laya air IDE, click design mode, and create a new view page.

![6](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-5-7e7ea3ab.png)<br/>
(Fig. 5)

**Step two:**Drag the curve component from the component onto the View page and automatically generate the default polygon

![7](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-6-bf7f563d.png)<br/>
(Fig. 6)

**Step three:**Modify (add/reduce) values in Poly component attributes, change the size, color, etc. of polygons.

![8](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-7-ab6109b8.png)<br/>
(Figure 7)

![9](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-8-8b774501.png)<br/>
(Figure 8) Triangle

![9](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-9-6fd00557.png)<br/>
(Figure 9) Irregular polygon



So far, we have finished drawing polygons through the components of LayaAirIDE.
