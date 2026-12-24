---
title: "Register macro definition and use macro"
description: "LayaAir 2.x tutorial on Register macro definition and use macro."
slug: "layaair-as3/3d/shader3d/register-and-use-define"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-9*

Developer uses Shader3D if macros are used in colourer code `getDefineByName` Interface register macro definition.

> The interface for the registered macro definition was harmonized in Shader3D at 2.3.* . In the previous version, the developers needed to register macro definitions using the ShaderDefines method.

The code below comes from the official example ([Deco Address](http://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Shader&name=Shader_Terrain)）：

> New version of registered macro definition

```javascript
/**
 * @private
 */
public static function __init__() {
    SHADERDEFINE_DETAIL_NUM1 = Laya.Shader3D.getDefineByName("CUSTOM_DETAIL_NUM1");
    SHADERDEFINE_DETAIL_NUM2 = Laya.Shader3D.getDefineByName("CUSTOM_DETAIL_NUM2");
    SHADERDEFINE_DETAIL_NUM3 = Laya.Shader3D.getDefineByName("CUSTOM_DETAIL_NUM3");
    SHADERDEFINE_DETAIL_NUM4 = Laya.Shader3D.getDefineByName("CUSTOM_DETAIL_NUM4");
    SHADERDEFINE_DETAIL_NUM5 = Laya.Shader3D.getDefineByName("CUSTOM_DETAIL_NUM5");
}
```

> Old version of registered macro definition

```javascript
/*♪ I'll give you an example of a ShaderDefines ♪*/
static shaderDefines 
/**Registration function**/
public static function __init__(){
    CustomTerrainMaterial.shaderDefines = new Laya.ShaderDefines(Laya.BaseMaterial.shaderDefines);
    //Register macro definition
    CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM1 = CustomTerrainMaterial.shaderDefines.registerDefine("CUSTOM_DETAIL_NUM1");
    
    CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM2 = CustomTerrainMaterial.shaderDefines.registerDefine("CUSTOM_DETAIL_NUM2");
    
    CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM3 = CustomTerrainMaterial.shaderDefines.registerDefine("CUSTOM_DETAIL_NUM3");
    
    CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM4 = CustomTerrainMaterial.shaderDefines.registerDefine("CUSTOM_DETAIL_NUM4");
    
    CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM5 = CustomTerrainMaterial.shaderDefines.registerDefine("CUSTOM_DETAIL_NUM5");
}
```

When macro is registered, the developers can use it. **Material** It's... `_shaderValues:ShaderData` Properties `addDefine`and `removeDefine`  to add and remove macro definitions.

> Note: Adding and removing macro definitions into ShaderData is an optimised version 2.2.0 that the previous version developers need to use         _DefinineDatas: add and remove method for DevineDatas properties. The new version is also compatible _Remove macro added by decineDatas.

The code below comes from the official example.[Deco Address](http://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Shader&name=Shader_Terrain)）:

> New version with macro

```typescript
/*♪ Initial material ♪*/
public static function initShader(){
    	....
        /**Registry macro**/
		CustomTerrainMaterial.__init__();
        ....
}

private function  _setDetailNum(value){
    switch (value) {
		case 1:
 			this._shaderValues.addDefine(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM1);
            this._shaderValues.removeDefine(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM2);
            this._shaderValues.removeDefine(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM3);
            this._shaderValues.removeDefine(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM4);
            this._shaderValues.removeDefine(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM5);
		break;
        case 2:
            ......
    }
}
```

> Old version with macro

Macros are used in the old version, and two parameters have been mentioned before the subshader was introduced.

`spriteDefines` An elf's macro defines a collection. This value defines a collection of elf macros with the default in the engine, i.e.`RenderableSprite.shaderDefines`。

`materialDefines` A material macro defines a collection. The value is initialized in the front. `shaderDefines` 。

```typescript
/**
 * The old version will need to pass on the shadowDefines to the teammates 'subshader when the Shader is initialized if the macro is needed
 **/
private static function  initShader() {
    	......
    	//Register macros
		CustomTerrainMaterial.__init__();
		......
		var customTerrianShader = Laya.Shader3D.add("CustomTerrainShader");
		//Send ShaderDefines to subShader
		var subShader = new Laya.SubShader(attributeMap, uniformMap, Laya.RenderableSprite3D.shaderDefines, CustomTerrainMaterial.shaderDefines);
		......
}

/**
* In this Shader, different Texttrue processing is required according to macro, so when setting different tabs, _setDetailNum is called
* Adjust macros.
*/
 private function _setDetailNum(value) {
     switch (value) {
         case 1: 
             CustomTerrainMaterial._defineDatas.add(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM1);
             CustomTerrainMaterial._defineDatas.remove(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM2);
             CustomTerrainMaterial._defineDatas.remove(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM3);
             CustomTerrainMaterial._defineDatas.remove(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM4);
             CustomTerrainMaterial._defineDatas.remove(CustomTerrainMaterial.SHADERDEFINE_DETAIL_NUM5);
             break;
         case 2:
             ........
}
```

### The strengths and weaknesses of macros:

Macros can streamline the colorer's code and operate more efficiently. But each macro change requires a redacting of the colorer code (which takes time).
