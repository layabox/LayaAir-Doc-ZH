---
title: "ECS - System: Built-in Methods of Component Scripts"
description: "In the LayaAir engine structure ECS (entity - component - system), the system is a logical processing module that drives the physical behaviour based on data supplied by component."
slug: "ide/customcomponent/system"
---

> Author：Charley

In the LayaAir engine structure ECS (entity - component - system), the system is a logical processing module that drives the physical behaviour based on data supplied by component.

When the developer has inherited the LayaAir class of component compript (`Laya.Script`), a range of life-cycle methods (e.g. `onAwake`, `onEnable`, `onUpdate`) and incident response methods (e.g. `onMouseDown`, `onMouseClick`, etc.) are available from the engine.**These built-in methods are used as logical implementation portals for the component process, corresponding to the logical part of the system in the ECS.] architecture.**

> If you want to know anything about ECS-component, go to [Component Decorator Description](/ide/customcomponent/decorators/)
>
> To understand **More comprehensive ECS-related knowledge**, jump to [Entity Component System](/basics/common/component/).



<span id="1脚本内置方法概述"></span>

## 1, outline of built-in method for script

Component script consists mainly of four components, namely, life cycle approach, mouse event method, keyboard event method, physical event method. As shown in Figure 1-1:

![](/zh/3.0/ide/uieditor-runtime-3-4.png)

(Figures 1-1)

<span id="2生命周期方法"></span>

<span id="2-lifecycle-methods"></span>


## 2. Life-cycle approach

In the LayaAir engine, lifecycle methods are a series of methods automatically called by the engine at specific stages throughout the entire process of a game object (such as scenes, characters, UI elements, etc.) from creation to destruction. These methods allow developers to execute specific code logic at different stages to control operations such as initialization, updating, rendering, and destruction of game objects.

For example, the `onEnable` method is called when the component is enabled, such as when node is added to the stage, and some initial actions are performed in this method, such as obtaining the component reference, setting the initial state, etc. The `onDestroy` method is called when the object is destroyed, and releases the resources that the object is using, such as memory, texire, etc., to avoid memory leakage and waste of resources. By using these life cycle methods, the develpper is better able to manage the status and behaviour of the object and improve the performance and stability of the game.

<span id="21-全部的生命周期方法列表"></span>

<span id="21-list-of-all-lifecycle-methods"></span>


### 2.1 List of all life-cycle approaches

The full life-cycle approach is shown in the following table:

| Name         | Condition                                                         |
| ------------ | ------------------------------------------------------------ |
| onAdded      | Added to node after calling, unlike Awake, even if node is not activated onAdded |
| onReset      | Reset component parameter to default value if this function is achieved, the component will be reset and automatically recovered to object pool to facilitate next recovery. If not reset, no recovery will be performed |
| onAwake      | Execute when the component is activated, all node and component are created and this method is executed only once |
| onEnable     | Execute after component is enabled, e. g. when node is added to the stage                     |
| onStart      | Only one execution before the first implementation of the onupdate.                     |
| onUpdate     | Do it on every frame update, try not to write large cycle logic here or use the GetComponent method. |
| onLateUpdate | Do it on each frame update, after the onupdate, and try not to write large loop logic here or use the getComponent method. |
| onPreRender  | Execute before rendering                                                 |
| onPostRender | Execute after rendering                                                 |
| onDisable    | Execute when component is disabled, e. g. after node is removed from stage                     |
| onDestroy    | Execute by calling node manually                                       |

<span id="22-在代码中使用生命周期方法"></span>

<span id="22-using-lifecycle-methods-in-code"></span>


### 2.2 Use of life-cycle approaches in codes

In the code, as long as we inherit Laya.Script, we can use the life-cycle method of the corresponding name directly, and the LayaAir engine automatically executes the corresponding method at a given time (e. g. node creation, enable, etc.).

Usage examples are as follows:

