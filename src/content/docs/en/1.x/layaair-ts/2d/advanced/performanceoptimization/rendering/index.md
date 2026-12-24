---
title: "Rendering principles"
description: "LayaAir 1.x documentation for Rendering principles."
slug: "layaair-ts/2d/advanced/performanceoptimization/rendering"
---

### **1. Optimize Sprite**

1. Minimize unnecessary nesting and reduce the number of Sprite.

2. Objects in non-visible areas should be removed from the display list or set as far as possible visible=false。

3. For containers that have a large amount of static or infrequently changing content (such as buttons), you can set the cacheAs attribute for the entire container, dramatically reducing the number of sprites and dramatically improving performance. If you have dynamic content, it is best to separate it from static content so that only static content is cached.

4. In Panel, the direct sub object outside the panel region (the sub object of the sub object can not be judged) is rendered without rendering, and the sub object beyond the panel region is not consumed.

   

### **2. Optimize DrawCall**

1. Setting cacheAs to complex static content can reduce DrawCall greatly. Using cacheAs well is the key to game optimization.

2. Try to make sure that the image sequence of the same atlas is next to each other, and if the cross rendering is different, it will increase the number of DrawCall.

3. Try to make sure that all the resources in the same panel use an atlas, which reduces the submission batch.

   

### **3. Canvas optimization**

      In the optimization of Canvas, we need to pay attention to, do not use cacheAs in the following occasions:

1. The object is very simple, such as a word or a picture, setting cacheAs= "bitmap" not only does not improve performance, but will lose performance.

2. There are always changes in the container, such as an animation or countdown in the container. If you set the cacheAs= "bitmap" to this container, it will lose performance.


You can determine whether the Canvas cache has been refreshed by looking at the first value of the Canvas statistics.



### **4. About cacheAs**

Setting cacheAs can cache the display object as a static image. When cacheAs, the child object changes, automatically re cache, and can manually update the cache by calling the reCache method. It is recommended to cache the complex content that is not always changing as a static image, which can greatly improve rendering performance. CacheAs has three values: "none", "normal" and "bitmap".

1. The default is "none" without any cache.

2. When the task is "normal", the canvas cache is executed under Canvas, and the command cache is executed under webgl mode.

3. When the value is "bitmap", the canvas is still cached under Canvas, and the renderTarget cache is used in webGL mode. It's important to note that the renderTarget cache mode in webGL has a 2048 size limit, and over 2048 adds extra memory overhead. In addition, the cost of continuous redrawing is relatively large, but it will reduce the drawcall, rendering the highest performance. Under webGL, the command cache mode only reduces the node traversal and command organization, and does not reduce drawcall, medium performance.



After setting the cacheAs, you can also set staticCache = true to prevent automatic updates of the cache, and you can manually call the reCache method to update the cache.

        CacheAs mainly through two aspects to improve performance. First, reduce node traversal and vertex calculation; the second is to reduce drawCall.  Good use of cacheAs will be a powerful tool for optimizing engine performance.

       The next example draws 10000 text:

```typescript
class Test {
     private text:Laya.Text;
    constructor() {
        Laya.init(550,400,Laya.WebGL);
        Laya.Stat.show();
        var textBox=new Laya.Sprite();

        for(var i=0;i<10000;i++)
        {
            this.text=new Laya.Text();
            this.text.text=(Math.random()*100).toFixed(0);
            this.text.color="#CCCCCC";
            this.text.x=Math.random()*550;
            this.text.y=Math.random()*400;
            textBox.addChild(this.text);
        }
        Laya.stage.addChild(textBox);
    }
}
```

Below is a run-time screen on the pen computer, where the FPS is stable above and below 52.

![1](/zh/3.0/2d/performanceoptimization-2-1.png)</br>

(Figure 1)

 When we set the container on which the text is located as cacheas, the following examples show that sex is raised to 60 frames.

```typescript
 //...delete other codes.
   var textBox=new Laya.Sprite();
   textBox.cacheAs="bitmap";
//...delete other codes.
```

![2](/zh/3.0/2d/performanceoptimization-2-2.png)</br>

 (Figure 2)

### **V. Texting Side**

When running, the text sidelined is set up to call a drawing command more often than the text that is not. At this point, the text is proportional to the number of CPUs used and text sidelined. Therefore, try to use alternatives to fulfil the same requirements.

For text content that is almost unchanged, cacheAs can be used to reduce performance consumption, see "Chartic Rendering Performance - About cacheAs".

• For text fields where content changes frequently, but where there are fewer characters, you can choose to use bitmap fonts.

### **ix. Skipping text layouts and rendering direct**

In most cases, many texts do not require complex layouts, but simply display a line. To accommodate this demand, Text offers a method called ChangeText that can skip the layout directly.

```typescript
this.text.text="text";
Laya.stage.addChild(this.text);
//It's just a text update. ChangeText improves performance.
this.text.changeText("text changed.");
```

Text.changeText directly revises the last command drawn by the text in the drawing instructions, and the behaviour of this pre-drawn command will result in ChangeText being used only in the following cases:

• Text always has only one line.

• Text styles remain unchanged (color, thick, italics, alignment, etc.).

 Even so, such needs are often used in actual programming.
