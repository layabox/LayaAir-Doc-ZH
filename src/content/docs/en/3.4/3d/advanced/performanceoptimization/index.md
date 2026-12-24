---
title: "3D performance optimization"
description: "During the rendering process, the factor that has the greatest impact on CPU rendering time is the cost of sending rendering instructions to the GPU. Rendering instructions include Draw Calls and commands that change settings on the GPU before drawing 3D objects."
slug: "3d/advanced/performanceoptimization"
---

<span id="1图形性能的基本认知"></span>

## 1. Basic understanding of graphics performance

<span id="11-降低渲染的cpu成本"></span>

<span id="12-reduce-gpu-cost-of-rendering"></span>


### 1.1 Reduce the CPU cost of rendering

During the rendering process, the factor that has the greatest impact on CPU rendering time is the cost of sending rendering instructions to the GPU. Rendering instructions include Draw Calls and commands that change settings on the GPU before drawing 3D objects.

The following methods can reduce the CPU cost of rendering:

- Reduction of the number of rendering objects in the scene
  - Consider reducing the total number of objects in the scene, e.g., using skyboxes instead of the rendering of 3D objects at a distance
  - More efficient means of removing objects from the scene are implemented in order to reduce the pressure from the rendering in the engine.
- Reduce the number of rendering objects
  - When appropriate, use LightMap baking lighting and shadowing to increase visible usage and build-up time, but mention may be made of operating efficiency.
  - Reduce number of light source
  - Prudent use in real time
  - Reflection probe

<span id="12-降低渲染的gpu成本"></span>

### **1.2 Reduce the cost of rendering GPUs**

Limited by memory bandwidth, the texture size is too high and the number of textures is too large, which will cause a GPU rendering bottleneck.

- Enables mipmap for the texture that changes when running at distance from the camera (e. g. most textures used in 3D scenes). This increases the memory usage and storage space of these textures, but increases the performance of GPU when running.

- Use the appropriate compression format to reduce the size of the texture in memory. This shortens the load time, reduces the memory usage and improves the rendering function GPU. Compressed texture uses only a fraction of the bandwidth that is required for uncompressed texture.

If the application is vertex processing bound, it means that the GPU can process more vertices during the vertex processing stage

- Reduce the cost of vetex shadow.

- Optimize geometric graphics: Do not use unnecessary triangles and keep the number of UV map seams and hard edges (double vertexes) as low as possible.
- Optimizes the number of vertexes by optimizing different types of Mesh using LOD.

<span id="2优化draw-call"></span>

## 2. Optimize Draw Call

Because rendering state changes can be resource-intensive, it's important to optimize them. The main way to optimize render state changes is to reduce their number. There are two ways to do this:

- Reduces the total number of Draw calls. If you reduce the number of Draw calls, it also reduces the number of renarration status changes between them.
- To organize Draw call in a way that reduces the number of changes to the state. If the graphic API can use the same state of appearance to execute more than one draw call, the draw call can be combined without as many rewrite changes as possible.

The following methods are provided in LayaAir:

- GPU instance
- Dynamic Batch
- Static Batch
- Custom Static Batch

## 3.GPU instance

GPU instancing is a draw call optimization method that renders multiple copies of a mesh with the same material in a single draw call. Each copy of the grid is called an instance. This is useful for drawing things that appear multiple times in a scene, such as trees or grass.

GPU instances render the same mesh in the same draw call. To add variety and reduce a repetitive look, each instance can have a different property, such as Color or Scale. Draw calls that render multiple instances appear in the framework debugger draw grid(instances).

GPU Instance requires hardware support. Make sure the hardware you are currently using can support GPU Instance rendering.

 ![image-20230217113033073](/zh/3.0/3d/advanced-performanceoptimization-image-20230217113033073.png)

The above picture shows a GPU Instance test scene and the detailed drawing information corresponding to the test scene. In the picture, red-green-blue-yellow are four different materials.

 There are currently only three Instance DrawCalls, and the engine automatically executes the Instance rendering process for objects that meet the Instance conditions.

Engine Instance rendering conditions:

- The same Mesh.
- The same matrinal.
- enableInstance (Cutting Shader switch, engine default Shader turns on Instance)
- Whether the shadow state is the same (received shadow)
- Whether reflection probe status is the same

Red-green-blue objects have different Mesh and different materials, but every red, green or blue object has the same material, the same Mesh, the same Instance state, the same shadow state, Same reflection probe status. Therefore, these three types of objects comply with the engine Instance rendering judgment process. The engine automatically instantiates these three types of objects and instantiates all objects of each color into one InstanceDraw Call to complete the rendering process. Yellow objects meet almost all the requirements for Instance rendering judgment. However, because of different Mesh grid data, the engine will not perform Instance rendering on all yellow objects.

