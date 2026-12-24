---
title: "Model import settings"
description: "LayaAir3-IDE supports the import of model formats with the following suffixes: obj, fbx, gltf, glb."
slug: "ide/assets/model"
---

> Author: Charlie & Monxing

<span id="一模型的导入与设置"></span>

<span id="i-model-import-and-setup"></span>


## 1. Model import and setting

<span id="11-支持导入的模型格式"></span>

### 1.1 Supported Model Formats for Import

LayaAir3- Ide support.**obj、fbx、gltf、glb**These suffix model formats are imported.

> LayairIDE also supports the import of `“LayaAir-Unity资源导出插件”导出的模型与网格` (.lh and.lm suffix). This article refers mainly to external model files and applies to this document if there is a need for ml mesh configuration.

<span id="12-导入后模型的基础使用"></span>

### 1.2 Basic Use of Imported Models

Drag the models with these suffixes into the assets directory of the project resources, and they will be automatically converted and imported, and then they can be added to the scene.

The operation is as shown in the animation 1-1:

![1-1](/zh/3.0/ide/assets-model-1-1.webp)

(Animation 1-1)

<span id="13-对导入模型的属性修改"></span>

### 1.3 Modifying Properties of Imported Models 

Once a model is selected, it can `Inspector` Modifying the settings for model imports,**After each modification**Click `Apply`，**Imports will be re-imported according to the modified version of the profile**。

The operation is shown in Figure 1-2:

![1-2](/zh/3.3/ide/assets-model-1-2.png)  

(Figures 1-2)

<span id="14-提取模型内部资源"></span>

### 1.4 Extracting Internal Model Resources

As mentioned earlier, every modification to model settings leads to a re-import. If developers frequently modify models via custom IDE plugins, it might continuously trigger the model import processing tool, affecting the IDE experience.

Furthermore, beyond the basic settings on the properties panel, it's impossible to modify internal model data like animations or materials directly.

So we suggest using the functions of context menu `Unpack` to extract the model, as shown in figure 1-3.

![](/zh/3.3/ide/assets-model-1-3.png) 

(Figures 1-3)

Extracting a model's internal resources allows developers to freely modify the model's internal data without re-importing every time they save. Also, during the extraction process, some format errors in animation files will be automatically corrected.

<span id="二模型的场景scene导入设置说明"></span>

<span id="ii-model-scene-import-settings-description"></span>

<span id="iii-model-mesh-import-settings-description"></span>

<span id="iv-model-rig-import-settings-description"></span>


## 2. Model scene (Scene) import settings instructions

A model may contain a lot of information, such as scene-related information such as cameras and light sources, as well as meshes, animations, materials, bones, etc. We classify this information, starting with the scene-related settings.

<span id="21-模型单位转换convert-units"></span>

### 2.1 Model Unit Conversion

The default unit after the model is imported is **Mee.**, which can be changed to **centimetres** units or restored to **Mee.** units.

During unit conversion, to avoid sudden scaling up or down of the model, the default process is to maintain the visual size but perform a scaling adjustment.

For example, **For unit read centimetre**, there is a default association option **Checked** `模型尺寸不变` (normalizeMesh), as shown in figure 2-1. The ticking function is to maintain the visual size of the current model and simply to change the unit of the model.

![](/zh/3.3/ide/assets-model-2-1.png) 

(Figure 2-1)

**If you're gonna check it out,**, is magnified 100 times (e.g. 100 cm to 100 m). For example, the effect is shown in figure 2-2:

![2-2](/zh/3.3/ide/assets-model-2-2.png)

(Figures 2-2)

If converting from centimeters to meters, this option is not available, and the conversion process is handled automatically. Scaled-up sizes will be restored, and unscaled sizes will remain unchanged.

<span id="22-模型缩放scale-factor"></span>

### 2.2 Model Scale Factor

Model scaling is primarily used to pre-process model size according to the target scene scale. It adjusts the overall scale of different models to meet design requirements.

For example, the function of the previous subsection `模型尺寸不变` is essentially based on model scale.

<span id="23-导入模型内置数据可见性摄像机光源"></span>

<span id="23-import-model-built-in-data-visibility-camera-light"></span>


### 2.3 Import model built-in data (visibility, camera, light source)

If the art has visibility, camera, and light attribute settings when making the model, LayaAir3-IDE will not import them by default. It is recommended to add and set them in the scene of LayaAir-IDE.

When the developmenter has these built-in data needs using the model, you can also check these options, as shown in figure 2-3. Re-import through clicking **Apply**.

