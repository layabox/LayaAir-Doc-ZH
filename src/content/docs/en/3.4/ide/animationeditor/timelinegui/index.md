---
title: "Detailed explanation of timeline animation editing"
description: "The timeline animation editor of LayaAir IDE is suitable for editing 2D and 3D animations."
slug: "ide/animationeditor/timelinegui"
---

>  Author：charley

The timeline animation editor of LayaAir IDE is suitable for editing 2D and 3D animations.

For the function introduction in this article, if it is a common operation between 2D and 3D, 3D will be used as an example by default. If there are differences between 2D and 3D, additional explanations will be given for the differences.

> With the upgrade of the version, some details of the screenshots in the document may vary slightly, depending on the actual version of IDE, and if the changes are significant, we will adjust in time to provide feedback on the official customer service.

<span id="一打开时间轴动画编辑器"></span>

## 1. Open the timeline animation editor

<span id="11-创建动画"></span>

### 1.1 Create animation

<span id="111-场景中的节点创建动画"></span>

#### 1.1.1 Node creation animation in the scene

Any node added to the scene can create animated drawings, for example, in Cube (Cube). First, create a cube node in the scene.**Select Cube none**After that, it'll be under the editor.`时间轴动画面板（Timeline）` Seen in `Create`. As shown in Figure 1-1:

![1-1](/zh/3.0/ide/animationeditor-timelinegui-1-1.png)

(Figures 1-1)

Click on Figure 1-1 `Create` button, ejects the interface as shown in figure 1-2, reminding users to set animated names (renamed here). ani3d.lani”）。

![1-2](/zh/3.0/ide/animationeditor-timelinegui-1-2.png) 

(Figures 1-2)

:::tip

3D animated file after a.lani and 2D animated file after a.mc
:::

After saving the name, you can see the timeline animation editing panel, animation components, state machine, and animation files, which means the animation is created successfully. As shown in Figure 1-3:

![1-3](/zh/3.0/ide/animationeditor-timelinegui-1-3.png)

(Figures 1-3)

<span id="112-预制体中创建动画"></span>

#### 1.1.2 Creating animations in prefabs

Not only can we create animations on nodes in the scene, we can also create animations in prefabs.

> If you do not understand prefab, please consult the document [< prefab module >](/ide/assets/prefab/).

From an operational point of view, there is no essential difference between creating animations on the scene and creating animations in prefabs.

**The main differences are:**

- Animation created by node in the scene applies to the case where animated is used only once.

- Animation created in prefab applies to situations where multiple animations are required.

<span id="113-动画文件后缀"></span>

#### 1.1.3 Animation file suffix

3D created animated file after the name `.lani`, 3D Animator Contractor (also known as Animator Contractorler) file after the name `.controller`

2D created animated file with a suffix `.mc` and 2D Animator Contractor file with a suffix `.mcc`.

> When a platform with a limited suffix, such as public WeChat Mini Game, automatically changes the suffix, the IDE public function knows that it is sufficient to use the relative path according to the above criteria, and the engine automatically adapts the suffix to the file suffix according to the different platforms.

<span id="114-动画状态机文件命名规则"></span>

#### 1.1.4 Naming rules for animation state machine files

The first time an animation is created for **node**, it not only creates an animation file named by the developer itself, but also automatically creates an Animator Contractor file.

The status set file is named after `动画节点名_动画名`. The effect is shown in figure 1-4.

![](/zh/3.0/ide/animationeditor-timelinegui-1-4.png) 

(Figures 1-4)

<span id="12-直接启动动画面板"></span>

### 1.2 Directly start the animation panel

If animated animation is already tied on node, then no need to create animated animation, just click directly on the bottom of the **Activate the motion screen.** button. As figure 1-5 shows:

![1-5](/zh/3.0/ide/animationeditor-timelinegui-1-5.png)

(Figures 1-5)

<span id="13-添加动画组件"></span>

<span id="13-nodes-that-do-not-support-animation-components"></span>

<span id="14-add-animation-component"></span>


### 1.3 Add Animation

When an animation has been created and you just want to reuse the created animation on a certain node, you can directly open the existing animation by adding an animation component.

Take the Sphere node as an example for introduction.

First, select the sphere node, click Add Component in the property panel on the right, and select the Animator component. You can only see Animator in the 3D node. If it is a 2D node, you can only select Animator2D.

:::tip[Tips]

Animator2D is a 2D animation component, and Animator is a 3D animation component.
:::

The operation sequence is shown in the animation 1-6:

![1-6](/zh/3.0/ide/animationeditor-timelinegui-1-6.gif)

(Figures 1-6)

Then, the Animator component can be seen in the properties panel. Click the Controller in the Animator component and select the existing animation state machine. As shown in Figure 1-7:

![1-7](/zh/3.0/ide/animationeditor-timelinegui-1-7.png)

(Figures 1-7)

<span id="131-有动画状态机且有动画文件的情况"></span>

##### 1.3.1 Animator Controller with animated files:

Take the "Sphere_ani3d1" animation state machine as an example. After selection, the animation will be bound to the Sphere node. If there is an animation state machine and an animation file, click Start Animation in the animation editing panel after refreshing. As shown in Figure 1-8:

