---
title: "Text base style"
description: "LayaAir 2.x tutorial on Text base style."
slug: "layaair-as3/2d/beginners/text/textstyle"
draft: true
---

In some of our projects, text is often used. It is unavoidable to set font size, font color, text content, etc. for this text.

Let's first make a basic demo to create a text, add text content to the text, set font color (background default is black, no color changes have no effect).

API parameters about text styles in laya.display.text:

![1.png](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-1-853e9aac.png)

![2.png](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-2-9af03e7e.png)


```java

package {
  import laya.display.Text;
  public class LayaSample {
   
  public function LayaSample() {
  //Initialize Engine
  Laya.init(1136, 640);
   
  var  txt:Text = new Text();
  txt.text = "hello_world";
  txt.color = "#ffffff";
   
  Laya.stage.addChild(txt);
  }  
  }
}
```


At this point we can see that TXT has been added to the stage, showing the white hello_world in txt.

Then we add some other font styles to our text, such as bold, italic, font size, etc.

![3](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-3-98c193d2.png) 



![3](/zh/2.x/layaair-ts/2d-beginners-text-textstyle-4-0fe00315.png) 








```java

package {
  import laya.display.Text;
  public class LayaSample {
   
  public function LayaSample() {
  //Initialize Engine
  Laya.init(1136, 640);
   
  var  txt:Text = new Text();
  //Set text content
  txt.text = "hello_world";
  //Set text color
  txt.color = "#ffffff";
  //Set text fonts
  txt.font = "Ya Hei";
  //Set font size
  txt.fontSize = 32;
  //Set text area background
  txt.bgColor = "#c30c30";
  //Sets the color of the text box
  txt.borderColor = "#23cfcf";
  //Set bold, italic
  txt.bold = true;
  txt.italic = true;
   
   
  Laya.stage.addChild(txt);
  }  
  }
}
```


![5](/zh/2.x/layaair-as3/2d-beginners-text-textstyle-5-fb693513.png)

Here we can see that the font style and font size have obvious changes. Another light blue border is around the outermost part of the text box, and the background of the text area turns red. Interested values can be modified to further understand the use of these attributes.
