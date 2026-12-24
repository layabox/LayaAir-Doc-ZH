---
title: "2D Trail Renderer"
description: "The 2D trail renderer can create a polygonal trail behind a moving game object. With this component, we can enhance the sense of motion of the game object and highlight the path or position of the object's movement."
slug: "ide/component/2d/2drender/trail2drender"
---

The 2D trail renderer can create a polygonal trail behind a moving game object. With this component, we can enhance the sense of motion of the game object and highlight the path or position of the object's movement.

![0](/zh/3.3/ide/component-2d-2drender-trail2drender-0.webp)

<span id="一通过layaair-ide创建trail2drender组件"></span>

## 1. Creating the Trail2DRender Component via LayaAir IDE

<span id="11创建trail2drender"></span>

### 1.1 Creating Trail2DRender

Through the IDE's visual operation, the 2D trail renderer (Trail2DRender) can be directly added to the 2D node in the property setting panel.

![1-1-1](/zh/3.3/ide/component-2d-2drender-trail2drender-1-1-1.webp)

The 2D trail renderer requires enabling the 2D trail module in the engine module to be used. When developers add the 2D trail renderer to the node, this module will be automatically enabled. Developers can also manually start this module.

![1-1-2](/zh/3.3/ide/component-2d-2drender-trail2drender-1-1-2.png)



<span id="12-trail2drender中的属性"></span>

### 1.2 Attributes in Trail2DRender

As shown in Figure 1-2-1, the 2D trail renderer has the following attributes:

![1-2-1](/zh/3.3/ide/component-2d-2drender-trail2drender-1-2-1.png)

(Figures 1-2-1)

| Attributes                        | Functions                                                         |
| --------------------------- | ------------------------------------------------------------ |
| Render Layer (layer)             | Layer mask for 2D light component                         |
| material (sharedMaterial)        | Sets a custom 2D shadow matrix, without which the default engine will be used           |
| Fade Time (time)              | Life cycle of the drop-end midpoint (in seconds)                             |
| Minimum distance minVertexDistance | The minimum distance between the two points at the end of the drag                                     |
| Width multiples (widthMultiplier)   | Total width of drag tail. (in pixels)                               |
| Width Curve widthCurve        | A unicoded value determines the width of the drag tail at different locations.                     |
| Dragtail Color             | Sets the colour of the tail of the drag, which is combined with the gradient colour of the tail of the drag to form the final colour         |
| Drag-tailed Gradient Colours (colorGradient)   | Sets the gradient colour of the tail of the drag, which is combined with the color of the tail of the drag to form the final colour         |
| Texture Mode (textureMode)       | Controls how texture should be applied to drag tails. There are both Stretch and Tile modes. |
| texture (texture)               | The effect is influenced by the texture modetextureMode, which is used for dragging ends.    |



<span id="13属性讲解"></span>

### 1.3 Attribute Explanations

Let's explain some of the attributes in Trail2DRender below.

#### 1.3.1 minVertexDistance

2D tugtails are based on the movement trajectory of the object to generate a series of vertexes, and then to create a rewritable image of the top point, and eventually form the tail. `minVertexDistance` This property determines the distance between the top point, the smaller the distance between the top point, the more fluid the tail is; instead, the drag tail becomes more hard. Here we see this by two examples:

`minVertexDistance` Set As `0.1`, as shown in figure 1-3-1-1:

![1-3-1-1](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-1-1.webp)

(Figures 1-3-1-1)

`minVertexDistance` Set As `100` and as shown in figure 1-3-1-2:

![1-3-1-2](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-1-2.webp)

(Figures 1-3-1-2)



#### 1.3.2 widthCurve

`widthMultiplier` Property determines the overall width of the moptail, and `widthCurve` Property is `widthMultiplier` Defines the actual width of each part of the dragtail on a property basis. In IDE, developer can create a new keyframe by double-click conference, and sets the width curve by drag keyframe points. Drag tails are sampled on the width curve when creating the top, so the accuracy of dragtails is also similar to the width of the dragtails.`minVertexDistance` Property about.

![1-3-2-1](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-2-1.webp)

(Figures 1-3-2-1)

The running effect is as follows:

![1-3-2-2](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-2-2.webp)

(figures 1-3-2-2)



#### 1.3.3 textureMode

`textureMode` Property decided how the texture would be applied to the end of the drag.

**Stretch**: Stretch mode. This mode is extended to cover the length of the drag tail, regardless of the length of the drag tail. The longer the drag tail, the longer the drop is extended. The more the texture is used for continuous texture performances, avoiding a tearing of the texture.

![1-3-3-1](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-3-1.webp)



**Tile**: Tied mode. This mode is used to titure the length of the drag tail. The longer the drag tail, the more it repeats, the same scale will be maintained. It applies to patterns that need to drag to end with a continuous pattern or a texture, such as stripes, gradients or repetitions. Ensure that the detail of the dragtails is not distorted when they change in length.

![1-3-3-2](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-3-2.webp)

