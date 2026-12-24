---
title: "Easing"
description: "The greatest use of tweening is in the motion performance of design. It can realistically simulate the motion phenomena in real life by combining principles of physics, mathematics, etc., which is more in line with natural laws and human cognition. It enables objects to interact according to the expected behavior of users, providing a continuous experience. Tween animations are quite common in game development and are one of the important factors to enhance the game UI experience, such as the pop-up and closing of dialog boxes, the appearance and disappearance of button animations, and the flying of items into the backpack, etc."
slug: "basics/common/tween"
---

<span id="一概述"></span>

## 1. Overview

The greatest use of tweening is in the motion performance of design. It can realistically simulate the motion phenomena in real life by combining principles of physics, mathematics, etc., which is more in line with natural laws and human cognition. It enables objects to interact according to the expected behavior of users, providing a continuous experience. Tween animations are quite common in game development and are one of the important factors to enhance the game UI experience, such as the pop-up and closing of dialog boxes, the appearance and disappearance of button animations, and the flying of items into the backpack, etc.

In previous versions, the LayaAir engine provided the Tween easing class and the Ease class to achieve the effect of tweening.

Starting from the LayaAir 3.3 version, the Tween system has undergone comprehensive optimization and upgrading. These changes include compatibility with common usages such as Laya.Tween.to and Laya.Tween.from, maintaining most of the API unchanged, but no longer supporting the non-mainstream new Tween() usage.

The types of tweening attributes not only support number but also add support for Vector2, Vector3, Vector4, Color, Point, and string-form color values. The new Tween object is designed to be very lightweight, so it is not reused by default to avoid problems caused by object reuse. In addition, the new system no longer uses Handler, thus eliminating the confusion caused by Handler reuse. At the same time, the improved Tween system supports more options and serial and parallel task functions, providing developers with a more flexible and powerful tool to achieve the desired animation effect.



<span id="二ease"></span>

<span id="2-ease"></span>


## II. Ease



`Ease` Classes define a large number of buffer functions to achieve `Tween` The specific buffer effect of the animation. The Tween class of the LayaAir engine is used in conjunction with the Ease class, which basically meets the buffer effect requirements of the game development.

We mainly look at the following easing effects to understand:



<span id="21-匀速运动linearin"></span>

### 2.1 Uniform motion (linearIn)



In rare cases, uniform motion will be used, which will appear stiff. It does not conform to the laws of the physical world. In a real state of motion, the speed of an object will change with the state of motion.

![2-1-1](/zh/3.0/basics/common-tween-1.webp)



<span id="22-加速运动expoin"></span>

<span id="22-accelerated-motion-expoin"></span>


### 2.2 Acceleration (expoIn)



Start the movement at zero velocity and then increase the speed as you execute.

![2-2-1](/zh/3.0/basics/common-tween-2.webp)



<span id="23-快速加速运动strongin"></span>

<span id="23-fast-accelerated-motion-strongin"></span>


### 2.3 Rapid acceleration (strongIn)



Start the movement at zero velocity and then speed it up as you execute

![2-3-1](/zh/3.0/basics/common-tween-3.webp)



<span id="24-往后再反向backin"></span>

<span id="24-backward-and-then-reverse-backin"></span>


### 2.4 BackIn

Start by moving backwards, then move in the opposite direction toward the target

![2-4-1](/zh/3.0/basics/common-tween-4.webp)



<span id="三tween"></span>

<span id="3-tween"></span>


## III. Tween

<span id="31-基础用法"></span>

### 3.1 Basic Usage

When using the new version of the Tween system, developers no longer need to pass complex parameters within a method. They only need to add or remove the corresponding methods to the code according to the requirements of the program design. This design makes the code concise and clear and is easy to modify.

Next, let's take a look at a piece of code. This code provides a basic usage example of Tween:

```typescript
   /**
    * Create a base-based buffer
    * A Sprite for a 2D sprite
    */
	Laya.Tween.create(aSprite).duration(1000).to("x", 500).to("y", 300);
```

Add this code to the script on the node, run it and view the effect, as shown in Figure 3-1-1:

![3-1-1](/zh/3.3/basics/common-tween-3-1-1.webp)

