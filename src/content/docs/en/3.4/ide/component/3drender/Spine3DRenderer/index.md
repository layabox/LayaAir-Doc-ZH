---
title: "Spine3D renderer （Spine3DRenderer）"
description: "Spine3D Renderer is the component used in the LayaAir engine to play Spine Animation in 3D scenes. Version 3D is more flexible to control the display of Spine Animation in 3D than in 2D Space, supporting 3D features such as camera orientation, depth testing, lighting influence, etc."
slug: "ide/component/3drender/spine3drenderer"
---

<span id="1spine3d使用入门"></span>

## 1, Spine3D use getting started

Spine3D Renderer is the component used in the LayaAir engine to play Spine Animation in 3D scenes. Version 3D is more flexible to control the display of Spine Animation in 3D than in 2D Space, supporting 3D features such as camera orientation, depth testing, lighting influence, etc.

> How to make the Spine skelletal animation is not described here. Interested developer can be viewed at [Spine website](https://zh.esotericsoftware.com/spine-academy).

<span id="11-支持哪些-spine-运行时"></span>

### 1.1 Supported Spine Runtimes

Spine3D renderer shares the same Spine running time library as 2D Spine renderer. At the moment, LayaAir supports the running time library of Spine 3.7, 3.8, 4.0, 4.1, 4.2 versions, developinger can run through IDE 's `Project Settings` -> `Engine Libraries` - > 3D - > Spine3D, selects the spine running for the same version of Spine animated, and operates interface as shown in Figure 1-1.

![1-1](/zh/3.3/ide/component-2d-2drender-spine2drendernode-1-1.png)

(Figures 1-1)

**Note**: IDE cannot automatically recognize the Spine version, so the developer needs to manually select the running time library of the corresponding version based on the Spine resource version in order to guarantee the correct running of Spine3D.

<span id="12-spine3d使用的基础流程"></span>

### 1.2 Basic processes used in Spine3D

Developer needs to add node to the already created 3D node by adding a copont `Spine3D渲染器`, the operation is shown in figure 1-2.

![1-2](/zh/3.4/ide/component-3drender-spine3drenderer-1-2.gif)

(Animation 1-2)

If you normally add the Spine3D component and specify the Spine resource,**Could not show in IDE, usually the wrong version of running the time library**, you need to confirm the version of the Spine resource first and select the correct version of the Spine3D running time library, as shown in Figure 1-1.

When dynamically loading the Spine in code, you also need to be mindful of the Spine resource's runtime library version.

Here is an example of dynamic code addition:

```typescript
const { regClass, property } = Laya;
@regClass()
export class Demo extends Laya.Script {
    spine3D: Laya.Spine3DRenderer;
    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        // Load the Spine Animated Data Resource (Json file) and be careful to set it to the Laya. Loader.SPINE type, otherwise json will not be considered a SPINE resource
        Laya.loader.load("girl2/mix-and-match-pro.json", Laya.Loader.SPINE).then(() => {
            // Add Spine3D renderer component to 3D priority node
            this.spine3D = this.owner.addComponent(Laya.Spine3DRenderer);
            this.spine3D.source = "girl2/mix-and-match-pro.json"; // Set the Spine Animated Data Source
            this.spine3D.skinName = "full-skins/girl"; // Set Skin Name
            this.spine3D.play("idle", false); // Play an animation with the name "idle"
        });
    }
}
```

<span id="2spine3d面板属性说明"></span>

## 2. Spine3D panel description

<span id="21-源文件-source"></span>

### 2.1 Source

The resource file path for the Spine animation, in the resource format `.skel` or `.json`.

<span id="22-使用快速渲染-usefastrender"></span>

### 2.2 Use fast rendering useFastRender

Spine3D defaults to start a fast rendering, and in this state a series of optimization strategies, such as GPU calculations, will be used to significantly improve the performance of the Spine animation.

However, this optimisation strategy, which balances performance with memory, limits the number of bones at the single vertex, i.e., the number of bones controlled at the single vertex cannot be greater than 4.

A vertex influenced by more than 4 bones may render incorrectly. The engine also issues a warning.

When an anomaly is rendered, it is possible to cancel `使用快速渲染` and restore the normal rendering process. But we prefer to adjust the Spine artist resources to obtain the best animation performance.

<span id="23-皮肤名称-skinname"></span>

### 2.3 Skin name skinName

When there are multiple skin sets in Spine, different skin effects can be predicted in IDE by changing different skin names, as shown in Figure 2-1.

![2-1](/zh/3.4/ide/component-3drender-spine3drenderer-2-1.png)

(Figure 2-1)

Developers can also switch between different skins dynamically through code based on game logic.

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    spine3D: Laya.Spine3DRenderer;
    onEnable(): void {
        //Get the IDE node mounted spin3D component
        this.spine3D = this.owner.getComponent(Laya.Spine3DRenderer);
        let currentSkin: string = this.spine3D.skinName; // Record the current skin state
        //Execute logic after playback stops
        this.owner.on(Laya.Event.STOPPED, this, () => {
            // Switch skin names through a Triple Operator
            currentSkin = currentSkin === "full-skins/girl" ? "full-skins/girl-blue-cape" : "full-skins/girl";
            this.spine3D.skinName = currentSkin;
            this.spine3D.play("idle", false); //Play it again after the switch
            console.log(`当前皮肤切换至：${currentSkin}`);
        });
    }
}
```

<span id="24-动画名称-animationname"></span>

### 2.4 Animated name animationName

In the previous example code, we play animations directly through play. To make it easier to use on the IDE panel, we provide accessors.`animationName` Covered the play method.

Allows the developer to view directly all the names of the current Spine3D animations in the IDE panel and to switch and view the animation effects of different names. The effects are shown in figure 2-2.

![2-2](/zh/3.4/ide/component-3drender-spine3drenderer-2-2.png)

(Figures 2-2)

<span id="25-循环播放-loop"></span>

### 2.5 Loop

Like the animated name animationName, looping (loop) is a play method used to control whether to loop for visualization in IDE.

Check the box to loop the animation; uncheck it to play only once.

<span id="26-面向相机-billboard"></span>

### 2.6 Heading to camera billboard

**Face camera** is a 3D Spine Renderer feature. When turned on, Spine3D animation will always be directed towards the camera, similar to billboard effect.

This is very useful for the UI element or special effects of the player that need to be in 3D. For example, the injury figures, floating text, indicator tags, etc. can be used.

Enable `View`, regardless of how the camera moves or rotates, the Spine3D animation automatically adjusts to the camera and maintains its orientation. The effect is shown in figure 2-3.

![2-3](/zh/3.4/ide/component-3drender-spine3drenderer-2-3.webp)

(Animation 2-3)

<span id="27-预乘alpha-premultipliedalpha"></span>

### 2.7 Preload Alpha premultipliedAlpha

Usually, the Lyaair engine reads the Apocalypse Alpha 'set in Spine Animation and the IDE, and pre-shipped it according to the setup. Sometimes, the developer image itself has been pre-shipped by Alpha, but neither Spine nor IDE has ticked the Alpha option, and the engine will make a miscalculation and process. Enable this option to clearly inform the engine that it needs to start pre-ship Alpha processing.

<span id="28-渲染尺寸-rendersize"></span>

### 2.8 Render size renderSize
> This function needs to be enabled in the code

**Render sizes** controls the display size of the Spine3D animation. By setting the width (X) and height (Y) parameters, you can precisely adjust the display scale of Spine3D.

When you do not set the size of the renderer, Spine3D uses the original size of the Spine resource file. When you set the size of the renderer, the size will be displayed according to the size specified.

<span id="29-启用缓存-enablecache"></span>

### 2.9 Enable Cache enableCache
> This function needs to be enabled in the code

**Enable Cache** is a 3D Spine Renderer performance optimization feature. When a cache is enabled, the renderable data of the Spine3D animation automatically caches and increases the performance of the duplicated play.

When the cache is turned on, each animated frame will be cached and the same animated image will be played again, using the cache data directly, without recalculating, thus significantly enhancing performance.

<span id="210-物理更新-physicsupdate"></span>

### 2.10 Physical update physicsUpdate

> The function of physical simulation is effective only on the Spine 4.2 and above versions.

Physical updates are used to enable the physical effects of Spine. When enabled, the final position of the animation is no longer entirely determined by the timeline, but is influenced by the physical effects.

As with 2D Spine, the physical upgrading of 3D Spine can be interacted through `physicsTranslate` methods to support the movement of objects on the basis of the given coordinates.


<span id="3常见注意事项必读"></span>

## 3. Frequent Attention (Requirement)

<span id="31-异步加载导致的播放问题"></span>

### 3.1 Playability problems caused by astro-loading

Sometimes, because of a combination of a slightly larger Spine resource and a slower web speed for the user, the code lapses or is misreported when controlling the Spine 3D component. This is because resources are still being loaded on an asymmetrical basis, when implemented during the life cycle of ononAwake, onEnable, etc., and are not being loaded.

The solution is to put larger Spine resources into the preloading queue to load them in advance.

Or listen to the events of `Laya.Event.READY` and then do the logical thing.

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Demo extends Laya.Script {
    spine3D: Laya.Spine3DRenderer;
    onAwake(): void {
        // Load Spine Animated Data Resource
        Laya.loader.load("spine/role.json", Laya.Loader.SPINE).then(() => {
            this.spine3D = this.owner.addComponent(Laya.Spine3DRenderer);
            this.spine3D.source = "spine/role.json";
        });

        // Listening to the READY incident
        this.owner.on(Laya.Event.READY, this, () => {
            console.log("Spine3D资源加载完成");
            this.spine3D.play("idle", true);
        });
    }
}
```