In summary, a basic Instance rendering condition can be summarized into three points: enableInstance is turned on, the same Mesh, and the same material.

If you need to customise your personal Instance rendering judgement, the developer needs to make its own organization rendering data in the [CommandBuffer](/3d/advanced/commandbuffer/) form.

## 4.Dynamic Batch

The dynamic combination is divided into **Merge Instances** and **vertex merge**. Neither of these optimizations requires any setting of a developer and the object can move dynamically without restriction. But the merger principle is relatively strict. The following are the most basic conditions for the two combinations.

**Merge examples:**

 Both conditions of the same Mesh and the same material need to be met. In a three-dimensional scene, there may still be a large number of models with the same material as Mesh, and there is a lot of room for instance merging at this time.

**vertex merge:**

 The same material is required and the model vertices are less than 10. Vertex merging currently has room for use on some fake shadow and special effects models.

**Notice:**Semi-transparent objects require continuous rendering in order to be dynamically combined, so the dynamic integration of semi-transparent objects is low.

**Close dynamic grouping options**

In the engine's Config3D.ts file, enableDynamicBatch value option, true means turning on dynamic batching, false means turning off dynamic batching.

 ![image-20221226101159327](/zh/3.0/3d/advanced-performanceoptimization-image-20221226101159327.png)

Figure 4-1

## 5.Static Batch

Static batching is a draw call batching method that combines non-moving meshes to reduce draw calls. It converts the combined meshes to world space and builds a shared vertex and index buffer for them. Then, for the visible mesh, the engine performs a series of simple draw calls with almost no state changes between each call. Static batching does not reduce the number of draw calls, but rather the number of render state changes between them. Static batching is more efficient than dynamic batching because static batching does not transform vertices on the CPU. 

**Close static grouping options**

In the engine Config3D.ts file, the enableStaticBatch option is to start static and false to close static.

 ![image-20221226103109634](/zh/3.0/3d/advanced-performanceoptimization-image-20221226103109634.png)

Figure 5-1

Conditions for static batching:

- The object is Static (including sub-objects)
- Use the same uniform model for the same matrinal

 ![image-20221226103613220](/zh/3.0/3d/advanced-performanceoptimization-image-20221226103613220.png)

Figure 5-2

<span id="6custom-static-batchstatic-batch-volume组件"></span>

## 6.Custom Static Batch(Static Batch Volume component)

In the Object's inspect panel, add a component, select the Rendering option, and find the Static Batch Volume component.

 ![image-20221226103902624](/zh/3.0/ide/component-staticbatchvolume-image-20221226103902624.png)

Figure 6-1

Drag the small white dot in the Scene window to select the appropriate Volume size.

 ![image-20221226104054399](/zh/3.0/ide/component-staticbatchvolume-image-20221226104054399.png)

Figure 6-2

Use of the Static Batch Volume component: After the Volume box above is selected to the appropriate size, in the component's details panel, check Static Instance Batch, and then click reBatch. The selected object in the Volume will perform the Batch operation, optimizing Draw. Call to improve operational efficiency. The Batch component with the CheckLOD option checked will automatically check the object LOD attribute information in the Volume, and then divide all objects in the Volume into different LOD rendering objects according to the object LOD level of the LOD Cull Rate Array.

 ![image-20221226104233853](/zh/3.0/ide/component-staticbatchvolume-image-20221226104233853.png)

Figure 6-3



 ![image-20230117103118514](/zh/3.0/ide/component-staticbatchvolume-image-20230117103612204.png)

Figure 6-4



<span id="7基于节点的材质合批功能"></span>

## 7\. Node-Based Material Batching Feature

<span id="71表现效果"></span>

### 7.1 Visual Effect

The node-based matrinal group of functions can be shown in diagrams 7-1 and 7-2, with a total of 200 balls and 1 tablets in this test case.**Opaque drawing batches**

![1](/zh/3.3/3d/advanced-performanceoptimization-1.png)

Figure 7-1: Scene Screenshot

![2](/zh/3.3/3d/advanced-performanceoptimization-2.png)

Figure 7-2: Stat Panel



<span id="72-使用示例"></span>

### 7.2 Usage Example

This example uses the script to achieve a node-based mass function, mainly by assigning shared matrinal and mesh to multiple 3D nodes, and using custom UniformBuffer to optimize rendering.

