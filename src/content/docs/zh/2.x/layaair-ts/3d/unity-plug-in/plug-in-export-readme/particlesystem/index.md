---
title: "Unity粒子系统导出支持列表"
description: "LayaAir 2.x 开发教程，介绍Unity粒子系统导出支持列表。"
slug: "layaair-ts/3d/unity-plug-in/plug-in-export-readme/particlesystem"
draft: true
---

以下为Unity 2018 4.7 插件中支持的导出属性列表，对应了LayaAir 引擎粒子系统的功能。

Unity面板中要导出的粒子系统属性，如果包括在下面的列表属性中，就可以直接导出。如果没有包括，就代表LayaAir 引擎粒子系统中并不支持该属性的导出。

-  # Particle System
    - ### Main module
![Main](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsyspartsysinsp-267e9724.png)
        1. Duration 粒子持续时间
        2. Looping 是否循环
        3. Start Delay 延迟
            - Constant 固定值 
            - Random between Two Constant 数值区间
        4. Start Life Time 生命周期
            - Constant 固定值
            - Random between Two Constant 数值区间
        5. Start Speed 粒子速度
            - Constant 固定值
            - Random between Two Constant 数值区间
        6. 3D Start Size 
            - Constant 固定值
            - Random between Two Constant 数值区间
        7. Start Size
            - Constant 固定值
            - Random between Two Constant 数值区间
        8. 3D Start Rotation
            - Constant 固定值
            - Random between Two Constant 数值区间
        9. Start Rotation
            - Constant
        10. Flip Rotation 随机旋转概率
        11. Start Color 开始颜色
            - Constant 固定值
            - Random between Two Constant 数值区间
        12. Gravity Modifier 重力修正
        13. Simulation Space 模拟空间
            - Local 
            - Hierarchy 
        14. Scaling Model 缩放模式
            - Hierarchy
            - Local
        15. Play On Awake
        16. Max Particls
        17. Auto Random Seed 
    - ### Emission module
![Emission](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsysemissionmodule-0-7e8bbd2f.png)
        1. Rate Over Time
            - Constant 固定值
            - Random between Two Constant 数值区间
        2. Bursts
    - ### Shape module
        1. Shape 
            - Sphere / Hemisphere  
              
![Shape Sphere](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-shapemodule-sphere-08f06a79.png)
                1. Radius
                2. Radius Thickness  
数值只支持 ` 0 ` / ` 1 ` 两种数值  
                3. Randomize Direction

            - Cone

![Shape Cone](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-shapemodule-cone-34d4fbaf.png)
                1. Angle
                2. Radius
                3. Radius Thickness  
数值只支持 ` 0 ` / ` 1 ` 两种数值
                4. Emit form Shell
                    - Base
                    - Volume
                5. Randomize Direction
            
            - Box

![Shape Box](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-shapemodule-box-9d1cd673.png)
                1. Emit from
                    - Volume
                2. scale
                3. Randomize Direction
              
            - Circle

![Shape Circle](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-shapemodule-circle-c3c78c7d.png)
                1. Radius
                2. Radius Thickness  
数值只支持 ` 0 ` / ` 1 ` 两种数值
                3. Arc  
数值只支持 ` 0 ` / ` 360 ` 两种数值数值
                4. Randomize Direction
      
    - ### Velocity over Lifetime module
![Velocity over Lifetime module](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsysveloverlifeinsp-ab18a84c.png)
        1. Liner
            - Constant 固定值
            - Random between Two Constant 数值区间
            - Curve 曲线
            - Random between Two Constant 曲线区间
        2. Space
            - Local
            - World
    - ### Color over Lifetime module
![Color over Lifetime module](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsyscoloroverlifeinsp-622fb9a7.png)
        1. Color
            - Gradient
            - Random form Two Gradient
    - ### Size over Lifetime module
![Size over Lifetime moudle](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsyssizeoverlifeinsp-f97cb4b3.png)
        1. Separate Axes
            - Constant
            - Curve
            - Random betweem Two Constants
    
    - ### Texture Sheet Animation module
![Texture Sheet Animation module](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsystexsheetanimmodule-0-60715909.png)
        1. Tiles
        2. Animation
            - Single Row
            - whole Sheet
        3. Animation
            - Single Row
              - Random Row
        4. Time Mode
            - Fram over Time
              - Contant
              - Curves
              - Random betweem Two Constants
        6. Start Frame
            - Contant
            - Random betweem Two Constants
        7. Cycles
        8. Affected UV Channels
            - UV0
    - ### Render module
![Render module](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsysrenderermodule-0-6cdb95e7.png)
        1. RenderMode
            - Billboard
            - Stretched Billboard
                1. Camera Scale
                2. Velocity Scale
                3. Length Scale
            - Horizontal Billboard 
            - Vertical Billboard
            - Mesh
        2. Sorting Fudge
