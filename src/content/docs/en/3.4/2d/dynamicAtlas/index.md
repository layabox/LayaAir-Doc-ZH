---
title: "Dynamics"
description: "Atlas (Atlas) is a resource optimization technology that integrates many small textures into a large texture that effectively reduces DrawCall, reduces the number of texture switches and reduces I/O requests, and is one of the key means of increasing the ability to render and visible utilization in 2D products."
slug: "2d/dynamicatlas"
---

<span id="一概述"></span>

## 1. Overview

Atlas (Atlas) is a resource optimization technology that integrates many small textures into a large texture that effectively reduces DrawCall, reduces the number of texture switches and reduces I/O requests, and is one of the key means of increasing the ability to render and visible utilization in 2D products.

Before LayaAir 3.4.0, atlases had to be created in advance or generated from automatic-atlas rules during preview or publishing. This works well for projects with stable asset structures, but projects with many standalone images and different asset sets per user may suffer from redundant atlases, wasted GPU memory, and slower loading.

The dynamic atlas (DynamicAtlasManager) function is a good solution to this problem. The dynamic atlas can combine texture at the time of operation, according to the dynamics of the content actually loaded, and while ensuring flexibility, it significantly enhances the rendering performance and resource utilization.



<span id="二使用动态图集"></span>

## Use dynamics atlas

<span id="21-创建管理器"></span>

### 2.1 Create Manager

Use dynamic atlas to use in instantia`DynamicAtlasManager`:

```typescript
//Interface
constructor(config?: Partial<DynamicAtlasConfig>, autoReplace: boolean = true)
```

Parameter Description:

`config` is the configuration parameter needed to create dynamic atlas, which is as follows:

| Parameters             | Type               | default value       | illustrate                                             |
| ---------------- | ------------------ | ------------ | ------------------------------------------------ |
| largeTextureSize | [number, number]   | [1024, 1024] | Large Texture Size [Wide, Height]                          |
| maxLargeTextures | number             | 4            | Maximum number of textures                                   |
| textureUnitSize  | number             | 16           | Small texture unit size (for spatial division)                     |
| extendSize       | number             | 1            | Texture Extended Side Size (Prevention of Texture Sampling)                   |
| textureFormat    | RenderTargetFormat | R8G8B8A8     | Texture Format                                         |
| immediately      | boolean            | false        | Whether to implement the merger immediately (true sync and false delay to next frame) |
| autoExtend       | boolean            | true         | Whether to automatically expand the volume of textures when space is insufficient                 |
| checkDuplicate   | boolean            | true         | Check whether to repeat texture (do not add again)                   |

`autoReplace`: Whether to replace the original texture automatically. When set to true, adding the texture automatically replaces the original texture object with a texture reference in atlas, without the need to call the replacement method manually.

```typescript
//Use Example
const config: Partial<DynamicAtlasConfig> = {
    largeTextureSize: [512, 512],  // 大纹理尺寸 512x512
    maxLargeTextures: 2,           // 最多2张大纹理
    textureUnitSize: 16,           // 小纹理单元尺寸 16x16
    extendSize: 1,                 // 纹理扩边尺寸 1像素
    immediately: true,             // 立即执行合并
    autoExtend: true,              // 自动扩展大纹理数量
    checkDuplicate: true           // 查重
};
this.dynamicAtlasManager = new DynamicAtlasManager(config, true);
```



<span id="22-添加纹理到图集"></span>

### 2.2 Add texture to atlas

<span id="添加单个纹理对象"></span>

<span id="add-a-single-textture-object"></span>

#### Add a single texture object

```typescript
//Interface
addTexture(texture: Texture, scale: number = 1.0, largeTextureIndex: number = -1): boolean
```

Parameter Description:

`texture`: The Texture object to add.

`scale`: Scale coefficient.

`largeTextureIndex`: Large texture index, specifying which large texture is added.

```typescript
//Use Example
const texture = Laya.loader.getRes("resources/hero.png", Laya.Loader.IMAGE);
const success = atlasManager.addTexture(texture, 0.5, 0); // Add to specified alas, scale is 0.5
```

