---
title: "Calculate Shader (ComputeShader)"
description: "WebGPU Compute, yes. WebGPU General services provided GPU Calculator capability, allowing developer to direct high parallel, computing-intensive tasks in the browser environment by calculating the shadow GPU Execute, and not be limited to the traditional graphical pipe \"only for rendering services\". This is a key step in bringing the Web end engine into the \"modern graphic architecture\". WebGPU It's just..."
slug: "basics/webgpu/computeshader"
---

WebGPU Compute, yes. WebGPU General services provided GPU Calculator capability, allowing developer to direct high parallel, computing-intensive tasks in the browser environment by calculating the shadow GPU Execute, and not be limited to the traditional graphical pipe "only for rendering services". This is a key step in bringing the Web end engine into the "modern graphic architecture". WebGPU It's just, "More fast." WebGL, with Compute, it allows web-end graphics to gradually acquire modern features of "common computing".

<span id="1-计算着色器简介"></span>

## 1. Calculation of the profile

<span id="11-什么是计算着色器"></span>

### 1.1 What's the calculation?

Compute Shader is one of the GPU Upgraded**Universal Calculator**. It doesn't participate in top-point changes or piece colours, nor does it directly go to the screen, but through **StorageBuffer, StorageTexture read- and write-off resources** Yeah. GPU This type of resource is mainly used to read and write. WebGPU In calculating the path, the engine will be based on uniformMaps Automatically generates binding layouts, and no manual management of binting is required for developer.

The core difference in Compute Shader compared to the cap / frame Shader is that:

- **No fixed rendering phase constraint**: No geometry, no rastering
- **Workgroup as a dispatcher**: The parallel particle size is determined entirely by the developer
- **Data-oriented instead of graphics**: fit for any "parallel, lot" calculation problem

From the power boundary, it is closer to a light version of CUDA / OpenCL, just running in a safe sandbox of WebGPU.

> Only WebGPU mode available, WebGL not supported

<span id="12-计算着色器的核心作用"></span>

### 1.2 Calculation of the core role of the shadow

The core value of calculating the shadow (Compute Shader) is not "countable," but rather:

- **Move the high parallel, rule-consistent calculation from CPU to GPU**Down. CPU Pressure
- Compute Shader can read and write directly from Street Texture and Storage Buffer, **Avoid frequent data rotations and syncs between CPU ↔ GPU**
- **Allows GPU direct participation in the build-up process of the engine running-time system**

Compute Shader usually has the following duties:

- GPU Cut (Frustum / HiZ / batch cut)
- Matching and instance parameters
- Parallel update of particle, example, animation data
- Universal computing of image and body data (filter, fuzzy, statistical)

Common features of these missions are: **Large data volume, uniform rules, high parallels**.

<span id="13-能力边界与不适用场景"></span>

### 1.3 Capacity boundary and exclusion scenario

Compute Shader is not a "Mighty function on GPU," it has a clear capability boundary:

- It's not fit for a branch that's extremely complex and the threads spread out.
- A algorithm that is not suitable for a strong sequence of reliance and requires frequent cross-line synchronization
- Fragmentation calculations not suitable for small data levels, low parallels

In these scenarios, CPU is often more efficient and easier to maintain.

A healthy engine architecture should therefore be guided by principles:

**Compute Shader is used for scalable and structured data processing, not for business logic per se.**

To make this clear, the counter-model "to use Compute" can be avoided.



<span id="2-计算着色器在引擎中的能力支持"></span>

## 2. Computation of Shader capability support in engines

The engine's support for Compute Shader is not simply "run for a period of WGSL", but it is a set of mechanisms around **Engineering usability**, which are reflected mainly in three levels.

<span id="21-资源系统集成"></span>

### 2.1 Resource system integration

Engines registered `computeshader` Resource Load Type, allowing Compute Shader to exist as a resource file and participate in the full resource life cycle management (loading, cache, reuse, release).

- Support for extensions `.computeshader`
- Internal structure fully following `.shader` Syntax `Shader3D Start / GLSL Start`
- Resolve by `ComputeShaderLoader` and `ComputeShaderParser`

This allows Compute Shader to be engineered and managed like a material, Shader, rather than a fragmented string code.

