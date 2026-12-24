---
title: "Using Binary Images"
description: "Retrieve raw binary image data in LayaAir 3.4, decode it with Loader.fetch, and display it as a 2D texture or Base64 data URL."
slug: "2d/usebinaryimage"
---

> This article was reconstructed from historical resource-loading documentation, the `Sprite_BinaryImage` example, and the public API for this version. The original standalone article source has not been located.

When an image is stored or transmitted as a binary file, retrieve its bytes, decode them, and display the image. LayaAir 3.x `Loader.fetch()` can return an `ArrayBuffer` directly. It also supports decoding binary image data through `ILoadOptions.blob`.

<span id="starlight__on-this-page"></span>
<span id="1-pictures-and-binary"></span>
<span id="2-how-to-load"></span>
<span id="3-how-to-use-it-in-laya"></span>

## 1. Retrieve the image bytes

Use `Laya.loader.fetch(url, "arraybuffer")` to retrieve the raw bytes. These bytes do not enter the `load()` cache. For a standard PNG or JPEG, use the returned `ArrayBuffer` directly. If the file includes a custom header, remove that header according to the actual file format first.

The historical `test.bin` example adds 4 bytes before the PNG data. Use `bytes.slice(4)` to extract the actual PNG bytes for that specific file. Do not unconditionally remove the first 4 bytes of other images.

```typescript
async function loadImageBytes(url: string, headerLength = 0): Promise<ArrayBuffer> {
    const bytes = await Laya.loader.fetch(url, "arraybuffer");
    if (!bytes) {
        throw new Error("Failed to load image data");
    }
    return bytes.slice(headerLength);
}
```

## 2. Decode and display the image directly

Pass the bytes to `Loader.fetch()` through the `blob` option, specifying `"image"` as the resource type to get the decoded image. Then create a `Texture2D` and a `Texture`, and draw the texture on a `Sprite`.

```typescript
async function showBinaryImage(url: string, headerLength = 0): Promise<Laya.Sprite> {
    const bytes = await loadImageBytes(url, headerLength);
    const image = await Laya.loader.fetch(url, "image", undefined, { blob: bytes });
    if (!image) {
        throw new Error("Failed to decode image");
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

// Call after the engine is initialized. A standard PNG has no custom header to skip.
showBinaryImage("resources/image.png");

// For the historical test.bin example, skip its agreed 4-byte header.
// showBinaryImage("resources/res/test.bin", 4);
```

## 3. Convert to Base64 for display

In environments that support `Blob` and `FileReader`, you can also convert binary image data into a data URL and load it using `Sprite.loadImage()`. The following example uses a PNG; use the MIME type `image/jpeg` for JPEG images.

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

Some mini-game and Native environments differ in their support for `Blob`, `FileReader`, and binary image decoding. Test on the target platform before use.

Related documentation: [Asset Loading](/basics/common/loader/), [Loader API](/docs/en/3.4/api/Loader.html), [Texture2D API](/docs/en/3.4/api/Texture2D.html).
