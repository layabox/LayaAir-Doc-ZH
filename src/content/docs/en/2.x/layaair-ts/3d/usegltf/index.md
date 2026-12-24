---
title: "Loading instructions for cell phone QQcm show GLTF models"
description: "LayaAir 2.x tutorial on Loading instructions for cell phone QQcm show GLTF models."
slug: "layaair-ts/3d/usegltf"
---

> update : 2021-01-08

## The centimetre model is loaded 

- CmShowTool is a reference example for manually collating the complete task model according to the file resource address, the component resources required to be loaded

- Realization is self-modifiable.

- Every centimetre of model resources include
  1. The path of the gltf resource files of the parts, including bones, head, body, etc.
  2. Personalize profile path, configure model color, face model data, etc.
  3. Decoration profile path, and costume image resources to restore the original face.
  
  
  
  #### # Demo-loaded DEMO package download address:
  
  [Download the DEMO package by clicking here](https://www.layaair.com/demo/CmShwoDemo.zip)
  
  

### Examples of loaded models

1. Create Support Object

```typescript
    // gltf model file
    gltfFile: any = {
        skeleton: {
            url: "res/skeleton.gltf",
            type: Loader.JSON
        },
        face: {
            url: "res/face.gltf",
            type: Loader.JSON
        },
        eyes: {
            url: "res/eyes.gltf",
            type: Loader.JSON
        },
   	...
   }
   
    // Decoration profile
    makeupjson: any = {
        blusher: {
            cfg: "res/self/gltfMode/gltfBin/beautyResource/blusher/dress.json",
            tex: "res/self/gltfMode/gltfBin/beautyResource/blusher/beauty.png"
        },
        eyelid: {
            cfg: "res/self/gltfMode/gltfBin/beautyResource/eyelid/dress.json",
            tex: "res/self/gltfMode/gltfBin/beautyResource/eyelid/beauty.png"
        },
        ...
    }
```

2. Load Model

```typescript
   /**
    * Create an aid object, make it easier for models to load
    * Each centimetre model resource consists of:
    *  1. Part-based model gltf resource files, including bones, head, body, etc.
    *  2. Personalized profile files that configure the color of the model, personalized data such as facial model data
    *  3. Decoration of configuration files, and costume of photo resources for restoration of face
   */
   var struct: CmShowCharacterStruct = new CmShowCharacterStruct();
   // gltf model resource object
   struct.gltfURL = {};
   for (const key in this.gltfFile) {
       struct.gltfURL[key] = this.gltfFile[key];
   }
   // Personalize Configuration Objects / To be omitted
   struct.customConfigURL = "res/self/gltfMode/gltfBin/face.json";
   // Makeup costume object / omitted
   struct.makeupConfigURL = this.makeupjson;
   // Other additional resource arrays, loaded with gltf files / omitted
   struct.extraRes = [];
   struct.extraRes.push("res/self/gltfMode/gltfBin/dalaozuo-dalaozuo.lani");
   
   // Call Load Functions
   // Facejson and the json file and photo resources contained in the costume need to be loaded in advance
   CmShowTool.LoadCharacter(struct, Handler.create(this, this.onLoadCharacter, [struct]));
```

3. Loading completed echoes

```typescript
   /**
    * @paramstruct support object, log widgets and corresponding resource paths
    * @paramprite returns centimetre model root node
    * @param REDERABLEMap widgets and corresponding rendering nodemap
    */
   onLoadCharacter(struct: CmShowCharacterStruct, sprite: Sprite3D, renderableMap: Map<string, Array<RenderableSprite3D>>) {
       // Add node to scene
       this.scene.addChild(sprite);
   }
```

4. Custom Part

   1. Add Animation Example

- The centimetre character model shares a skeletal set, using the corresponding skeletal model in the unit. *...lani animated data files, loaded to characters

- Auto-addable, organise animation controllers and animation status

- Animated additions can be made on LoadCharacter, or before returning in CmShowTool.loadGLTFDone

```typescript
        // Here the animatorRoot node should be the same as the Animator component in unity
        var animatorRoot: Sprite3D = CmShowTool.getAnimatorRoot(skeletonRoot, animatorRootName);
        /**
        * Add Root Aniamtor Component
        * Add the Animator component to the root node for @param animatorRoot
        * @param partsRenderableArray
        * @paramskeletonMap
        */
        static addAniamtior(animatorRoot: Sprite3D, renderableMap: Map<string, Array<RenderableSprite3D>>, skeletonMap: Map<string, Sprite3D>) {
            var animator: Animator = animatorRoot.addComponent(Animator);
        
            // Aimator Add Render Node Queue
            renderableMap.forEach(renderableArray => {
            //@ts-ignore
            animator._renderableSprites.push(...renderableArray);
            });
        
            // Add animator clip
            // Use default bone to export animation data in Unity
            var clip: AnimationClip = Loader.getRes("res/gltfMode/Aniamtor/dalaozuo-dalaozuo.lani");
            if (!clip)
            	return;
        
            var layer: AnimatorControllerLayer = new AnimatorControllerLayer("test");
            var animatorState: AnimatorState = new AnimatorState();
            animatorState.clip = clip;
            layer.addState(animatorState);
            layer.defaultState = animatorState;
            layer.playOnWake = true;
            animator.addControllerLayer(layer);
            layer.defaultWeight = 1.0;
        }
```

   2. Apply costume effects

- The costume application can be performed on the LoadCharacter loadback, or before the return in CmShowTool.loadGLTFDone

```typescript
        // Get a facial model to render node arrays
        var faceRenderableArray: Array<RenderableSprite3D> = renderableMap.get("face");
        // Add costumes
        CmShowTool.applyFaceMakeUp(faceRenderableArray, struct);
```

        

   3. Adjust light

- CmShowPBRMATIAL can adjust additional light intensity to match different light effects

```typescript
        var mat: CmShowPBRMatrial = new CmShowPBRMatrial();
        mat.lightInstensity = 2.0; // Additional light intensity, eg: Parallel light strength 0.5, CmShowPBRMATRIAL Additional light intensity 1.5, Material physical light intensity 0.5 * 1.5 = 0.75
```