![1-8](/zh/3.0/ide/animationeditor-timelinegui-1-8.png)

(Figures 1-8)

<span id="132-有动画状态机但无动画文件的情况"></span>

##### 1.3.2 Animator Controller without animated files:

If Animator Controller does not have animation, add animated component and set the status machine and click on `Start`, it reminds that there is no animated file, and automatically ejects the window that created the new animated file.

As shown in Figure 1-9: 

![1-9](/zh/3.0/ide/animationeditor-timelinegui-1-9.png)

(Figures 1-9)

If you want to use an existing animation, just drag the animation file from the resource window to the state machine view window. The effect is shown in Figure 1-10. 

![1-10](/zh/3.0/ide/animationeditor-timelinegui-1-10.png)

(Figures 1-10)

<span id="二时间轴动画编辑器的基础概念"></span>

## 2. Basic concepts of timeline animation editor

<span id="21-关键帧空帧"></span>

### 2.1 Key frames and empty frames

<span id="211-关键帧"></span>

#### 2.1.1 Key frames

The key frame refers to the frame where the key action occurs in the change of object movement, that is, the frame where the attribute values ​​are stored.

![2-1](/zh/3.0/ide/animationeditor-timelinegui-2-1.png)

(Figure 2-1)

<span id="212-空帧"></span>

#### 2.1.2 Empty frame

An empty frame means that nothing is set in this frame, usually the frame between two adjacent key frames.

![2-2](/zh/3.0/ide/animationeditor-timelinegui-2-2.png) 

(Figures 2-2)

<span id="213-关键帧与空帧的区别"></span>

#### 2.1.3 The difference between key frames and empty frames

Keyframes: Determine the effect changes of the animation based on the attribute values ​​stored in the keyframes.

Empty frame: The engine will calculate the attribute value during playback based on the interpolation algorithm, which is used for the transition between two key frames of the animation.

<span id="22-当前帧"></span>

### 2.2 Current frame

The frame where the current frame pointer is located is also the frame selected by the current mouse click.

In addition, the location of the current frame pointer is also displayed at the bottom of the editor window. Taking the example shown in Figure 2-3, the current frame is located at frame 6.

![2-3](/zh/3.0/ide/animationeditor-timelinegui-2-3.png)

(Figures 2-3)

<span id="23-播放帧率"></span>

### 2.3 Playback frame rate

Refers to the number of animation frames played per second. As shown in Figure 2-4, the default value is 60.

![2-4](/zh/3.0/ide/animationeditor-timelinegui-2-4.png) 

(Figures 2-4)

<span id="24-动画节点属性"></span>

### 2.4 Animation node properties

The properties of the animation node are shown on the left side of Figure 2-5. When pointing to a certain key frame, and then adjusting the property value, the adjusted property value can be stored in the frame and used as the basis for changing the key frame effect. 

![2-5](/zh/3.0/ide/animationeditor-timelinegui-2-5.png)

(Figures 2-5)

<span id="25-曲线切线权重"></span>

### 2.5 Curve, tangent, weight

<span id="251-曲线"></span>

#### 2.5.1 Curve

**Definitions:**

A curve is an interpolation algorithm connection between two keyframes used for frame transition.

**Role:**

An attribute interpolation algorithm used between two key frames to adjust the transition effect between animation key frames.

**Appearance:**

Curve lines are the transition algorithm effect of attribute values ​​between key frames. The IDE uses the cubic Bezier curve (also called third-order Bezier curve) algorithm to draw. The drawing principle is shown in the animation 2-6.

![](/zh/3.0/ide/animationeditor-timelinegui-2-6.webp)  

(Animation 2-6)

In the animation 2-6, the red line is the appearance of the final interpolation algorithm curve effect, p0 is the starting frame, p3 is the ending frame, and the vertical red pointer is the movement speed of the current frame based on the curve.

The adjustment of the curve is determined by p1 and p2, which in turn are determined by the tangent and weight.

The appearance of the curve can be expressed in a curve form or a straight line form, as shown in Figure 2-7, both of which are drawn using the cubic Bezier curve algorithm.

![](/zh/3.0/ide/animationeditor-timelinegui-2-7.png)  

(Figures 2-7)

:::tip[Tips]

The curves drawn with the Bézier algorithm described above are adjustable. The built-in easing templates for 2D animation do not use the Bézier curve algorithm.
:::

<span id="252--曲线切线"></span>

#### 2.5.2 Curve tangent

In the animation 2-6 above, the line segment from p0 to p1 is the tangent to p0, and the line segment from p2 to p3 is the tangent to p3. The position of the tangent will affect the shape of the curve.

The effect corresponding to the animation editor is shown in animation 2-8. 

![2-8](/zh/3.0/ide/animationeditor-timelinegui-2-8.webp)

(Animation 2-8)

<span id="253-曲线权重"></span>

#### 2.5.3 Curve weight

Curve weight refers to the length of the tangent to the curve. The shortest value cannot be lower than 0, and the longest value cannot exceed 1. That is, the length between the two key frames p0 to p3 in the animation 2-6 above.