<span id="22-glsl--wgsl-的完整编译链"></span>

### 2.2 GLSL → WGSL complete chain

To reduce learning and migration costs, engine selection **Continue to use GLSL 450 as the writing language** and internal conversion to WebGPU required WGSL:

1. GLSL 450 code spell (Auto insert layout / binting)
2. gloslang commandile is SPIR-V
3. Naga ConvertSPIR-V to WGSL

This process is completely automated and no direct contact is required for the developer. WGSL, do not need to manually maintain binting numbers.

<span id="23-uniformmaps-驱动的资源绑定自动化"></span>

### 2.3 uniformMaps Automation of resource binding driven

All resources of Compute Shader (uniform, texture, storage buffer, etc.) are passed through `uniformMaps` Declarations. Engines will be based on these statements:

- Auto Generate WebGPU bind group layout
- Automatically allocate set / binting indexes
- Automatically process access rights StorageBuffer / StorageTexture

The full resource binding is done by ensuring that **GLSL Declarations, uniformMaps, ShaderData Three are semantic.** is done.



<span id="3-compute-shader-的整体开发流程"></span>

## 3. Corporate development process for Compute Shader

At the macro level, the use of Compute Shader can be understood as a clear pipe line:

**Prepare calculation logic → Declaration resources → Create Shader → Preparation parameter → execution**

<span id="31-编写-glsl-计算代码"></span>

### 3.1 Computation code prepared GLSL

Compute Shader must declare the size of the local working group:

```
layout(local_size_x = 16, local_size_y = 16, local_size_z = 1) in;
```

`local_size` Determines the number of threads within a workgroup, which is an important parameter for performance improvement.

<span id="32-声明-uniformmaps"></span>

### 3.2 Declaration uniformMaps

`uniformMaps` is a **Array**, each element corresponds to a bind group. It defines:

- Which resources are used
- Type of resource (Uniform / Texture / Street)
- Access permissions and formatting for Storage resources

This is the core contract of Compute Shader interacting with the engine.

<span id="33-创建-computeshader"></span>

### 3.3 Create ComputeShader

ComputeShader can be created in two ways:

- **Load Resource Files**: Fit for formal project and maintenance code
- **Code Dynamic Creation**: Fit for running generation, debugging, experimental logic

The two approaches are exactly the same at the bottom.

<span id="34-准备-shaderdata"></span>

### 3.4 Preparation ShaderData

When running Compute Shader, a corresponding `ShaderData` must be prepared for each uniformMap and **Enter in index order**.

uniformMaps[0] ↔ shaderData[0] uniformMaps[1] ↔ shaderData[1]

Inconsistencies in the order could lead to a misallocation, which was one of the most common sources of error.

<span id="35-dispatch-执行"></span>

### 3.5 execution

The executive recommendation for Compute Shader was launched by ComputeCommandBuffer, with the addition of the dispatch command and its implementation in an integrated manner at the appropriate time.

The argument for dispatch is the number of workgroups, not the total number of threads, and therefore the actual parallel sizes need to be calculated in conjunction with local_size.



<span id="4-资源文件结构与解析流程"></span>

## 4. Resource file structure and resolution process

<span id="41-computeshader-加载入口"></span>

### 4.1 ComputeShader Added

`.computeshader` The file is loaded by `ComputeShaderLoader`, and the internal direct call `ComputeShaderParser.parse()` completes the parsing and compile.

From the resource system point of view, Compute Shader is not fundamentally different from ordinary Shader.

<span id="42-shader3d--glsl-结构"></span>

### 4.2 Shader3D / GLSL Structure

Compute Shader uses standard Shader3D structures:

- `type: ComputeShader`
- `uniformMaps`: Statement of resources
- `code` Pointing GLSL code block

Parser will be responsible for:

- The type conversion for uniformMaps is completed with the desired value
- StorageTexture / StorageBuffer Special treatment
- GLSL Code extraction and pre-processing



<span id="5-uniformmaps-规则详解"></span>

## 5. uniformMaps Detailed rules

<span id="51-uniformmaps-是数组而不是对象"></span>

### 5.1 uniformMaps Groups rather than objects

