---
title: "Tree"
description: "LayaAir 1.x documentation for Tree."
slug: "layaair-as3/ide/component-detailed/tree"
draft: true
---

## 1. create Tree components through LayaAirIDE

        Tree component is used to display the tree structure. Users can view hierarchical data that is arranged as scalable trees.
        Tree script interface of component is referenced [Tree API](/docs/en/1.x/api/Tree.html)。

 

### 1.1 Tree component consists of two parts:

- Item cell (can be Box, page View, custom page);
- Vertical scroll bar VScrollBar；



### 1.2 Tree The cell of the component usually consists of four parts

- A cell selects the state slice animationClip；
- A folded arrow slice animation Clip ；
- A file status slice animation Clip ；
- Cell Other content elements;



### 1.3 Tree Sample image resource for the component

1. Cell Selection Status Slice Animation Clip Resources:
   The number of slices is 2, and the slice index, starting from 0, in turn represents: the cell is unchecked, the cell is selected or hovered.
           ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-1-33ba0003.png)<br/>
       （Picture）
2. Fold Arrow Slice Animation Clip Resources:
   The number of slices is 2, and the slice index is 0 in order. The folder node is in a folded state, and the folder node is expanded in a state diagram.
           ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-2-24755885.png)<br/>
       （Picture ）
3. File Status Slice Animation Clip Resources:
   If the number of slices is 3, then the slice index from 0 in turn represents: folder node folding state diagram, folder node expansion state diagram, non-folder node state diagram;
   If the number of slices is 2, the slice index, starting from 0, in turn represents: a folder node state diagram, a non-folder node state diagram;
           ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-3-0d88ba2e.png)<br/>
       （Picture）



### 1.4 Create the Tree component

 #### 1. Edit the list of Tree components.

   The list item can be a Box type, a View type, or a custom page type. Take the Box type for example.
   a.Select a slice animation (Clip component) that draws a cell selection state from the resource panel. Set the name attribute value of the Clip component object to selectBox, and set the value of the attribute clipY to 2;
   *Note: the state of the animation slice (Clip components) name object attribute value must be set to selectBox, this program can only identify it, and display the state of the unit selection follow this Clip component object and the function change, otherwise the Clip objects will be identified for the ordinary object display unit.*

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-4-7624a439.png)<br/>
    （Picture）


   b.From the resource pane, select and drag the folding arrow slice animation (Clip component) of a cell, set the Clip component object's name attribute value to arrow, and set the value of the attribute clipY to 2;
   *Note: the name attribute value of the folding arrow slice animation (Clip component) here must be set to arrow. Only in this way can the program recognize it and click on the Clip object to open or collapse the tree node function. Otherwise, the Clip object will be recognized for the ordinary display object of the unit item.。*
        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-5-6e9575d7.png)<br/>
    （Picture）
   c.From the resource panel, select and drag a cell's file state slice animation (Clip component), set the Clip component object's name attribute value of folder, set the attribute clipY value of 3;
   *Note: the file status animation slice (Clip components) value of the name property must be set to folder, this program can only recognize it, and realize the Clip component object display of the folding and unfolding, follow the node type unit item (whether word node) change function. Otherwise, the Clip object will be recognized for the ordinary display object of the unit item.*
        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-6-b292ff27.png)<br/>
    （Picture）

    d.ordinary display object dragged into this unit item.
   Here, take Label as an example, select and drag into a Label component object from the resource panel, where you set the attribute for this Label object, name value is label, which is convenient to assign to it in the script. This name attribute value can be customized. Then set the Label object to display the relevant attributes to make it look more beautiful.

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-7-39617019.png)<br/>
    （Picture）
   e.Select all the component objects of the above edit, use the shortcut key Ctrl + B or choose **\*Menu - > Edit > into container*** options, open to convert the container settings panel, select the container type is Box, and then click the button to complete the Box container to add.
        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-8-dfa8918b.png)<br/>
    （Picture）

    

#### 2. Convert to Tree container.
   Select the list render item object and use the shortcut key Ctrl + B Or choose **Menu - > Edit - > into container** Options, open to convert the container settings panel, select the container type is Tree, and then click the button to complete the Tree container to add.
           ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-tree-9-394de67f.png)<br/>
       （Picture）