(Figures 3-1-1)

Let's explain this code:

**1.** Use the `create()` method to create a buffer that can be passed on to the object of the buffer as a parameter:

```typescript
        /**
         * @zh Creates a new slow object. Use returned objects to set the slow-down property and other options.
         * If you do not want to tween to be executed immediately, you can call Pause and call resume later.
         * @param target slows the target object. You can be empty.
         * @param lifecycleOwner Life cycle object, the buffer will automatically stop when destroyed. Normally, if the target of the task has destroyed object, this will not need to be set. If the target of the task does not have detroyed object, this will be set.
         * @returns returns a Tween object.
         */
         static create(target?: any, lifecycleOwner?: { destroyed: boolean; }): Tween;
```

If the target object of the tween is not an object with a lifecycle, such as a Transform3D, we can additionally pass a parameter to tell the underlying layer its associated lifecycle object.



**2.** Set the duration of the buffer by `duration()` in milliseconds:

```typescript
        /**
         * @zh Sets the duration of the current task.
         * @paramvalue duration in milliseconds.
         * @returnTween objects.
         */
        duration(value: number): this;
```



**3. ** Use the `to()` method to set the slow-down property:

```typescript
        /**
         * @zh buffer object's compliance to specified value.
         * The type of program can be a number, string, boolean value, Vector2, Vector3, Vector4, Col. If a string is a string, the color value is implied.
         * @param propName title.
         * @param value target.
         * @returnTween objects.
         */
        to(propName: string, value: any): this;
```

In addition to the `to()` method, there are `from()` and `go()` methods that can be used to set the buffers, property:

```typescript
        /**
         * @zh buffer object's compliance from specified to current value.
         * @param propName title.
         * The type of program can be a number, string, boolean value, Vector2, Vector3, Vector4, Col. If a string is a string, the color value is implied.
         * @param value target.
         * @returnTween objects.
         */
        from(propName: string, value: any): this;

        /**
         * @zh buffer object 's compliance from the specified start value to the specified end value.
         * @param propName title.
         * The type of program can be a number, string, boolean value, Vector2, Vector3, Vector4, Col. If a string is a string, the color value is implied.
         * @param startValue start value.
         * @param endValue end value.
         * @returnTween objects.
         */
        go<T>(propName: string, startValue: T, endValue: T): this;
```

There are many other methods in Tween to achieve various effects. They are not listed here. Developers in need can refer to the API documentation.



<span id="32-生命周期"></span>

### 3.2 Lifecycle

You can call the slower.`kill()` method to pre-empt the suspension. If saved `create()` The Tween object returned by the method, which calls directly on Tween `kill()`. In addition, it can also be adopted `Laya.Tween.getTween()` Or...`Laya.Tween.getTweens()` method to query the buffer of the object association.

```typescript
        //The first buffer on the fetch object
		let tween = Tween.getTween(aSprite);
        if (tween != null)
            tween.kill();

		//Get all buffers on objects
        let tweens = Tween.getTweens(sSprite);
        tweens.forEach(tween => tween.kill());
```

`kill()` Method has an optional parameter, complete, which means when called `kill()` Whether to set each program to the final state when the slow-down ends earlier. For example, if there is a buffer that slows x coordinates to 500, call when running to x=250 `kill()`, the x coordinates will be maintained at 250; if called `kill(true)`, the x coordinates will be set to 500 immediately.

Call `kill(true)`:

![3-2-2](/zh/3.3/basics/common-tween-3-2-2.webp)

Call `kill(false)`:

![3-2-1](/zh/3.3/basics/common-tween-3-2-1.webp)

If the target object of the tween is destroyed, the tween will immediately end.

```typescript
        Laya.Tween.create(aSprite).duration(1000).to("x", 100)

        aSprite.destroy(); //It'll be over immediately.
```

If the target object of the tween is not an object with a lifecycle, such as a Transform3D, we can additionally pass a parameter to tell the underlying layer its associated lifecycle object.

```typescript
        Laya.Tween.create(aCube.transform, aCube).duration(1000).to("x", 100)

        aCube.destroy(); //And the suspension will end immediately.
```