Note: If you want to use drag-tails `Tile` Mode, the flat mode for dragging end texture needs to be set as `Repeat` Mode, texture can only be set to the n squares of 2 `Repeat` Mode. A developer can set the texture `非2次幂缩放` Property to turn texture into 2 n sub-prong.

![1-3-3-3](/zh/3.3/ide/component-2d-2drender-trail2drender-1-3-3-3.png)



<span id="二在代码中使用trail2drender"></span>

<span id="2-using-trail2drender-in-code"></span>


## II. Use of Trail2DRender in the code

During a game run, developer can create dragtail renderer component by code dynamics and set the property of the dragtails. Example code is as follows:

**Sample code:**

```typescript
const { regClass, property } = Laya;

@regClass()
/**
 * Add an example code for 2D drop end renderer on node
 */
export class NewScript extends Laya.Script {
    declare owner: Laya.Sprite;

    private _trail2D: Laya.Trail2DRender;

    //Width curve data obtained from scene files
    private _widthCurve: any[];
    //Color gradient data obtained from scene files
    private _gradient: any;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        //Add a 2D tail to node
        this._trail2D = this.owner.addComponent(Laya.Trail2DRender);
        //Set Fade Time
        this._trail2D.time = 1;
        //Set the minimum distance
        this._trail2D.minVertexDistance = 0.1;
        //Set width multiples
        this._trail2D.widthMultiplier = 50;
        //Set the width curve
        this.setWidthCurve(this._widthCurve);
        //Set the colour gradient
        this.setColorGradient(this._gradient);
        //Set textture Mode
        this._trail2D.textureMode = Laya.TrailTextureMode.Stretch;
        //Set texture
        this._trail2D.texture = Laya.Texture2D.whiteTexture;
        // Laya.loader.load ("Texture path here".(res)= {)
        //     this._trail2D.texture = res;
        // });    
        //Set the color of the segment
        this._trail2D.color = new Laya.Color(1, 1, 1, 1);
    }

    //Control object moving right.
    onUpdate(): void {
        this.owner.x += 5;
    }

    //Set the width curve
    setWidthCurve(value: any[]) {
        //Create a new width curve
        const floatKeyframe: Laya.FloatKeyframe[] = [];

        for (let i = 0; i < value.length; i++) {

            //Create a new keyframe
            let keyframe = new Laya.FloatKeyframe();
            //Sets the keyframes for each property
            keyframe.inTangent    =    value[i].inTangent;
            keyframe.outTangent   =    value[i].outTangent;
            keyframe.value        =    value[i].value;
            keyframe.inWeight     =    value[i].inWeight;
            keyframe.outWeight    =    value[i].outWeight;
            keyframe.time         =    value[i].time;

            //Add keyframe to array
            floatKeyframe.push(keyframe);
        }

        //Apply the width curve to the end of the drag
        this._trail2D.widthCurve = floatKeyframe;
    }

    //Set the colour gradient
    setColorGradient(value: any) {
        //Create a new colour gradient
        const gradient = new Laya.Gradient();

        //Set the Alpha value of the colour gradient
        for (let i = 0; i < value._alphaElements.value.length;) {
            gradient.addColorAlpha(value._alphaElements.value[i], value._alphaElements.value[i + 1]);
            i += 2;
        };

        //Set the RGB value of the colour gradient
        for (let i = 0; i < value._rgbElements.value.length;) {
            let color = new Laya.Color(value._rgbElements.value[i + 1], value._rgbElements.value[i + 2], 			                                                    value._rgbElements.value[i + 3]);
            gradient.addColorRGB(value._rgbElements.value[i], color);
            i += 4;
        };

        //Apply the colour gradient to the end of the drag
        this._trail2D.colorGradient = gradient;
    }
}
```

In the `onAwake` method, the code adds 2D to the node, and the developer sets its own property as needed, the two values that are more specific to `widthCurve` and `colorGradient`. The direct setting of both values in the code may not be straightforward enough, so that two methods are set in the code for setting them from data saved in the scenario file.

First, we create a scenario that is not related to the project, create 2D sprite in the scene and add 2D drag tail renderer component, adjust the width curves and colour gradients in Inspestor until the desired effect is achieved and scene files are saved; locate scene files in Assets panel and hit right -- open the project in the code editor.

Sets the width curve: search widthCurve in the open scene file and, when you find the profile, copy the property values shown in the diagram (2-1) to the `_widthCurve` property in the Script.

![2-1](/zh/3.3/ide/component-2d-2drender-trail2drender-2-1.png)

(Figure 2-1)

Sets the colour gradient: search for color Gradient in an open scene file and copy the property values shown in the diagram (2-2) to the `_gradient` property in the Script.

![2-2](/zh/3.3/ide/component-2d-2drender-trail2drender-2-2.png)

(Figures 2-2)

Run and view the effect. The upper trail is the trail created through code, and the lower trail is the trail created through the IDE. It can be seen that the two effects are consistent.

![2-3](/zh/3.3/ide/component-2d-2drender-trail2drender-2-3.webp)

(Figures 2-3)

