Pay attention to the animation in Figure 2-9. When the weight length is changed, the third line of the tips will also display the current weight value. 

![2-9](/zh/3.0/ide/animationeditor-timelinegui-2-9.webp)

(Animation 2-9)

> Only the concept of weighting is presented here, and the details on how the curve weights are to be reconciled are given in subsection 6.1.2 below.

<span id="26-刻度"></span>

### 2.6 scale

The scale is divided into horizontal scale and vertical scale. The horizontal scale refers to the scale of the animation frame, and the vertical scale refers to the scale of the animation attribute value. As shown in Figure 2-10.

![2-10](/zh/3.0/ide/animationeditor-timelinegui-2-10.png) 

(Figure 2-10)

<span id="三时间轴动画编辑面板的基础交互"></span>

## 3. Basic interaction of the timeline animation editing panel

<span id="31-多选"></span>

### 3.1 Multiple selection

<span id="311-框选"></span>

#### 3.1.1 Frame selection

Keep pressing the left mouse button to make a frame selection and select all within the mouse selection.

<span id="312-连续区域多选"></span>

#### 3.1.2 Multiple selection of consecutive areas

Shift + mouse click to select all within the specified first and last frames and attribute range.

<span id="313-间隔多选"></span>

#### 3.1.3 Interval multiple selection

ctrl + mouse click, whichever one you click selects.

<span id="314-排除"></span>

#### 3.1.4 Exclusion

ctrl + mouse click. When selected, hold down ctrl + mouse click to exclude the item.

<span id="315-多选松开"></span>

#### 3.1.5 Multiple selection release

Universal: selected first and last frames

Curve: Displays the selected highest and lowest attribute values, as well as the first and last frames. As shown in Figure 3-1:

![3-1](/zh/3.0/ide/animationeditor-timelinegui-3-1.png) 

(Figure 3-1)

<span id="32-鼠标左键"></span>

### 3.2 Left mouse button

<span id="321-单击-改变当前帧"></span>

#### 3.2.1 Click (change current frame)

Change the current frame position, the mouse click is the current frame.

<span id="322-双击"></span>

#### 3.2.2 Double click

**Add animated event:**

Double-click the area shown in Figure 3-2 to add animation events. Multiple animation events can be dispatched in one frame.

![3-2](/zh/3.0/ide/animationeditor-timelinegui-3-2.png) 

(Figures 3-2)

**Add keyframe:**

Double-click the area shown in Figure 3-3 to add keyframes.

![3-3](/zh/3.0/ide/animationeditor-timelinegui-3-3.png) 

(Figures 3-3)

<span id="323-拖拽"></span>

<span id="323-drag-and-drop"></span>


#### 3.2.3  drag

**Draw single frame:**

Select a keyframe to drag to change the current keyframe position.

**Batch drag frame:**

You can also select multiple keyframes for drag and change positions as a whole.

<span id="33-鼠标右键"></span>

<span id="33-right-mouse-button"></span>


### 3.3  right-click

<span id="331-关键帧模式"></span>

#### 3.3.1 Keyframe Mode

1. Adds keyframe: right click on the keyframe panel area to call out the Keyframe Add menu. For example, the red 1 area shown in figure 3-4, the number in parentheses represents the addition of the frame.

![3-4](/zh/3.0/ide/animationeditor-timelinegui-3-4.png) 

(Figures 3-4)

Add animated event: Right clicks on the area between the frame scale and the keyframe panel, which is shown in Figure 3-5, and the `加动画事件` menu can be drawn out, with the number in parentheses representing the number added to the frame.

![3-5](/zh/3.0/ide/animationeditor-timelinegui-3-5.png) 

(Figures 3-5)

3. Click to select a keyframe, click right to push out the current keyframe menu. As shown in Figure 3-6: 

![3-6](/zh/3.0/ide/animationeditor-timelinegui-3-6.png)

(Figures 3-6)

4, right click 3 on the range, to transfer the menu to the program. As shown in figure 3-7:

![3-7](/zh/3.0/ide/animationeditor-timelinegui-3-7.png) 

(Figures 3-7)

<span id="332-曲线模式"></span>

#### 3.3.2 Curve mode

1. In curve mode, right-click click empty area, draw out the curve positioning menu. As shown in Figure 3-8:

![3-8](/zh/3.0/ide/animationeditor-timelinegui-3-8.png) 

(Figures 3-8)

2. Under curve mode, right-click click keyframe, pulls out the curve function menu. As shown in Figure 3-9:

![3-9](/zh/3.0/ide/animationeditor-timelinegui-3-9.png) 

(Figures 3-9)

3. Under curve mode, right-click click curve, pulls out the curve positioning menu. As shown in figures 3-10:

![3-10](/zh/3.0/ide/animationeditor-timelinegui-3-10.png) 

(Figures 3-10)

<span id="34-滚轮操作"></span>

### 3.4 Scroll wheel operation

<span id="341-帧显示缩放"></span>

#### 3.4.1 Frame display scaling

In keyframe mode, use the scroll wheel directly to zoom the frame scale panel with the mouse pointer as the center. As shown in animation 3-11:

![](/zh/3.0/ide/animationeditor-timelinegui-3-11.webp) 

(Animation 3-11)