```typescript
const { regClass } = Laya;
@regClass()
export class NewScript extends Laya.Script {
	//Added to node after calling, unlike Awake, even if node is not activated onAdded
    onAdded(): void {
        console.log("Game onAdded");
    }

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        console.log("Game onAwake");
    }

    //Execute after component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        console.log("Game onEnable");
    }

    //Only one execution before the first execution of the update.
    onStart(): void {
        console.log("Game onStart");
    }

    //Do it on every frame update, try not to write large cycle logic here or use the GetComponent method.
    onUpdate(): void {
        console.log("Game onUpdate");
    }

    //Do it on each frame update, after the update, and try not to write large loop logic here or use the getComponent method.
    onLateUpdate(): void {
        console.log("Game onLateUpdate");
    }

    //Execute before rendering
    onPreRender(): void {
        console.log("Game onPreRender");
    }

    //Execute after rendering
    onPostRender(): void {
        console.log("Game onPostRender");
    }

    //Reset component parameter to default value if this function is achieved, the component will be reset and automatically recovered to object pool to facilitate next recovery. If not reset, no recovery will be performed
    onReset(): void {
        console.log("Game onReset");
    }

    //Execute when component is disabled, e. g. after node is removed from stage
    onDisable(): void {
        console.log("Game onDisable");
    }

    //Execute by calling node manually
    onDestroy(): void {
        console.log("Game onDestroy");
    }
}
```

Next is the script example of a physics game with "2D getting started example"`DropBox.ts` For example, the following is an example of the use of a life-cycle approach:

```typescript
const { regClass, property } = Laya;
import PhysicsGameMainRT from "../scence/physicsDemo/PhysicsGameMainRT";
/**
 * Drop box Script to achieve box collision and recovery process
 */
@regClass()
export default class DropBox extends Laya.Script {

    /**The Box Exploded Animated Prefab*/
    @property({ type: Laya.Prefab, caption: "爆炸动画" })
    private burstAni: Laya.Prefab;
    /**Level Text Object Reference */
    private _text: Laya.Text;
    /**Box Level */
    private _level: number;

    constructor() { super(); }
    
    //Execute when component is enabled
    onEnable(): void {
        this._level = Math.round(Math.random() * 5) + 1;
        this._text = this.owner.getChildByName("levelTxt") as Laya.Text;
        this._text.text = this._level + "";

    }

	//Execute on each frame update
    onUpdate(): void {
        //Let the continuous box rotate
        (this.owner as Laya.Sprite).rotation++;
    }
	//Execute on start of collision
    onTriggerEnter(other: any): void {
        var owner: Laya.Sprite = this.owner as Laya.Sprite;
        if (other.label === "buttle") {
            //When you hit the bullet, you add the points and you play the sound effects.
            if (this._level > 1) {
                this._level--;
                this._text.text = (this._level + "");
                owner.getComponent(Laya.RigidBody).setVelocity({ x: 0, y: -10 });
                Laya.SoundManager.playSound("resources/sound/hit.wav");
            } else {
                if (owner.parent) {
                    let effect: Laya.Sprite = Laya.Pool.getItemByCreateFun("effect", this.createEffect, this);
                    owner.parent.addChild(effect);//Add Exploding Animation to Father node
                    effect.pos(owner.x, owner.y);//Set the location of the explosive animation to follow the squares
                    owner.removeSelf();//Remove node object of the cube itself
                    Laya.SoundManager.playSound("resources/sound/destroy.wav");
                }
            }
            PhysicsGameMainRT.instance.addScore(1);
        } else if (other.label === "ground") {
            //As long as one box touches the floor, stop the game.
            owner.removeSelf();
            PhysicsGameMainRT.instance.stopGame();
        }
    }

    /**Create animated explosive with object pool*/
    createEffect(): Laya.Sprite {
        //Fetch animated node object for prefab
        const aniNode: Laya.Sprite = this.burstAni.create() as Laya.Sprite;
        const ani: Laya.Animator2D = aniNode.getComponent(Laya.Animator2D);//Fetch Animated Component Object
        //Frames animated play events on the default state machine, removes node objects and recovers them to the object pool after the animation has been played. 
        ani.getControllerLayer().defaultState.on(Laya.AnimatorState2D.EVENT_OnStateExit, () => {
            aniNode.removeSelf();//Delete Animation none
            Laya.Pool.recover("effect", aniNode);//Retrieve animated prefab to object pool to facilitate next use.
        });
        return aniNode;
    }
	
    //Execute when component is disabled
    onDisable(): void {
        //When the box is removed, the box is recycled to the object pool to facilitate the next reuse and reduce the cost of creating the object.
        Laya.Pool.recover("dropBox", this.owner);
    }
}
```

