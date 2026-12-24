---
title: "Unity particle system export support list"
description: "LayaAir 2.x tutorial on Unity particle system export support list."
slug: "layaair-ts/3d/unity-plug-in/plug-in-export-readme/particlesystem"
draft: true
---

The following is a list of export properties supported in the Unity 2018 4.7 plugin that corresponds to the function of the LayaAir engine particle system.

The particle system properties to be exported in the Unity panel are directly exported if they are included in the list properties below. If they are not included, they represent the export of the attribute that is not supported by the LayaAir engine particle system.

-  # Particle System
    - ### Main module
![Main](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsyspartsysinsp-267e9724.png)
        1. Duration particle duration
        2. Looping Whether to Loop
        3. Start Delay Delay
            - Constant Fixed Value 
            - Random between Two Constant numeric ranges
        4. Start Life Time Life Cycle
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        5. Start Speed particle speed
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        6. 3D Start Size 
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        7. Start Size
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        8. 3D Start Rotation
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        9. Start Rotation
            - Constant
        10. Flip Rotation Random rotation probability
        11. Start Color Start Color
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        12. Gravity Modifier Gravity Fixing
        13. Simultion Space Simulation
            - Local 
            - Hierarchy 
        14. Scaling Model Scaled Mode
            - Hierarchy
            - Local
        15. Play On Awake
        16. Max Particls
        17. Auto Random Seed 
    - ### Emission module
![Emission](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsysemissionmodule-0-7e8bbd2f.png)
        1. Rate Over Time
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
        2. Bursts
    - ### Shape module
        1. Shape 
            - Sphere / Hemisphere  
              
![Shape Sphere](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-shapemodule-sphere-08f06a79.png)
                1. Radius
                2. Radius Thickness  
                    Value only supports ` 0 ` / ` 1 ` Two values  
                3. Randomize Direction

            - Cone

![Shape Cone](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-shapemodule-cone-34d4fbaf.png)
                1. Angle
                2. Radius
                3. Radius Thickness  
                    Value only supports ` 0 ` / ` 1 ` Two values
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
                    Value only supports ` 0 ` / ` 1 ` Two values
                3. Arc  
                    Value only supports ` 0 ` / ` 360 ` Two values
                4. Randomize Direction
      
    - ### Velocity over Lifetime module
![Velocity over Lifetime module](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-particle-system-partsysveloverlifeinsp-ab18a84c.png)
        1. Liner
            - Constant Fixed Value
            - Random between Two Constant numeric ranges
            - Curve Curve
            - Random between Two Constant Curve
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
