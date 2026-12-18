# 使用二进制图片

> 本篇根据历史版本的资源加载文档、`Sprite_BinaryImage` 示例和对应版本公开 API 补编。原独立文章的历史源码暂未找到。

当图片以二进制文件的形式保存或通过网络传输时，可以先取得图片数据，再解码并显示。LayaAir 3.x 的 `Loader.fetch()` 能直接返回 `ArrayBuffer`，也支持通过 `ILoadOptions.blob` 将二进制数据作为图片解码。

## 一、获取图片的二进制数据

使用 `Laya.loader.fetch(url, "arraybuffer")` 获取图片的原始字节。此方法返回原始数据，资源不会进入 `load()` 的缓存。若文件本身是 PNG、JPEG 等标准图片格式，可以直接使用返回的 `ArrayBuffer`。如果文件添加了自定义文件头，需要按照实际格式先去掉文件头。

历史示例中的 `test.bin` 在 PNG 数据前添加了 4 个字节，使用该文件时可通过 `bytes.slice(4)` 取出实际的 PNG 数据。其他图片不应固定截去前 4 个字节。

```typescript
async function loadImageBytes(url: string, headerLength = 0): Promise<ArrayBuffer> {
    const bytes = await Laya.loader.fetch(url, "arraybuffer");
    if (!bytes) {
        throw new Error("图片数据加载失败");
    }
    return bytes.slice(headerLength);
}
```

## 二、直接解码显示

通过 `blob` 选项将字节数据传给 `Loader.fetch()`，指定资源类型为 `"image"`，即可获得解码后的图片对象。随后创建 `Texture2D` 和 `Texture`，将纹理绘制到 `Sprite` 上。

```typescript
async function showBinaryImage(url: string, headerLength = 0): Promise<Laya.Sprite> {
    const bytes = await loadImageBytes(url, headerLength);
    const image = await Laya.loader.fetch(url, "image", undefined, { blob: bytes });
    if (!image) {
        throw new Error("图片解码失败");
    }

    const texture2D = new Laya.Texture2D(
        image.width, image.height, Laya.TextureFormat.R8G8B8A8,
        false, false, true
    );
    texture2D.setImageData(image, true, false);

    const sprite = new Laya.Sprite();
    sprite.graphics.drawTexture(new Laya.Texture(texture2D), 0, 0);
    Laya.stage.addChild(sprite);
    return sprite;
}

// 在引擎初始化后调用。标准 PNG 无需跳过文件头。
showBinaryImage("resources/image.png");

// 对历史示例的 test.bin，跳过约定的 4 字节文件头。
// showBinaryImage("resources/res/test.bin", 4);
```

## 三、转换为 Base64 显示

在支持 `Blob` 和 `FileReader` 的运行环境中，也可以将二进制图片转换成 Data URL，交给 `Sprite.loadImage()` 加载。以下以 PNG 为例，JPEG 图片应使用对应的 MIME 类型 `image/jpeg`。

```typescript
async function showBase64Image(url: string, headerLength = 0): Promise<void> {
    const bytes = await loadImageBytes(url, headerLength);
    const reader = new FileReader();

    reader.onload = () => {
        const sprite = new Laya.Sprite();
        sprite.loadImage(reader.result as string);
        Laya.stage.addChild(sprite);
    };
    reader.readAsDataURL(new Blob([bytes], { type: "image/png" }));
}
```

部分小游戏和 Native 环境对 `Blob`、`FileReader` 或二进制图片解码的支持存在差异，使用前应结合目标平台测试。

相关文档：[资源加载](../../basics/common/Loader/readme.md)、[Loader API](https://layaair.com/3.x/api/3.2/classes/laya_net_Loader.Loader.html)、[Texture2D API](https://layaair.com/3.x/api/3.2/classes/laya_resource_Texture2D.Texture2D.html)。
