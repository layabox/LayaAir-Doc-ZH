---
title: "Set text style attributes"
description: "LayaAir 1.x documentation for Set text style attributes."
slug: "layaair-as3/2d/beginners/text/textstyle"
draft: true
---

In some of our projects, the text will be used frequently, which is inevitably to set the font size, font color, text content, etc... 

Let's start with a basic demo  to create a text,  add text content and set the font color (background default color is black).

Laya.display.text set  text style with API parameters:

![image.png](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-1-853e9aac.png)

![image.png](/zh/1.x/layaair-as3/2d-beginners-text-textstyle-1487127220597758-c1c2eaba.png)

![image.png](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-2-9af03e7e.png)

```java
package {
  import laya.display.Text;
  public class LayaSample {
   
  public function LayaSample() {
  // Initialize engine
  Laya.init(1136, 640);
   
  var  txt:Text = new Text();
  txt.text = "hello_world";
  txt.color = "#ffffff";
   
  Laya.stage.addChild(txt);
  }  
  }
}
```

At this point, we can see that txt has been added to the stage, showing hello_world in white.

Now we add some other font styles to our text, such as bold, italic, and font size.

![image.png](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-3-98c193d2.png)

![image.png](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-4-0fe00315.png)

![image.png](/zh/1.x/layaair-as3/2d-beginners-text-textstyle-1487127830163998-ae3dabea.png)

```java
package {
  import laya.display.Text;
  public class LayaSample {
   
  public function LayaSample() {
  // Initialize engine
  Laya.init(1136, 640);
   
  var  txt:Text = new Text();
  // Set text content
  txt.text = "hello_world";
  //Set text color
  txt.color = "#ffffff";
  //Set text font
  txt.font = "Ya Hei";
  //Set font size
  txt.fontSize = 32;
  //Setting text area background
  txt.bgColor = "#c30c30";
  //Sets the color of the text box
  txt.borderColor = "#23cfcf";
  //Set bold and italic
  txt.bold = true;
  txt.italic = true;
   
   
  Laya.stage.addChild(txt);
  }  
  }
}
```

![image.png](/zh/2.x/layaair-as3/2d-beginners-text-textstyle-5-fb693513.png)

Here we can see the font style, the font size has obviously and other details changes.
