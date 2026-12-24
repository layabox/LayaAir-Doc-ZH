---
title: "Random"
description: "The LayaAir engine provides two random number generators with seeds, Rand and RandX, supporting re-emerible random sequences."
slug: "basics/common/math/random"
---

The LayaAir engine provides two random number generators with seeds, `Rand` and `RandX` to support re-emerging random sequences.

<span id="一概述"></span>

## 1. Overview

Unlike `Math.random()`, these two classes use seed initialization, **The same torrent produces the same random sequence**.

| Classes | Torrent | Source Position | Characteristics |
|---|------|---------|------|
| `Rand` | 32 unsigned integer | `laya/maths/Rand.ts` | Lightly fast. |
| `RandX` | 128-digit array (4 digits) | `laya/d3/math/RandX.ts` | Xorshift based, higher quality |

<span id="二rand"></span>

## II. RAND

<span id="21-创建与使用"></span>

### 2.1 Creation and use

```typescript
let rand = new Laya.Rand(12345);   // Torrent

rand.getFloat();        // [0, 1) Floats
rand.getSignedFloat();  // [-1, 1) Floats
rand.getUint();         // Unsigned 32-digit integer
```

<span id="22-种子控制"></span>

### 2.2 Torrent control

```typescript
// Fetch/set torrents
let seed = rand.seed;
rand.seed = 54321;      // Reset Random Sequence

// seeds  property （Uint32Array）
let seeds = rand.seeds;
```

<span id="23-静态工具方法"></span>

### 2.3 Static tool methodology

```typescript
// Retrieve unsigned 32-digit integer [0,1) floating points
let f = Laya.Rand.getFloatFromInt(rand.getUint());

// Fetched from unsigned 32-digit integer [0,255] bytes
let b = Laya.Rand.getByteFromInt(rand.getUint());
```

<span id="三randx"></span>

## III RandX

Based on xorshift algorithms, 128 bits of torrents are used and the random quality is higher.

```typescript
// The array of four digits for the torrent
let randx = new Laya.RandX([1, 2, 3, 4]);

randx.random();      // [0, 1) Floats
randx.randomint();   // returns 2x32-digit array

// Global default example (time-based feed)
let globalRand = Laya.RandX.defaultRand;
let r = globalRand.random();
```

<span id="四常用工具函数"></span>

## IV. USE OF ROLE FUNCTIONS

<span id="41-范围随机"></span>

### 4.1 Random scope

```typescript
function randomRange(rand: Laya.Rand, min: number, max: number): number {
    return min + rand.getFloat() * (max - min);
}

function randomInt(rand: Laya.Rand, min: number, max: number): number {
    return Math.floor(min + rand.getFloat() * (max - min + 1));
}
```

<span id="42-随机数组元素"></span>

### 4.2 Random array elements

```typescript
function randomElement<T>(rand: Laya.Rand, arr: T[]): T {
    return arr[Math.floor(rand.getFloat() * arr.length)];
}
```

<span id="43-随机方向向量"></span>

### 4.3 Random direction

```typescript
function randomDirection(rand: Laya.Rand): Laya.Vector3 {
    let v = new Laya.Vector3(
        rand.getSignedFloat(),
        rand.getSignedFloat(),
        rand.getSignedFloat()
    );
    Laya.Vector3.normalize(v, v);
    return v;
}
```

<span id="五应用示例"></span>

## Examples of application

<span id="51-可复现的关卡生成"></span>

### 5.1 Recoverable level generation

```typescript
function generateLevel(levelId: number): void {
    let rand = new Laya.Rand(levelId);  // Same ID → Same result
    for (let i = 0; i < 50; i++) {
        let x = rand.getSignedFloat() * 100;
        let z = rand.getSignedFloat() * 100;
        let type = Math.floor(rand.getFloat() * 3);
        spawnObstacle(x, z, type);
    }
}
```

<span id="52-战斗概率"></span>

### 5.2 Probability of combat

```typescript
function isCritical(rand: Laya.Rand, critRate: number): boolean {
    return rand.getFloat() < critRate;
}

function randomDamage(rand: Laya.Rand, baseDamage: number): number {
    let factor = 0.9 + rand.getFloat() * 0.2;  // ~10% floating
    return Math.round(baseDamage * factor);
}
```
