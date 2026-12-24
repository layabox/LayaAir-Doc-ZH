---
title: "Preparation of d.ts statement paper"
description: "LayaAir 2.x tutorial on Preparation of d.ts statement paper."
slug: "layaair-ts/ide/code-mode/d-ts"
---

> Date：2021-01-14

[TOC]

## 1 d.ts for what?

When we use the TypeScript language, we may generate API needs to use the JavaScript library or third-party platforms (e.g. small games).

In any case, if there is no static type defined locally. The development of an editor with a syntax test in VScode produces a syntax-detected warning and a compilation error.

We can do it now.`d.ts`The post-TypeScript language declaration file is resolved.

Furthermore, the statement document could also serve as a code writing reminder.



## 2. Description of use

Create`.d.ts`(a) Declaration documents, such as:`xxx.d.ts`。

In the document, the full syntax of the declaration could then be used directly in the project.

Sometimes third-party repositories or platforms APIs are introduced in many categories and methods, and we need not all state what needs to be used to declare what.

> If a third party had provided a TS statement document from the JS library, it would have been useful to use it directly.

### #2.1 Summary of the declaration

d.ts type definition documents have the following main syntaxes:

- `declare var\let\const ` Declare global variables or constants
- `declare enum` Declares global listing type
- `declare function` Declaration Global Functions
- `declare class` Declares global category
- `declare module`Declare global modules
- `declare namespace` Declares global objects (containing sub-characters)
- `Interface and type` Declare global type

Through the syntax described above, we can see that the name in the typographical definition file is basically through Declare, which is used for the most outer layers of statements (modules, classes, functions, etc.) in the field of action.

### #2.2 Commonly used ways of reputation

The usual way to make a name, mainly`declare module`、`interface`、`declare class`、`declare namespace`。

#### #2.2.1 Statement of global modules:

`declare module`The most commonly used reputation is that, after an external declaration of the global module, those constants, variables, functions, classes, listings, etc. can be made in the module ' s field of action.

For example:

```typescript
//Single Module
declare module '*.glsl' {
    const value: string;
    export default value;
}    
 
declare module CANNON {
    //Define Type in the Famous Module
    export class Demo {
        constructor( options: Object );        
        addScene( title: string, initfunc: Function ): void;
        restartCurrentScene(): void;
    }
}

//Multilevel modules
declare module laya.ani.bone {
	class EventData  {
		name:string;
		intValue:number;
		floatValue:number;
		stringValue:string;
		audioValue:string;
		time:number;
		constructor();
	}
}
//LayaAir Multilevel Module writing, not available in the actual development using engines, only to accommodate the reputations of the old version
//At the time of official use, it should be Laya.XXX
declare module laya.resource {    
    //Define the emulation type in the famous module
    enum FilterMode {
        /** Point filter.*/
        Point = 0,
        /** Bilinear filters.*/
        Bilinear = 1,
        /** Trilinear filtering.*/
        Trilinear = 2
    }
}

```

#### 2.2.2 FOC type:

At the outermost level, except for fame.`declare`It's often used, based on the need for a code structure, and sometimes needs to be used.`interface`Or...`type`to state the type of global situation.

For example:

```typescript
interface _setScreenBrightnessObject {
  /**
   * Screen brightness value, range 0~1 = 0 is the darkest, 1 is the brightest
   */
  value: number;

  /**
   * Interface call successful
   */
  success: () => void;

  /**
   * Interface call failed echo function
   */
  fail: () => void;

  /**
   * Interface calls end-of-end echo functions (call successful, fail will be executed)
   */
  complete: () => void;
}

declare namespace wx {
 /**
   * Sets the brightness of the screen.
   */
  export function setScreenBrightness(object: _setScreenBrightnessObject): void;
}
```

`type` and `interface` The way in which it is used is similar, and the distinction is the same as the syntax difference between a non-famous document, and it does not take place here. In a famous document, type is not very common.

What needs to be noted is that it's exposed to the outermost layers. `interface` or `type` It works as a global type. We should reduce the number of global variables or global types as much as possible. So, best put it under the famous namespace or module.

For example:

