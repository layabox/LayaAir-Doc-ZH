---
title: "Graphical Rendering Performance"
description: "LayaAir 1.x documentation for Graphical Rendering Performance."
slug: "layaair-ts/2d/advanced/performanceoptimization/graphicsrendering"
draft: true
---

### **I. Optimizing Sprite**

1. Minimize unnecessary layers and reduce the number of Sprites.

2. The object in the non-visible area is removed from the display list or is set to seeble=false.

3. If there is dynamic content, it is best to separate from static content so that only static content is stored.

4. In Panel, direct sub-objects outside the Panel area (the sub-objects cannot be judged) are treated in a non-reflectioned manner, and the sub-targets beyond the panel area are non-consumptive.

   

### **II. Optimizing DrawCall**

1. Setting cacheAs for complex static content can significantly reduce DrawCall, and using good cacheAs is key to the optimization of the game.

2. Make every effort to ensure that the graphics of the Atlas are rendered in a sequence adjacent to them, and if different sets are cross-reflectioned, the number of DrawCalls will increase.

3. As much as possible, all resources in the same panel should be guaranteed to use an atlas, which would reduce the number of submissions.

   

### **III. Optimizing Canvas**

      In optimizing Canvas, we need to be careful not to use cacheAs on the following occasions:

1. Object is very simple, like a word or a picture, setting cacheAs= "bitmap" not to improve performance, but to lose performance.

2. There are constantly changing contents in the packaging, such as animated or countdowns in the container, and performance will be lost if the container is again cacheAs= "bitmap".


The first value of the Canvas statistical information can be viewed to determine whether the Canvas cache is being refreshed.



### **IV. ON CacheAs**

Sets cacheAs to display objects as static images, and when cacheAs, sub-objects change and automatically re-cache, and can manually update the cache by reCache. It is suggested that the complex content that changes infrequently is stored as static images that greatly enhances the rendering function, and that cacheAs have three values: "one", "normal" and "bitmap".

1. Default to "none", do not make any cache.

2. When the value is "normal", a canvas cache is made under Canvas and a command cache is made in WebGL mode.

3. When the value is "bitmap," Canvas still uses a canvas cache, and WebGL uses a render Target cache. Here it is important to note that the render Target cache under WebGL has a 2048 size limit, which increases extra RAM over 2048. Also, the cost of re-painting is larger, but it reduces the drawcal, which is the most retraceable. The command cache mode under WebGL will only reduce nodes and command tissues, and will not reduce drawcall, which is moderate.



When cacheAs is set, you can also set a stateCache=true to prevent automatic updates of the cache, while you can manually call reCache to update the cache.

        The cacheAs are primarily performance-enhancing by two things. First, they reduce nodes and accelerators; second, they reduce drawCall. Good cacheAs will be a sharper for engine performance optimization.

        The following example of 10,000 texts are drawn:

```typescript
Laya.init(550, 400, Laya.WebGL);
Laya.Stat.show();
  
var textBox:Sprite = new Laya.Sprite();
  
var text:Text;
for (var i = 0; i < 10000; i++)
{
    this.text = new Laya.Text();
    this.text.text = (Math.random() * 100).toFixed(0);
    this.text.color = "#CCCCCC";
    this.text.x = Math.random() * 550;
    this.text.y = Math.random() * 400;
    textBox.addChild(text);
}
  
Laya.stage.addChild(textBox);
```

        Below is a run-time screen on the pen computer, where the FPS is stable above and below 52.

        ![Photo 1.png](/zh/3.0/2d/performanceoptimization-2-1.png)<br/>
        (Figure 1)

        When we set the container on which the text is located as cacheas, the following examples show that sex is raised to 60 frames.

```typescript
// ...delete other codes...
var textBox:Sprite = new Laya.Sprite();
this.textBox.cacheAs = "bitmap";
// ...delete other codes...
```

         ![Photo 1.png](/zh/3.0/2d/performanceoptimization-2-2.png)<br/>
        (Figure 2)



### **V. Texting Side**

When running, the text sidelined is set up to call a drawing command more often than the text that is not. At this point, the text is proportional to the number of CPUs used and text sidelined. Therefore, try to use alternatives to fulfil the same requirements.

For text content that is almost unchanged, cacheAs can be used to reduce performance consumption, see "Chartic Rendering Performance - About cacheAs".

• For text fields where content changes frequently, but where there are fewer characters, you can choose to use bitmap fonts.



### **ix. Skipping text layouts and rendering direct**

In most cases, many texts do not require complex layouts, but simply display a line. To accommodate this demand, Text offers a method called ChangeText that can skip the layout directly.



```typescript
var txt:Text = new Text();
this.txt.text = "text";
Laya.stage.addChild(txt);
//It's just a text update. ChangeText improves performance.
this.text.changeText("text changed.");
```

 

Text.changeText directly revises the last command drawn by the text in the drawing instructions, and the behaviour of this pre-drawn command will result in ChangeText being used only in the following cases:

• Text always has only one line.

• Text styles remain unchanged (color, thick, italics, alignment, etc.).

        Even so, such needs are often used in actual programming.