<span id="32-加载spine的json必须指定类型"></span>

### 3.2 Loading of Jason of Spine must specify the type

If you load binary 's Spine resources, you can omit the type because the spinine suffix is special and can be assigned to the type inside the direct engine. But the JSON type is a common resource type and the engine cannot specify the type internally, so the developer must specify the type of Spine at the time of loading.`Laya.Loader.SPINE` Type, for example:

```typescript
// Load the Spine Animated Data Resource (Json file) and be careful to set it to the Laya. Loader.SPINE type, otherwise json will not be considered a SPINE resource
Laya.loader.load(["aa.json", "bb.json"], Laya.Loader.SPINE);
```

<span id="33-存在透明混合的显示差异问题"></span>

### 3.3 There is a transparent mix of discrepancies

Some developers have reported that the effect seen in Spine is different from the engine's effect, typically appearing less bright or with less obvious semi-transparent areas.

In fact, the above problems are almost always caused by a transparent mix of texture configurations. Because LayaAir3D differentiates spine from a non-predictable mix.

If your Spine requires alpha blending, you cannot use the default sprite texture type. You need to make the following changes to the Spine texture resources in the IDE project:

- Select the texture of the Spine resource in Assets panel.
- Change the texture type to the desired value type on the Spine texture Informer.
- Tick SRG colour space
- Be careful not to click on Alpha.
- Click for application

