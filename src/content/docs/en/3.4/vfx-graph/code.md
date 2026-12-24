---
title: "Controlling VFX with Code"
description: "Use the code to drive the running hours VFX: obtain VisualEffect component, play control, dynamic reading and writing level property, send events, receive Output Event echoes, custom Spawn returns and binding sources SkinnedMesh, with complete minimum example and Quick Checksheet API."
slug: "vfx-graph/code"
---

> This article deals with how to run with code-driven VFX: playback controls, dynamic changes, events, receptions. All API are based on the actual signature of the engine `VisualEffect.ts`.

> Code-controlled target is **`VisualEffect`  component** on the scene. `.vfx` After IDE has been compiled and hung up to node, run by the component.

---

<span id="1-获取-visualeffect-组件"></span>

## 1. Access VisualEffect

`VisualEffect` is the engine component. Get in node script on the hangup of the component:

```typescript
// Standard approach
const vfx = this.owner.getComponent(Laya.VisualEffect);

// The sound writing used in the project example (VisualEffect is an engine symbol, search under a coponent name)
private findVisualEffect(): any {
    const comps = (this.owner as any)._components;
    if (!comps) return null;
    for (const c of comps) {
        if (c && c.constructor?.name === "VisualEffect") return c;
    }
    return null;
}
```

> Reference: `LayaVFXSample/src/CustomSpawnerDemo.ts`, `OutputEventDemo.ts`, etc. Demo Script uses this mode.

---

<span id="2-播放控制"></span>

## 2. Playback control

| API | Signature | Role |
|---|---|---|
| `play()` | `play(): void` | Send `OnPlay` Event start generation (and trigger PreWarm) |
| `stop()` | `stop(): void` | Send `OnStop` Stop generation (the particles that exist continue to simulate death) |
| `pause` | `get/set pause: boolean` | Suspend/restore simulation (dt=0 at pause, reserve accumulated time) |
| `playRate` | `playRate: number`(default 1.0) | Multiply (0.5 = half speed, 2 = twice speed) |
| `advanceOneFrame()` | `advanceOneFrame(): void` | Step forward one frame. (Playing) |

```typescript
const vfx = this.owner.getComponent(Laya.VisualEffect);
vfx.play();            // Start
vfx.playRate = 0.5;    // Half speed.
vfx.pause = true;      // Pause
vfx.pause = false;     // Restore
vfx.stop();            // Stop
```

---

<span id="3-基础字段"></span>

## 3. Basic fields