![2-3](/zh/3.3/ide/assets-model-2-3.png) 

(Figures 2-3)

<span id="24-添加细节层次add-lod-group"></span>

<span id="24-add-lod-group"></span>


### 2.4 Add level of detail add Lod Group

When Lod data exists in the model, checking this option will export the Lod data and automatically create a Lod Group component to set the Lod data when using the model. The effect after adding is shown in the animation 2-4.

![2-4](/zh/3.0/ide/assets-model-2-4.gif)

(Animation 2-4)

<span id="三模型的网格mesh导入设置说明"></span>

## 3. Instructions for importing the model’s mesh (Mesh)

<span id="31-比较容易理解的属性说明"></span>

<span id="31-easily-understood-property-descriptions"></span>


### 3.1 Easier-to-understand attribute descriptions

There are some attribute settings that are easier to understand, as shown in Figure 3-1.

![3-1](/zh/3.0/ide/assets-model-3-1.png) 

(Figure 3-1)

We provide an overview via tables.

| Chinese property   | English property name           | Property Note                                                     |
| ------------ | -------------------- | ------------------------------------------------------------ |
| Dynamic reading and writing     | read Write           | When dynamic reading and writing is ticked, the dynamic access to or modification of model data is allowed at the time the model is running (e.g., when the face is squeezed, the top mesh information that needs to be changed is the change model data). <br /> It needs to be noted that the use of `Read/Write Enabled` will increase the use of memory. <br /> So if the model does not need to be modified when it is running, do not open this option to save memory. |
| Mesh compression     | mesh Compress        | Tick to reduce the size of the mesh file by compressing the mesh data.<br />It's important to note that the compressed mesh will have a temporary IDE catalogue, and the original model will not change.<br />The changes in size decrease can be seen only after public. |
| Standardized weights   | standardized weights | By adjusting the weights to 1, <br />, it is recommended that the option be retained to address the problem of possible distortions in the model beyond a certain range. <br /> If it ensures that the model does not have problems in its application, it may be removed, and the original data of the model will be maintained and the original effects obtained by the model will be obtained after it is cancelled. |
| Import deformation target | import Morph Target  | Imports the variable target morph target (also called the mixed shape Blend Shape) data from the model. |

<span id="32-索引数据格式index-format"></span>

<span id="32-index-data-format"></span>


### 3.2 Index data format index Format

Index data is used to determine the position of vertices in the vertex buffer, thereby building the shape of the geometry. This property is used to control the precision and range of these index data, thereby affecting the performance and quality of rendering.

As shown in figure 3-2, the property has**Auto, UInt16, UInt32**Here's the three options.

![3-2](/zh/3.0/ide/assets-model-3-2.png) 

(Figures 3-2)

**Auto**: Automatically is the default option, under which LayaAir automatically determines which data format to use based on the number of top points, while the default prioritizes UInt16 and automatically cuts to UInt32 data formats when the number of top points exceeds 65535.

**UInt16**: This means that index data are expressed using 16 unsigned integer numbers (0~65535). The 16-digit index saves memory and, in most cases, is sufficient to express the top index. However, when the top number of the model exceeds 65535, it is necessary to divide multiple meshs to render the text into multiple pieces, which may increase the number of draw calls.

**UInt32**: This means that indexed data are expressed in 32 unsigned integer places (0~4294967295). Use of 32 places to support larger models and avoid splits into pieces of mesh, but it takes more memory.

<span id="33-处理法线与切线"></span>

<span id="33-handling-normals-and-tangents"></span>


### 3.3 Processing normals and tangents

In terms of capacity to deal with the effects of the line of law, there are three main relevant components, namely **Line**, **Normal mode** and **Cut**, as shown in figure 3-3:

![3-3](/zh/3.0/ide/assets-model-3-3.png) 

(Figures 3-3)

<span id="331-法线normal"></span>

<span id="331-normals-normal"></span>


#### 3.3.1 French line `normal`

**Line** Property has three options: **Import**`import`, **Calculate**`calculate`, **None** `none`. As shown in figure 3-4.

![3-4](/zh/3.0/ide/assets-model-3-4.png) 

(Figures 3-4)

**Import**, which means using predefined lines of data in model files. This means that if the files of the models contain lines of information, LayaAir will use them directly for rendering. If the models do not have or are incorrect, they may get incorrect lighting effects.

**Calculate**, which indicates that the model ' s line data are recalculated when importing the model. This may be useful in some cases, for example when the model ' s line data are incomplete or inaccurate. Recalculating the line may consume some of the computational resources, but it ensures that the model ' s lighting is correct.

