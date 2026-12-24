---
title: "Unity Export List supported by Sprite3D"
description: "LayaAir 2.x tutorial on Unity Export List supported by Sprite3D."
slug: "layaair-ts/3d/unity-plug-in/plug-in-export-readme/gameobject"
draft: true
---

The following list of export properties supported in the Unity 2018 4.7 plugin corresponds to the functionality in the LayaAir engine Sprite3D.

The properties to be exported from the Unity panel are directly exported if they are included in the list property below. If they are not included, they represent the export of the attribute that is not supported in the LayaAir engine Sprite3D.

- ## Game Object
![Game Object](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-gameobject-ed79e35c.png) 
    - name
    - Static
    - Layer
    - Transform
        1. Position
        2. Rotation
        3. Scale
    - Component
        - Camera  
![Camera](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspectorcamera35-5da96a2c.png)
            1. Clear Flags
                - Skybox
                - Solid Color
                - Depth only
                - Don't Clear
            2. Background
            3. Projection
                - perspective
                  - Field of View
                - Orthographic
                  - size
            4. Clipping Planes
                - Near
                - Far
            5. Viewport Rect
                - X
                - Y
                - W
                - H
            6. Allow HDR
        - Light  
![Light](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-class-light-0-32282c3c.png)
            1. Type
                - Directional
                - Spot
                  - Range
                  - Spot Angle
                - Point
                  - Range
            2. Color
            3. Mode
                - Realtime
                - Mixed
                - Baked
            4. intensity
        - Mesh Filter  
![Mesh Filter](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-meshfilter-0b60131c.png)
            1. Mesh
        - Mesh Renderer  
![Mesh Renderer](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-class-meshrenderer-0-1bda0929.png)
            1. Materials
                - Size
                - Element
            2. Lightmap Static
                - Lightmaps
                  - Baked Lightmap
                    - Lightmap Index
                    - Tiling X
                    - Tiling Y
                    - Offset X
                    - Offset Y
        - Skinned Mesh Renderer  
![Skinned Mesh Renderer](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-skinnedmeshrenderer-605aaf43.png)
            1. Mesh
            2. Root Bone
            3. Bounds
                - Center
                - Extent
            4. Materials
                - Size
                - Element
        - Animator   
![Animator](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-mecanimanimatorcomponent-3e0aaab9.png)
            1. Controller
            2. Culling Mode
                - Always Animate
                - Cull Completely
        - Terrain / Terrain Collider  
![Terrain](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-terraincollider-424479b0.png)
            1. Terrain Data
        - Box Collider  
![Box Collider](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-boxcollider-cabe272f.png)
            1. Is Trigger
            2. Center
            3. Size
        - Sphere Collider  
![Sphere Collider](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-spherecollider-6258fde8.png)
            1. Is Trigger
            2. Center
            3. Radius
        - Capsule Collider  
![Capsule Collider](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-capsulecollider-9d382b05.png)
            1. Is Trigger
            2. Center
            3. Radius
            4. Height
            5. Direction
        - Mesh Collider  
![Mesh Collider](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-meshcollider-14584475.png)
            1. Is Trigger
            2. Mesh
        - Rigidbody  
![Rigidbody](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-rigidbody-7ddb248d.png)
            1. Mass
            2. Is Kinematic
            3. Use Gravity
            4. Constraints
                - Freeze Position
                - Freeze Rotation
        - Trail Renderer  
![Trail Renderer](/zh/2.x/layaair-ts/3d-unity-plug-in-plug-in-export-readme-components-inspector-trailrenderer-3649d140.png)
            1. Materials
                - Size
                - Element
            2. Time
            3. min Vertex Distance
            4. Width
            5. Color
                - Gradient
                    1. mode
                        - Blend
                        - Fixed
                    2. Color
                    3. Alpha
                    4. Location
            6. Alignment 
                - View
                - TransformZ
            7. Texture Mode
                - Stretch
