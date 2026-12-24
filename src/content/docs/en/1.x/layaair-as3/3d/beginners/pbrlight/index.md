---
title: "Introduction"
description: "LayaAir 1.x documentation for Introduction."
slug: "layaair-as3/3d/beginners/pbrlight"
draft: true
---

PBR is based on physical light. The basic idea is that all light calculations are carried out in complete compliance with a uniform, physical approach, which is to use a shadow to complete all the requirements of the fine arts. It is essential to have the material created without the natural integration of the environment by changing the material and modifying the parameters in any environment. The material parameters modified for fine arts are of physical significance, including the color of the material itself, the roughness, the metalness.
So what PBR needs is:  
1. Environmental information. It's used to provide light information for pbr material. Here's a hdr.[Panorama](/layaair-as3/3d/beginners/pbrlight/panorama/)To describe.
2. Material. The material is recommended in SubstancePainter and is exported to the UE4 format.
## #PBR restrictions achieved by Laya3D
This is currently only a test version, so the following limitations apply:
1. Dynamic light sources are not supported at this time.
2. Self-reflection has not yet materialized (this is easier, but a new channel is needed)
3. Now, there's only one environment to shine. There's more to be done.
4. Due to pre-processing speed and WebGL functional limitations, the current environmental peg size must be 512 x 256

## Tool dependency
requires pbrtools. Installing method:
```bash
npm install -g pbrtools
```
As a result of pre-edited module c, only the Windows version is now supported and cannot run in the electron environment. Other versions are available if required.

## How to make and use PBR materials
1. Production of environmental stickers.
This can be obtained by downloading a free panorama; making a panorama by its own camera and software; and rendering a panorama in 3dsmax, unit. The format is best hdr, so that it keeps a wider picture of light.
2. Process environment patches to generate a range of roughness reflective and diffuse data.  
    Note that the environmental peg size must be 512 x 256 in png, tga, or hdr, which must be a panorama and cannot use cubemap.  
    By command pbrtools to handle the environment patches:
```bash
    pbrtools handleenvmap img
```    
img is to process a panorama picture. This command generates a pre-processed picture under the directory where the img is, an env.mipmaps, an env.png for skyball pegs, and a jsong file, which is described below:
```json
{
    "skytex":"env.png",
    "prefiltedEnv":"env.mipmaps",
    "IrradianceMat":[
        0.28129690885543823,0,0,0,-0.3282267153263092,-0.1073296070098877,0,0,-0.29809144139289856,0.13647188246250153,-0.17396731674671173,0,-0.5436494946479797,0.18786616623401642,0.2717423141002655,0.5554966926574707,0.2510770261287689,0,0,0,-0.295642226934433,-0.08785344660282135,0,0,-0.2755483090877533,0.12092982232570648,-0.16322359442710876,0,-0.5187899470329285,0.1655164659023285,0.3213203251361847,0.5639563798904419,0.17064285278320312,0,0,0,-0.22071118652820587,-0.04934860020875931,0,0,-0.21280556917190552,0.08689119666814804,-0.12129425257444382,0,-0.40946751832962036,0.11174142360687256,0.36054936051368713,0.5101194381713867
    ],
    "sunpos":[0,0,0],
    "ev":0.0
}
```
*skytex* It's for the skyball.  
*prefilterdEnv* It's a pre-processed reflection of varying roughness.  
*IrradianceMat*  is the diffuse parameter used to achieve the diffuse light of the panorama.  
*ev* It is exposure, 3 to 3, the camera-like v parameter: 0 constant, 1 half and 1 double.  