In addition to the notes in the code, it is important to note that `onEnable()` and `onAwake()` are methods that are easier to misuse than to use.

In the above example, the demand is that when a box is added to the stage, a random grade is required to be reset each time, but if the logic of `onEnable()` is replaced with the life cycle of `onAwake()`. If the logic of the random scale is removed from the object pool, the logic of the random scale cannot be implemented.

This is because the box was removed, not destroyed, but returned to the object pool, and when it reappeared, it was removed from the object pool, not recreated, because `onAwake()` It's only done once after the first activation, and the box doesn't really die, so it won't be born again. So, it's put on every time it is added to the stage.`onEnable()` The life-cycle approach will be implemented.



<span id="3什么是事件方法"></span>

<span id="3-what-are-event-methods"></span>


## 3, what's the incident method?

In the LayaAir engine, event methods are script methods used to respond to various events. These events can be user actions (like mouse clicks, keyboard input), physical state changes (like collision start, collision ongoing, collision end), etc. By registering event methods, developers can make the game execute corresponding logic when specific events occur.

Event methods are functions that are automatically triggered under certain specific conditions. When using custom component scripts, you can quickly develop business logic through event methods.

<span id="31-物理事件"></span>

<span id="31-physics-events"></span>


### 3.1 Physical events

When using physics engine, we sometimes have to interact logically in the code based on physical collision events. To do this, the LayaAir engine triggers these specific physical event methods when physical collision first occurs, when it continues to collide, and when it exits. These methods are defaulted in engines that do not include specific realizations and can be considered as methods to be rewritten by developer. By inheriting the `Laya.Script` class and rewrite them in them, they achieve a self-defined logical response, replacing defaulted empty W.

By overriding these specific methods, developers can execute corresponding game logic or interactive effects based on the specific stage of a physics collision, allowing the game or application to respond more naturally and realistically when physics collisions occur. The table below lists all physics event methods:

| Name             | Condition                                                         |
| ---------------- | ------------------------------------------------------------ |
| onTriggerEnter   | 3D physical Trigger event and 2D physical collision event, performed on start of collision, only once |
| onTriggerStay    | 3D physical Trigger event with 2D physical collision event (not supported by sensors), performed on continuous collisions, each frame executed |
| onTriggerExit    | 3D physical tripger event and 2D physical collision event to be performed on end of collision, only once |
| onCollisionEnter | 3D physical collisioner event (not applicable 2D), performed on start of collision, executed only once     |
| onCollisionStay  | 3D physical collisioner event (not applicable to 2D), performed on continuous collisions, and executed on each frame     |
| onCollisionExit  | 3D physical collisioner event (not applicable 2D), performed upon end of collision, executed only once     |

From the table above, it can be seen that 2D physics events only have three event methods, while 3D physics events are divided into two categories: trigger events and collider events, with six event methods.

Collisioner events refer to events that are anti-biometric feedback, and Trigger events are events that are triggered only by physical events, but that do not have physical impact feedback, which is the same effect as 2D collider has activated sensors, except that 2D physics, both impact feedback events and non-reactional object events that have activated sensors, is only an onTrigger event.

In particular, the fact that the onTrigger Stay event was not triggered by the 2D physical activation of the sensor requires the attention of the beginner developer.

An example of event usage in a script is as follows:

