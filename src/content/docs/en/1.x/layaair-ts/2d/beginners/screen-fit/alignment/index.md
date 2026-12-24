---
title: "Align mode: Horizontal and vertical alignment"
description: "LayaAir 1.x documentation for Align mode: Horizontal and vertical alignment."
slug: "layaair-ts/2d/beginners/screen-fit/alignment"
---

> Horizontal and vertical defined the main alignment mode. LayaAir engine can be convenient and set a quick configuration, below we first understand the API parameters description, and then through the example code to introduce.

The parameters are shown in Figure 1 and Figure 2:

	![image.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-alignment-1-6aa7abe3.png)<br/>
	Figure (1) Screen adaptation of the alignment mode



	![blob.png](/zh/2.x/layaair-ts/2d-beginners-screen-fit-alignment-2-ae5ca629.png)<br/>
	Figure (2) Attributes in alignment mode



We demonstrate with horizontally centered and vertically centered Demo :

```typescript
module laya {
    import WebGL = Laya.WebGL;
    import Stage = Laya.Stage;
 
    export class smartScale {
        constructor()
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
new laya.smartScale();
```

The running effect is shown in the following picture:

	![blob.png](/zh/2.x/layaair-as3/2d-beginners-screen-fit-alignment-3-94c621bd.png)<br/>
	Figure 3 shows the results of the operation



Other alignment patterns can modify the values in AlignH and AlignV, and experience different alignment patterns during actual encoding.