<span id="342-属性显示缩放"></span>

#### 3.4.2 Attribute display scaling

In curve mode, using `Ctrl+滚轮`, the mouse pointer will be used to scale the property tic panel. As figure 3-12 shows:

![img](/zh/3.0/ide/animationeditor-timelinegui-3-12.webp) 

(Animation 3-12)

<span id="343--帧与属性同时缩放"></span>

#### 3.4.3 Frame and attribute scaling at the same time

In curve mode, directly scrolling the wheel will zoom the frame and attribute scale panels simultaneously with the mouse pointer as the center. As shown in animation 3-13:

![Figure 3-13](/zh/3.0/ide/animationeditor-timelinegui-3-13.webp) 

(Animation 3-13)

<span id="343-动画属性面板纵向滚动"></span>

#### 3.4.3 Vertical scrolling of animation properties panel

When there are multiple properties beyond the display area of ​​the property panel, you can directly use the mouse wheel to scroll the property panel vertically for ease of operation. As shown in animation 3-14:

![](/zh/3.0/ide/animationeditor-timelinegui-3-14.webp) 

(Animation 3-14)

<span id="344-动画帧面板纵向滚动"></span>

#### 3.4.4 Vertical scrolling of animation frame panel 

When the mouse is on the animation frame panel, rolling the mouse wheel directly will only zoom the frame panel.

We also need vertical rolling, so we can do vertical rolling when the animated frame panels hold on to `Ctrl+滚动鼠标滚轮`, as shown in figure 3-15 of the animation:

![](/zh/3.0/ide/animationeditor-timelinegui-3-15.webp) 

(Animation 3-15)



<span id="四属性设置"></span>

## 4. Attribute settings

<span id="41-属性增加"></span>

### 4.1 Added attributes

<span id="411-通过按钮增加"></span>

#### 4.1.1 Add via button

As shown in Figure 4-1:

![4-1](/zh/3.0/ide/animationeditor-timelinegui-4-1.png) 

(Figure 4-1)

<span id="412-通过右键增加"></span>

#### 4.1.2 Add by right-clicking

As shown in Figure 4-2:

![4-2](/zh/3.0/ide/animationeditor-timelinegui-4-2.png) 

(Figures 4-2)

<span id="413-通过录制增加"></span>

#### 4.1.3 Add by recording

First, click the red recording button. When the scale bar turns red, it means that it has entered the recording state. At this time, by adjusting the Transform parameter on the right, you can add the corresponding attributes in the timeline animation editor. The operation is shown in Figure 4-3:

![4-3](/zh/3.0/ide/animationeditor-timelinegui-4-3.png) 

(Figures 4-3)

**Difference between 2D animation and 3D animation:**

:::note

Each property value in a 2D animation is allowed to be set individually. Victor Property in a 3D animation is indispensable and deletions are automatically added.

The 2D animation is recorded by default, and the 3D animation requires a click on the recording button to open the recording mode.
:::

<span id="42-关键帧属性设置"></span>

### 4.2 Keyframe attribute settings

<span id="421-属性输入框直接输入"></span>

#### 4.2.1 Direct input in attribute input box

Enter the value directly in the input box. As shown in Figure 4-4:

![4-4](/zh/3.0/ide/animationeditor-timelinegui-4-4.png) 

(Figures 4-4)

<span id="422-属性输入框划动输入"></span>

#### 4.2.2 Swipe input in attribute input box

Place the mouse on the input box. When the cursor changes to a two-way arrow, hold down the left button and drag the mouse left or right to change the value.

<span id="423-录制模式的同步输入"></span>

#### 4.2.3 Synchronous input in recording mode

Mode 1: Enter the view window drag in record mode. As shown in Figure 4-5:
![4-5](/zh/3.0/ide/animationeditor-timelinegui-4-5.png) 

(Figures 4-5)

Method 2: In recording mode, enter in the properties window. As shown in Figure 4-6:

![](/zh/3.0/ide/animationeditor-timelinegui-4-6.png)

(Figures 4-6)

<span id="五帧面板通用操作"></span>

## 5. General operations of frame panel

<span id="51-关键帧管理"></span>

### 5.1 Keyframe management

<span id="511-添加"></span>

#### 5.1.1 Added

**Add to the animated frame panel:**

When there are already attributes in the animation frame panel, add keyframes by double-clicking or right-clicking the area shown in Figure 5-1.

![5-1](/zh/3.0/ide/animationeditor-timelinegui-5-1.png) 

(Figure 5-1)

**Add to animation:**

Click the "+" sign on the right side of the property in the animation properties panel to add, as shown in Figure 5-2:

![5-2](/zh/3.0/ide/animationeditor-timelinegui-5-2.png) 

(Chart 5-2)

<span id="512-删除"></span>

#### 5.1.2 Delete

The mouse selects the keyframe, which is deleted by the "delete" shortcut or the "Delete selected key" button in the context menu.

<span id="513-复制"></span>

#### 5.1.3 Copy

Select the keyframe with the mouse and copy it with "ctrl+C".

<span id="514-粘贴"></span>

#### 5.1.4 Paste

Select a blank frame with the mouse and copy it with "ctrl+V".

