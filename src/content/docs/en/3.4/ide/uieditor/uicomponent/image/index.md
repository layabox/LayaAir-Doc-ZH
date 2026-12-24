---
title: "Image component (Image)"
description: "Image is the copont of the most common displays of images in UI, used to display the bitmap images. The skin version of the Image component image can be set to change the image presented by Image component. The Image component supports nine mesh data setting, which allows the image to be shown as unreal after the image is magnified. The screent interface for Image commonent is referred to in Image API."
slug: "ide/uieditor/uicomponent/image"
---

<span id="一通过layaair-ide创建image组件"></span>

## 1. Create Image component through LayaAir IDE

<span id="11-创建image"></span>

###        1.1 Create image

Image is the copont of the most common displays of images in UI, which is used to display bitmap images. The skin version of the image map can be set to change the image presented by Image component. Image component supports nine-mode data setting, which is used to show the image 's true effects after image amplification. The image combo interface is referred to in [Image API](/docs/en/3.4/api/Image.html).

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

![1-1](/zh/3.0/ide/uieditor-uicomponent-image-1-1.png)

(Figures 1-1)

After the Image component is dragged and dropped into the editing area, the display effect is shown in Figure 1-2:

![1-2](/zh/3.0/ide/uieditor-uicomponent-image-1-2.png)

(Figures 1-2) 



<span id="12-常用属性"></span>

### 1.2 Common attributes

The unique properties of the Image component are as follows:

![1-3](/zh/3.0/ide/uieditor-uicomponent-image-1-3.png)

(Figures 1-3)

| **Attributes**                       | **Function description**                                                 |
| ------------------------------ | ------------------------------------------------------------ |
| texture  **skin**                  | The texture of the image component needs to be added to the bitmap resource.                         |
| Keep source size **useSourceSize** | Use the original size of the bitmap resource.                                       |
| 9th Mt. **sizeGrid**            | Effective scale mesh data for the bitmap: upper margin, right distance, lower margin, left margin, whether to fill again. |
| Colours **color**                 | Change the colour of the picture.                                               |
| Resource Group **group**             | Load groups, which can be set up to manage resources by group.                           |

Here is a detailed explanation of the settings of the Nine Palace Grid. Suppose there is a bitmap, as shown in Figure 1-4. Its border color exactly meets the requirements of a pop-up window (this is just an example, the specific color matching should be selected according to the needs), but the length of the picture is too short. To do The pop-up window needs to be elongated.

<img src="/zh/3.0/ide/uieditor-uicomponent-image-1-4.png" alt="1-4" style="zoom:50%;" />

(Figures 1-4)

The effect after stretching is shown in Figure 1-5. You can see that the black border will be stretched accordingly.

<img src="/zh/3.0/ide/uieditor-uicomponent-image-1-5.png" alt="1-5" style="zoom:50%;" />

(Figures 1-5)

If you only want to enlarge the red area and keep the black border at its original thickness, then you need to use sizeGrid. The specific settings are shown in the animation 1-6. Finally, you can see that the thickness of the enlarged pop-up window border remains unchanged, and the red part in the middle is the effective zoom area.

![1-6](/zh/3.0/ide/uieditor-uicomponent-image-1-6.webp)

(Animation 1-6)

Repeat filling means that if checked, when the image is enlarged, the effective zoom area will repeatedly fill the enlarged area without enlarging it. The effect is shown in Figure 1-7.

![1-7](/zh/3.0/ide/uieditor-uicomponent-image-1-7.png)

(Figures 1-7)



<span id="13-脚本控制image"></span>

### 1.3 Script control Image

Sometimes, to set Image-related properties through code, you need to use a script. In the Scene2D property settings panel, add a custom component script. Then, drag the Image component into its exposed property entry. Here is a sample code to implement script control of Image:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Image })
    public img: Laya.Image;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        this.img.skin = "resources/layaAir.png";//Set Skin
        this.img.useSourceSize = true;//Set the image size to the source size
        this.img.color = "#0000FF";//Set the color to blue
    }

}
```



<span id="二通过代码创建image组件"></span>

## 2. Create Image component through code

Sometimes, you don't want the image component to be on the stage from the beginning, but add it when you need it. This needs to be created through code. In the property settings panel of Scene2D, add a custom component script and create the Image in the code. The sample code is as follows: 

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Image extends Laya.Script {

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
		this.setup();
	}

	private setup(): void {
		let img: Laya.Image = new Laya.Image("resources/layaAir.png");
		img.pos(165, 62.5);
		this.owner.addChild(img);
	}
}
```