---

<span id="通过-url-添加纹理"></span>

#### Add texture through URL


```typescript
//Interface
addTextureByUrl(url: string, scale: number = 1.0, largeTextureIndex: number = -1): boolean
```

Adds texture through this method to ensure that it is preloaded through Laya. loader.load().

Parameter Description:

`url`: Resources URL.

`scale`: Scale coefficient.

`largeTextureIndex`: Large texture index, specifying which large texture is added.

```typescript
//Use Example
Laya.loader.load("resources/hero.png").then(() => {
    // Add to atlas after loading complete
    atlasManager.addTextureByUrl("resources/hero.png");
});
```

---

<span id="批量添加纹理"></span>

#### Batch add texture

```typescript
//Interface
addTextures(textures: Texture[], scale: number = 1.0, largeTextureIndex: number = -1): number
addTexturesByUrl(urls: string[], scale: number = 1.0, largeTextureIndex: number = -1): number
```

Batch adds multiple textures to enhance efficiency. The interface returns the number of successful textures.

Parameter Description:

`textures`: The array of textures to add.

`urls`: Resource URL array to be added.

`scale`: Scale coefficient.

`largeTextureIndex`: Large texture index, specifying which large texture is added.

```typescript
//Use Example
const textures = [texture1, texture2, texture3];
const successCount = atlasManager.addTextures(textures);
console.log(`成功添加 ${successCount} 个纹理`);

const urls = [
    "resources/ui/button.png",
    "resources/ui/panel.png",
    "resources/ui/icon.png"
];
Laya.loader.load(urls).then(() => {
    atlasManager.addTexturesByUrl(urls);
});
```



<span id="23-移除纹理"></span>

### 2.3 Remove texture

<span id="移除指定纹理"></span>

#### Remove specified texture

```typescript
//Interface
removeTexture(textureId: number, largeTextureIndex: number = -1, event: boolean = true): boolean
```

Parameter Description:

`textureId`: texture ID (available from texture.bitmap.id)

`largeTextureIndex`: Specifies which big texture to remove (-1 means all large texture)

`event`: Whether to trigger Event.CHANGE event (default true)

```typescript
//Use Example
const texture = Laya.loader.getRes("resources/hero.png", Laya.Loader.IMAGE);
const textureId = texture.bitmap.id;
atlasManager.removeTexture(textureId);
```

---

<span id="通过-url-移除纹理"></span>

#### Remove texture through URL


```typescript
//Interface
removeTextureByUrl(url: string, largeTextureIndex: number = -1): boolean
```

Parameter Description:

`url`： texture URL。

`largeTextureIndex`: Specifies which size to remove (-1 means all size to remove).

```typescript
//Use Example
atlasManager.removeTextureByUrl("resources/hero.png");
```



<span id="24-手动替换纹理"></span>

### 2.4 Manual replacement

<span id="替换单个纹理"></span>

<span id="replace-individual-textture"></span>

#### Replace individual texture

```typescript
//Interface
replaceOriginalTexture(textureId: number): boolean
```

Replaces the original texture object manually with the texture reference in atlas, and when the manager is created autoReplace=false requires manual control of the replacement timing.

Parameter Description:

`textureId`: Index to texture.

```typescript
//Use Example
// Create a non-automatic replacement manager
const atlasManager = new DynamicAtlasManager({}, false);

// Add texture
atlasManager.addTexture(texture);

// Manually trigger replacement (e.g. uniform replacement at the end of frame)
atlasManager.replaceOriginalTexture(texture.bitmap.id);
```

---

<span id="批量替换纹理"></span>

#### Batch Replace texture

```typescript
//Interface
replaceOriginalTextures(textureIds?: number[]): number
```

Batch manually replaces the original texture object. If no parameters are passed or empty arrays are passed, replace all textures that have been added to atlas.

Parameter Description:

`textureIds`: The array of textures ID to replace. If empty or not transmitted, replace all added textures.

```typescript
//Use Example
const ids = [texture1.bitmap.id, texture2.bitmap.id];
const count = atlasManager.replaceOriginalTextures(ids);
console.log(`成功替换 ${count} 个纹理`);
```