The above operations are shown in figure 3-1:

![3-1](/zh/3.3/ide/component-2d-2drender-spine2drendernode-4-1.png)

(Figure 3-1)

Note: If the effect is still incorrect after applying, refresh the IDE.
Additionally, if you have multiple Spine textures, you can select them all at once to set them. Or, developers can write an IDE plugin to automate this process.

<span id="34-不要主动加载spine的atlas和png"></span>

### 3.4 Do not actively load Spine's atlas and png

A warning similar to the following hint will appear when the developer preloads the athlas of Spine in code load or IDE's Scene2D.

```sh
Failed to load 'http://localhost:18094/resources/ddlx_02/ddlx_02.atlas' Unexpected token 'd', "ddlx_02.pn"... is not valid JSON
```

It's because, although it's the same name as our engine's atlas fileatlas, it's not the same thing. Our atlas information is in Jason format, and Spine's not, so when it was loaded, it was reported that it was not JSON.`"... load 'xxx.atlas'....is not valid JSON"` Warning.

When loading Spine, developer only has to load the Spine master file (`.skel` or `.json`). Neither atlas nor png need to load actively and the engine automatically loads the associated resources according to the Spine master file.

<span id="35-3d场景中的坐标转换"></span>

### 3.5 Coordinate conversion in 3D scenes

