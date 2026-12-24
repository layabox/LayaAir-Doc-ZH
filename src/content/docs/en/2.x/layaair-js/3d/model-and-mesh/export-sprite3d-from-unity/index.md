---
title: "Derivation of models from Unity"
description: "LayaAir 2.x tutorial on Derivation of models from Unity."
slug: "layaair-js/3d/model-and-mesh/export-sprite3d-from-unity"
draft: true
---

##### *version:2.02 beta Update:2019-4-26 Plugin Version: 2.0.2*

Ahead[Unity Plugin](http://localhost/LayaAir2_Auto/%E5%9C%B0%E5%9D%80)There is a simple use of plug-ins to export wizards, which will be explained in detail here.

*Here we use the monkey model as an example*

![](/zh/2.x/layaair-ts/3d-model-and-mesh-export-sprite3d-from-unity-1-f20acd02.png)<br> (Figure 1)

Look at the file structure of the monkey model

![](/zh/2.x/layaair-ts/3d-model-and-mesh-export-sprite3d-from-unity-2-22694e08.png)<br> (Figure 2)

Choice`Preset`And then we click`Export`The monkey model is derived.

![](/zh/2.x/layaair-ts/3d-model-and-mesh-export-sprite3d-from-unity-3-8c5cc5f5.png) < br > (fig. 3)

After export, the file directory is shown as follows:

![](/zh/2.x/layaair-ts/3d-model-and-mesh-export-sprite3d-from-unity-4-fac254e0.png)<br> (Figure 4)

#### *.Lh format data file

`*.lh`Exported 3D display object container Spirte3D type data file, JSON format encoding, layaAir export plug-in selection export in unity3D**Preset**Class generation, less light mapping than *. LS format, the rest are all the same.

#### *. LM format data file

Whether it is derived**Scene file**or**Preset file**Type, which contains series *. LM format files in the exported resource folder, in this project`LayaMonkey`The folder is the folder created by the developer in unity to store the FBX model, as shown in Figure 4. The corresponding folder and. LM resource file are generated when exporting.

`*.lm`The file is the grid data file of the model. Mesh (mesh) can be generated for Mesh Sprite 3D or Skinned Mesh Sprite 3D type display objects. The file contains vertex location, normal, vertex color, vertex UV and other information of the model mesh.

#### *. LAV format data file

`*.lav`The file is a skinned skeleton animation data file. Skinned Mesh Sprite 3D Skin Grid Elf Avatar (skeleton) can be generated.

The file contains skeletal node information.

#### *. Lmat format data file

`*.lmat`The file is the material data file. Material (material) that can be used by the model can be generated. It contains material mapping, material ball color information, fixed-point color information, texture offset information and other material-related information.

> More resource types can be found in the resource overview section.（[Address](/layaair-js/3d/resourceloading/summary-of-resource/))