<span id="25-查询纹理信息"></span>

### 2.5 Query texture information

<span id="获取纹理信息对象"></span>

#### Fetch texture information objects

```typescript
//Interface
getTextureInfo(textureId: number): TextureInfo | null
```

Gets details of the specified texture in atlas.

Parameter Description:

`textureId`: texture of ID.

Return value: TextureInfo object or null (if it does not exist).

TextureInfo Include information:

- `source`: Original Texture2D object
- `textureId`： texture  ID
- `url`： texture  URL
- `uv`: in large alas UV coordinates (Vector4)
- `largeTextureIndex`: Big texture index
- `isInAtlas`: Added to atlas
- `merged`: Merger completed
- `referenceCount`: citation count

```typescript
//Use Example
const texture = Laya.loader.getRes("resources/hero.png", Laya.Loader.IMAGE);
const info = atlasManager.getTextureInfo(texture.bitmap.id);

if (info) {
    console.log(`纹理位于图集 ${info.largeTextureIndex}`);
    console.log(`UV 坐标: ${info.uv}`);
    console.log(`是否已合并: ${info.merged}`);
}
```

---

<span id="通过-url-获取纹理信息"></span>

#### Get texture information through URL

```typescript
//Interface
getTextureInfoByUrl(url: string): TextureInfo | null
```

Get details of texture in atlas via resource URL.

Parameter Description:

`url`: texture resource URL.

Return value: TextureInfo object or null (if it does not exist).

```typescript
//Use Example
const info = atlasManager.getTextureInfoByUrl("resources/hero.png");

if (info) {
    console.log(`纹理 URL: ${info.url}`);
    console.log(`大纹理索引: ${info.largeTextureIndex}`);
}
```

---

<span id="获取大纹理对象"></span>

<span id="fetch-large-textture-objects"></span>

#### Fetch large texture objects

```typescript
//Interface
getLargeTexture(largeTextureIndex: number): LargeTexBase
```

Gets the underlying large texture object for the specified index, for debug or advanced operations.

Parameter Description:

`largeTextureIndex`: Large texture index.

Return value: LargeTexBase objects.

```typescript
//Use Example
// Get the first big texture
const largeTex = atlasManager.getLargeTexture(0);
console.log(`大纹理尺寸: ${largeTex.width} x ${largeTex.height}`);
```

---

<span id="获取所有大纹理对象"></span>

<span id="fetch-all-large-textture-objects"></span>

#### Fetch all large texture objects

```typescript
//Interface
getAllLargeTextures(): LargeTexBase[]
```

Gets arrays of all bottom large texture objects for debug or advanced operations.

Return value:LargeTexBase Object array.

```typescript
//Use Example
const allTextures = atlasManager.getAllLargeTextures();
console.log(`当前使用了 ${allTextures.length} 个大纹理`);

// All the big textures
allTextures.forEach((largeTex, index) => {
    console.log(`大纹理 ${index}: ${largeTex.width} x ${largeTex.height}`);
});
```

---

<span id="获取纹理数量"></span>

#### Get number of textures

```typescript
//Interface
getTextureCount(): number
```

Gets the total number of textures in the current atlas.

Return value: number of textures.

```typescript
//Use Example
const count = atlasManager.getTextureCount();
console.log(`图集中共有 ${count} 个纹理`);
```

---



<span id="26-统计与监控"></span>

### 2.6 Statistics and monitoring

<span id="获取统计信息"></span>

#### GetStatistics

```typescript
//Interface
getStatistics(): object
```

Get atlas details for performance monitoring and debugging.

Return value: a statistical object that contains the following fields:

- `textureCount`: number of textures in atlas
- `usageRate`: atlas space usage (0-1)
- `gpuMemoryUsage`: GPU Visible occupancy (bytes)
- `largeTextureCount`: Current large number of textures
- `config`: Configure information