| Fields | Signature | illustrate |
|---|---|---|
| `asset` | `get/set asset: VFXAsset` | resources; auto-initiating the system when assigned |
| `randomSeed` | `randomSeed: number`(default 0) | Random torrents (effective at `resetSeedOnPlay=false`, recreated) |
| `resetSeedOnPlay` | `resetSeedOnPlay: boolean`(default true) | Whether to reset torrents for each play |
| `initialEvent` | `get/set initialEvent: string` | Initial Event Name (by default, the attachment `initialEventName`） |
| `mainCamera` | `get/set mainCamera: Camera` | Main camera (billboard towards calculation, default automatic scene master camera) |

---

<span id="4-动态读写图级属性property"></span>

## 4. Dynamic reading and writing level

Applies Blackboard to the production of `Exposed=true`. **Selecting the corresponding method by type**:

| API | Signature |
|---|---|
| Float | `setPropertyFloat(name: string, value: number): void` |
| Vec2 | `setPropertyVec2(name: string, x: number, y: number): void` |
| Vec3 | `setPropertyVec3(name: string, x: number, y: number, z: number): void` |
| Vec4 / Color | `setPropertyVec4(name: string, x: number, y: number, z: number, w: number): void` |

```typescript
vfx.setPropertyFloat("EmissionRate", 25);
vfx.setPropertyVec3("WindDir", 1, 0, 0);
vfx.setPropertyVec4("TintColor", 1, 0, 0, 1);   // Color with Vec4 (rgba)
```

> `name` must match the property name in Blackboard. Color has no special set method to pass rgba by `setPropertyVec4`.
> This is... IDE Component **Properties Override Panel**（[Diagram and Component](/vfx-graph/graph-and-components/#5-properties-override-面板组件-inspector)) is the same set of mechanisms - the values that are ticked in the panel are also applied through these methods.

<span id="绑定外部-gpu-缓冲"></span>

### Blink external GPU buffer

```typescript
setBuffer(name: string, buffer: Laya.DeviceBuffer): void
```
To bind external `DeviceBuffer` to the map `sampleGraphicsBuffer` Superator for custom-defined data-driven particles (reference `src/GraphicsBufferDemo.ts`).

---

<span id="5-发送事件"></span>

## 5. Sending events

Except for `OnPlay`/ `OnStop`, a self-defined event can be triggered (Event node custom name for Turica):

| API | Signature | illustrate |
|---|---|---|
| Press ID | `sendEvent(id: number, attribute?: VFXEventAttribute): void` | id by `Shader3D.propertyNameToID(name)` |
| By name | `sendEventByName(name: string, attribute?: VFXEventAttribute): void` | Direct Event Name |
| Create Load | `createEventAttribute(): VFXEventAttribute` | Create Event Attached to Property Object |

```typescript
// Simple Trigger
vfx.sendEventByName("Explode");

// Bring load trigger (Source compliance for Spawn/ Initialize)
const attr = vfx.createEventAttribute();
attr.setVector3("position", hit.x, hit.y, hit.z);
attr.setFloat("size", 2.0);
vfx.sendEventByName("Explode", attr);
```

**VFXEventAttribute Value setting method**：`setFloat / setVector2 / setVector3 / setVector4 / setBool / setInt / setUint`。

---

<span id="6-接收-output-event-回调gpu--cpu"></span>

## 6. Receiving Output Event echo(GPU → CPU)

It's in the figure. **Output Event** The particle-activated event will shift back and forth at Context. CPU (usually 1-2 frames delayed, due to GPU readback. `outputEventReceived` Echo:

```typescript
vfx.outputEventReceived = (args) => {
    // Args field:
    //   eventName: string — Output Event event name
    //   particleId: number — source particle id
    //   position: number[]  — [x, y, z]
    //   velocity: number[]  — [vx, vy, vz]
    //   age: number, lifetime: number
    //   color: number[]     — [r, g, b, a]
    //   size: number
    if (args.eventName === "OnHit") {
        this.spawnDecal(args.position[0], args.position[1], args.position[2]);
    }
};

// Unmount
vfx.outputEventReceived = null;
```

> Typical uses: Particle drops, hit-and-flash, pyrotechnic point generation of secondary effects (CPU side logic). Reference `src/OutputEventDemo.ts`.

---

<span id="7-自定义-spawn-回调脚本驱动生成数量"></span>

## 7. Custom Spawn echo (script driver-generated quantity)

When using **Custom Spawner** Block (with Callback Name), code to determine how much each frame is generated:

```typescript
setCustomSpawnCallback(name: string, callback: IVFXCustomSpawnCallback): void
clearCustomSpawnCallback(name: string): void
```

```typescript
// Echo signature: (state, dt) = > the number of particles to be generated by this frame
vfx.setCustomSpawnCallback("onClick", (state, dt) => {
    const base = 40 * dt;          // Basics per second 40
    const burst = this._pending;   // The number of eruptions in the mouse click queue
    this._pending = 0;
    return base + burst;
});

// node destruction cleanup
vfx.clearCustomSpawnCallback("onClick");
```

> `name` Callback Name for Block. Reference `src/CustomSpawnerDemo.ts` (click on screen to spray a particle).

---

<span id="8-绑定-skinnedmesh-源粒子贴骨骼动画角色"></span>

## 8. Binding source SkinnedMesh (particle sticker skelletal animation role)

When the graph is used in`sampleSkinnedMeshXxx` Operator, the code is used to register the scene in SkinnedMeshRenderer:

```typescript
setSkinnedMeshSource(name: string, renderer: SkinnedMeshRenderer): void
clearSkinnedMeshSource(name: string): void
```

```typescript
const smr = monkey.getComponent(Laya.SkinnedMeshRenderer);
vfx.setSkinnedMeshSource("monkey", smr);   // "monkey" is the same as Superior 's Source Name
```

> Use: The particles are placed on the character surface with the skelletal animation movement (dissolved/hit Mars). Reference `src/SampleSkinnedMeshDemo.ts`.

---

<span id="9-完整最小代码示例"></span>

## 9. Full minimum code example

```typescript
const { regClass } = Laya;

@regClass()
export class MyVfxController extends Laya.Script {
    declare owner: Laya.Sprite3D;
    private _vfx: Laya.VisualEffect;

    onStart(): void {
        this._vfx = this.owner.getComponent(Laya.VisualEffect);
        this._vfx.play();
        this._vfx.setPropertyFloat("EmissionRate", 50);

        // Receiving particle hits
        this._vfx.outputEventReceived = (args) => {
            console.log("hit at", args.position);
        };
    }

    // Activate an outbreak when clicking
    onClick(): void {
        this._vfx.sendEventByName("Burst");
    }

    onDestroy(): void {
        if (this._vfx) this._vfx.outputEventReceived = null;
    }
}
```

---

<span id="api-速查表"></span>

## API Check it out.

| Classification | API |
|---|---|
| Play | `play()` / `stop()` / `pause` / `playRate` / `advanceOneFrame()` |
| Fields | `asset` / `randomSeed` / `resetSeedOnPlay` / `initialEvent` / `mainCamera` |
| Attributes | `setPropertyFloat/Vec2/Vec3/Vec4(name, ...)` / `setBuffer(name, buffer)` |
| Events | `sendEvent(id, attr?)` / `sendEventByName(name, attr?)` / `createEventAttribute()` |
| Reverse | `outputEventReceived = (args) => {...}` |
| Custom Generate | `setCustomSpawnCallback(name, cb)` / `clearCustomSpawnCallback(name)` |
| Moi-Yun | `setSkinnedMeshSource(name, renderer)` / `clearSkinnedMeshSource(name)` |

---

<span id="下一步"></span>

## Next

[Property Detailed:](/vfx-graph/operator/) (second instalment)
[Example Validation Index](/vfx-graph/examples/) (second instalment)