This design corresponds directly to WebGPU It's... **Bind group model**Every one of them. uniformMap It's just a bind group.

At implementation:

- uniformMaps.length Must be equal to ShaderData.legth
- The index order must be strictly consistent.

<span id="52-storagetexture2d-与-storagebuffer-规则"></span>

### 5.2 StorageTexture2D Rules and StorageBuffer

- StorageTexture2D
  - Must be declared `format`
  - Must declare `access` (read / write)
- StorageBuffer
  - Must say `access` (readonly / readwrite)
  - Map as DeviceBuffer or ReadOnlyDeviceBuffer

Although the engine provides default value, it is in the formal project **Visiblely recommended public statements**.

<span id="53-未声明资源的自动补齐机制"></span>

### 5.3 Automatic completion mechanism for non-declared resources

When GLSL Cannot initialise Evolution's mail component. uniformMaps , uniform or SSBO I'll be back in a minute.

The engine will be there. WebGPU Compute GLSL These resources are automatically added to the first phase of pre-treatment uniformMap , and regenerate bind group layouts.

This mechanism is used to improve the efficiency of debugging and testing, but is not recommended as a long-term reliance.



<span id="6-编译流程与底层实现"></span>

## 6. Compile process and bottom realization

<span id="61-computeshader-创建与缓存"></span>

### 6.1 ComputeShader Create and Cache

`ComputeShader.createComputeShader()` Caches will be made with the name key to avoid duplication.

### 6.2 GLSL → SPIR-V → WGSL

Compute Shader compile is forced to use `#version 450` and is enabled to use `std430` as SSBO layout,

Automatically inserts the set/ binting declaration.

These are the key foundations on which Compute can correctly map to WebGPU.



<span id="7-自动绑定机制与-ssbo-约束"></span>

## 7. Automatic binding mechanisms and SSBO constraints

<span id="71-绑定点自动分配原则"></span>

### 7.1 The principle of automatic allocation of bound points

Each uniformMap corresponds to one bind group, within the group binding increment from 0.

Texture will. WebGPU , the binding layout is split into two bitings of Texture and Sampler, and the Storeage resource is used directly.

The developer does not need to maintain a binding number manually, but must ensure that the name is given consistently.

<span id="72-ssbo-必须使用-blockname-匹配"></span>

### 7.2 SSBO Must use BlockName matching

GLSL Medium SSBO Must be used:

```typescript
buffer BlockName {
  ...
} instanceName;
```

The engine uses **BlockName** to match instead of the example name. This means:

- uniformMap Name declared in
- ShaderData The name of the given value
- GLSL Medium BlockName

All three must be in full agreement.



<span id="8-示例"></span>

## 8. Example:

<span id="81-资源文件方式"></span>

### 8.1 Resource documentation

The following example uses.shader file structure, defining the copute shadow resource file


```glsl
Shader3D Start
{
    type: ComputeShader,
    name: "BlurTexture",
    uniformMaps: [
        {
            inputTex: { type: Texture2D },
            outputTex: { type: StorageTexture2D, format: "rgba8", access: "writeonly" },
        }
    ],
    code: "blur_CS",
}
Shader3D End

GLSL Start

#defineGLSL blur_CS
 
buffer s_Params {
    int filterDim;
    uint blockDim;
    uint value;
};

shared vec3 tile[4][128];

layout(local_size_x = 32, local_size_y = 1, local_size_z = 1) in;
void main()
{
    int filterOffset = (filterDim - 1) / 2;
    ivec2 dims = textureSize(inputTex, 0);

    ivec2 workGroup = ivec2(int(gl_WorkGroupID.x), int(gl_WorkGroupID.y));
    ivec2 local = ivec2(int(gl_LocalInvocationID.x), int(gl_LocalInvocationID.y));

    ivec2 baseIndex = workGroup * ivec2(int(blockDim), 4) + ivec2(local.x * 4, local.y * 1) - ivec2(filterOffset, 0);

    // load 4x4 block per thread
    for (int r = 0; r < 4; ++r) {
        for (int c = 0; c < 4; ++c) {
            ivec2 loadIndex = baseIndex + ivec2(c, r);
            if (value != 0u) {
                loadIndex = ivec2(loadIndex.y, loadIndex.x);
            }

            vec2 uv = (vec2(loadIndex) + vec2(0.5, 0.5)) / vec2(dims);
            vec3 col = textureLod(inputTex, uv, 0.0).rgb;
            int idx = 4 * local.x + c;
            tile[r][idx] = col;
        }
    }

    // ensure all loads visible
    barrier();

    // compute and write results
    for (int r = 0; r < 4; ++r) {
        for (int c = 0; c < 4; ++c) {
            ivec2 writeIndex = baseIndex + ivec2(c, r);
            if (value != 0u) {
                writeIndex = ivec2(writeIndex.y, writeIndex.x);
            }

            int center = 4 * local.x + c;
            if (center >= filterOffset && center < 128 - filterOffset && all(lessThan(writeIndex, dims))) {
                vec3 acc = vec3(0.0);
                float invFilter = 1.0 / float(filterDim);
                for (int f = 0; f < filterDim; ++f) {
                    int i = center + f - filterOffset;
                    acc += invFilter * tile[r][i];
                }
                imageStore(outputTex, writeIndex, vec4(acc, 1.0));
            }
        }
    }
}
GLSL End
```

