---
title: "Object pool usage"
description: "During project development, many objects are created and removed, such as role-attack bullets, creation and removal of special effects, NPC (non-player roles) extinguished and refreshed, and in the process of creation, very expendable performance, especially in large numbers, can create the Caden phenomenon."
slug: "basics/common/pool"
---

<span id="一概述"></span>

## 1. Overview

During project development, many objects are created and removed, such as role-attack bullets, creation and removal of special effects, NPC (non-player roles) extinguished and refreshed, and in the process of creation, very expendable performance, especially in large numbers, can create the Caden phenomenon.

So we can avoid creating a lot of objects by using the object pool. If we put them in a pool every time we've finished using them, like monsters, bullets, etc., monsters are killed, they don't need to be used, they can be put in a pool, they can be taken directly from the pool at the next use, and the object pool doesn't have to be created.

The advantage of the object pool is to reduce the expense of instantite objects and allow them to be reused, reducing the chances of new memory allocation running with the garbage collection. The other object is not removed immediately from the memory, and the garbage collection mechanism is used only if it is considered to be inadequate and time-consuming, which is likely to cause the karden phenomenon. Using the object pool will reduce the object of the program and improve the speed and stability of the program.

And then we'll see how we're using the object pool in LayaAir.



<span id="二对象池-pool"></span>

<span id="2-object-pool-pool"></span>


## II. Object pool

Pool is the object pool class, which is used for storage and reuse of objects. Use the object pool rationally to reduce costs created by objects and avoid frequent garbage reporting, thereby optimizing the flow of games.

<span id="21-获得一个对象池"></span>

<span id="21-obtain-an-object-pool"></span>


### 2.1 Get an object pool

```typescript
    /**
     * Object poll by object type identifier character.
     * @param sign object type identifier character.
     * @return  object pool 。
     */
    static getPoolBySign(sign: string): any[] {
        return Pool._poolDic[sign] || (Pool._poolDic[sign] = []);
    }
```

Laya.Pool It is marked and managed by object type identifiers, i. e. by a string name. If this is not used in the object pool system, an identifier is created. So we can also define multiple objects by marking. For example, an attack bullet is an object pool, and the NPC player is an object pool.

So, when we want to use an object pool, we need to call it in code:

```typescript
let bulletPool = Laya.Pool.getPoolBySign("Bullet");
```

With object pool, we can see the current situation of the object pool, for example, the number of objects in the object pool, the continued addition of objects, etc.

```typescript
let bulletPool = Laya.Pool.getPoolBySign("Bullet");
// View the number of objects in the current object point
console.log( bulletPool.length );

if( bulletPool.length == 0 )
{
	// Put the bullet in the object pool.
	pool.push( new Bullet() );
}	
```



<span id="22-清理一个对象池"></span>

<span id="22-clean-up-an-object-pool"></span>


### 2.2 Clear an object pool

```typescript
    /**
     * Clears the object of the object pool.
     * @param sign object type identifier character.
     */
    static clearBySign(sign: string): void {
        if (Pool._poolDic[sign]) Pool._poolDic[sign].length = 0;
    }
```

In the game, for example, when there is no need for bullets at the end of a battle, we can clear the code for the object pool:

```typescript
Laya.Pool.clearBySign("Bullet");
```



<span id="23-从池中获得对象"></span>

### 2.3 Obtain objects from the pool

<span id="231-通过标识获得"></span>

<span id="231-obtained-by-identification"></span>


#### 2.3.1 Acquisition by marking

```typescript
    /**
     * Gets a stored object of this type from the object type identifier character that is passed on to the object type, and returns null if the object is not of this type in the object type.
     * @param sign object type identifier character.
     * An object of this type in @return object poll, returns null if no object of this type is found in object pool.
     */
    static getItem(sign: string): any {
        var pool: any[] = Pool.getPoolBySign(sign);
        var rst: any = pool.length ? pool.pop() : null;
        if (rst) {
            rst[Pool.POOLSIGN] = false;
        }
        return rst;
    }
```

This is the most basic operation, where an object is given as an example, and if the object is no longer available in the object pool, returns null using the following code:

```typescript
let bullet = Pool.getItem("Bullet");
```

At this point, if the target is null, then we should consider that there are two situations:

1. For objects that need to be created with special frequency, or the process of creating the object is more expendable, we can precreate a group of objects during the loading of the scene and place them in the object pool.

```typescript
// First time to create a bullet
let bulletPool = Laya.Pool.getPoolBySign("Bullet");
// Creates 10 bullet objects and puts them in object pool
for( var i = 0 ; i < 10 ; i++ )
{
    // Create a bullet
    let bullet = new Bullet();
    bulletPool.push( bullet );
}
// When necessary, you can take a bullet object from an object
let bullet = Pool.getItem("Bullet");
```

