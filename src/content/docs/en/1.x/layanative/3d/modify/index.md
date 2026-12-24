---
title: "LayaAir 1.7.19.1 beta release notes"
description: "LayaAir 1.x documentation for LayaAir 1.7.19.1 beta release notes."
slug: "layanative/3d/modify"
draft: true
---

### 1.webGL/src/laya/webgl/atlas/AtlasWebGLCanvas.as

![Figure 1](/zh/1.x/layanative/3d-m1-c95e8194.png)    
Adding judgement
```javascript
if (__JS__("bitmap !== ConchTextCanvas")) {
    ...
}
```
### 2.core/src/laya/net/Loader.as
![Figure 1](/zh/1.x/layanative/3d-m2-9337fddd.png)   
The judgement should read
```javascript
if (Render.isConchApp && !Render.isConchWebGL) { 
    ...
}
```
### 3.core/src/laya/display/Text.as
![Figure 1](/zh/1.x/layanative/3d-m3-927d5233.png)   
Add Code
```javascript
if (Render.isConchApp && measureResult.width === 0 && measureResult.height === 0) {
	measureResult = Browser.context.measureText('W');
}
``` 
### 4.core/src/laya/display/Stage.as
![Figure 1](/zh/1.x/layanative/3d-m4-0bd13253.png)   
Sensitization increases Render.isConchWebGL
