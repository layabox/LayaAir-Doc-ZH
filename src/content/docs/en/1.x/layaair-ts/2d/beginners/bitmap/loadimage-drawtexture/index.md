---
title: "Display and toggle pictures"
description: "LayaAir 1.x documentation for Display and toggle pictures."
slug: "layaair-ts/2d/beginners/bitmap/loadimage-drawtexture"
---

> Picture are the elementrary display for game development, this article will introduce Sprite.loadImage and Graphics.drawTexture class, two ways to display pictures.

## 1 . Display and switch pictures with loadImage method

### 1.1 loadImage API overview

In API documentation can find laya.display.Sprite, you can find loadImage() method, as shown in Figure 1. Let's familiarize with the parameters.

![Figure 1](/zh/1.x/layaair-as3/2d-beginners-bitmap-loadimage-drawtexture-1-618cb9e4.png) <br /> (Picture 1)

### 1.2 LoadImage to load an example of displaying a picture

Create a Main.ts entry class and set it as the default application. Write the code as follows:

```typescript
// Program entrance
class Main{
    constructor()
    {
        //Initialize Engine
        Laya.init(1334,750);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        var img:Laya.Sprite = new Laya.Sprite();
        //Loading pictures with coordinates at 100,50.
        img.loadImage("res/img/monkey1.png",100,50);
        //Add to stage
        Laya.stage.addChild(img);
    }
}
new Main();
```

In the sample code, "100,50" is the display coordinate information of the picture. The example code runs as shown in figure 2-1:

![Figure 2-1](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-2-1-51ef7c07.png) <br /> (picture2-1)

### 1.3 Example of switching pictures with loadImage

  Switching pictures is based on displaying pictures, adding empty drawing, and then drawing new picture resources through code logic. Specific code can refer to the code notes and API for further more description. here is an implementation example :

```typescript
// Program entrance
class Main{
    //Path to image resources to switch
    private monkey1:string = "res/img/monkey1.png";
    private monkey2:string = "res/img/monkey2.png";
    //Toggle Status
    private flag:boolean = false;
    private img:Laya.Sprite;
    constructor()
    {
        //Initialize Engine
        Laya.init(1334,750);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        this.img = new Laya.Sprite();
        //Displays the picture drawn
        this.switchImg();
        //Listen to the click event in the picture area on switchImg, trigger and execute switchImg toggle the image
        this.img.on(Laya.Event.CLICK,this,this.switchImg);
        //Add pictures to stage
        Laya.stage.addChild(this.img);
    }
    private switchImg():void{
        //Empty Pictures
        this.img.graphics.clear();
        //Get the image resource path to switch
        var imgUrl:string = (this.flag = !this.flag)? this.monkey1:this.monkey2;
        //Loading pictures with coordinates at 100,50.
        this.img.loadImage(imgUrl,100,50);
    }
}
new Main();
```

Run the code as shown in Figure 2-2:

![Figure 2-2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-2-2-70d86b3f.gif) <br /> (picture 2-2)







## 2. Use drawTexture method to display and switch pictures

### 2.1  drawTexture API overview

In the API documentation about laya.display.Graphics, you can find the drawTexture () method, in addition, also need to understand the load (laya.net.LoaderManager) method, getRes (create) method, and laya.utils.Handler () method, the parameters of the method Figure 3, Figure 4, Figure 5, Figure 6 shows:

![Figure 3](/zh/1.x/layaair-as3/2d-beginners-bitmap-loadimage-drawtexture-3-a1c9bb73.png) <br /> (picture 3)

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-4-747e8486.png) <br /> (picture 4)

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-5-da8a05c2.png) <br /> (picture 5)

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-6-7e59ddba.png) <br /> (picture 6)



### 2.2 use drawTexture to load an example of a display picture

     LoadImage () method can instantly load external image resources, you can also read picture resources from the buffer (drawTexture) method, you must first load the data, and then add to the stage to draw. In the example code to load（`Laya.loader.load()`）and callback (`Handler.create()`) method. Please see the code in the comments section and related API instructions.

Create a Main.ts entry class and set it as the default application. Write the code as follows:

```typescript
// Program entrance
class Main{
    //Path to image resources to switch
    private monkey2:string = "res/img/monkey2.png";
    constructor()
    {
        //Initialize Engine
        Laya.init(1334,750);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        //Loading of photo resources first, drawing of pictures by echo and adding to the stage after loading of images successfully
        Laya.loader.load(this.monkey2,Laya.Handler.create(this,this.graphicsImg)); 
    }
    private graphicsImg():void{
        var img:Laya.Sprite = new Laya.Sprite();
        //Get a picture resource, draw to canvas
        img.graphics.drawTexture(Laya.loader.getRes(this.monkey2),100,50);
        
        //Add to stage
        Laya.stage.addChild(img);
    }
}
new Main();
```

The code runs as shown in Figure 7-1

![Figure 7-1](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-7-1-411aeb84.png) <br /> (picture 7-1)





### 2.3 Example of switching a picture with a drawTexture

 Switching pictures is based on displaying pictures, adding empty drawing, and then drawing new picture resources through code logic. Specific code description, you can refer to the code notes and API, combined with examples of running experience.

Here we modify the code in the Main.ts entry class as follows:

```typescript
// Program entrance
class Main{
    //Path to image resources to switch
    private monkey1:string = "res/img/monkey1.png";
    private monkey2:string = "res/img/monkey2.png";
    //Toggle Status
    private flag:boolean = false;
    private img:Laya.Sprite;
    constructor()
    {
        //Initialize Engine
        Laya.init(1334,750);
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        //Load multiple pictures, draw pictures by echo and add to the stage after successful loading of photo resources
        Laya.loader.load([this.monkey1,this.monkey2],Laya.Handler.create(this,this.graphicsImg)); 
    }
    private graphicsImg():void{
        //Create an example
        this.img = new Laya.Sprite();
        //Add to stage
        Laya.stage.addChild(this.img);
        //Show initial drawings
        this.switchImg();			
          
        //Listen to click events in the picture area of switchImg, trigger and execute switchImg toggles.
        this.img.on("click",this,this.switchImg);			

        //Set Image Coordinates
        this.img.pos(100,50);
    }
    private switchImg():void{
        //Empty Drawing
        this.img.graphics.clear();
        
        //Get the image resource path to switch
        var imgUrl:String = (this.flag = !this.flag)? this.monkey2:this.monkey1;
        //Get Picture Resources
        var texture:Laya.Texture = Laya.loader.getRes(imgUrl);
        //Draw Textures
        this.img.graphics.drawTexture(texture);                        
        //Set texture width
        this.img.size(texture.width, texture.height); 
    }
}
new Main();
```

The code runs as shown in Figure 7-2.


![Figure 7-2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-7-2-d3f352e7.gif) <br /> (picture 7-2)