When using Spine3D in 3D scenes, you need to note the transition of the coordinate system. Spine3D is used by 3D world coordenates, unlike 2D scenes.

Developers can obtain and control Spine3D world coordinates as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Demo extends Laya.Script {
    spine3D: Laya.Spine3DRenderer;
    onUpdate(): void {
        // Get World Positions
        let worldPos = this.owner.transform.position;
        console.log(`Spine3D世界坐标: ${worldPos.x}, ${worldPos.y}, ${worldPos.z}`);

        // Get Screen coordinates (for clicking, testing, etc.)
        let screenPos = this.spine3D._baseRenderNode.shaderData.getVector(Sprite3D.WORLDMATRIX);
    }
}
```

<span id="36-快速渲染模式的限制"></span>

### 3.6 Limitations of fast-reflection mode

Like 2D Spine, a 3D Spine fast rendering mode limits the amount of bone control at the top. If a peak in Spine resources is over 4 bone control, an error in rendering may occur.

It is recommended to close the fast rendering mode when the following warning is given:

```sh
WARNING: Vertex bone count exceeds limit (4)
```

Close fast rendering code:

```typescript
this.spine3D.useFastRender = false;
```

<span id="37-物理功能的版本要求"></span>

### 3.7 Version requirements for physical functions

The functions **Physical Update** and **Physics Equalization** are valid only in the Spine 4.2 and above versions. If the low-version Spine resources are used, the use of these methods will not have any effect.

Developer needs to confirm the version before loading the Spine resource to avoid calling incompatible features.

<span id="4性能优化建议"></span>

## 4. Recommendations for performance optimization

<span id="41-合理使用快速渲染"></span>

### 4.1 Rational use of fast rendering

The fast-reflection mode can significantly enhance performance, and it is recommended that it be activated:
- Spine's resources are simple, with no more than four skeletal controls.
- There's a larger number of Spine examples on the scene.
- A game with a higher performance requirement

<span id="42-适时启用缓存"></span>

### 4.2 Cache enabled in due course

Cache functions will take up additional memory and are recommended to be enabled in the following cases:
- Animated loop time
- The same animation needs to be played again
- Animated data complex and high computational cost

Cache is not recommended to be enabled in the following cases:
- Animation only plays once
- Memory resource constraints
- Frequent Animation Switch

<span id="43-控制实例数量"></span>

### 4.3 Number of control instances

In 3D scenes, too many of the Spine3D examples that are played simultaneously will significantly increase Draw Call. It is suggested that examples that are not available in a timely manner be recovered through the object pool to manage the Spine3D example.

<span id="44-优化资源加载"></span>

### 4.4 Optimization of resource loading

It is proposed to preload the usual Spine resources to avoid the dynamic loading of Caden at the time of operation.

```typescript
// Preload Usable Spine Resources
Laya.loader.load([
    "spine/role_idle.json",
    "spine/role_run.json",
    "spine/role_attack.json"
], Laya.Loader.SPINE);
```
