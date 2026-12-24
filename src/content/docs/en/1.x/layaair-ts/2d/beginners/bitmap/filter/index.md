---
title: "Filter effect"
description: "LayaAir 1.x documentation for Filter effect."
slug: "layaair-ts/2d/beginners/bitmap/filter"
---

> LayaAir engine provides 3 effects:  color filter, light (or shadow) filter and  blur filter. The color filter supports Canvas and WebGL mode, light filter and blur filter support only WebGL mode because of the large consumption of performance.



## 1. Set the color filter

### 1.1 Introducing Color Filter API

The color filter class ColorFilter is located in laya.filters package, change the color channel by specifying the matrix (arranged in 4 x 5 matrix).

Click   [laya.filters.ColorFilter ](/docs/en/1.x/api/ColorFilter.html) to view the API instructions.



### 1.2 Set color filter

If you want to set a color filter for a bitmap, you need to set a color matrix first, and then use a ColorFilter method to create a color filter, as shown in the following code:

```typescript
//Color Filter Matrix, Red
var colorMatrix:any = 
  [
  1, 0, 0, 0, 0, //R
  0, 0, 0, 0, 0, //G
  0, 0, 0, 0, 0, //B
  0, 0, 0, 1, 0, //A
];

//Create a red color filter
var redFilter:Laya.ColorFilter = new Laya.ColorFilter(colorMatrix);
```

Finally,through the Sprite's filters property, the color filter effect is superimposed on the bitmap. Then, we create a Main.ts entry class and set it as the default application (recommended by FlashBuilder). Write the code as follows:

```typescript
// Program entrance
class Main{
    constructor()
    {
        //Initialize stage
        Laya.init(1334,750,Laya.WebGL);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";

        //Original Bitmap
        this.createImg(100,50);
        //Red Filter
        this.creteRedFilter();
        //Gray Filter
        this.createGrayFilter();
    }
    /**创建位图**/
    private createImg(w:number,h:number):Laya.Sprite{
        var Img:Laya.Sprite = new Laya.Sprite();
        //Add to stage
        Laya.stage.addChild(Img);
        //Load pictures
        Img.loadImage("res/img/monkey1.png",w,h);
       return Img;
    }
    /**创建红色滤镜位图**/
    private creteRedFilter():void{
        //Color Filter Matrix, Red
        var colorMatrix:any = 
				[
					1, 0, 0, 0, 0, //R
					0, 0, 0, 0, 0, //G
					0, 0, 0, 0, 0, //B
					0, 0, 0, 1, 0, //A
				];
			
        //Create a red color filter
        var redFilter:Laya.ColorFilter = new Laya.ColorFilter(colorMatrix);
            
        //Create a bitmap at coordinates 280, 50
        var img:Laya.Sprite = this.createImg(280,50); 
        //Add a Red color Filter Effect
        img.filters = [redFilter];
    }
    /**创建灰色滤镜位图**/
    private createGrayFilter():void{
        //Color Filter Matrix, Gray
        var colorMatrix:any = 
            [
                0.3086, 0.6094, 0.0820, 0, 0,  //R
                0.3086, 0.6094, 0.0820, 0, 0, //G
                0.3086, 0.6094, 0.0820, 0, 0,  //B
                0, 0, 0, 1, 0, //A
            ];
        //Create a grey color filter
        var GrayFilter:Laya.ColorFilter = new Laya.ColorFilter(colorMatrix);
        
        //Create a bitmap at coordinates 460,50.
        var img:Laya.Sprite = this.createImg(460,50); 	
        //Add a grey color filter
        img.filters = [GrayFilter];
    }
}
new Main();
```

In the above code, we created a original  raw bitmap, with red filter effect bitmap and gray filter effect bitmap. Operation results shown in Figure 1:

![Figure 1](/zh/1.x/layaair-as3/2d-beginners-bitmap-filter-1-43ad1b46.png) <br /> (Picture 1)





## 2. set the light and shadow filter

### 2.1 Introduction to the light filter API

The light filter class for GlowFilter is located in the laya.filters package, and the shading angle can also be adjusting  as a shadow filter. The parameters are shown in Figure 2. Note: This filter only works in WebGL mode.

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-filter-2-46be25ad.png) <br /> (Picture 2)

