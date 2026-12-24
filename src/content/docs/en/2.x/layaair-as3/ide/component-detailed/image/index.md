---
title: "Detailed description of image attributes"
description: "LayaAir 2.x tutorial on Detailed description of image attributes."
slug: "layaair-as3/ide/component-detailed/image"
draft: true
---

## I. Create Image components through LayaAirIDE

### 1.1 Create image

Image is the most common component for displaying images in UI, which is used to display bitmap images. The skin property of the Image component can be set to change the image rendered by the Image component. The image component supports the setting of nine-grid data, which is used to achieve the effect of undistorted image display after image enlargement.

Click on the Image component in the resource panel and drag it into the page editing area to add the Image component to the page. By clicking on Image, you can set the values of common properties of Image in the Properties Panel.
Refer to the script interface of the Image component[Image API](/docs/en/2.x/api/Image.html)。

**Examples of resources for an Image component:**

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-image-1-8000b361.png)<br/>
(Fig. 1)

**Drag and drop the Image component into the edit area to display the effect:**

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-image-2-2eabc974.png)<br/>
(Figure 2)

### 1.2 Common attributes of Image components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-image-3-a2f5163e.png)<br/>
(Figure 3)

A kind of**attribute**A kind of**Function description**A kind of
| -----------------------------------------------------------------------------------------------------------------------------------------|
| SizeGrid | Bitmap effectively scales grid data (nine-grid data). A kind of
| Skin | bitmap resources. A kind of

After adding the Image component, you can modify the display resource image of the Image component by dragging and dropping the image resource from the resource panel to the skin property box of the Image.

## II. Creating Image Components through Code

When we write code, we inevitably control the UI through code and create it.`UI_Image`Class, imported in code`laya.ui.Image`Packet, and set the image-related properties through the code.

**Run the example effect:**
![5](/zh/2.x/layaair-ts/ide-component-detailed-image-4-c924a965.png)<br/>
(Figure 5) creating image by code

Other properties of Image can also be set by code. The following sample code demonstrates how to create different skin (style) images through code.

Interested readers can set up their own images through code, creating pictures that meet their needs.

**Sample code:**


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

		/*** Create pictures***/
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
