---
title: "Reference · Operators"
description: "Detail VFX All of Graph 's 142 Operator Operators: Sample, Noise, Property Read, Internal Volume, Camera, Custom, etc. VFX Specific node by parameters, as well as a breakdown of categories such as generic mathematics, vector, logic, colour, etc."
slug: "vfx-graph/operator"
---

> Operator is a stand-alone pure node with output values linked to Block/ Operator by slot. Total **142**.
> This article **Layer** is written: **VFX Specially.** (sampling/noise/property/ interior/camera, etc.) is detailed by parameters; **Universal Math/ Vector/ Logic** Operator uses classification speed check sheets (headings are functions).

> **Polygon**: `add`/`multiply`/`clamp` belt `supportedTypes`, node to switch data types processed with gear buttons. Two common types set:
> `ALL_NUMERIC = [float, int, uint, vec2, vec3, vec4]`；`FLOAT_VEC = [float, vec2, vec3, vec4]`。

---

<span id="第一部分--vfx-特有-operator逐参数"></span>

## Part I.. VFX Specially Oberator (by parameter)

<span id="1-内置量builtin"></span>

### 1. Builtin

No input, direct output runs in the built-in amount.

| typeId | title | Output | illustrate |
|---|---|---|---|
| `builtinDeltaTime` | Delta Time | dt: float | Current frame length |
| `builtinTotalTime` | Total Time | t: float | Total cumulative time |
| `builtinSystemSeed` | System Seed | Seed: uint | System Random Feeds |
| `builtinLoopIndex` | Get Loop Index | Loop Index: int | Current cycle serial number |
| `builtinLocalToWorld` | Local To World | Matrix: transform | Local World Change |
| `builtinWorldToLocal` | World To Local | Matrix: transform | The world is changing locally |
| `periodicTotalTime` | Periodic Total Time | T: float | totalTime Press `Period` (default 5) cycle loop and map to `Range` (default 0~1) |

#### Spawn State（`spawnState`）
State-of-the-art image (initialize only valid). No input, multiple output:
`NewLoop`(bool) / `LoopState`(int) / `LoopIndex`(int) / `SpawnCount`(float) / `SpawnDeltaTime`(float) / `SpawnTotalTime`(float) / `LoopDuration`(float) / `LoopCount`(int) / `DelayBeforeLoop`(float) / `DelayAfterLoop`(float)。

---

<span id="2-采样sampling"></span>

### 2. Sampling

<span id="21-纹理采样"></span>

#### 2.1 Sample
| typeId | title | Input | Output | Attributes |
|---|---|---|---|---|
| `sampleTexture2D` | Sample Texture2D | UV(vec2), Mip Level(float) | Color(vec4) | Texture(Texture2D) |
| `sampleTexture3D` | Sample Texture3D | UVW(vec3), Mip Level | Color(vec4) | Texture(Texture3D) |
| `sampleTextureCube` | Sample TextureCube | UVW(vec3), Mip Level | Color(vec4) | Texture(TextureCube) |
| `sampleTexture2DArray` | Sample Texture2DArray | UV(vec2), Slice(float), Mip Level | Color(vec4) | Texture(Texture2DArray) |
| `loadTexture2D` | Load Texture2D | X, Y, Mip Level (float) | Color(vec4) | Texture(Texture2D) | Integer coordinates accurate texelFetch, no information |
| `loadTexture3D` | Load Texture3D | X, Y, Z, Mip Level | Color(vec4) | Texture(Texture3D) |
| `loadTexture2DArray` | Load Texture2DArray | X, Y, Slice, Mip Level | Color(vec4) | Texture(Texture2DArray) |
| `loadTextureCube` | Load Texture Cube | Direction(vec3), Mip Level | Color(vec4) | Texture(TextureCube) |
| `textureDimensions2D` | Get Texture2D Dimensions | Mip Level | Dim(vec2) | Texture(Texture2D) |
| `textureDimensions3D` | Get Texture3D Dimensions | Mip Level | Dim(vec3) | Texture(Texture3D) |
| `textureDimensionsCube` | Get TextureCube Dimensions | Mip Level | Dim(vec2) | Texture(TextureCube) |