Relationships need to be set for import and calculation**Normal mode** , and choose**None**You will completely ignore the legal data of the model, and the vertex will not enter.`法线计算模式` This program.**None**This option may be used for specific rendering needs, or to manually edit a line in LayaAir or use a script computational line. Otherwise, it means that there will be no French data available for rendering, which may lead to incorrect lighting visual effects.

<span id="332--法线计算模式normal-calculate-mode"></span>

<span id="332-normal-calculate-mode-normal-calculate-mode"></span>


#### 3.3.2 Normal mode of calculation `normal Calculate Mode`

**Normal mode** There are two options for **Non-weighted** unweight and **Area weight** areaWeight. As shown in figure 3-5.

![3-5](/zh/3.0/ide/assets-model-3-5.png) 

(Figures 3-5)

**Non-weighted**, which means that the line at each top is calculated as a simple average of the adjacent top. This means that the line at each top is influenced only by its adjacent top, regardless of the size or angle of the face. This approach can be applied to smooth surfaces, but there may be a problem of non-continuishable lines at the edge of the angle or separation.

**Area weight** A weighted average is applied to the line of the adjacent top, depending on the size of the face. This allows a smoother transition of the line on the face of the angle and reduces its discontinuity.

<span id="333-切线tangents"></span>

<span id="333-tangents-tangents"></span>


#### 3.3.3 Cuts `tangents`

Cutting data is a key part of advanced effects, such as normal map and arcial map. Noral map simulates the height details by storing the information of the line on the surface of the model. Cutting data helps to calculate the pixel line, so the object displays the dazzling details in visual terms.**Cut**and**Normal mode** Like, only the line exists (set instead of)**None**It's only time to show up on the Inspector.

The tangent is used to define the tangent of each vertor on the surface of the model. The lines are **None** `none`, **Calculate** `calculate`, **Import** `import`.

![3-6](/zh/3.0/ide/assets-model-3-6.png) 

(Figures 3-6)

**None**, which means that no cut data will be available during the rendering process, which may affect the correctness of effects such as noral map. If there is no problem, selecting this option saves the memory that the vertex occupies.

**Calculate**, which indicates recalculating the cut when importing the model. This may be useful when using effects such as normal map and the line map, because the vercator needs to be used with the line and the texture coordinates. Recalculating the cut may consume some of the computational resources, but it ensures the correctness of the rendering effect.

**Import** The predefined cut data in the model file is used. This means that if the cell information is included in the model file, LayaAir will use these cut data directly for rendering. If the model does not have cut data or cut data is incorrect, you may get an incorrect filamental map.

### 3.4 UV1

When the model is imported, the UV1 that comes with the model can be imported by default. As shown in Figure 3-7,

![3-7](/zh/3.0/ide/assets-model-3-7.png) 

(Figures 3-7)

Check`标准化UV1（Normal UV1）`, and after ticking, the model has only lightmap baking standards for its own UV1 at the time of import, otherwise the imported UV1 by default will not start the lightmap baking process. If the UV1 is not used for lightmap baking, the option may not be ticked.

Sometimes the model has only one default UV, and if you want to generate another UV1 to support lightmap, you can choose the `generate` option, as shown in figures 3-8.

![3-8](/zh/3.0/ide/assets-model-3-8.png) 

(Figures 3-8)

The following is the configuration of its subkeys:

<span id="341-最大图表区域大小max-chart-area"></span>

<span id="341-maximum-chart-area-max-chart-area"></span>


#### 3.4.1 Maximum chart area size max Chart Area

The maximum chart area size is a parameter in the lightmap generation process that controls the maximum chart area. A graph is the basic unit used in algorithms to organize patches. This parameter limits the total area of ​​patches contained in a single chart to control the size of the chart.

This parameter functions during the chart generation process to control the process of generating and consolidating the chart. The algorithm checks whether the size of each chart exceeds the value `maxChartArea` and limits the production or consolidation of the chart if it exceeds. If the maximum chart area is set to 0 (default value), the chart can be of any size if there is no area limit.

Smaller values ​​result in more graphs, each containing fewer patches. Larger values ​​may produce fewer large charts.

<span id="342-边界最大长度max-boundary-length"></span>

#### 3.4.2 Maximum boundary length max Boundary Length

During the lightmap generation process, the maximum boundary length is used to constrain the merging and generation of charts.