```typescript
declare module CANNON {
   export interface IOctreeOptions {
        root: Octree;
        aabb: AABB;
    }
    
    export class Octree extends OctreeNode {
        maxDepth: number;
        constructor(aabb: AABB, options: IOctreeOptions);
        aabbQuery(aabb: AABB, result: Object[]): Object[];
        insert(aabb: AABB, elementData: Object): boolean;
        rayQuery(ray: Ray, treeTransform: Transform, result: Object[]): Object[];
        removeEmptyNodes(): void;
        subdivide(): void;
    }
}
```

#### #2.2.3 Declares the global category:

Sometimes we have to use the global category, not just in the modular domain, so the global reputation.`declare class`It's also common.

For example:

```typescript
	/**
	 * Config is used to configure some global parameters. If you want to change, set it before the initial engine.
	 */
	declare class Config  {
		/**
		 * The set-up is effective only for 2D (WebGL), 3D or not.
		 */
		static isAntialias:boolean;

		/**
		 * Sets whether the canvas is transparent only for 2D (WebGL), 3D.
		 */
		static isAlpha:boolean;
	}
```

#### #2.2.4 Declaration of namespace:

`namespace` is the key word created by the TS earlier to solve modularization, which is called naming space.

In daily development of TS,`namespace`It's been phased out, but in the statement,`declare namespace` It is also more common to use a global name as an object with a lot of sub-deals. This is common when declaring APIs on third-party platforms.

For example:

```typescript
declare namespace wx {
  /**
   * Bulk adds a voucher.
   */
  export function addCard(object: _addCardObject): void;
   /**
   * Clears the local data cache.
   */
  export function clearStorage(): void;

  /**
   * Synchronise clean-up of local data caches
   */
  export function clearStorageSync(): void;
}
```

### 2.3 Unused reputational methods

Declare global variables have`declare var`and`declare let`，

It's like a reputational constant. `declare const`，

And a reputational global function.`declare function`& Quantities `declare enum` ，

Based on the principle that global statements should not be used as much as possible, these global statements in the outermost spheres are not common and simply understood.

## 3. Auto-generated celebrity files

If the source code of the library itself is written by the TS, then it's in use. `tsc` Add when the script compiles TS into js `declaration` option to generate the same `.d.ts` Statement papers up.

We can add to the command line. `--declaration`(Summary) `-d`），

Or maybe. `tsconfig.json` Add `declaration` option. Here you go. `tsconfig.json` For example:

```
{
    "compilerOptions": {
        "module": "commonjs",
        "outDir": "lib",
        "declaration": true,
    }
}
```

We added it to the previous case. `outDir` option to output the compilation results of the ts files to `lib` Under the directory, and then added `declaration` option, set as `true`, meaning that it will be automatically generated by a TS file `.d.ts` Declaration file and output `lib` Under the catalogue.

At this point, the d.ts reputation file may appear.`export`Keywords, even before they appear.`declare`，

For example, the following two TS source codes are:

```typescript
// src/index.ts
export * from './bar';
export default function foo() {
    return 'foo';
}


// src/bar/index.ts
export function bar() {
    return 'bar';
}
```

Generates two corresponding d.ts reputation files:

```typescript
// lib/index.d.ts
export * from './bar';
export default function foo(): string;


// lib/bar/index.d.ts
export declare function bar(): string;
```

In contrast to the changes in the source and reputation documents above, the automatically generated statement documents basically maintain the structure of the source code, which is removed and the corresponding type of statement is generated.

Use `tsc` Each ts file corresponds to the statement file when automatically generated `.d.ts` Declaration document. The advantage is that the user can use more than just the document. `import foo from 'foo'` Get type tips when importing the default module, you can also use `import bar from 'foo/lib/bar'` When you import a submodule, you also get a corresponding type of hint.

## Four in the end

This paper describes only the introduction to the famous documents in the project.

It should be sufficient to refer to the third party JS library and the reputation of API using a small game platform.

If you want to know more, you can search the relevant documents for information yourself.

Here's a good document link:

https://github.com/xcatliu/typescript-tutorial/blob/master/basics/declaration-files.md