> `Load*` = integer pixel precision value (`texelFetch`); `Sample*` = sampled with internationality UV.

<span id="22-网格采样sample-mesh"></span>

#### 2.2 Mesh Sample (Sample Mesh)
Reads mesh index (runtime bakes to N ×1 texture). Uniform input `Vertex Index` (int), compliance is `Mesh`.
| typeId | title | Output |
|---|---|---|
| `sampleMeshPosition` | Sample Mesh Position | Position(vec3) |
| `sampleMeshNormal` | Sample Mesh Normal | Normal(vec3) |
| `sampleMeshTangent` | Sample Mesh Tangent | Tangent(vec4) |
| `sampleMeshUV` | Sample Mesh UV | UV(vec2) |
| `sampleMeshColor` | Sample Mesh Color | Color(vec4) |
| `sampleMeshIndex` | Sample Mesh Index | Vertex ID (int) (read vertex by location indexBuffer ID, feed sampleMeshPosition) |
| `meshVertexCount` | Mesh Vertex Count | Count(int) |
| `meshIndexCount` | Mesh Index Count | Count(int) |
| `meshTriangleCount` | Mesh Triangle Count | Count(int)（=indexCount/3） |

<span id="23-蒙皮网格采样skinned-mesh"></span>

#### 2.3 Skinned Mesh
Read the skinned vertex from SkinnedMeshRenderer Registered from the side of the code `vfx.setSkinnedMeshSource(name, renderer)`, see [Code](/vfx-graph/code/#8-绑定-skinnedmesh-源粒子贴骨骼动画角色). Enter `Vertex Index` (int), compliance `Source Name` (default "default").
| typeId | title | Output |
|---|---|---|
| `sampleSkinnedMeshPosition` | Sample Skinned Mesh Position | Position(vec3) |
| `sampleSkinnedMeshNormal` | Sample Skinned Mesh Normal | Normal(vec3) |

<span id="24-sdf--点云--buffer--曲线--渐变"></span>

#### 2.4 SDF / Dot Cloud / Buffer / Curve / Gradient
| typeId | title | Input | Output | Attributes |
|---|---|---|---|---|
| `sampleSDF` | Sample SDF | Position(vec3) | Distance(float) | SDF Texture(Texture3D), Center(vec3), Size(vec3) |
| `samplePointCache` | Sample Point Cache | Index(int) | Value(vec4) | Point Cache (string), Attribute (string, default position) |
| `sampleGraphicsBuffer` | Sample Graphics Buffer | Index(int) | Value(vec4) | Buffer Property(string) |
| `bufferCount` | Buffer Count | — | Count(int) | Buffer Property(string) |
| `sampleCameraBuffer` | Sample Camera Buffer | Screen UV(vec2) | Value(float) | Buffer(Depth/Color) |
| `loadCameraBuffer` | Load Camera Buffer | X, Y, Mip Level(float) | Value(float) | Buffer(Depth/Color) |
| `sampleBezier` | Sample Bezier | A,B,C,D(vec3), T(float) | Position(vec3) | — |
| `sampleGradient` | Sample Gradient | Time(float) | Color(vec4) | Gradient (inline, replaced by Graph Property) |

> `sampleGradient`: The name is filled in `Graph Property` and the graphic Gradient progress is used to leave empty inline gradients (both editor refraction displays).

---

<span id="3-噪声noise"></span>

### 3. Noise

| typeId | title | Input | Output | Attributes |
|---|---|---|---|---|
| `noise` | Noise | Coordinate(vec3), Frequency(5), Octaves(int 3), Roughness(0.5), Lacunarity(2), Amplitude(1) | Noise(float), Derivatives(vec3) | Type: Value/Perlin/Cellular |
| `curlNoise` | Curl Noise | Ibid. (No Amblitude Default 1) | Curl(vec3) | Type: Value/Perlin/Cellular |
| `worleyNoise` | Worley Noise | Coordinate(vec3), Frequency(1), Octaves(3), Roughness(0.5), Lacunarity(2) | Noise(vec4) | — |
| `voroNoise2D` | Voro Noise 2D | Coordinate(vec2), Angle Offset(0.5), Cell Density(1) | Noise(float) | — |

> To cooperate with Turbulence Block ([Block](/vfx-graph/block/#turbulence湍流)) or directly to receive Set Attribute for relocation.

<span id="️-详解--noise-调参"></span>

#### ♪ Noise ♪

- **`Coordinate`**: Sampling coordinates -- pick up `position` let noises follow space, pick up `position + totalTime*方向` let noises "move."
- **`Frequency`**: Space frequency, the larger the stripes, the smaller the pieces.
- **`Octaves` / `Roughness` / `Lacunarity`**: Fragmentation added - the more detail the layer is enriched; Roughness is the weight of the HF layer; Lacuracy is the multiplier of the interlayer frequency (default 2).
- **`Amplitude`**: Range of output.
- **Output `Noise` + `Derivatives`**: `Derivatives` (graduation) can be used for flow along the equivalent line, curl-type non-dispersible motion (`curlNoise` directly to the non-dispersible Vector field, suitable for smoke/flueture non-explosion disturbance).

⚠️ **Driving position or velocity directly with noise can easily amplify the result hundreds of times.** Raw Perlin/Value noise has a small magnitude, but inappropriate intensity or frequency can scatter particles and produce tangled trails. Begin with a very small intensity (e.g. 0.01–0.1), then gradually increase it. If the effect becomes unstable, check the actual noise magnitude (GPU velocity readback) before increasing it further. `curlNoise` is more stable than raw `noise` because it is divergence-free and does not disperse the entire particle system.

---

<span id="4-属性读取attribute"></span>

### 4. Property Reading

| typeId | title | Output | illustrate |
|---|---|---|---|
| `getAttribute` | Get Attribute | Value(any) | Read particle product. `Attribute` = title, `Location` = Current/ Source (Source=upstream value SpawnEvent) |
| `getCustomAttribute` | Get Custom Attribute | Value | Read custom. `Name` + `Type` (float/int/uint/bool/ vec2/3/4/color) |
| `perParticleTotalTime` | Per-Particle Total Time | Age(float) | Equivalent on getAttribute (age) |
| `ageOverLifetime` | Age Over Lifetime | Out(float) | first life of age/life |
| `ratioOverStrip` | Get Ratio Over Strip | T(float) | Position of particles on trip 0~1 (Trail/ Skip Output only valid) |

<span id="可读写的粒子属性getattribute--set-attribute-的-attribute-列表"></span>

#### Readable particle list (getAttribute / Set Attribute list)
`position` (vec3) · `velocity` (vec3) · `direction` (vec3) · `color` (color) · `alpha` (float) · `age` (float) · `lifetime` (float) · `normalizedAge` (read-only).. `size` (float) · `scale` (vec3) · `angle` (vec3) · `angularVelocity` (vec3) · `mass` (float) · `oldPosition` (vec3) · `targetPosition` (vec3) · `pivot` (vec3) · `texIndex` (float) · `axisX/Y/Z` (vec3) · `alive` (bool) · `seed` (read-only).. `particleId` (read-only).. `spawnIndex` (read-only).. `spawnCount` (read-only).. `spawnTime` (read-only).. `stripIndex` · `particleIndexInStrip` (read-only).. `particleCountInStrip` (read-only).. `collisionEventPosition` (vec3)。

<span id="-详解--getattribute读粒子属性"></span>

#### 🔍 Detailed.getAttribute (reading particles)

`getAttribute` is the core of the reading value of **Particle by particle**: it is on every particle **Each takes the particle 's current property value**, so the values of the same graph, which are read differently from the same particles -- this is the source of the "differing behaviour of each particle" -- which is commonly used: to insert the curve into the `age/normalizedAge` as a change in life, to insert the `velocity` into Orient/extension, to connect the `particleId/spawnIndex` into random or sequenced layout points.

- **`Location` = `Current`**: Read the particle **Right now.** property (the latest value changed by the first piece).
- **`Location` = `Source`**: Read the value of **Upper SpawnEvent Attach** (the inheritance value of the parent particle, used for the GPU Event particle to inherit the father's position/colour).
- **Read-only** (`normalizedAge / seed / particleId / spawnIndex / particleIndexInStrip …`) Only get to Set.

⚠️ **What can you read about the execution phase?**: In Initialize `age` or 0, `velocity` has not been altered; reading "Editative values" (e.g. current speed, current position) has to be at the **Update / Output** stage. When it is all primary values, make sure it's wrong.

💡 `ageOverLifetime` (= age/rifetime) and `ratioOverStrip` (the position of particles on drag end 0~1) are the two most commonly used round-drivers, so that direct curves/ gradients can be done as "a gradient with lifetime/a drag end".

---

<span id="5-图级属性property"></span>

### 5. Figure level (Property)

| typeId | title | Output | illustrate |
|---|---|---|---|
| `getProperty` | Get Property | Value(any) | Read Blackboard Exposure profile (`Property` = title). Runable with rewrite `vfx.setPropertyXxx` |

---

<span id="6-相机camera"></span>

### 6. Camera (Camera)

| typeId | title | Input | Output |
|---|---|---|---|
| `getMainCamera` | Get Main Camera | — | Value(camera) |
| `worldToViewport` | World To Viewport | World Position(vec3), View-Proj(transform) | Viewport(vec3) |
| `viewportToWorld` | Viewport To World | Viewport Position(vec3), Inv View-Proj(transform) | World(vec3) |

---

<span id="7-自定义custom"></span>

### 7. Customization

| typeId | title | Input | Output | Attributes |
|---|---|---|---|---|
| `customGlsl` | Custom GLSL | A,B,C,D(vec4) | Out(vec4) | GLSL Code(string, function must contain return, signature fixed `vec4(a,b,c,d)→vec4`) |

---

<span id="第二部分--通用-operator速查表"></span>

## Part II. Universal Oberator (quick check)

> Titles are functional. Multi-stated labels `supportedTypes`（ALL=ALL_NUMERIC，FV=FLOAT_VEC）。

<span id="inline字面量常量26-个"></span>

### Inline (26 literally constants)
Provides constant values of all types, which are linked downstream as input.
`Float / Int / Uint / Bool / Color / Matrix 4x4 / Vector2 / Vector3 / Vector4 / Position / Vector / Direction / Transform / Sphere / Arc Sphere / AABox / Oriented Box / Cone / Arc Cone / Torus / Arc Torus / Circle / Arc Circle / Plane / Line / Camera` (typeId both `inline*`).

### Math/Arithmetic（17）
| title | types | title | types |
|---|---|---|---|
| Add | ALL | Subtract | ALL |
| Multiply | ALL | Divide | ALL |
| Modulo | ALL | Negate | ALL |
| Absolute | ALL | Sign | ALL |
| Power | FV | Reciprocal | FV |
| Square Root | FV | Fractional | FV |
| One Minus | FV | Step | FV |
| Smoothstep | FV | Lerp | FV |
| Inverse Lerp | FV | | |

### Math/Trigonometry（6）
Sine. Cosine. Tangent. Arc Sine. Arc Cosine. Arc Tangent 2 (atan2) — all FV.

### Math/Clamp（8）
Clamp(ALL) · Saturate([0,1]) · Minimum(ALL) · Maximum(ALL) Floor Ceiling Round Discretize (step separation).

### Math/Wave（4）
Sine Wave. Triangle Wave. Sawtooth Wave. Square Wave. FV。

### Math/Exp · Constants · Remap
| typeId | title | Functions |
|---|---|---|
| exp / log | Exp / Log | e-x/ logarithm |
| pi / epsilon | Pi / Epsilon | π / Very small constant |
| remap | Remap | Inter-area remap oldMin/Max → newMin/Max |
| linearRemap | Remap [-1..1]=>[0..1] | x*0.5+0.5 |

### Math/Geometry（26）
Distance · Squared Distance · Length · Squared Length · Dot Product · Cross Product · Normalize · Reflect · Refract · Rotate 2D · Rotate 3D · Look At · Distance To Line/Plane/Sphere/AABox/OrientedBox/Torus/Cone/Cylinder (point to shape) SDF） · AABox/OrientedBox/Sphere/Cone/Torus Volume · Circle Area。

### Math/Vector（22）
Append Series (float → vec2/3/4, vec2+float → vec3 et al.). Swizzle (reordered in weight). Compont Mask (Vec3/Vec4) Transform Position/Direction/Vector/Vector4/Matrix. Constract/Transpose/Inverse/Inverse TRS] Matrix Change Space (Local ↔ World). Sequential Line/Circle/3D (distributed in index, etc.).

### Math/Coordinates（6）
Polar coordinates / Ball coordinates / column coordinates ↔ Direct angle coordinates Interrogate (Polar/Spritical/Cylindrical ↔ Rectangular).

### Logic（9）
| typeId | title | Functions |
|---|---|---|
| compare | Compare | Comparison Equal/Less/Greater → |
| branch | Branch | predicate ? a : b（FV） |
| logicAnd/Or/Not/Nand/Nor | And/Or/Not/Nand/Nor | Logical Operations |
| switchOp | Switch | Press index to select input (road 2~8) |
| weightedSelector | Weighted Selector | Select values by weight (2~8) |

### Bitwise（6）
And · Or · Xor · Complement · Left Shift · Right Shift。

### Color（7）
| typeId | title | Functions |
|---|---|---|
| rgbToHsv / hsvToRgb | RGB↔HSV | Color Space Intersect |
| gammaToLinear / linearToGamma | Gamma↔Linear | sRGB ↔ linear |
| colorLuma | Luma | Brightness |
| colorize | Colorize | Gradient sampling (semantics equivalent to sampleGradient) |

### Random（3）
| typeId | title | Functions |
|---|---|---|
| randomNumber | Random Number | Min~max Random (seed: PerParticle / PerComponent / PerParticleStrip) (FV) |
| probabilitySampling | Probability Sampling | Random index by vec4 weight |

<span id="-详解--random-number-的-seed-模式"></span>

#### Seed mode for detailed explanation of Random Numer

Random value in output `[min, max]` interval, key to **Seed mode determines random particle size**:

- **`PerParticle`**: One random number per particle (vec shares one fraction each) → equals, maintains ratio (uniform big/light change).
- **`PerComponent`**: Each particle, each fraction, is separate randomly → direction/colour is more disarray.
- **`PerParticleStrip`**: **All particles on the same trip have a random number.** → used to "a fixed random/random arc at each end of the drag, not every node inside of the drag end."

**The random "fixion" depends on the stage.**: Take one time in Initialize – the particle is fixed for life; take every frame in Update – re-roll (twitching). To "a stable random value for each particle" must be found in Initialize.

**Random distribution collapses into an arc/flank, or repeats the same values over time**: Mostly the recovery of the “silent-based seed” + slots is the result of recovery (short-life relay particles are particularly visible). Healthy randoms should be integrated into single-line id/ time salt, avoiding frame-by-frame values after slot recovery.

### Utility（2）
| typeId | title | Functions |
|---|---|---|
| curve | Curve | Curve Constant |
| sampleCurve | Sample Curve | Sample Curve (curve + t → float) |

---

<span id="下一步"></span>

## Next

➡️ [Example Validation Index](/vfx-graph/examples/): feature → existing example → expected result, for systematic verification.
