---
title: "LayaAir DebugPanel"
description: "LayaAir 1.x documentation for LayaAir DebugPanel."
slug: "layaair-ts/2d/advanced/debug/debugpanel"
---

### 1. Enable DebugPanel



DebugPanel debugging panel is Div debug window based on the debug panel `DebugPanel.init()` method in the `laya.debugtool.js` file, the JS file in index.html can be `Laya.init in the initialization stage (method), increase the use of arbitrary code after the introduction of index.html, the JS file is shown in the following code:

```javascript
<script type="text/javascript" src="libs/laya.debugtool.js"></script>
```

The method of use is indicated, for example, in the following codes:

(Note: Red wave lines appear under DebugPanel when calling Laya. DebugPanel.init () and this reminder is negligible. It's functional.)

```typescript
// Program entrance
class GameMain{
    constructor()
    {
        //Initialize stage
        Laya.init(1334,750);
        //Call DebugPanel Debug Panel
        Laya.DebugPanel.init();
        //Set the stage background color
        Laya.stage.bgColor = "#ffffff";
        var Img:Laya.Sprite = new Laya.Sprite();
        //Add to stage
        Laya.stage.addChild(Img);
        Img.loadImage("res/img/monkey1.png",200);
    }
}
new GameMain();
```

The running effect is shown in Figure 1

![Figure 1](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-1-c808edef.png) <br /> (Picture 1)



### 2. Refresh the display object node tree

By default, there is only `DebugInfoLayer`node in the display object node tree, and this node developer doesn't use it for engine developers. The object node in the product page needs to be refreshed to display it. Clicking on the `refresh` button on the  `debug panel` will display all the node tree structures on the page. As shown in figure 2.

![Motion Figure 2](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-2-9c1531b5.gif) <br /> (Picture 2)



### 3. View the properties of the node object

Click the node in the node tree, you can view the selected node object properties on the right, as shown in Figure 3.

![Figure 3](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-3-e0d72986.png) <br /> (Picture 3)

**Tips**： By checking or modifying the node object property values in the debug panel, the judgment and debugging of the problem can be accelerated.



### 4. Review page elements

In addition to the node object, click the node object to view the property. By clicking on the `review element` button and clicking on the target content in the page, you can directly view the object property of the node in the right side of the debug panel. The effect is shown in figure 4.

![Motion chart 4](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-4-82796ea2.gif) <br /> (Picture 4)





### 5. Modify the node object property in the debug panel

To avoid each debugging being modified in the code, compile the complex debugging process again. You can modify the attribute values directly in the DebugPanel debug panel. Then remove the attribute value input box to see the modification effect. Operation and effect are shown in figure 5.

![Motion chart 5](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-5-1201f6d9.gif) <br /> (Picture 5)



### 6. Node visible control

After selecting the node in the debug panel, you can **disable** the `visible click state` for that node, so it will  **not visible in the page**. Click again to `select` visible, will be re displayed, the effect shown in figure 6.

![Figure 6](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-6-1ce53bf3.gif) <br /> (Picture 6)





### 7. Node red border display control

In the debug panel to the right of the `visible` is the `isplay border` control, and when checked, the node is highlighted in the page for **red border**. The effect is shown in Figure 7.

![Figure 7](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-7-776b684e.png) <br /> (Picture 7)

**Tips**：*When the node's cacheAs attribute settings take effect, the display of the border check will not show a red border.*



### 8. Print the node object to the console

Click DebugPanel `Print to Console` button, the selected node object can be output to the browser's console  (*Console*), for further debugging operations in the console. The effect is shown in Figure 8.
![Figure 8](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-8-633d2b67.png) <br /> (Picture 8)



### 9. View the enable chain and the size chain in the console

Through the enable chain and the size chain button, you can output the enable property or size related property of the node object to the console. As shown in figure 9.

![Figure 9](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-9-f65bddab.png) <br /> (Picture 9)



### 10. Display and toggle large graph collection

In webgl mode, the resource engine less than `512*512`will be automatically merged into the large collection (including pictures and text information) for optimizing performance. The default upper limit of the LayaAir engine is 6 large collections, which can be optimized by looking at the amount and content of the large collection.

Check the `large picture collection` , you can see the current big picture collection, left upper solution will appear red `Atlas current number / Atlas total`, a total of two values. Uncheck and re-select, you can `switch` to the next big map collection. As shown in Figure 10.

![Motion chart 10](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-10-3fc28e22.gif) <br /> (Picture 10)

**Tips**：

The collection function is limited to webGL mode, this function button in Canvas mode has no effect.

The total width of a single large map collection is `2048*2048`。





### 11. Display the current cache repainting area and all the cache area

Setting a cache optimizes performance, but unreasonable cache settings can degrade performance. For example, frequent redrawing cache area, will reduce the performance.

By `displaying the current cache repaint` and `show all the cache area` can view the status of the cache statistics.

**Green is the current cache zone**, area color frame will stay for 3 seconds. The effect is shown in figure 11.

![Figure 11](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-11-7eb00cd1.gif) <br /> (Picture 11)


**All cache areas are purple borders**, The regional color box shows finished immediately disappear, stay in the last cache area. The effect is shown in Figure 12.

![Figure 12](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-12-e670c203.gif) <br /> (Picture 12)