The script code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {
    //Shared matial for the grouping
    public batchMat: Laya.Material;
    //Number of colours
    private _colorNums = 20;
    //Number of sprite
    private _spriteNums = 200;

    private _createColorBufferData() {
        //20 random colour values
        let colorBuffer = new Float32Array(20 * 4);
        for (var i = 0; i < this._colorNums; i++) {
            let offset = i * 4;
            colorBuffer[offset] = Math.random();
            colorBuffer[offset + 1] = Math.random();
            colorBuffer[offset + 2] = Math.random();
            colorBuffer[offset + 3] = 1;
        }
        //Set unitbuffer
        this.batchMat.setBuffer("colormap", colorBuffer);
    }

    //Randomly generate _spriteNums number of balls, using random colours
    private _createMeshSpriteRender() {
        let mesh = Laya.PrimitiveMesh.createSphere(0.5);
        let ownerSprite = this.owner;
        let positionRanvge = 30;
        for (var i = 0; i < this._spriteNums; i++) {
            let sprite = ownerSprite.addChild(new Laya.Sprite3D());
            let filter = sprite.addComponent(Laya.MeshFilter);
            let render = sprite.addComponent(Laya.MeshRenderer);
            // Set the same matural and mesh
            filter.sharedMesh = mesh;
            render.sharedMaterial = this.batchMat;
            //Random Location
            sprite.transform.localPosition = this._getRandomPosition(positionRanvge);
            //Random One Color Index
            let colorIndex = Math.floor(Math.random() * this._colorNums);
            //Set node Laya.ENodeCustomData.custom_0 for the corresponding colour index
            render.setNodeCustomData(Laya.ENodeCustomData.custom_0, colorIndex);
        }
    }
    
    private _getRandomPosition(positionRanvge: number): Laya.Vector3 {
        let getRangeRandom = () => {
            return (Math.random() - 0.5) * positionRanvge;
        }
        return new Laya.Vector3(getRangeRandom(), 0.3, getRangeRandom());
    }

}
```




The shader code is as follows:

```glsl
Shader3D Start
{
    type:Shader3D
    name:PBRColorBatchShader
    enableInstancing:true,
    supportReflectionProbe:true,
    uniformMap:{
        u_AlphaTestValue: { type: Float, default: 0.5, range: [0.0, 1.0] },

        u_TilingOffset: { type: Vector4, default: [1, 1, 0, 0] },

        u_AlbedoColor: { type: Color, default: [1, 1, 1, 1] },
        u_AlbedoTexture: { type: Texture2D, options: { define: "ALBEDOTEXTURE" } },

        u_NormalTexture: { type: Texture2D, options: { define: "NORMALTEXTURE" } },
        u_NormalScale: { type: Float, default: 1.0, range: [0.0, 2.0] },

        u_Metallic: { type: Float, default: 0.0, range: [0.0, 1.0] },
        u_Smoothness: { type: Float, default: 0.0, range: [0.0, 1.0] },
        u_MetallicGlossTexture: { type: Texture2D, options: { define: "METALLICGLOSSTEXTURE" } },

        u_OcclusionTexture: { type: Texture2D, options: { define: "OCCLUSIONTEXTURE" } },
        u_OcclusionStrength: { type: Float, default: 1.0 },

        u_EmissionColor: { type: Color, default: [0, 0, 0, 0] },
        u_EmissionIntensity: { type: Float, default: 1.0 },
        u_EmissionTexture: { type: Texture2D, options: { define: "EMISSIONTEXTURE" } },
    },
    defines: {
        EMISSION: { type: bool, default: false },
        ENABLEVERTEXCOLOR: { type: bool, default: false }
    }
    shaderPass:[
        {
            pipeline:Forward,
            VS:LitVS,
            FS:LitFS
        }
    ]
}
Shader3D End

GLSL Start
#defineGLSL LitVS
    #define SHADER_NAME PBRColorBatchShader

    #include "Math.glsl";

    #include "Scene.glsl";
    #include "SceneFogInput.glsl"

    #include "Camera.glsl";
    #include "Sprite3DVertex.glsl";

    #include "VertexCommon.glsl";

    #include "PBRVertex.glsl";

    varying float spriteCustomData;

    void main()
    {
        Vertex vertex;
        getVertexParams(vertex);

        PixelParams pixel;
        initPixelParams(pixel, vertex);

        gl_Position = getPositionCS(pixel.positionWS);

        gl_Position = remapPositionZ(gl_Position);
        
        spriteCustomData = NodeCustomData0;

    #ifdef FOG
        FogHandle(gl_Position.z);
    #endif // FOG 
    }
#endGLSL