In the algorithm, it will be judged whether the boundary length after generating or merging two charts exceeds the preset maximum boundary length limit. If it exceeds, it will be restricted and the merge will not be performed or the generation will be aborted to control the boundaries of the generated chart. Compactness.

By default, the value of the maximum border length is 0, which means that there is no limit on the maximum border length of the chart.

<span id="343-法线偏差权重normal-deviation-weight"></span>

#### 3.4.3 normal deviation weight normal deviation weight

The normal deviation weight is an important parameter used to control the cost calculation in the patch charting process during the light map generation process.

During the graphing process of patches, the algorithm will traverse each face in the current graph area and determine which faces can be added as candidate faces to the graph generation. The basis for calculation is called cost.

The angular deviation between the surface normal and the best-fitting normal of the chart (the average normal vector of the entire chart) is one of the factors that affects the cost. When it exceeds a certain angle range (about 45 degrees), it is considered to be larger. Cost, is directly excluded from the generation queue. If the angle is not exceeded, the cost will be multiplied by the normal deviation weight value and used as a basis for further calculations. Therefore, the normal deviation weight is one of the important parameters that affects the normal angle deviation cost and chart generation.

When the normal deviation weight value is larger, the normal deviation has a greater impact on chart generation. A larger value makes the graph generation algorithm more inclined to select patches with more consistent normals to be assigned to the same graph, so that the generated graph is smoother in the normal direction. However, too high a value may result in chart generation that is too conservative and fails to take full advantage of favorable polygon structures.

On the contrary, the smaller the normal deviation weight value, the graph generation algorithm will tolerate a certain degree of normal deviation during the patch graphing process. This means that the algorithm may assign patches with widely different normals into the same graph, even though their normal directions are not exactly the same. Might be suitable for some scenarios that require more variation.

<span id="344-最大迭代次数max-iteration"></span>

<span id="344-maximum-iterations-max-iteration"></span>


#### 3.4.4 Maximum number of iterations max Iteration

Maximum iterations is a parameter that controls the number of iterations during chart generation and optimization. Iteration is an important step in the chart generation algorithm, which continuously optimizes the generated charts through multiple iterations to achieve better results.

More iterations mean the algorithm will have more opportunities to adjust and optimize the chart, potentially producing a better chart layout. However, too many iterations may increase the computational cost and time overhead of the algorithm.

A lower number of iterations may be more time efficient, but the resulting graph may not be as optimized as with more iterations.

Developers can set here to control the number of iterations of chart generation and optimization to balance computational efficiency and the quality of generated results.

<span id="345-每单位纹素数-texels-per-unit"></span>

#### 3.4.5 texels Per Unit

The Texels Per Unit parameter defines the number of texels contained in each unit of space (for example, a 1x1 unit rectangle). This parameter is used during lightmap generation to control the texture density of the chart.

Specifically, it affects the size distribution of the chart in the texture atlas. In the lightmap generation algorithm, the value of each unit of texture is taken into account when determining the location and size of the chart in the texture atlas. The **If the value is greater than 0,** algorithm distributes the texture area of the chart according to the given value so that it has a higher resolution in the texture. **If the value is 0** The algorithm estimates a suitable value based on the table size and resolution given in the chart so that the chart is properly expressed on the texture.

In effect, this parameter affects the map quality of the chart in the final texture atlas. Higher values lead to higher resolution of the chart in the texture, making the details clearer, but also increase the final texture atlas. Lower values reduce the resolution of the chart on the texture, but reduce the size of the texture atlas. Therefore, adjustments to the ` 每单位纹素数 ` parameter can be weighed between the quality of the chart and the texture atlas.

<span id="346-边距padding"></span>

<span id="346-padding"></span>


#### 3.4.6 Margin padding

Margin is the extra pixel space added around the chart. These extra pixels are used to extend the boundaries of the chart to ensure there is enough space between them and no overlap occurs.

Expanding margins provides better texture sampling boundaries, reduces color mixing between charts, and improves edge rendering.

When used, the margin values ​​can be adjusted as needed to trade off rendering quality and atlas size. Reasonable values ​​will generally provide better rendering, but increasing the margins too much may cause the atlas to become too large, taking up more memory.



<span id="四模型的骨骼绑定rig导入设置说明"></span>

## 4. Instructions for importing the model’s bone binding (Rig)

The skeletal binding options at the time the model is imported can be set up in **Skin weight**, defaulting to a standard mode, as shown in figure 4-1.

![4-1](/zh/3.3/ide/assets-model-4-1.png)  

(Figure 4-1)

When we choose custom mode, there are `每顶点最大骨骼数` and `骨骼影响最小权重` set sub-options, as shown in figure 4-2.

