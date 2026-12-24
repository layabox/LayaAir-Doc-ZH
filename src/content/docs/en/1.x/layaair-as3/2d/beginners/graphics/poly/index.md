---
title: "Draw triangles, polygons, and custom patterns"
description: "LayaAir 1.x documentation for Draw triangles, polygons, and custom patterns."
slug: "layaair-as3/2d/beginners/graphics/poly"
draft: true
---

Drawing a triangle, a polygon, or a custom pattern based on the specified path data can be done using the "drawpoly ();" method from laya.display.Graphics class in the LayaAir engine. A detailed description of the method is shown below:

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-1-5a00c3e2.png)<br/>
	(Picture 1)



### A. Draw triangles

Now, We'll use the LayaAir engine to draw  first a triangle. The example code is as follows:

```java
package
{
    import laya.display.Sprite;
    import laya.display.Stage;
    import laya.webgl.WebGL;
      
    public class Sprite_DrawShapes
    {
        private var sp:Sprite;
          
        public function Sprite_DrawShapes()
        {
            Laya.init(500, 300, WebGL);
            drawSomething();
        }
  
        private function drawSomething():void
        {
            sp = new Sprite();
            Laya.stage.addChild(sp);
            // draw a triangle
            sp.graphics.drawPoly(30, 28, [0, 100, 50, 0, 100, 100], "#ffff00");
              
        }
    }
}
```

The code works as shown below:：

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-2-ad98cbcc.png)<br/>
	(Picture 2)

        Through the code, we can see that the third parameter of drawPoly function with point A, B,C (for coordinates respectively "0,100" , "50,0" , "100, 100"). The three coordinate points connected are filled with color value defined in the fourth parameter,  draw the yellow triangle above.  But what you need to understand and notice here is that all the coordinates in the third parameters are relative coordinates, which set in first and second parameters "30,28". Once the "30,28" changes, the overall shape of the position will be affected.





### **B. draw polygons**

        We continue to use the above code example, by increasing the drawPoly third parameter coordinates, to achieve the polygon drawing, modify the code as follows:

```java
//Draw polygons
sp.graphics.drawPoly(30, 28, [0, 100, 50, 0, 100, 100, 75, 150, 25, 150], "#ffff00");
```

The code runs as shown below:

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-3-7c611d99.png)<br/>
	(Picture 3)

        In the modified code, we added the D point coordinates "75,150" and E point coordinates "25,150". By connecting the coordinates point to fill the color, we draw the polygon we want. To draw more polygons with more edges, increase the coordinate point  in the same way as above.



### **C. Draw a pattern based on the specified path data**

        Through the triangle and polygon above, we have mastered the drawPoly drawing usage. The following example through an in-depth introduction, how to specify the path to draw a five-pointed star. The sample code is as follows:

```java
package
{
    import laya.display.Sprite;
    import laya.display.Stage;
      
    public class Sprite_DrawShapes
    {
        private var sp:Sprite;
          
        public function Sprite_DrawShapes()
        {
            Laya.init(500, 300);
            drawSomething();
        }
  
        private function drawSomething():void
        {
             var canvas:Sprite = new Sprite();
         Laya.stage.addChild(canvas);
          
         var path:Array = []; 
         path.push(0, -130);//Pentagram  coordinate A
         path.push(33, -33);//Pentagram  coordinate B
         path.push(137, -30);//Pentagram  coordinate C
         path.push(55, 32);//Pentagram  coordinate D
         path.push(85, 130);//Pentagram  coordinate E
         path.push(0, 73);//Pentagram  coordinate F
         path.push(-85, 130);//Pentagram  coordinate G
         path.push(-55, 32);//Pentagram  coordinate H
         path.push(-137, -30);//Pentagram  coordinate I
         path.push(-33, -33);//Pentagram  coordinate J
          
         canvas.graphics.drawPoly(Laya.stage.width / 2, Laya.stage.height / 2, path, "#FF7F50");       
     }
    }
}
```

The code runs as shown below:

	![blob.png](/zh/2.x/layaair-ts/2d-beginners-graphics-poly-4-7c153d4b.png)<br/>
	(Picture 4)

        Through the example code above written, we can handle many manners to draw polygon.





### D. Drawing irregular graphics with LayaAirIDE through the control (including triangles, polygons)



**1**.Open LayaAirIDE and click design mode to create a new View page

	![6](/zh/1.x/layaair-as3/2d-beginners-graphics-circle-pie-5-01630b76.png)<br/>
   	(Picture 5) 

**2**. Drag the curve component into the View page to automatically generate the default polygon

	![7](/zh/1.x/layaair-as3/2d-beginners-graphics-poly-6-4bfaeaf2.png)<br/>
   	(Picture 6)  

**3**. Modify (add / subtract) the values in the Poly component properties, change the size of the polygon, the color, and so on.

   	![8](/zh/1.x/layaair-as3/2d-beginners-graphics-poly-7-33566b2e.png)<br/>
   	(Picture 7)   

   	![9](/zh/1.x/layaair-as3/2d-beginners-graphics-poly-8-6c2da195.png)<br/>
   	(Picture 8)  triangle

   	![9](/zh/1.x/layaair-as3/2d-beginners-graphics-poly-9-e654be40.png)<br/>
   	(Picture 9)  irregular polygons



Here we draw the polygon through the LayaAirIDE component.
