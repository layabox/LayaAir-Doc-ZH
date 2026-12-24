---
title: "Alignment mode: horizontal alignment and vertical alignment"
description: "LayaAir 2.x tutorial on Alignment mode: horizontal alignment and vertical alignment."
slug: "layaair-as3/2d/beginners/screen-fit/alignment"
draft: true
---

> As for alignment mode, it is mainly horizontal alignment and vertical alignment. LayaAir engine can be easily and quickly configured. Let's first understand the parameters of the API, and then introduce them through the example code.

The parameter descriptions are shown in Figs. 1 and 2.

![image.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-alignment-1-6aa7abe3.png)<br/>
Figure (1) Screen alignment mode



![blob.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-alignment-2-ae5ca629.png)<br/>
Figure (2) Attributes in alignment patterns



We use the demo of horizontal and vertical center to demonstrate:


```javascript

package 
{
    import laya.display.Stage;
    import laya.webgl.WebGL;
 
    public class SmartScale
    {
        public function SmartScale() 
        {
            //Initialize the stage and automatically switch to Canvas when not supporting WebGL
            Laya.init(200, 300, WebGL);
       
            //Vertically Centred, another way of writing: Laya.staage.alignV = Stage.ALIGN_MIDDLE
            Laya.stage.alignV = "middle";
             
            //Horizontally centered, another way: Laya.staage.alignH = Stage.ALIGN_CENTER;
            Laya.stage.alignH = "center";
 
            Laya.stage.bgColor = "#FF0000";
        }
    }
}
```


The operation effect is shown as follows:

![blob.png](/zh/2.x/layaair-as3/2d-beginners-screen-fit-alignment-3-94c621bd.png)<br/>

Figure (3) Running results of an example



Other alignment modes can modify the values in AlignH and AlignV, and experience different alignment modes in the actual coding process.