<span id="33-回调函数"></span>

### 3.3 Callback Functions

The Tween system supports three types of callbacks: start callback, update callback, and end callback.

**Start echo.**: At the beginning of the pause,`onStart()` It's called, and it's important to note.`delay()` The method will delay the start of the buffer if the developer is called `delay()` Method, the slow startback will be implemented after the delay.

```typescript
        Laya.Tween.create(aSprite).duration(1000).to("x", 100)
			//2000 milliseconds before the onStart method is called.
			.delay(2000)
			//Start echo.
            .onStart(tweener => {
            	//Set x to a final value of 200 in start-up returns
                tweener.endValue.set("x", 200);
            });
```

**Update Return**: Every time you update the buffer, `onUpdate()` is called. The following section of the code opens a purely calculated buffer with the effect to be achieved by the develpper in the onupdate.

```typescript
        //Create Pure Calculator Bression
		Laya.Tween.create(null).duration(1000).go(null, 0, 1000)
			//Update Return
            .onUpdate(tweener => {
                let value = tweener.value.get(null);
                //You know, developer can do something here.
            });
```

**Ends the callback.**: At the end of the buffer, `then()` will be called, and the developer will set the corresponding logic. It is important to note that when the `kill()` method is called, if the parameter value is True, the callback is also called.

```typescript
        //Create a buffer
		let tween = Laya.Tween.create(aSprite).duration(1000).to("x", 0)
			//Ends the callback.
            .then(this.onComplete, this);

		//I'm also going to implement the then() method.
        if (tween != null)
            tween.kill(true);
```



<span id="34-缓动函数"></span>

### 3.4 Easing Functions

The rate of change in the value of the adjustment can be achieved by setting a buffer function in `ease()`.

```typescript
    //When using the Easy() method, you can enter a buffer function as a parameter
	Laya.Tween.create(aSprite).duration(1000).to("x", 600).ease(Laya.Ease.cubicOut);


	//You can also use function names directly
	Laya.Tween.create(aSprite).duration(1000).to("x", 600).ease("cubicOut");
```

The running effect is as shown in the figure. It can be seen that the object starts to move at a relatively fast speed and gradually slows down during the movement:

![3-4-1](/zh/3.3/basics/common-tween-3-4-1.webp)



Some of the buffer functions may have additional parameters. The develpper can enter these parameters in the `ease()` method. For example, the `elasticOut()` method can set extra elastic ranges and effective times.

```typescript
    //Transfer parameters for the buffer function
	Laya.Tween.create(aSprite).duration(1000).to("x", 600).ease("elasticOut", 5);
```



Developers can also customize the easing function

```typescript
	//Call custom déveloper slow function
	Laya.Tween.create(aSprite).duration(1000).to("x", 600).ease(myEase);

	//Custom buffer function for developer
	function myEase(t: number, b: number, c: number, d: number) : number {
    	//...
	}
```



<span id="35-串行和并行"></span>

### 3.5 Serial and Parallel

This section focuses on two approaches: `chain()` and `parallel()`.

`chain()`: When a developer wants to execute multiple buffer effects in sequence, the `chain()` method is used, which binds multiple buffers together and executes them sequentially. For example, a developer wants to move aSprite 's x within 1 seconds to 600 and then moves y to 400 within two seconds, so that the code is set:

```typescript
	//Combine two buffer effects
	Laya.Tween.create(aSprite).duration(1000).to("x", 600)
    	.chain().duration(2000).to("y", 400);
```

The running effect is as follows: 

![3-5-1](/zh/3.3/basics/common-tween-3-5-1.webp)



`chain()` The method by default inherits the previous slow target, and the target can change itself, for example:

```typescript
	//Move aSpritex to 600 in 1 second and then bSpritey to 400 in 2 seconds.
	Laya.Tween.create(aSprite).duration(1000).to("x", 600)
    	.chain(bSprite).duration(2000).to("y", 400);
```

![3-5-2](/zh/3.3/basics/common-tween-3-5-2.webp)