2. For creating objects, we can create objects by the following method and put objects in the object pool at any time

<span id="232-通过标识获得没有则创建"></span>

<span id="232-obtain-through-identification-create-if-not"></span>


#### 2.3.2 Acquisition through marking and creation without

```typescript
    /**
     * <p> An example of an object that captures the type of identifier in the object type of the object type of the type</p>
     * <p> When objects without such type of identification are in the object object object of the object pool, a new object returns. </p>
     * @param sign object type identifier character.
     * @paramcreateFun is the method used to create this type of object.
     * @paramcaller this object
     * @return an object of this type of identification.
     */
    static getItemByCreateFun(sign: string, createFun: Function, caller: any = null): any {
        var pool: any[] = Pool.getPoolBySign(sign);
        var rst: any = pool.length ? pool.pop() : createFun.call(caller);
        rst[Pool.POOLSIGN] = false;
        return rst;
    }
```

On the basis of the above, if there are no objects in the object field, this method can be used at any time to create objects:

```typescript
let bullet = Laya.Pool.getItemByCreateFun("Bullet", function()
{
	// Create a bullet
    let bullet = new Bullet();
    // Got the bullet.
    var pool = Laya.Pool.getPoolBySign("Bullet");
    // Put a bullet in the object pool, or not in the object pool, according to the demand of the developer
    pool.push( bullet );
    // Return to the bullet object.
    return bullet;
});
```



<span id="24-回收对象到池中"></span>

<span id="24-recycle-objects-into-the-pool"></span>


### 2.4 Recovery objects to the pool

<span id="241-通过对象进行回收"></span>

<span id="241-recycling-through-objects"></span>


#### 2.4.1 Recovery by object

```typescript
    /**
     * Places the object in the object pool of the corresponding type identification.
     * @param sign object type identifier character.
     * @paramitem object.
     */
    static recover(sign: string, item: any): void {
        if (item[Pool.POOLSIGN]) return;
        item[Pool.POOLSIGN] = true;
        Pool.getPoolBySign(sign).push(item);
    }
```

For example, in a battle for the game, when the bullet from the object pool has ended its life cycle, we can recover the object of the bullet by code to the object pool:

```typescript
Laya.Pool.recover("Bullet", bullet);
```



<span id="25-通过类名获得和回收对象"></span>

<span id="25-obtain-and-recycle-objects-through-class-names"></span>


### 2.5 Obtain and recover objects by class name

Often, in the process of making a complex system architecture, it's a good way to get and recover objects by using a class name.

<span id="251-通过类名获得对象"></span>

<span id="251-obtaining-objects-through-class-names"></span>


#### 2.5.1 Obtain objects by class name

```typescript
    /**
     * <p> An example of an object that captures the type of identifier in the object type of the object type of the type</p>
     * <p> When objects that do not have such a type of identifier in the object object poll, a new object returns, depending on the type of input. </p>
     * @param sign object type identifier character.
     * @paramcls is used to create a class of this type of object.
     * @return an object of this type of identification.
     */
    static getItemByClass<T>(sign: string, cls: new () => T): T {
        let rst: any;
        let pool = Pool.getPoolBySign(sign);
        if (pool.length)
            rst = pool.pop();
        else
            rst = new cls();
        rst[Pool.POOLSIGN] = false;
        return rst;
    }
```

<span id="252-根据类名进行回收"></span>

<span id="252-recycling-based-on-class-name"></span>


#### 2.5.2 Recovery by class name

```typescript
    /**
     * Recovery according to class name and, if class name is used for recovery, no recovery
     * Specific examples of @param instance class
     */
    static recoverByClass(instance: any): void {
        if (instance) {
            var className: string = instance["__className"] || instance.constructor._$gid;
            if (className) Pool.recover(className, instance);
        }
    }
```

With these two corresponding approaches, we can focus on the creation and recovery of each object without the code, just the internal logic of the object. For example, there are many skill effects in the combat, and we can manage each special utility in a uniform way:

```typescript
export class EffectA {    
    
    constructor() {
        super();
    }
    
    static create(): EffectA {
		Pool.createByClass(EffectA);
	}

    recover(): void {
    	Pool.recoverByClass(this);
    }
    
}

export class EffectB {    
    
    constructor() {
        super();
    }
    
    static create(): EffectB {
		Pool.createByClass(EffectB);
	}

    recover(): void {
    	Pool.recoverByClass(this);
    }
    
}
```



In summary, the Pool provided by Laya is a more basic object poll, and the developmenter can expand the use of the object poll according to its own needs, thus making it easier to achieve more complex object management.