<span id="515-移动"></span>

#### 5.1.5 Mobile

Select the keyframe with the mouse, hold down the left button and drag it.

<span id="52-关键帧批量管理"></span>

### 5.2 Keyframe batch management

<span id="521-批量平移"></span>

#### 5.2.1 Batch panning

Batch panning refers to moving the selected keyframes horizontally as a whole, while the spacing between keyframes remains unchanged.

The operation method is to batch select keyframes, and then hold down the left mouse button to perform batch panning. As shown in animation 5-3:

![5-3](/zh/3.0/ide/animationeditor-timelinegui-5-3.webp) 

(Animation 5-3)

<span id="522-插入移动"></span>

#### 5.2.2 Insert move

Inserting movement means inserting a blank frame between every two key frames among all selected key frames. Therefore, the position of the first frame remains unchanged, but the spacing between all subsequent key frames becomes larger or smaller.

**Increase in spacing:**

Select multiple keyframes and insert blank frames. As shown in animation 5-4:

![5-4](/zh/3.0/ide/animationeditor-timelinegui-5-4.webp) 

(Animation 5-4)

> Right-click is used to facilitate the understanding of figure 5-4, but it is recommended that the shortcut F5 be inserted into the blank frame.

**Spacing:**

Select multiple keyframes and delete blank frames. When all blank frames between two key frames are deleted, deletion will stop. But it does not affect the continued deletion of other keyframes. As shown in animation 5-5:

![5-5](/zh/3.0/ide/animationeditor-timelinegui-5-5.webp) 

(Animation 5-5)

> To facilitate understanding of figure 5-5, right-clicking has been used, but it is recommended that the Shortcut Shift + F5 be inserted into the blank frame.

<span id="523-批量删除"></span>

#### 5.2.3 Batch deletion

Make a batch selection of keyframes and then delete the batch by using the shortcut "delete" or the `Delete Selected Keys` option in context menu. As shown in figure 5-6:

![5-6](/zh/3.0/ide/animationeditor-timelinegui-5-6.webp) 

(Animation 5-6)

<span id="53-空白帧插入"></span>

### 5.3 Blank frame insertion

<span id="531-空白帧单个插入"></span>

#### 5.3.1 Single insertion of blank frame

Add: Select a keyframe and use the shortcut key "F5" or the "Insert Blank Frame" button in the right-click menu.

Delete: Select a keyframe and use the shortcut key "shift + F5" or the "Delete Blank Frame" button in the right-click menu.

<span id="532-空白帧批量插入"></span>

#### 5.3.2 Batch insertion of blank frames

Added: Select multiple keyframes through the shortcut key "F5" or the "Insert Blank Frame" button in the right-click menu.

Delete: Select multiple keyframes and use the shortcut key "shift + F5" or the "Delete Blank Frames" button in the right-click menu.

<span id="54-动画事件"></span>

### 5.4 Animation events

<span id="541-添加"></span>

#### 5.4.1 Added

In the area shown in Figure 5-7 in the frame panel, you can add animation events by double-clicking or clicking the "Add Animation Event" button in the right-click menu.

![5-7](/zh/3.0/ide/animationeditor-timelinegui-5-7.png)  

(Figures 5-7)

<span id="542-删除"></span>

#### 5.4.2 Delete

When the animation event is selected with the mouse, the animation event can be deleted through the shortcut key "delete" or "Remove Animation Event" in the right-click menu.

> See section IX for the specific use of animated events.

<span id="55-关键帧跳转"></span>

### 5.5 Keyframe jump 

![5-8](/zh/3.0/ide/animationeditor-timelinegui-5-8.png) 

(Figures 5-8)

**Jump to the first frame**

Click the button shown in (1) in Figure 5-8 to quickly jump to the first frame.

**Jump to Previous Keyframe**

Click the button shown in (2) in Figure 5-8 to quickly jump to the previous frame.

**Jump to Next Keyframe**

Click the button shown in (3) in Figure 5-8 to quickly jump to the next frame.

**Jump to tail frame**

Click the button shown in (4) in Figure 5-8 to quickly jump to the last frame.

<span id="56-帧面板缩放"></span>

### 5.6 Frame panel scaling

<span id="561-滚动条缩放"></span>

#### 5.6.1 Scroll bar scaling

Left zoom: Pull the left scroll bar to zoom the frame scale to the left of the current keyframe.

Right zoom: Pull the right scroll bar to zoom the frame scale to the right of the current key frame. 

The scroll bar is shown in Figure 5-9:

![5-9](/zh/3.0/ide/animationeditor-timelinegui-5-9.webp) 

(Animation 5-9)

<span id="562-滚轮缩放"></span>

<span id="562-wheel-zoom"></span>


#### 5.6.2 Wheel Scale

1. The mouse slides the wheel on frame scale, which is centred on the current scale of the mouse. As figure 5-10 shows:

![5-10](/zh/3.0/ide/animationeditor-timelinegui-5-10.webp) 

(Animation 5-10)

2. The mouse slides the wheel on the property scale, where the property scale is centred on the current mouse scale. As figure 5-11 shows:

![5-11](/zh/3.0/ide/animationeditor-timelinegui-5-11.webp) 