`parallel()`: In general, if we need to slow more than one step at a time, we need to call on a continuous basis `to()`, `from()` or `go()`. But these methods all share the same object, duration, buffer functions, etc., such as we call `duration(1000)`, all of which last for one second; if we want a two-second duration of the buffer then the `parallel()` method is used. `parallel()` method allows multiple buffers to be executed in parallel, and each buffer can set different options. Example code is as follows:

```typescript
        //This code uses a string and parallel approach.
        Laya.Tween.create(aSprite).duration(1000).to("x", 600)
            .parallel().duration(2000).to("y", 400)
            .chain().duration(1000).to("visible", false);
```

The above example achieves moving x to 600 within 1 second and moving y to 400 within 2 seconds simultaneously. After these two tweens are completed, delay for 1 second to execute visible = false.

![3-5-3](/zh/3.3/basics/common-tween-3-5-3.webp)



Note that using the `kill()` method will terminate the entire buffer, including all collusive and parallel tasks. If you need to terminate a single task, you can use FindTweener to get one of the objects.

```typescript
        //Create a buffer and add a name to the buffer
		let tween = Laya.Tween.create(aSprite).name("first").duration(1000).to("x", 100)
            .chain().duration(2000).to("y", 100);

		//Buffer by name
        let tweener = tween.findTweener("first");
        if (tweener != null) //需要判空，因为如果这段缓动已经执行完毕，会返回null
            tweener.kill(); //Will terminate this pause and immediately implement the next one.
```



<span id="36-自定义插值函数"></span>

### 3.6 Custom Interpolation Functions

♪ Developer can pass ♪`interp()` Method to set a custom interpolation function. The engine has built several special interpolation functions to achieve some of the usual needs.

<span id="361-震动效果"></span>

#### 3.6.1 Vibration Effect

The effect of shaking an object over a period of time is achieved by using the `Laya.Tween.shake` interpolation function. The vibration effect is not final, so the x end parameter in the `to()` method is passed on to 0.

```typescript
        //Create a buffer
        Laya.Tween.create(aSprite).duration(1000).to("x", 0)
            //Vibration effect through interpolation function
            .interp(Laya.Tween.shake, 10);
```

The running effect is as follows:

![3-6-1-1](/zh/3.3/basics/common-tween-3-6-1-1.webp)

<span id="362-分离颜色通道插值"></span>

#### 3.6.2 Separate Color Channel Interpolation

When performing tweening on color values of integer type or string type, the desired effect may not be obtained. For example, from 0x000000 to 0xFF0000, the red color does not deepen gradually as expected but various colors appear in the middle, as shown in the figure:

![3-6-2-1](/zh/3.3/basics/common-tween-3-6-2-1.webp)



In this case, the colour channel needs to be separated and calculated for each channel; the built-in function of interpolation in the engine `Laya.Tween.seperateChannel` can achieve this requirement.

```typescript
        //Create a buffer
        Laya.Tween.create(aImage).duration(1000).go("color", "#000000", "#FF0000")
            //Separate colour channel through the interpolation function
            .interp(Laya.Tween.seperateChannel);
```

The running effect is as follows:

![3-6-2-2](/zh/3.3/basics/common-tween-3-6-2-2.webp)

<span id="363-曲线路径"></span>

#### 3.6.3 Curve Path

The developer function `Laya.Tween.useCurvePath` can be used to move the object along the path by using the built-in interpolation function. Paths can consist of one or more straight lines, a secondary Bézier curve, a three Bézier curve and a B-square curve. When this interpolation is used, the to/from/go entry starts and ends are ignored, and coordinates are sampled entirely from the curve.

```typescript
        //Create a Path
		let path = new Laya.CurvePath();
        path.create(
            //Set Point on Path
            Laya.PathPoint.create(0, 0, 0),
            Laya.PathPoint.create(-6, 1, 1),
            Laya.PathPoint.create(3, 3, 3),
        );

		//Create a buffer
        Laya.Tween.create(aCube.transform, aCube)
            .duration(2000)
            .to("localPosition", Laya.Vector3.ZERO)
			//Sets an interpolation function that allows objects to move along curve paths
            .interp(Laya.Tween.useCurvePath, path)
```

The running effect is as follows:

![3-6-3-1](/zh/3.3/basics/common-tween-3-6-3-1.gif)

















