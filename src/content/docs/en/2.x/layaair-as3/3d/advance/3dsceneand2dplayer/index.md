---
title: "How to Use 3D Scene 2D Characters for Mixed Development"
description: "LayaAir 2.x tutorial on How to Use 3D Scene 2D Characters for Mixed Development."
slug: "layaair-as3/3d/advance/3dsceneand2dplayer"
draft: true
---

##### *version :2.2.0bate4   Update:2019-9-11*

The 3D coordinates are supported in Layaair3D for conversion to screen coordinates.

It needs to be used here. **Camera** Medium **viewport** It's a visual. `project` Converts a three-dimensional interface.

![](/zh/2.x/layaair-ts/3d-advance-pathfind-4-f751f687.png)<br>(Figure 1)

> Change position and zoom

Note the impact of the 2D fit-out model (.[Deco Address](https://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Advance&name=Secne3DPlayer2D)）

```typescript
//Change position
this._position.x = Math.sin(this.scaleDelta += 0.01)  * 2;
this._position.z = Math.cos(this.scaleDelta += 0.01) * 2;
//Change the position of the ball
this.sphere.transform.position = this._position;
//Calculating Position
this._camera.viewport.project(this._position, this._camera.projectionViewMatrix, this._outPos);
this._layaMonkey2D.pos(this._outPos.x / Laya.stage.clientScaleX, this._outPos.y / Laya.stage.clientScaleY);

this._layaMonkey2D.scaleX = this._layaMonkey2D.scaleY =  0.125 * this._position.z + 0.75;

```

![](/zh/2.x/layaair-ts/3d-advance-pathfind-5-9f3a60f8.gif)<br>(Figure 2)