(Animation 5-11)

> For locking a tic panel on the wheel scale, please flip over and see the 3.5 shortcut section.

<span id="六曲线模式操作"></span>

## 6. Curve mode operation

<span id="61-动画曲线调节"></span>

### 6.1 Animation Curve Adjustment

<span id="611-使用动画曲线模板"></span>

#### 6.1.1 Using animation curve template

Animation curve templates can be divided into two types, namely built-in curve algorithms and custom curve algorithms.

After using the built-in curve algorithm, the curve cannot be adjusted at will.

Using a custom curve algorithm, the curve can be adjusted at will.

How to open the curve template: Right-click the keyframe in curve mode and click "Use Animation Curve Template" in the right-click menu to open the curve template interface.

:::tip[Tips]

The built-in curve algorithm only supports 2D animations.
:::

<span id="内置的曲线算法"></span>

##### Built-in curve algorithm:

**Linear：**Linear animation, i.e. homogeneity. Starts at the same speed and ends at the same speed. Animated curves are shown in figure 6-1:

![6-1](/zh/3.0/ide/animationeditor-timelinegui-6-1.png) 

(Figure 6-1)

**EaseIn：**Animated curves are shown in figure 6-2:

![6-2](/zh/3.0/ide/animationeditor-timelinegui-6-2.png) 

(figures 6-2)

**EaseOut：**Animated curves are shown in figure 6-3:

![6-3](/zh/3.0/ide/animationeditor-timelinegui-6-3.png) 

(Figures 6-3)

**EaseInOut：**The animation is shown in figure 6-4:

![6-4](/zh/3.0/ide/animationeditor-timelinegui-6-4.png) 

(Figures 6-4)

<span id="自定义的曲线算法"></span>

##### Customized curve algorithm:

**Custom：**

If the built-in curve template cannot meet the needs, developers can directly select the Custom curve mode and then modify the curve trajectory in the panel area. As shown in Figure 6-5:

After modification, you can save it for reuse.

![6-5](/zh/3.0/ide/animationeditor-timelinegui-6-5.png) 

(figures 6-5)

<span id="612-切线调节"></span>

#### 6.1.2 Tangential adjustment

![6-6](/zh/3.0/ide/animationeditor-timelinegui-6-6.png) 

(Figures 6-6)

**Weight**：

- Default weight: The curve weight default value is one third of the length of the total weight, which is optimized for the engine, using the Hermit (Hermite) international algorithm, which is good for performance.

  ![6-7](/zh/3.0/ide/animationeditor-timelinegui-6-7.png)  

  (Figures 6-7)

- Custom weights: When you do not tick the weight, you define the weight. Custom weights are more flexible, but they are less robust than default weights.

  ![6-8](/zh/3.0/ide/animationeditor-timelinegui-6-8.webp) 

  (Animation 6-8)

- Lock weight: When a custom weight has been used, if you want to keep the weight, you can lock it and only regulate the position of the line.

  ![6-9](/zh/3.0/ide/animationeditor-timelinegui-6-9.webp) 
  
  (Animation 6-9)

**Functions**：

- Left line: Reconciling the current keyframe left side setting parameters.
- Right-line: Reconciling the current keyframe right side setting parameters.
- Two lines: Reconciliation the current keyframe set parameters on both sides of the line.

**Transition**：

- Linear: Adjusts the angle of the curve so that the curve is in a linear form.

  ![6-10](/zh/3.0/ide/animationeditor-timelinegui-6-10.webp) 

  (Figures 6-10)

- Constant: Adjusts the angle of the curve so that the curve is in a straight-angled line form.

  ![6-11](/zh/3.0/ide/animationeditor-timelinegui-6-11.webp) 
  
  (Figures 6-11)

<span id="613-平滑"></span>

#### 6.1.3 Smoothing

Non-tick status: Keyframes can be adjusted by the left and right lines, respectively. But there may be a transition that is not smooth enough to form a sharp angle. As figure 6-12 shows:
![6-12](/zh/3.0/ide/animationeditor-timelinegui-6-12.png)  

(Figures 6-12)

Checked state: The curve tangents are set simultaneously on both sides of the keyframe. When checked, the transition will be smoother.

<span id="614-水平"></span>

#### 6.1.4 Level

Unchecked state: Custom curve tangent.

Checked state: After checked, the tangent line of the curve will quickly return to the horizontal position.

![6-13](/zh/3.0/ide/animationeditor-timelinegui-6-13.webp) 

(Animation 6-13)

<span id="62-曲线定位"></span>

### 6.2 Curve positioning

<span id="621-在曲线上定位输入"></span>

#### 6.2.1 Position input on curve

Right-click the curve and click the "Locate to Input" option in the right-click menu to quickly locate the parameter represented by the curve. Taking the green curve as an example, after clicking "Locate to Input", you can find that the green curve represents the change of the X parameter. As shown in Figure 6-14:

![6-14](/zh/3.0/ide/animationeditor-timelinegui-6-14.webp)  

(Animation 6-14)

<span id="622-自动定位"></span>

#### 6.2.2 Automatic positioning