#### 3. Specifies a list rendering item for the Tree component.
  Double click the Tree component object and edit it into the Tree object. Set the attribute of the list rendering item of the Tree component. The value of name is render.
   *Note: the value of the rendering item property name in this list must be render, otherwise the program will not be recognized.*
           ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-tree-10-f9db3be3.png)<br/>
       （Picture）

#### 4. Adding scroll bars for Tree components.
   Select a VScrollBar component from the resource panel and set the resource address (skin attribute value) of the VScrollBar component to the value of the Tree component property scrollBarSkin.
           ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-tree-11-6e4905a5.png)<br/>
       （Picture）

#### 5. Adjust the width of Tree.
	Set the value of the Tree object var (global reference name) m_tree, where the name can be customized, the purpose is to script the Tree component object assignment.
           ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-tree-12-a454a31f.png)<br/>
       （Picture）

#### 6. Assigning Tree objects in code

```javascript
//Tree structured data source
var xmlString:String="<data>"+
                        "<dir label='box1' isOpen='true'>"+
                            "<file label='child1 ' isOpen='true'/>"+
                            "<file label='child2 ' isOpen='true'/>"+
                            "<file label='child3 ' isOpen='true'/>"+
                            "<file label='child4 ' isOpen='true'/>"+
                            "<file label='child5 ' isOpen='true'/>"+
                        "</dir>"+
                        "<dir label='box2' isOpen='true'>"+
                            "<file label='child1 ' isOpen='true'/>"+
                            "<file label='child2 ' isOpen='true'/>"+
                            "<file label='child3 ' isOpen='true'/>"+
                            "<file label='child4 ' isOpen='true'/>"+
                            "<file label='child5 ' isOpen='true'/>"+
                        "</dir>"+
  					"</data>";
//parsing xml characters.
var xml:* = domParser.parseFromString(xmlString, "text/xml");
//Sets the data source for m_tree.
m_tree.xml =xml;
```
#### 7. Run the view effect in the program.

           ![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-tree-1-8aa18536.gif)<br/>
       (Charts)

### 1.5 Common attributes of Tree components

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-tree-13-9eff46d8.png)<br/>
    （Picture）

 

| **Attribute**        | **Functional description**          |
| ------------- | ----------------- |
| scrollBarSkin | Scrollbar skin            |
| spaceBottom   | The distance between each item. Unit is pixel |
| spaceLeft     | Left indent distance. Unit is pixel     |





## 2. Create Tree components through code

	When we write code, we can't control UI by code, create UI_Tree class, import `laya.ui.Tree` package in code, and set Tree related attributes by code.

**Run example effect ：**
	![5](/zh/2.x/layaair-ts/ide-component-detailed-tree-2-a85058cb.gif)<br/>
	(Figure 5) creating Tree through code

	Other properties of Tree can also be set up by code. The following example code demonstrates how to create Tree for different skins (styles) through code,

Interested readers can set up Tree by themselves to create folders that match their own needs.

**Sample code：**

