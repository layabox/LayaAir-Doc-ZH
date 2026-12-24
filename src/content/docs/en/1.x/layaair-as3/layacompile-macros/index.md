---
title: "LayaCompiler macro-editing"
description: "LayaAir 1.x documentation for LayaCompiler macro-editing."
slug: "layaair-as3/layacompile-macros"
draft: true
---

### One, what's a macro compiler?

　　LayaCompiler supports the translation of AS3 into JS and defines an identifier representing specific content, which includes`“//[IF-SCRIPT] ”、//[IF- SCRIPT-BEGIN]”、“//[IF-SCRIPT-END] ”、“/*[IF-FLASH]*/ ”、“/*[IF-FLASH-BEGIN]*/”、“/*[IF-FLASH-END]*/”`. The LayaCompiler compiler replaces the macro identifiers appearing in the source code with the code defined by the compiler.



### 2. Why do you use macro-editing?

　　Because of the linguistic differences between Flash AS3 and JavaScript, by means of macro-labelling, LayaCompiler can resolve the linguistic differences and achieve the simultaneous release of Flash and HTML5.



### 3. Macro-compilation instructions

#### #3.1 Single-line macro-editing

```java
 /*[IF-FLASH]*/value = byteArray.readUnsignedInt();
 //[IF-SCRIPT]value = byteArray.readInt();
```

**Single-line macro description**

　　1、`/*[IF-FLASH]*/`The peer content is executed when Flash is released, while HTML5 is enumerated by the compiler and is not executed. `value = byteArray.readUnsignedInt();`The version of Flash was properly implemented and the translation into JS version was not implemented;

　　2、 `//[IF-SCRIPT]`The peer content is considered to be unexecuted when the Flash version is released, the comment is removed when it is translated into JS, and can be executed properly, for example: `value = byteArray.readInt();` The Flash version was not implemented and the compiler translated to JS version was properly implemented;

　　3. If added in the first line of the AS3 file`/*[IF-FLASH]*/`That AS3 class will not be compiled into JS.



#### 3.2 Polymagnetic

```java
 /*[IF-FLASH-BEGIN]*/
    if (!flag)
    {
        msg = "AS3";
        flag = true;
    }
    /*[IF-FLASH-END]*/
    if (flag)
    {
        result = 100;
    }
    /*[IF-SCRIPT-BEGIN]
       else {
       msg = "JS";
       }
     [IF-SCRIPT-END]*/
```

**Multiline Macro Description**

    1、`/*[IF-FLASH-BEGIN]*/` and`/*[IF-SCRIPT-BEGIN]` (a) represents the beginning of a multi-line macro;

    2、`/*[IF-FLASH-END]*/` and`[IF-SCRIPT-END]*/` (a) represents the end of the macro line;

    3、`/*[IF-FLASH-BEGIN]*/`and`/*[IF-FLASH-END]*/` The code between them is running properly in Flash, is noted when compiling JS versions and is not executed;

    4、`/*[IF-SCRIPT-BEGIN]` and`[IF-SCRIPT-END]*/` The inter-code is considered to be the comment code in the Flash version, the notes are removed when the JS file is compiled and the JS is properly executed;