```typescript
class DemoScript extends Laya.Script {
    
    /**
     * 3D physical Trigger event and 2D physical collision event, the engine calls the event method once at the beginning of each physical collision.
     * @param other collider and belonging node objects
     * @paramself's own collider and belonging node objects (only 2D physical, 3D physical only other)
     * @param contact physics engine carries collision informationb2Contact, developer can search for details of two rigid body-related collisions by searching for the b2Contact object. But usually not. Credits already required for routines are available in other and self. (This parameter is 2D for physics and 3D for physics is for others)
     */
     onTriggerEnter(other: Laya.PhysicsColliderComponent | Laya.ColliderBase, self?: Laya.ColliderBase, contact?: any): void {
        // If you hit a bomb,
        if (other.label == "bomb") {
            // This omits the logic of the explosion.

            console.log("碰到炸弹：" + self.label + "受到伤害，生命值减少xx");

        } else if (other.label == "Medicine") {  // If you touch the medicine box,
            // This omits the logic of restoring life value.

            console.log("碰到药箱：" + self.label + "接受治疗，生命值恢复xx");
            
        }
        console.log("onTriggerEnter:", other, self);
    }	

    /**
    * The 3D physical Trigger event is a 2D physical collision event (which does not support sensors), and each frame triggers the call-out event method when a continuous physical collision occurs, i.e. a second collision within the life cycle of the collision until the end of the collision.
    * As far as possible, complex logical and function calls should not be performed in the event methodology, especially for expendable performance codes such as computing, which would have a significant impact on performance.
    * @param other collider and belonging node objects
    * @paramself's own collider and belonging node objects (only 2D physical, 3D physical only other)
    * @param contact physics engine carries collision informationb2Contact, developer can search for details of two rigid body-related collisions by searching for b2Contact objects. But normally not needed, other and self have conventional credit requirements that are sufficient (only 2D physical and 3D physical only other).
    */
    onTriggerStay(other: Laya.PhysicsColliderComponent | Laya.ColliderBase, self?: Laya.ColliderBase, contact?: any): void {
        //When a collision continues, print the log to minimize the use of the event method, which would have a greater impact on performance consumption if inappropriate use were to occur.
        console.log("onTriggerStay====", other, self);
    }

    /**
    * At the end of each physical collision, the engine calls the event method once.
    * @param other collider and belonging node objects
    * @paramself's own collider and belonging node objects (only 2D physical, 3D physical only other)
    * @param contact physics engine carries collision informationb2Contact, developer can search for details of two rigid body-related collisions by searching for b2Contact objects. But normally not needed, other and self have conventional credit requirements that are sufficient (only 2D physical and 3D physical only other).
    */
    onTriggerExit(other: Laya.PhysicsColliderComponent | Laya.ColliderBase, self?: Laya.ColliderBase, contact?: any): void {   
        //Simulators leave the gas area and trigger escape reward.
        if (other.label == "poison") {
            // This omits the logic of escape from reward.

            console.log("离开毒气区域：" + self.label + "获得逃脱奖励，生命值+10");
        }

        console.log("onTriggerExit========", other, self);
    }

    /**
     * 3D physical crasher event (not applicable to 2D), at the beginning of each physical collision, the engine calls for an event method once.
     * @param other impact object
     */
    onCollisionEnter(other:Laya.Collision): void {
        //After the collision begins, the object changes color.
        (this.owner.getComponent(Laya.MeshRenderer).material as Laya.BlinnPhongMaterial).albedoColor = new Laya.Color(0.0, 1.0, 0.0, 1.0);//Green
    }

    /**
    * The 3D physical collider event (not applicable to 2D) at the time of a continuous physical collision, i.e., the second collision within the collision life cycle until the end of the collision, each frame triggers the call-in event method.
    * As far as possible, complex logical and function calls should not be performed in the event methodology, especially for expendable performance codes such as computing, which would have a significant impact on performance.
    * @param other impact object
    */
    onCollisionStay(other:Laya.Collision): void {
    	//When a collision continues, print the log to minimize the use of the event method, which would have a greater impact on performance consumption if inappropriate use were to occur.
        console.log("peng");
    }

   /**
    * 3D physical collisioner event (not applicable to 2D) at the end of each physical collision, the engine calls the event method once.
    * @param other impact object
    */
    onCollisionExit(other:Laya.Collision): void {
        ////After the collision leaves, the object changes back to its original color
		(this.owner.getComponent(Laya.MeshRenderer).material as Laya.BlinnPhongMaterial).albedoColor = new Laya.Color(1.0, 1.0, 1.0, 1.0);//White
    }
}
```

Adds script to the 3D model based on the code example above. As shown in moving figure 3-1.