```javascript
package
{
	import laya.display.Stage;
	import laya.ui.Tree;
	import laya.utils.Browser;
	import laya.utils.Handler;
	import laya.utils.Utils;
	import laya.webgl.WebGL;

	public class UI_Tree
	{
		public function UI_Tree()
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(800, 600, WebGL);
			//Draw canvass to centre vertically
			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			//Draw canvas horizontally centred
			Laya.stage.alignH = Stage.ALIGN_CENTER;
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Background Colour
			Laya.stage.bgColor = "#232628";
			//Image Resource
			var res:Array = [
				"../../../../res/ui/vscroll.png", 
				"../../../../res/ui/vscroll$bar.png", 
				"../../../../res/ui/vscroll$down.png", 
				"../../../../res/ui/vscroll$up.png", 
				"../../../../res/ui/tree/clip_selectBox.png", 
				"../../../../res/ui/tree/clip_tree_folder.png", 
				"../../../../res/ui/tree/clip_tree_arrow.png"
			];
			//Loading Resources
			Laya.loader.load(res, new Handler(this, onLoadComplete));
		}
		
		/***加载资源完成***/
		private function onLoadComplete(e:*=null):void
		{
			// To assemble tree data
			var treeData:String = "<data>";
			//A parent node that returns the outer layer to a tree (equivalent to a folder)
			for(var i:int = 0; i < 5; ++i)
			{
				treeData += "<dir label='Directory " + (i + 1) + "' isOpen='true'>";
				//inner circle to sub-node (equivalent to file)
				for(var j:int = 0; j < 5; ++j)
				{
					treeData += "<file label='File " + (j + 1) + "'/>";
				}
				treeData += "</dir>";
			}
			treeData += "</data>";
			// Converting data into xml formatting
			var xml:* = Utils.parseXMLFromString(treeData);
			//Example Tree Structure
			var tree:Tree = new Tree();
			//Scrollbar Resources
			tree.scrollBarSkin = "../../../../res/ui/vscroll.png";
			//Set the cell to the Item class (subjects that can only be classed and not instanced)
			tree.itemRender = Item;
			
			//Affixion to tree structure
			tree.xml = xml;
			//Resize
			tree.size(300, 300);
			//Modify the location of the tree
			tree.x = (Laya.stage.width - tree.width) / 2;
			tree.y = (Laya.stage.height - tree.height) / 2;
			//Load to stage.
			Laya.stage.addChild(tree);
		}	
	}
}


import laya.ui.Box;
import laya.ui.Clip;
import laya.ui.Label;

// This corresponding json object generated in IDE is used here as a reference for cells in tree structure Item class
// {"child": [{"type": "Clip", "props": {"x": "13", "y": "0", "left": "12", "height": "24", "name": "selectBox", "skin": "ui/clip_selectBox.png", "right": "0", "clipY": "2"}}, {"type": "Clip", "props": {"y": "4", "x": "14", "name": "folder", "clipX": "1", "skin": "ui/clip_tree_folder.png", "clipY": "3"}}, {"type": "Label", "props": {"y": "1", "text": "treeItem", "width": "150", "left": "33", "height": "22", "name": "label", "color": "#ffff00", "right": "0", "x": "33"}}, {"type": "Clip", "props": {"x": "0", "name": "arrow", "y": "5", "skin": "ui/clip_tree_arrow.png", "clipY": "2"}}], "type": "Box", "props": {"name": "render", "right": "0", "left": "0"}};

/****树形结构中的单元格****/
class Item extends Box
{
	public function Item()
	{
		//Example " Folders" Background Slice Object
		var selectBox:Clip = new Clip("../../../../res/ui/tree/clip_selectBox.png", 1, 2);
		//Sets the name of the selectBox to be identified as the background of the tree structure item. 2 frames: background when suspended, background when selected.
		selectBox.name = "selectBox";
		selectBox.height = 32;
		selectBox.x = 13;
		selectBox.left = 12;
		addChild(selectBox);
		
		//Example " Folder " icon slice object
		var folder:Clip = new Clip("../../../../res/ui/tree/clip_tree_folder.png", 1, 3);
		//Sets the name of theolder to "folder ", and the folder that is identified as a tree structure opens a status chart. 2 frames: folding state, opening state.
		folder.name = "folder";
		folder.x = 14;
		folder.y = 4;
		addChild(folder);
		
		//Example folder name text or sub-node name text object
		var label:Label = new Label();
		//Sets the name of the label to "label ", which will be used for tree structure data attribution.
		label.name = "label";
		label.fontSize = 20;
		label.color = "#FFFFFF";
		label.padding = "6,0,0,13";
		label.width = 150;
		label.height = 30;
		label.x = 33;
		label.y = 1;
		label.left = 33;
		label.right = 0;
		addChild(label);
		
		//Example Left Collapse Small Triangle Arrow Object
		var arrow:Clip = new Clip("../../../../res/ui/tree/clip_tree_arrow.png", 1, 2);
		//Sets the name of the anrow to " anrow ", the folder that is identified as a tree structure opens a status chart. 2 frames: folding state, opening state.
		arrow.name = "arrow";
		arrow.x = 0;
		arrow.y = 5;
		addChild(arrow);	
	}
}


```