```typescript
//Use Example
const stats = atlasManager.getStatistics();

console.log(`纹理数量: ${stats.textureCount}`);
console.log(`空间使用率: ${(stats.usageRate * 100).toFixed(2)}%`);
console.log(`显存占用: ${(stats.gpuMemoryUsage / 1024 / 1024).toFixed(2)} MB`);
console.log(`大纹理数量: ${stats.largeTextureCount}/${stats.config.maxLargeTextures}`);

// Regular monitoring
Laya.timer.loop(1000, this, () => {
    const stats = atlasManager.getStatistics();
    if (stats.usageRate > 0.9) {
        console.warn("图集空间使用率超过 90%，考虑增加 maxLargeTextures");
    }
});
```



<span id="27-清理与销毁"></span>

### 2.7 Clearance and destruction

<span id="清理未使用的纹理"></span>

<span id="clear-unused-textture"></span>

#### Clear unused texture

```typescript
//Interface
cleanupUnusedTextures(forceClean: boolean = false): number
```

Cleans up texture with 0 references, releases atlas space. The texture that applies to scene switching and regularly cleans up and releases memory or reassembles resources.

Parameter Description:

`forceClean`: If true, clean all textures; if false, cleans only the texture count of 0. Default false.

Return value: Number of textures cleared.

```typescript
//Use Example
// Clear unused textture (reference to 0)
const cleaned = atlasManager.cleanupUnusedTextures();
console.log(`清理了 ${cleaned} 个未使用的纹理`);

// Force clean all textures
const total = atlasManager.cleanupUnusedTextures(true);
console.log(`强制清理了 ${total} 个纹理`);

// Scene cleanup on transition
function onSceneSwitch() {
    atlasManager.cleanupUnusedTextures();
}
```

---

<span id="清空图集"></span>

#### Empty atlas

```typescript
//Interface
clear(): void
```

Emptys all textures and releases large texture resources. It cleans up RenderTarget and requires attention to the references.

```typescript
//Use Example
// Empty atlas
atlasManager.clear();
console.log("图集已清空");
```

---

<span id="销毁管理器"></span>

#### Destruction Manager

```typescript
//Interface
destroy(): void
```

Completely destroy the manager and release all resources.

```typescript
//Use Example
// Destruction Manager
atlasManager.destroy();
console.log("管理器已销毁");
```



<span id="三使用建议"></span>

## III. USE RECOMMENDATIONS

1. **Reasonable setting atlas dimensions**
   Select appropriate from target device `largeTextureSize`:
   - Mobile equipment: 1024x1024 or 2048x2048
   - PC/ WebGL: 2048 x 2048 or 4096 x 4096
   - Pay attention to maximum size limit of the device

2. **Enable weight check**
   Maintain `checkDuplicate=true` and avoid repeating the same texture wastespace.

3. **Extension Settings**
   If texture has scale or rotation operations, recommend `extendSize` Sets 1-2 to prevent sampling infiltration. If texture does not rotate scale, you can set 0 to improve performance.

4. **Batch Operations**
   Use `addTextures` Equal Batch API Instead of recycling individual calls API- I'm gonna do it. I'm gonna do it.

5. **Regular clean-up**
   Call when changing scenes or re-routing resources `cleanupUnusedTextures()` Release space.

6. **Monitoring usage**
   Consider an increase `maxLargeTextures` in the usage rate of atlas, which is close to 100%, monitored through `getStatistics()`.

7. **Reasonable use**
   Normally `immediately=false` is maintained to delay the consolidation operation to free time; it is only set as true when synchronised completion is necessary.

8. **Texture Unit Size Settings**
   `textureUnitSize` It should be the number of conventions with the usual texture dimensions, such as 16 or 32 if more than 32, 64, 128 pixels are appropriate.

9. **Auto-Replace Selection**
   - If you want to use alas transparently, set `autoReplace=true`
   - Set `autoReplace=false` and call the replacement manually if precise control of the timing of the replacement (e.g. batch replacement) is required

10. **Atlas Quantum Control**
    `maxLargeTextures` Not too big, every big texture will consume RenderTarget resources. It is recommended that the set-up is based on actual needs, usually 4-8 sufficient.