![2-2](/zh/3.0/basics/common-component-2-2.gif)

(Animation 3-1)

<span id="32-鼠标事件"></span>

### 3.2 Mouse Events

| Name               | Condition                                               |
| ------------------ | -------------------------------------------------- |
| onMouseDown        | Execute when mouse click                                     |
| onMouseUp          | Execute when the mouse is lifted                                     |
| onRightMouseDown   | Execute when right-click or middle-click                           |
| onRightMouseUp     | Execute when right-click or middle key is lifted                           |
| onMouseMove        | Execute when the mouse moves on node                             |
| onMouseOver        | Execute when mouse enters node                                 |
| onMouseOut         | Execute when mouse leaves node                                 |
| onMouseDrag        | When the mouse holds on an object, do it when you drag it.                     |
| onMouseDragEnd     | Mouse presses an object at a distance, and the mouse key is released and executed |
| onMouseClick       | Execute on mouse click                                     |
| onMouseDoubleClick | Execute when mouse double-click                                     |
| onMouseRightClick  | Execute on click                                 |

The usage in the code is as follows:

```typescript
	//Execute when mouse click
    onMouseDown(evt: Laya.Event): void {
    }

    //Execute when the mouse is lifted
    onMouseUp(evt: Laya.Event): void {
    }

    //Execute when right-click or middle-click
    onRightMouseDown(evt: Laya.Event): void {
    }

    //Execute when right-click or middle key is lifted
    onRightMouseUp(evt: Laya.Event): void {
    }

    //Execute when the mouse moves on node
    onMouseMove(evt: Laya.Event): void {
    }

    //Execute when mouse enters node
    onMouseOver(evt: Laya.Event): void {
    }

    //Execute when mouse leaves node
    onMouseOut(evt: Laya.Event): void {
    }

    //When the mouse holds on an object, do it when you drag it.
    onMouseDrag(evt: Laya.Event): void {
    }

    //Mouse presses an object at a distance, and the mouse key is released and executed
    onMouseDragEnd(evt: Laya.Event): void {
    }

    //Execute on mouse click
    onMouseClick(evt: Laya.Event): void {
    }

    //Execute when mouse double-click
    onMouseDoubleClick(evt: Laya.Event): void {
    }

    //Execute on click
    onMouseRightClick(evt: Laya.Event): void {
    }
```

Taking onMouseDown and onMouseUp as examples, add the following code to the custom component script "Script.ts":

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {
    /**
     * Execute when mouse click
     */
	onMouseDown(evt: Laya.Event): void {
        console.log("onMouseDown");
    }
    /**
     * Execute when the mouse is lifted
     */
    onMouseUp(evt: Laya.Event): void {
        console.log("onMouseUp");
    }
}
```

As shown in Figure 3-2, after adding the component script to the Scene2D properties panel, do not check "Mouse Through" first, because if you do, mouse events under Scene2D will not be responded to. If it's a 3D scene, it will be passed to Scene3D.

![2-3](/zh/3.0/basics/common-component-2-3.png)

(Figures 3-2)

Run items, as shown in moving figure 3-3, when the mouse presses down, executes the "onMouseDown ", print "onMouseDown; when the mouse clicks, executes the "onMouseUp ", print " onMouseUp ".

![](/zh/3.0/basics/common-component-2-4.webp)

(Animation 3-3)



<span id="33-键盘事件"></span>

### 3.3 Keyboard Events

| Name       | Condition                   |
| ---------- | ---------------------- |
| onKeyDown  | Execute on keyboard press         |
| onKeyPress | Execute when keyboard produces a character |
| onKeyUp    | Execute when the keyboard is lifted         |

The usage in the code is as follows:

```typescript
	//Execute on keyboard press
     onKeyDown(evt: Laya.Event): void {
    }

    //Execute when keyboard produces a character
    onKeyPress(evt: Laya.Event): void {
    }

    //Execute when the keyboard is lifted
    onKeyUp(evt: Laya.Event): void {
    }
```

> Note: `onKeyPress` runs when a character such as “a”, “b”, or “c” is produced. Non-character keys such as the arrow keys, F1, and F2 do not trigger this method.

