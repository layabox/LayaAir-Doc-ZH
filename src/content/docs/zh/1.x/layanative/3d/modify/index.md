---
title: "LayaAir 1.7.19.1 beta代码更改"
description: "LayaAir 1.x 文档，介绍LayaAir 1.7.19.1 beta代码更改。"
slug: "layanative/3d/modify"
draft: true
---

### 1.webGL/src/laya/webgl/atlas/AtlasWebGLCanvas.as

![图1](/zh/1.x/layanative/3d-m1-c95e8194.png)    
增加判断
```javascript
if (__JS__("bitmap !== ConchTextCanvas")) {
    ...
}
```
### 2.core/src/laya/net/Loader.as
![图1](/zh/1.x/layanative/3d-m2-9337fddd.png)   
判断改为
```javascript
if (Render.isConchApp && !Render.isConchWebGL) { 
    ...
}
```
### 3.core/src/laya/display/Text.as
![图1](/zh/1.x/layanative/3d-m3-927d5233.png)   
增加代码
```javascript
if (Render.isConchApp && measureResult.width === 0 && measureResult.height === 0) {
	measureResult = Browser.context.measureText('W');
}
``` 
### 4.core/src/laya/display/Stage.as
![图1](/zh/1.x/layanative/3d-m4-0bd13253.png)   
判断增加Render.isConchWebGL