When the curve cannot be seen in the display area of ​​the curve panel due to a series of mouse operations, right-click and select "Auto Position" to quickly display the curve. As shown in animation 6-15:

![6-15](/zh/3.0/ide/animationeditor-timelinegui-6-15.webp)   

(Animation 6-15)

<span id="63-曲线显示筛选"></span>

### 6.3 Curve display filtering

<span id="631-在动画属性面板筛选指定曲线"></span>

#### 6.3.1 Filter specified curves in the animation properties panel

Double-click the parameter in the animation properties panel to quickly find the specified curve. As shown in animation 6-16:

![6-16](/zh/3.0/ide/animationeditor-timelinegui-6-16.webp)  

(Animation 6-16)

<span id="632-在曲线面板筛选指定曲线"></span>

#### 6.3.2 Filter specified curves in the curve panel

In the curve panel, select a curve, right-click, and select "Show only current curve" in the right-click menu to filter to the specified curve. As shown in animation 6-17:

![6-17](/zh/3.0/ide/animationeditor-timelinegui-6-17.webp) 

(Animation 6-17)

<span id="七引导线"></span>

## VII. GUIDELINES

The guide line is a path constraint tool that allows node (Node) position to be driven by editing a spatial curve. This function works only for node x and y axis (Position), without interfering with scale (Scale) or other aspects of rotation. The advantage of using the guide line is to avoid creating a large number of cumbersome position shifts for keyframes on the timeline, and simply adjusts a line to complete complex path animation.

<span id="71-引导线创建"></span>

<span id="71-animation-panel-playback"></span>


### 7.1 Guiding Line Creation

After creating animation of the 2D time axis (a 3D parallel), the buttons of the lead line are seen on the panel, such as figure 7-1, and click on the lead line, the lead line is initially created animated by the property name PathPoint (if you want to edit an animated curve, you need to select a property on the kinetic board of PathPoint), such as figure 7-2).

![7-1](/zh/3.4/ide/animationeditor-timelinegui-10-1.png) 

(Figure 7-1)

![7-2](/zh/3.4/ide/animationeditor-timelinegui-10-2.png) 

(Figures 7-2)

<span id="72-引导线编辑"></span>

<span id="72-check-the-running-effect"></span>


### 7.2 Lead-line editing
When selected, you can adjust the curve in the setting, the middle position of the double-click line can add a key point (each node in the scene can be edited by creating a separate lead line) to hold on to alt, and the curve key point can be removed when you click on the key point of the curve. The double-click key point will eject the input box modified by the key point, and the location of the key point is fined and refined, such as figure 7-3 (2D) 7-4 (3D)

![7-3](/zh/3.4/ide/animationeditor-timelinegui-10-3.png) 

(Figures 7-3)

![7-4](/zh/3.4/ide/animationeditor-timelinegui-10-4.png) 

(Figures 7-4)

If you want to show objects rotated by the path of the curve in the motion, then right-click on the PathPoint, choose "path animated to the path" or "path animated to the motion".
The difference between the two is...
Path animated follows the path: Whether the animated is played directly or backwards, the angle is always the same at a point, like figure 7-5.

![7-5](/zh/3.4/ide/animationeditor-timelinegui-10-5.webp) 

(Figures 7-5)

Rotate with animation: The angle is automatically calculated from the position of the previous frame and the position of the frame, so the angle is different from the angle being played backwards, such as the graph 7-6.

![7-6](/zh/3.4/ide/animationeditor-timelinegui-10-6.webp) 

(Figures 7-6)
<span id="八播放动画"></span>

<span id="7-play-animation"></span>


## VIII. PLAYING ANIMATION

<span id="81-动画面板播放"></span>

<span id="81-save-animation"></span>


### 8.1 Motionboard play

<span id="811-单次播放"></span>

<span id="711-single-playback"></span>


#### 8.1.1 Single play

Click the play button to play the animation, which defaults to a single playback.

Animated by the button shown in figure 8-1 is available for click.

![8-1](/zh/3.0/ide/animationeditor-timelinegui-7-1.png) 

(Figure 8-1)

<span id="812-循环播放"></span>

#### 8.1.2 Cycle play

Animated preview is by default a single play mode, and when we see a number in the middle of a circular icon 1, it is a single play pattern. As shown in figure 8-2.

![8-2](/zh/3.0/ide/animationeditor-timelinegui-7-2.png) 

(figures 8-2)

After clicking the single playback state button, the button is in the loop icon state, as shown in Figure 7-3. At this time, the animation can be played in an infinite loop.

![](/zh/3.0/ide/animationeditor-timelinegui-7-3.png) 

(Figures 8-3)

<span id="813-取消循环播放"></span>

#### 8.1.3 Disable looping

After clicking the loop playback status button, the current loop playback status will be stopped. At this time, the number 1 can be seen in the middle of the loop icon, indicating that the loop playback has been canceled and returned to the single playback mode.

![7-2](/zh/3.0/ide/animationeditor-timelinegui-7-2.png) 

(Figures 8-3)

> It should be recalled that when a single play mode changes to a loop mode, it does not automatically become a loop mode because it is not currently in play.

<span id="82-查看运行效果"></span>

<span id="82-exit-animation-editor"></span>