The example shows. SSBO BlockName (s_Params) Actual usage, also shown StorageTexture2D Yes. uniformMap and GLSL is the corresponding relationship.



<span id="82-使用-glsl-代码动态创建-compute-shader"></span>

### 8.2 Create Compute Shader using GLSL code dynamics

**GLSL Sample code:**

```glsl
#include "CullResourceCommon.glsl"

layout(local_size_x = 64, local_size_y = 1, local_size_z = 1) in;

void main()
{
    uint instanceIndex = gl_GlobalInvocationID.x;
    uint batchCount = u_getResultParamsArray[0].x;

    if (instanceIndex >= batchCount) {
        return;
    }

    // WGSL: atomicStore(&indirectArgs[instanceIndex].instanceCount, 0u);
    // GLSL: Use atomicExchange to achieve atomic attribution
    atomicExchange(indirectArgs[instanceIndex].instanceCount, 0u);

    indirectArgs[instanceIndex].instanceoffset = batchPosBuffer[instanceIndex];
}

```

**TypeScript Create and bind example code:**

```typescript
let uniformMap = Laya.LayaGL.renderDeviceFactory.createGlobalUniformMap("ComputeShaderName");
uniformMap.addShaderUniform(Laya.Shader3D.propertyNameToID("u_Image"), "u_Image", Laya.ShaderDataType.StorageTexture2D, {format: "rgba8", access: "writeonly"});

let computeShader = Laya.ComputeShader.createComputeShader(`ComputeShaderName`, ComputeCode, [uniformMap]);
```

**Note the main points:**

- `IndirectArgs` Yes SSBO BlockName
- The names of the three parties in uniformMap, ShaderData, GLSL must be identical
- StorageBuffer Access rights need to be matched GLSL Behaviour Match



<span id="83-shaderdata-与-dispatch-的对应关系说明"></span>

### 8.3 ShaderData Statement of the correspondence with dispacht

When executing Compute Shader, it is recommended to use ComputeCommandBuffer to add a dispatch command and to execute it at a uniform time.

This avoids calling the bottom level directly. ShaderData The order of arrays must correspond to uniformMaps.

Examples are as follows:

```typescript
const cmd = new Laya.ComputeCommandBuffer();
cmd.addDispatchCommand(Laya.computeShader, Laya.shaderDefine, [shaderData0, shaderData1], new Laya.Vector3(x, y, z));
cmd.executeCMDs();
```



<span id="9-常见问题与最佳实践"></span>

## 9. Common problems and best practices

Almost all of the problems of the Compute Shader at the beginning of school are concentrated in **Inconsistent declarations**:

- uniformMaps Inconsistent order with ShaderData
- SSBO BlockName Inconsistent
- StorageTexture Not declared format / access

Recommendations:

- All resources sound obvious, complete
- The name is strictly identical.
- Minimize reliance on automatic completion mechanisms

When Compute Shader is able to run smoothly, it gradually uses these mechanisms to increase the efficiency of development.