![](/zh/3.3/ide/assets-model-4-2.png) 

(Figures 4-2)

<span id="41-每顶点最大骨骼数-max-bones--vertex"></span>

<span id="41-max-bones--vertex"></span>


### 4.1 Maximum number of bones per vertex Max Bones/Vertex

By definition, the maximum number of bones that can be tied to each of the vertexes is set here, that is, the maximum number of bones that can be affected by each vertex, and the excess bones are removed.

This parameter is directly related to the complexity and performance of role models.**Maximum number of bones per vertex**High values mean that each peak can be influenced by more bones, making more sophisticated and fine animations. But it also increases the burden of computing games, which can lead to a decline in performance. We need to weigh them against reality and demand.

<span id="42-骨骼影响最小权重-min-bone-weight"></span>

<span id="42-min-bone-weight"></span>


### 4.2 Minimum weight of bone impact Min Bone Weight

The minimum weight of the bone effect is used to set the minimum weight threshold for the effect of the individual bone on the top.

Use to set a minimum weight value. When a model is imported with a skelletal animation, the effect is ignored if a peak is influenced by a bone that weighs less than that threshold. This parameter is usually used to remove the bone effects that are virtually non-deformed to optimize performance and clean the data.

<span id="五模型的动画animator导入设置说明"></span>

<span id="v-model-animation-animator-import-settings-description"></span>

<span id="vi-model-material-materials-import-settings-description"></span>


## 5. Model animation (Animator) import settings instructions

Ticking `动画数据压缩`, as shown in figure 5-1. The size of animated data can be compressed according to configuration.

![5-1](/zh/3.0/ide/assets-model-5-1.png) 

(Figure 5-1)

The minimum ignore value means that if the value exceeds the set value, the keyframe will be ignored by the algorithm, thereby achieving the purpose of reducing animation data.

There are three ignored dimensions, namely displacement, scaling and rotation.

Ignored input values ​​are in degrees.

<span id="六模型的材质materials导入设置说明"></span>

## 6. Instructions for importing model materials (Materials)

<span id="61-提取材质-materials"></span>

### 6.1 Extract Materials

As mentioned earlier, materials inside a model cannot be modified directly. We advised extracting the model's internal resources. If you don't frequently change model data, you can choose not to extract the model itself, but only extract its materials, and then link the materials you want to modify using the material remapping table.

When you click on the button `Extract Materials`, the window **Destination folder selection for the maternal output** will pop out, as shown in figure 6-1.

![6-1](/zh/3.3/ide/assets-model-6-1.png) 

(Figure 6-1)

<span id="62-材质映射表-remapped-materials"></span>

### 6.2 Remapped Materials

After extraction, the extracted materials will automatically be linked to the material remapping table, as shown in Figure 6-2. Of course, developers can also manually change the material mapping relationships.

![](/zh/3.3/ide/assets-model-6-2.png)  

(figures 6-2)

<span id="63-重映射服务-on-demand-remap"></span>

### 6.3 On Demand Remap

The map is also mapd by searching for matches. There are two parameters for this type of map: **Name Matching Methodnaming** and **Find Method**.

<span id="631-名称匹配规则-naming"></span>

<span id="631-naming-match-mode-naming"></span>


#### 6.3.1 Name Matching Rulesnaming

There are two types of name matching rules, one for **Name of the** or the other for **Model name +Material name**, as shown in figure 6-3.

![](/zh/3.3/ide/assets-model-6-3.png) 

(Figures 6-3)

| Matching Rules            | Role                                                         |
| ------------------- | ------------------------------------------------------------ |
| Name of the            | The name of the material consists only of **Filename for the matrinal** e.g. body.lmat            |
| Model name +Material name | The constituent rules for the name of the matrinal are: the name of the model file - the name of the material file,<br />Like "character" + "-" + "body.lmat" → "character-body.lmat" |

<span id="632-限定查找目录-search"></span>

<span id="632-constrain-search-directory-search"></span>


#### 6.3.2 Restricted search directory

Once the Naming Match Mode is set, the IDE will use the naming result as the search key for materials and look in the specified directory.

**Limit Search Directory** This is a list of the directories to be found in two ways, as shown in figure 6-4:

![](/zh/3.3/ide/assets-model-6-4.png) 

(Figures 6-4)

The two options in the figure are easier to understand, either under the current table of contents of the tables or under the current and higher table of contents of the tables.

If a material matching the naming rule is found, the material mapping will be performed automatically.