Click on [laya.filters. GlowFilter](/docs/en/1.x/api/GlowFilter.html)  to see the API instructions.



### 2.2 Set up filter and shadow filter

The light and shadow filter settings is simple, and we directly look through the code to see the example results,

first create a Main.ts entry class and set it as the default application. Write the code as follows:


```typescript
// Program entrance
class Main{
    constructor()
    {
        //Initialize stage
        Laya.init(1334,750,Laya.WebGL);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";

        //Original Bitmap
        this.createImg(100,50);
        //Light Filter
        this.creteGlowFilter();			
        //Shadow Filter
        this.createShadeFilter();
    }
    /**创建位图**/
    private createImg(w:number,h:number):Laya.Sprite{
        var Img:Laya.Sprite = new Laya.Sprite();
        //Add to stage
        Laya.stage.addChild(Img);
        //Load pictures
        Img.loadImage("res/img/monkey1.png",w,h);
       return Img;
    }
    /**创建发光滤镜位图**/
   private creteGlowFilter():void{
        //Create a light filter
        var glowFilter:Laya.GlowFilter = new Laya.GlowFilter("#ff0000", 15, 0, 0)
        //Create bitmaps at coordinates 280,50
        var img:Laya.Sprite = this.createImg(280,50); 		
        //Add a light filter
        img.filters = [glowFilter];
   }
   /**创建阴影滤镜位图**/
    private createShadeFilter():void
    {
        //Create Shadow Filter
        var glowFilter:Laya.GlowFilter = new Laya.GlowFilter("#000000", 8, 8, 8)
        //Create bitmap at coordinates 46050
        var img:Laya.Sprite = this.createImg(460,50);			
        //Add Shadow Filter
        img.filters = [glowFilter];				
    }
}
new Main();
```

In the code above, we created a new bitmap, apply light filter effect and a shadow filter effect on it. The running effect is shown in figure 3:

![Figure 3](/zh/1.x/layaair-as3/2d-beginners-bitmap-filter-3-2b4f700a.png) <br /> (Picture 3)



## 3、Set blur filter

### 3.1 Fuzzy filter API introducing

The BlurFilter class located in the laya.filters package. It is possible to adjust the intensity  parameter. The parameter instructions are shown in figure 4. Note: this filter only supports WebGL mode.

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-bitmap-filter-4-7473738b.png) <br /> (Picture 4)

Click on   [laya.filters. BlurFilter](/docs/en/1.x/api/BlurFilter.html)   to view the API instructions.



### 3.2 Set the blur filter

Blur filter settings are relatively simple. Create a filter instance, and then set the fuzzy strength attribute. Superimposed on the bitmap, and  see the sample effect directly through the code.

First create a Main.ts entry class and set it as the default application (recommended with FlashBuilder). Write the code as follows:

```typescript
// Program entrance
class Main{
    constructor()
    {
        //Initialize stage
        Laya.init(1334,750,Laya.WebGL);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";

        //Original Bitmap
        this.createImg(100,50);
        //Fuzzy Filter
        this.createBlurFilter();
    }
    /**创建位图**/
    private createImg(w:number,h:number):Laya.Sprite{
        var Img:Laya.Sprite = new Laya.Sprite();
        //Add to stage
        Laya.stage.addChild(Img);
        //Load pictures
        Img.loadImage("res/img/monkey1.png",w,h);
       return Img;
    }
    /**创建模糊滤镜位图**/
    private createBlurFilter():void{
        //Create Blur Filter Example
        var blurFilter:Laya.BlurFilter = new Laya.BlurFilter();
        //Set Fuzzy Strength
        blurFilter.strength = 5;
        //Create bitmaps at coordinates 280,50
        var img:Laya.Sprite = this.createImg(280,50); 		
        //Add Filter Effects
        img.filters = [blurFilter];
    }
}
new Main();
```

In the code above, we created an raw original bitmap with blur filter effect bitmap. The running effect is shown in figure 5:

![Figure 5](/zh/1.x/layaair-as3/2d-beginners-bitmap-filter-5-d75fd426.png) <br /> (Picture 5)
