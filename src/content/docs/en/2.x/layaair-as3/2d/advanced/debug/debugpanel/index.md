---
title: "LayaAir DebugPanel Debugging Tool"
description: "LayaAir 2.x tutorial on LayaAir DebugPanel Debugging Tool."
slug: "layaair-as3/2d/advanced/debug/debugpanel"
draft: true
---

### 1. Enable DebugPanel Debugging Panel

The DebugPanel debugging panel is a Div-based debugging window. In editing mode, press F9 to open the settings panel, as shown in the figure.

![Figure 1](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-debug-b8083d1c.png)

Just check to open the debugging panel. (Note that this method is strongly recommended! )

Start the debug panel in code mode`Laya.enableDebugPanel();`, you can initialize the stage method`Laya.enable()`Additional use is added to any subsequent code, as shown in the following code:

Entry class Main.as


```java

package
{
	import laya.debug.DebugPanel;
	import laya.display.Sprite;
	
	public class Main
	{
		public function Main()
		{
			//Initialize stage
			Laya.init(1334,750);    
			//Call DebugPanel Debug Panel
			Laya.enableDebugPanel();
			//Set the stage background color
			Laya.stage.bgColor  = "#ffffff";
			
			var Img:Sprite = new Sprite(); 			 
			//Add to stage
			Laya.stage.addChild(Img);   
			Img.loadImage("res/img/monkey1.png",200); 	
		}
	}
}
```


The effect is shown in Figure 1.

![Figure 1](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-1-c808edef.png) <br /> (Figure 1)







### 2. Refresh Display Object Node Tree

By default, only the display object node tree has`DebugInfoLayer`Node, which the node developer does not care about (for engine developers). The object node in the product page needs to be refreshed before it can be displayed. Click`Debug Panel`Upper`Refresh`The button displays all the node tree structures on the page. As shown in Figure 2.

![Motion Figure 2](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-2-9c1531b5.gif) <br /> (Moved figure 2)







### 3. Viewing the properties of node objects

Click on the node in the node tree to view the selected node object properties on the right, as shown in Figure 3.

![Figure 3](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-3-e0d72986.png)<br/> (Figure 3)

**Tips**: by viewing or modifying the attribute values of node objects in the debugging panel, you can speed up the judgment and debugging of problems.



### 4. Review page elements

In addition to clicking on the node object from the node tree to view the properties. By clicking first`Review Elements`Button, and then click the target content in the page, you can directly view the object properties of the node in the right area of the debug panel. The effect is shown in Figure 4.

![Motion chart 4](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-4-82796ea2.gif)<br/> (Motion 4)





### 5. Modify node object properties in debugging panel

To avoid modifying the code every time you debug, compile and run the complex debugging process again. You can modify the property values directly in the debugpanel debug panel. Then move out the property value input box to see the modification effect. The operation and effect are shown in Fig. 5.

![Motion chart 5](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-5-1201f6d9.gif)<br/> (Fig. 5)



### 6. Node visibility control

After selecting the node in the debug panel, you can use the**cancel**The node`Visible ticking status`Let the node in**Not visible on the page**。 Click again`Check`Visible, it will be displayed again, and the effect is shown in Figure 6.

![Figure 6](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-6-1ce53bf3.gif)<br/> (Motion 6)





### 7. Node Red Border Display Control

In the debug panel`Visible`The right side of the control is`Show Borders`Control, when checked, the node in the page is**Red border**Highlight display. The effect is shown in Figure 7.

![Figure 7](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-7-776b684e.png)<br/> (Figure 7)

**Tips**:*When the cacheAs property setting of the node takes effect, the display border check will not show the red border.*



### 8. Print the node object to the console

Click the debug panel`Print to Console`Button to output the selected node object to the browser's console (* console *) for further debugging in the console. The effect is shown in Figure 8.

![Figure 8](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-8-633d2b67.png)<br/> (Figure 8)



### 9. View the enable chain and size chain in the console

By enable chain and size chain button, enable-related attributes or size-related attributes of node objects can be output to the console. As shown in Figure 9.

![Figure 9](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-9-f65bddab.png)<br/> (Figure 9)



### 10. Display and Switch Large Graph Set

In webgl mode, in order to optimize performance, less than`512*512`Resource engines are automatically merged into a large collection of images (including image and text information). The default upper limit of the LayaAir engine is six large image collections, which can be optimized by looking at the number and content of large image collections.

Checklist`Show Large Atlas`After that, you can view the current collection of large images, and the upper left solution will appear red.`Current Atlas Number/Total Atlas`There are two values. Cancel check and select again. Yes.`Toggle`Go to the next big picture collection. As shown in Figure 10.

![Motion chart 10](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-10-3fc28e22.gif)<br/> (Figure 10)

**Tips**:

The function of displaying large image aggregation is limited to webGL mode, but the function button has no effect in Canvas mode.

The total width and height of a single set of large graphs are`2048*2048`。





### 11. Display the current cache redraw area and all cache areas

Setting cache can optimize performance, but unreasonable cache settings can also reduce performance. For example, frequent redrawing of cache areas can degrade performance.

adopt`Show Cache Repaints`And`Show all cache areas`You can view the status of cache by statistics.

**Green is the current cache area**The area color box will stay on display for 3 seconds. The effect is shown in Figure 11.

![Figure 11](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-11-7eb00cd1.gif)<br/> (Motion Fig. 11)


**All cache areas are purple borders**The area color box disappears immediately after the display and stays in the last cache area. The effect is shown in Figure 12.

![Figure 12](/zh/2.x/layaair-ts/2d-advanced-debug-debugpanel-12-e670c203.gif)<br/> (Motion 12)