Use examples:  
(PBR environmental information is currently only available using SkyDome class.  
```javascript
    var skyDome:SkyDome = new SkyDome();
    camera.sky = skyDome;
    skyDome.loadEnvInfo('res/env/def/envinfo.json');   //加载envinfo文件指定的环境光照信息。
```

3. Modeling.
4. Production of pbr material.  
Create and modify materials in Substance Painter and export them to UE4 formats.  
![](/zh/2.x/layaair-as3/3d-beginners-pbrlight-expsptex-cf81f114.png)  
This will lead to three pictures:  
![](/zh/2.x/layaair-as3/3d-beginners-pbrlight-uetex-23be9638.png)  
The three images are:  
*BaseColor*  Basic colours, which do not contain light, shadows, etc., only represent the original color of the material.  
*Normal*  French-line tabs  
*OcclusionRoughnessMetallic*  Cover information (red channel), roughness information (green channel) metal level information (Blue channel)  

5. Create PBRMaterial
For example, create a pbr material:
```javascript
    mtl = new PBRMaterial();
    mtl.diffuseTexture = Texture2D.load('copper.png');
    mtl.normalTexture = Texture2D.load('normal.png');
    //mtl.pbrInfoTexture=Texture2D.load('orm.png'); this is available.
    mtl.roughness = 0.5;
    mtl.metaless =  1.0;
```
*diffuseTexture*: Diffuse tabs of material. His alpha channel is transparent or metal.  
*normalTexture*: A material-based French line sticker. His alpha channel means roughness.  
*pbrInfoTexture*: Material PBR information, if you have this pixmap, gives priority to the metal size and roughness information in this pixmap. R indicates AO information; G means roughness, the rougher; B means metal, the bigger the metal. You can use the UE peg directly.  
*roughness*: roughness. This is optional. If you set this, you ignore the roughness information set in the tab, which means that the whole material is the same roughness, usually only for presentation or program control.  
*metaless*: Metals. This is optional. If you set this, you ignore the metal degree information set in the tab, which means that the entire material is identical in metal, usually only for presentation or program control of metal.  

6. Use of PBR material on model resources  
There are two methods, one in lh, and the other by creating PBRMaterid and then assigning value to MeshRender.  
For example, by lh:  
```json
        ...
        "meshPath":"dude-him.lm",
        "materials":[
            {
                "type":"Laya.PBRMaterial",
                "path":"Materials/head.lmat"
            },
            {
                "type":"Laya.PBRMaterial",
                "path":"Materials/jacket.lmat"
            },
            {
                "type":"Laya.PBRMaterial",
                "path":"Materials/pants.lmat"
            },
            {
                "type":"Laya.PBRMaterial",
                "path":"Materials/upBodyC.lmat"
            }
        ]
        ...
```
The contents of every lmat.
```json
{
    "version":"LAYAMATERIAL:01",
    "type": "PBRMaterial",
    "props": {
        "name": "head",
        "renderMode": 1,
        "has_tangent":true,
        "textures":[
            {"name":"diffuseTexture","path":"../headC.png"},
            {"name":"normalTexture","path":"../headN.png"}
        ]
    }
}
```

Assigned by the procedure
```javascript
    //Artificial Setup Material
    var mtl:PBRMaterial = new PBRMaterial();
    mtl.diffuseTexture = Texture2D.load('../../../../res/threeDimen/pbr/basecolor.png');
    mtl.normalTexture = Texture2D.load('../../../../res/threeDimen/pbr/normal.png');
    mtl.pbrInfoTexture = Texture2D.load('../../../../res/threeDimen/pbr/orm.png');
    var sphere:MeshSprite3D = scene.addChild( new MeshSprite3D(new SphereMesh(0.1, 32, 32))) as MeshSprite3D;
    sphere.meshRender.sharedMaterial = mtl;

```

The examples above include the use of two and three. For efficiency reasons, if there is no need to hide information, these three maps can be combined into two, that is, the two remaining channels of the third map can be placed in the alpha channel of the first two.
This can be handled through the pbrtools command:
```bash
pbrtools handle_ue4_texture expPath
```
This order combines all exported images under the expPath directory, changes three to two, and exports them to the playaout directory under the expPath.
In any event, it will be necessary to post three maps in the future, if there is a need to support spontaneous light.

## Other issues
1. pbrlut.js  
This is a pre-counted search table for BRDF, which has been placed in a separate js file because the engine does not allow binary data to be published. This script needs to be loaded before the project script, for example
```html
<script src='pbrlut.js' ></script>
<script src='myGame.js' ></script>
```

5. tampent message
Now, the lm only contains information on the line, which can be added by modifying the parameter, but sometimes only complete information on the line can correctly show the results of the line stickers, and the method of calculating binormal can wait for the subsequent export plugins or use pbrtools.