### 8.2 Viewing the effects of operations

The playback preview in the IDE is just the basic effect of the animation. In most cases, the animation is also combined with code interaction logic. At this time, it needs to be run in the browser to view the final running effect.

Click on the button shown in figure 8-4 to see the preview effect for different platforms.

![8-4](/zh/3.0/ide/animationeditor-timelinegui-7-4.png)  

(figures 8-4)

Since the animation component cannot be played independently and must be hung in the scene, the animation can be played by directly running the scene where the animation is located.

> If you want to see animated effects independently, you need to create a test scene for animation effects that is hung up on the test scene.

<span id="83-运行时的循环播放"></span>

<span id="73-loop-playback-during-runtime"></span>


### 8.3 Looping at Runtime

The loop playback preview in the IDE has nothing to do with whether it loops during runtime.

If you need to loop playback during runtime, you need to check the loop state in Figure 7-5.

![8-5](/zh/3.0/ide/animationeditor-timelinegui-7-5.png)  

(Figure 8-5)

If loop is unchecked, it will be played once during runtime.

<span id="九其它"></span>

<span id="8-others"></span>


## IX. OTHER

<span id="91-保存动画"></span>

### 9.1 Preservation of Animations

Click on the saving icon below the Time axis Animation Editor, as shown in figure 9-1. Here, note that if you do not save it, you will run animated to an unsavory effect.

![9-1](/zh/3.0/ide/animationeditor-timelinegui-8-1.png) 

(Figure 9-1)

<span id="92-退出动画编辑器"></span>

<span id="92-monitoring-in-scripts"></span>


### 9.2 Denunciation

Click the exit icon below the Time axis Animation Editor to exit the Animation Editor. As shown in Figure 9-2:

![9-2](/zh/3.0/ide/animationeditor-timelinegui-8-2.png) 

(Figures 9-2)

<span id="93-快捷键总结"></span>

<span id="83-summary-of-shortcut-keys"></span>


### 9.3 Summary of shortcut keys

| Shortcut         | Role                                                         |
| -------------- | ------------------------------------------------------------ |
| F5             | Insert Blank Frame                                                   |
| Shift + F5     | Remove Blank Frame                                                   |
| Delete         | Remove Keyframe                                                   |
| Ctrl + c       | Copy Keyframe                                                   |
| Ctrl + v       | Paste Keyframe                                                   |
| Ctrl+roller      | Animated Inspector and Animated Frame Panels in Keyframe mode, with vertical rolling<br />Curve mode, lock the frame scale panel (no scale), centred on the mouse pointer, with no limit on the accuracy of the scale property tic panel. |
| Alt+ Wheel       | Curve mode, locks the property scale panel (no scale), centred on the mouse pointer, with no limit on the accuracy of the scale frame panel. (Unlimited scale will cause scale to be stopped when scale reaches 0 frames visible.) |
| Alt+Shift+roller | Curve mode, locking on the property scale panel (not scale), centred on the mouse pointer, with a limit on the accuracy of the scale frame panel. (Always keep scale at the mouse pointer, and when scale is stretched to 0 frames visible, it is forbidden to narrow the scale in precision, but only to expand the scale in depth) |
| Shift          | In curve mode, keep the Shift key pressed, so that moving keyframe always keeps moving horizontally and the individual and batch movements are effective. |
| Ctrl           | In curve mode, keep the Ctrl key pressed so that moving keyframe is kept vertically and the individual and batch movements are effective. |

<span id="十使用动画事件"></span>

<span id="9-use-animation-events"></span>


## X. Use of animations

In Section 5.4, we introduced the operations of adding and deleting animation events. Let’s take a look at how to use animation events.

<span id="101-属性设置"></span>

<span id="91-property-settings"></span>


### 10.1 Property Settings

When animated events are added, click on the white event icon to set an animated events in the back of IDE Infoctor, as shown in figure 10-1

<img src="/zh/3.0/ide/animationeditor-timelinegui-9-1.png" style="zoom:50%;" /> 

(Figure 10-1)

Event Name: The name of the event method called in the script

Params: Parameters (strings) passed when calling the event method in the script. You can set multiple

As shown in figure 10-2, for example, add a "event1" method name to this event, add two parameters, "a", "1", click on the saving below

<img src="/zh/3.0/ide/animationeditor-timelinegui-9-2.png" style="zoom:50%;" /> 

(Figure 10-2)

<span id="102-脚本中监听"></span>

### 10.2 Script Interception

After setting the animation event properties, in order to listen to the events and parameters, you need to add a script to the animation node.

Let's go through figure 10-3 to see how to add a screent to an animation node

![10-3](/zh/3.0/ide/animationeditor-timelinegui-9-3.webp)

(Movement 10-3)

After adding the script, you can monitor the events and parameters in the script. The script code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    constructor() {
        super();
    }

    event1(p1:any, p2:any): void {
        console.log("event1",p1,p2);
    }
}
```

Create the event1 method in the script and receive two parameters. Finally, we run the animation and see the results:

<img src="/zh/3.0/ide/animationeditor-timelinegui-9-4.png" style="zoom:50%;" /> 

(Figures 10-4)
