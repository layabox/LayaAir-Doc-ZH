---
title: "Image"
description: "LayaAir 1.x documentation for Image."
slug: "layaair-as3/ide/component-detailed/image"
draft: true
---

## 1. Creating Image components through LayaAirIDE

### 1.1 Creating image

	Image is the most common component of display image in UI, which is used to display bitmap images. You can set the skin property of the Image component to change the image rendered by the Image component. The Image component supports the data setting of the nine squares, which is used to realize the undistorted effect of the image after the image is magnified.

        Click on the Image component in the resource panel, drag and drop to the page edit area, and then add the Image component to the page. Click Image to set the value of the common attributes of Image in the property pane.
        Image script interface of component is referenced [Image API](/docs/en/1.x/api/Image.html)。

        **Image example of resource for components ：**

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-1-cfa122df.png)<br/>
    （Picture 1）

         **Image Component drag and drop to edit area display effect ：**

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-2-c7fb661e.png)<br/>
    （Picture 2）

### 1.2 Image Common attributes of components

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-3-7d204346.png)<br/>
    （Picture 3）

| **attribute**   | **Functional description**            |
| -------- | ------------------- |
| sizeGrid | Effective scaling of grid data (bitmap data) |
| skin     | Bitmap resources              |

 

        After adding the Image component, you can modify the display resource image of the Image component by dragging the picture resources from the resource panel to the skin property box of the Image.

## 2. Create Image components through code

	When we write code, we can't control UI by code, create  `UI_Image` class, import `laya.ui.Image` package in code, and set Image related attributes by code.

**Run example effect:**
	![5](/zh/2.x/layaair-ts/ide-component-detailed-image-4-c924a965.png)<br/>
	(Picture5) Creating Image through code

	Other properties of Image can also be set up by code. The following example code demonstrates how to create Image for different skins (styles) through code,

Interested readers can set their own image code, to create a picture that meets their needs.

**Example code：**

```javascript
package
 {
	import laya.display.Stage;
	import laya.ui.Image;
	import laya.webgl.WebGL;
	
	public class UI_Image
	{
		public function UI_Image()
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

			//Create Picture
			createImage();			
		}

		/***创建图片***/
		private function createImage():void
		{
			//Example Pictures
			var img:Image = new Image("../../../../res/ui/dialog (3).png");
			//Set Location
			img.pos(165, 62.5);
			//Load to stage.
			Laya.stage.addChild(img);
		}
	}
 }
```
