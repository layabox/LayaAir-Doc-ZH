---
title: "Shader precompilation"
description: "LayaAir 2.x tutorial on Shader precompilation."
slug: "layaair-ts/3d/shader3d/shader-compile"
---

##### *version :2.7.0beta   Update:2020-6-10*

When Shader is used, the engine prepares Shader. So, when Shader is more complex, it may lead to the display of Caden. To avoid the Caden problem, we have to pre-record Shader.

> New version pre-compiling Shader optimization

In version 2.4.0, we provided two new interfaces to facilitate the pre-programming by developers:

**ShaderVariant** Description of colorer variant properties

1. Shader 3D of the current ShaderVariant colorer variant

```typescript
public get shader(): Shader3D;
```

2. Subcolorer Index

```typescript
public get subShaderIndex(): number;
```

3. Channel index

```typescript
public get passIndex(): number;
```

4. Macro Definition Pool

```typescript
public get defineNames(): Readonly<string[]>
```

5. To determine whether two coloring agent variants are equal

```typescript
equal(other: ShaderVariant): boolean;
```

The colorer variants record all the relevant information about a colorer variant, which can provide complete information about creating a colorer program. Consider the differences in a colorer program, typically in the top colourer and the membrane colorer that passes to Pass in the colorer, and the specific macro used to compile the colorer program (even if different colorers are generated using the same top colourer and pyrotechnic source code, using different macros to match each other).



**ShaderVariantCollection** Introduction to a collection of color transformers

1. Whether all compilations have been completed

```typescript
get allCompiled(): boolean;
```

2. Number of variants included

```typescript
get variantCount(): number
```

3. Add colorer variants

```typescript
add(variant: ShaderVariant): boolean;
```

4. Remove colorer variants

```typescript
remove(variant: ShaderVariant): boolean;
```

5. Whether to include colorers variants

```typescript
contatins(variant: ShaderVariant): boolean;
```

6. Implementation of compilation (compile will compile a Shader based on information on each colorer variant through all coloring variants in a collection)

```typescript
compile(): void;
```



**Basic principles of pre-revision:**

ShaderVariantCollection records all ShaderVariant colorers and a Shader 3D. debug ShaderVariantCollection is responsible for recording as ShaderVariantCollection, only through Laya. Shader 3D.debugMode = true; Shader debug 3D. debugShaderVariantCollection is opened for recording. The developers can direct the collected data (information recorded in Shader3D.debugShaderVariantCollect) to a JSON. The next time you enter the game, you can interpret JSON and construct the relevant ShaderVariant. The ShaderVariant is then added to Shader3D.debug ShaderVariantCollect, and when added, the implementation of Shader3D.debugSharderVariantCollaction.compile() will be completed.



> When the mouse is pressed, the build needs to be exported. The bottom example is changed from the official edge light (Shader)._Example: GlowingEdge

```typescript
Laya.stage.on(Event.MOUSE_DOWN,this,function():void{
    let arr;
    for(let i = 0;i<Shader3D.debugShaderVariantCollection.variantCount;i++){
        let shadervariant:ShaderVariant = Shader3D.debugShaderVariantCollection.getByIndex(i);
        let shaderName:string = shadervariant.shader.name;
        if(!shaderObj[shaderName])shaderObj[shaderName] = [];
        arr = shaderObj[shaderName];
        let obj:any = {};
        obj.defineNames = shadervariant.defineNames;
        obj.passIndex= shadervariant.passIndex;
        obj.subShaderIndex= shadervariant.subShaderIndex;
        arr.push(obj);
    }
});
```

> Relevant data generated

```typescript
{
    "GlowingEdgeMaterial":[
        {
            "defineNames":["DIRECTIONLIGHT"],
            "passIndex":0,
            "subShaderIndex":0
        },
        {
            "defineNames":["DIRECTIONLIGHT","BONE"],
            "passIndex":0,
            "subShaderIndex":0
        }
    ],
    "BLINNPHONG":[
        {
            "defineNames":["DIFFUSEMAP","DIRECTIONLIGHT","NORMALMAP","UV","UV1","BONE"],
            "passIndex":0,
			"subShaderIndex":0
        }
    ]
};
```

> Parsing JSON and pre-recording Shader. Modifying initshader method

```typescript
//Initialize Shader
private initShader(): void {
    ......
    //Loading to get ShaderObj
    let arr :Array<any>= this.shaderObj["GlowingEdgeMaterial"];
	for (let index = 0; index < arr.length; index++) {
    	let obj = arr[index];
    	let shadervariant = new ShaderVariant(glowingEdgeShader,obj.subShaderIndex,obj.passIndex,obj.defineNames);
        //Add built shadervariant to debug ShaderVariantCollection
    	Shader3D.debugShaderVariantCollection.add(shadervariant);
	}
	//Pre-compiling shader
	Shader3D.debugShaderVariantCollection.compile();
}
```



------

## 1. View Shader compiled information

Set `Shader3D.debugMode = true ` Run the game back, and then in the control table, we can see the shader produced in green fonts.

> Example of official terrain to be used

![](/zh/2.x/layaair-ts/3d-shader3d-shader-compile-1-e847483c.png)<br>

## #2. Extract information, pre-record Shader

Let's look first at the pre-record interface: in Shader3D `compileShader` and `compileShaderByDefineNames`

```typescript
/**
 * Compiling the shader by macro-defined names.
 * @paramshader Name Shader name.
 * @paramsubShaderIndex sub-colorer index.
 * @parampassIndex channel index.
 * @paramdefineNames macro defines the name collection.
 */
static compileShaderByDefineNames(shaderName: string, subShaderIndex: number, passIndex: number, defineNames: Array<string>): void

/**
 * Creates a shader by macro definition.
 * @paramshader Name Shader name.
 * @paramsubShaderIndex sub-colorer index.
 * @parampassIndex channel index.
 * @paramdefinineMask macro definition mask collection.
 */
static compileShader(shaderName: string, subShaderIndex: number, passIndex: number, defineMask: Array<number>): void
```

**Note:**Pre-compiling Shader interfaces are available only for pre-compile Shader interfaces until 2.2.0 bita4. The developers simply need to fill in the parameters by the interface.

Draws the information required for pre-recording from the output after the Shar. debugMode is turned on.
> Pre-compil Shader Shader using the Compile ShaderByDefinineNames interface

```typescript
//Initialize Shader
CustomTerrainMaterial.initShader();
//Pre-compiled Shader
Shader3D.compileShaderByDefineNames('CustomTerrainShader',0,0,[]);
Shader3D.compileShaderByDefineNames('CustomTerrainShader',0,0,['CUSTOM_DETAIL_NUM4']);
```

> Pre-compiling Shader using the Compile Shader interface

```typescript
//Initialize Shader
CustomTerrainMaterial.initShader();
//Pre-compiled Shader
Shader3D.compileShader('CustomTerrainShader',0,0,[]);
Shader3D.compileShader('CustomTerrainShader',0,0,[0,0,262144]);
```

 **ShaderVariantCollection.compile** It's also based on **compileShaderByDefineNames** Pre-enacted interface. 

The difference between the two interfaces:

`compileShader`The macro definition group pre-compils the macro definition that is used. The macro-defined name group pre-composes the macros at a faster pace, but if the developers adjust the macro-defined order, the parameters of the pre-composes need to be changed simultaneously.

`compileShaderByDefineNames`The macro-defined names are used to pre-assemble, so it's not influenced by macro-defined sequencing, so we're more **Recommendations** Developer uses this method to pre-record the shadow.