#defineGLSL LitFS
    #define SHADER_NAME PBRColorBatchShader

    #include "Color.glsl";

    #include "Scene.glsl";
    #include "SceneFog.glsl";

    #include "Camera.glsl";
    #include "Sprite3DFrag.glsl";

    #include "PBRMetallicFrag.glsl";

    uniform vec4 colormap[20];
    varying float spriteCustomData;

    void initSurfaceInputs(inout SurfaceInputs inputs, inout PixelParams pixel)
    {
        inputs.alphaTest = u_AlphaTestValue;

    #ifdef UV
        vec2 uv = transformUV(pixel.uv0, u_TilingOffset);
    #else // UV
        vec2 uv = vec2(0.0);
    #endif // UV

        inputs.diffuseColor = colormap[int(spriteCustomData)].rgb;
        inputs.alpha = colormap[int(spriteCustomData)].a;

    #ifdef COLOR
        #ifdef ENABLEVERTEXCOLOR
        inputs.diffuseColor *= pixel.vertexColor.xyz;
        inputs.alpha *= pixel.vertexColor.a;
        #endif // ENABLEVERTEXCOLOR
    #endif // COLOR

    #ifdef ALBEDOTEXTURE
        vec4 albedoSampler = texture2D(u_AlbedoTexture, uv);
        #ifdef Gamma_u_AlbedoTexture
        albedoSampler = gammaToLinear(albedoSampler);
        #endif // Gamma_u_AlbedoTexture
        inputs.diffuseColor *= albedoSampler.rgb;
        inputs.alpha *= albedoSampler.a;
    #endif // ALBEDOTEXTURE

        inputs.normalTS = vec3(0.0, 0.0, 1.0);
    #ifdef NORMALTEXTURE
         vec3 normalSampler = texture2D(u_NormalTexture, uv).rgb;
        normalSampler = normalize(normalSampler * 2.0 - 1.0);
        normalSampler.y *= -1.0;
        inputs.normalTS = normalScale(normalSampler, u_NormalScale);
    #endif

        inputs.metallic = u_Metallic;
        inputs.smoothness = u_Smoothness;

    #ifdef METALLICGLOSSTEXTURE
        vec4 metallicSampler = texture2D(u_MetallicGlossTexture, uv);
        inputs.metallic = metallicSampler.x;
        inputs.smoothness = (metallicSampler.a * u_Smoothness);
    #endif // METALLICGLOSSTEXTURE

        inputs.occlusion = 1.0;
    #ifdef OCCLUSIONTEXTURE
        vec4 occlusionSampler = texture2D(u_OcclusionTexture, uv);
        float occlusion = occlusionSampler.g;
        inputs.occlusion = (1.0 - u_OcclusionStrength) + occlusion * u_OcclusionStrength;
    #endif // OCCLUSIONTEXTURE

        inputs.emissionColor = vec3(0.0);
    #ifdef EMISSION
        inputs.emissionColor = u_EmissionColor.rgb * u_EmissionIntensity;
        #ifdef EMISSIONTEXTURE
        vec4 emissionSampler = texture2D(u_EmissionTexture, uv);
        #ifdef Gamma_u_EmissionTexture
        emissionSampler = gammaToLinear(emissionSampler);
        #endif // Gamma_u_EmissionTexture
        inputs.emissionColor *= emissionSampler.rgb;
        #endif // EMISSIONTEXTURE
    #endif // EMISSION
    }

    void main()
    {
        PixelParams pixel;
        getPixelParams(pixel);

        SurfaceInputs inputs;
        initSurfaceInputs(inputs, pixel);

        vec4 surfaceColor = PBR_Metallic_Flow(inputs, pixel);
        
    #ifdef FOG
        surfaceColor.rgb = sceneLitFog(surfaceColor.rgb);
    #endif // FOG

        gl_FragColor = surfaceColor;

        gl_FragColor = outputTransform(gl_FragColor);
    }
#endGLSL

GLSL End

```



<span id="721原理介绍"></span>

#### 7.2.1 Principle Introduction

 The developer can set up the corresponding uniform buffer zone through the `setBuffer` method of the material (Material).

 In the example, we created a float32Array (4 * 20) (i.e. `colorBuffer`) as a data source for `uniform vec4 colormap[20]` containing 20 different colour messages. 

 In doing so, we generate random colour indexes for each node. colorIndex) and to adopt *BaseRender.setNodeCustomData* Method to store these index values in the custom data range of node *ENodeCustomData.custom_0* position. Note that the interface only supports the setting of numerical data types.

 During the rendering phase, the engine detects 200 arrays using the same material and mesh, which automatically combines batch optimization. The different node CusterData data will be submitted in the form of InstanceBuffer, and the 200 sphere will eventually be drawn in a single recoupled batch and will significantly improve the rendering efficiency.



<span id="722注意事项"></span>

#### 7.2.2 Important Notes

1. Currently, *BaseRender.setNodeCustomData* supports only custom_0, custom_1, and custom_2.
2. When switching to Instance rendering, the three slots occupy the apex VertexMesh.MESH_CUSTOME0, VertexMesh.MESH_CUSTOME1, VertexMesh.MESH_CUSTOME2.
3. When the buffer zone is used, attention needs to be paid to the risk of uniform excesses that could be associated with excessive data on low-end mobile phones.







