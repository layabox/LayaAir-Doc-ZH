---
title: "Character Controller"
description: "In the Layaair3 engine, the role controller class is CharacterController, inherited from PhysicsColliderComponent. This document describes the impact shape, proprietary control and motion control methods of the role controller."
slug: "ide/component/physics3d/charactercontroller"
---

> Author : Charley

In the Layaair3 engine, the character controller class is **CharacterController**, inherited from PhysicsColliderComponent. This document describes the impact shape, proprietary control and motion control methods of the role controller.

<span id="1碰撞形状相关"></span>

<span id="1-collision-shape-properties"></span>


## 1. Collision shape-related

**Collision shape** is a geometry used to describe how a collision is detected and responded to when an object is in collision with another object. It defines the physical boundary of the object, i.e. the shape of the object, so that physics engine can accurately determine whether there is contact between objects and calculate the response to the collision on that basis.

Because the role controller is by default a capsule collision shape and does not recommend changes. The role controller cannot change the type of collision shape in IDE, but we provide the property of the collision shape resize (caption radius, capsule height) and collision shape deflection (caption deviation) to adjust the collision shape.

<span id="11-胶囊半径-radius"></span>

<span id="11-capsule-radius"></span>


### 1.1 capsule radius radius

This property indicates the radius of the capsule crash shape used by the character controller. It determines the size of the collision range of the character in horizontal direction. As shown in moving figure 1-1:

![](/zh/3.3/ide/component-physics3d-charactercontroller-1-1.gif) 

(Animation 1-1)

<span id="12-胶囊高度-height"></span>

### 1.2 Capsule Height

This property represents the height of the capsule collision shape used by the character controller, determining the size of the character's collision bounds in the vertical direction. As shown in animated Figure 1-2:

![](/zh/3.3/ide/component-physics3d-charactercontroller-1-2.gif) 

(Animation 1-2)

<span id="13-碰撞形状编辑工具"></span>

### 1.3 Collision Shape Editing Tool

In addition to adjusting values in the properties panel, you can also modify the collision shape directly in the scene.

As shown in animated Figure 1-3, simply click "Show Collision Shape Editing Tool" at the top of the collision shape.

Once in editing mode, you will see several white cubes, which are the editing points. By dragging these editing points, you can easily change the shape's appearance.

![](/zh/3.3/ide/component-physics3d-charactercontroller-1-3.gif) 

(Animation 1-3)

<span id="14--胶囊偏移-centeroffset"></span>

<span id="14-capsule-offset"></span>

### 1.4 Capsule Offset (`centerOffset`)

This property represents the center offset of the capsule collision shape used by the character controller, and it is used to control the position of the capsule collision shape within the character controller.

When the origin of the character model does not align with the actual collision center, you can use the center offset to adjust the capsule's position and ensure accurate collision detection.

![](/zh/3.3/ide/component-physics3d-charactercontroller-1-4.gif) 

(Animation 1-4)

<span id="2碰撞分组设置"></span>

## 2\. Collision Group Settings

The role controller inherits the physical collider base PhysicsColliderComponent and supports the collision group function. By setting the collision group to which it belongs (collisionGroup) and the collusive group (canCollideWith), it is possible to control which objects the role collide with.

For a detailed description of collision groupings, please refer to [Collision cluster chapter for 3D rigid body](/ide/component/physics3d/rigidbody3d/#12-所属碰撞组-collisiongroup).

<span id="3ide面板的专有属性"></span>

## 3. Proprietary of IDE panels

<span id="31-重力-gravity"></span>

### 3.1 Gravity

Gravity refers to a constant acceleration applied by the physics engine to a rigid body, typically simulating real-world gravitational pull.

Gravity affects a rigid body's motion, causing it to continuously accelerate in a certain direction (usually downwards, i.e., in the negative Y-axis direction), thereby simulating a realistic free-fall effect.

The default gravity value is **(0, -9.8, 0)**, which means that the object will fall down at an acceleration of 9.8 m/s2 and the effect is shown in figure 3-1.

![](/zh/3.3/ide/component-physics3d-charactercontroller-3-1.webp)   

(Animation 3-1)

<span id="32-推动力-pushforce"></span>

<span id="32-push-force"></span>

### 3.2 Push Force (`pushForce`)

When a character collides with other movable objects, the push force acts on the object, causing it to move.

As shown in animated Figure 3-2, with a push force set, the block obstacle does not stop the character. If the push force were 0, the character would be blocked and unable to push the block away.

![](/zh/3.3/ide/component-physics3d-charactercontroller-3-2.webp) 

(Animation 3-2)

<span id="33-最大坡度-maxslope"></span>

<span id="33-max-slope"></span>

### 3.3 Max Slope (`maxSlope`)

Max slope refers to the maximum angle of a slope that a character controller can climb. If the slope's angle exceeds this value, the character will be unable to move further up and may start to slide down or stop at the bottom of the slope.

As shown in animated Figure 3-3, when the max slope is set to 50, the character can easily walk up the cone, but it cannot pass the 90-degree block obstacle.

![](/zh/3.3/ide/component-physics3d-charactercontroller-3-3.webp) 

(Animation 3-3)

<span id="34-脚步高度-stepheight"></span>

<span id="34-step-height"></span>

### 3.4 Step Height (`stepHeight`)

The character's step height is the maximum height of a step that the character can smoothly climb. If a step's height exceeds this set value, the character will not be able to cross it directly and will be blocked or need to find another way (e.g., go around it).

The value is usually between `0.1 - 1`, for example, in moving figure 3-4, with a maximum gradient of 90 degrees default value and a foot height of 0.5, which allows easy access to lower barriers in the map, but not to relatively high ones.

![](/zh/3.3/ide/component-physics3d-charactercontroller-3-4.webp) 

(Animated Figure 3-4)

<span id="35-皮肤宽度-skinwidth"></span>

### 3.5 Skin width skinWidth

The skin width is used to set the skin thickness of the impact control. It defines the minimum distance buffer between the role and other collider. The larger value reduces the probability of a role stuck in the geometry, but it may result in the role appearing to be suspended above the ground; smaller values bring the role closer to the ground, but may cause a collision to penetrate.

<span id="36-起跳速度-jumpspeed"></span>

### 3.6 Jump speed jumpSpeed

A jump speed is used to set the initial speed when the role controller jumps. The higher the value, the faster the initial up speed when the role jumps, the higher the jump.

<span id="37-最小移动距离-mindistance"></span>

### 3.7 Minimum distance to move minDistance

The minimum moving distance is used to set the minimum distance threshold when the role controller moves. When the distance moves is less than that value, the role does not actually move. This function can be used to filter off a tiny shake movement.

<span id="4引擎中的运动控制"></span>

## 4. Control of motion in engines

The role's movement control is relevant and needs to be called in the code logic to achieve it.

<span id="41-角色位置-position"></span>

<span id="41-character-position"></span>


### 4.1 Role Position

The role position is used to capture and set the position of the role controller and is usually used to capture the current position of the role or to set the need for initialization of the role position (e.g., point of birth and transmission).

Examples of code settings are as follows:

```typescript
const { regClass, property } = Laya;
@regClass()
export default class DirectMove extends Laya.Script {
    declare owner: Laya.Sprite3D;
    private characterController: Laya.CharacterController;
    onAwake(): void {
        // Fetch role controller component and value to characterController
        this.characterController = this.owner.getComponent(Laya.CharacterController);
        //Set birth point position
        this.characterController.position = new Laya.Vector3(0, 0, 0);
    }
}
```

<span id="42-角色移动-move"></span>

<span id="42-character-movement"></span>


### 4.2 Roles move()

The role moves to move the role by specifying the move Vector.

In the code, if the movement of the role is freely controlled, it is usually carried out at the time of each frame update (`onUpdate()`), and the role is moved in the direction and distance specified by the constant call method `move` and the moving vector.

When it is necessary to stop, it is not just to stop calling move to move Vector. It is also to reset the move to zero Vector. Otherwise it will always be based on last set Vector.

Examples of code settings are as follows:

```typescript
const { regClass, property } = Laya;
@regClass()
export default class DirectMove extends Laya.Script {
    declare owner: Laya.Sprite3D;
    private characterController: Laya.CharacterController;
    // Mark whether the role is moving
    private ismoveing: boolean = false;
    //Move Vector, velocity and direction, move in the direction of X-axis at 0.05.
    private moveVector: Laya.Vector3 = new Laya.Vector3(0.05, 0, 0);
    onAwake(): void {
        // Fetch role controller component and value to characterController
        this.characterController = this.owner.getComponent(Laya.CharacterController);
    }
    
    /**
     * Do it on every frame update, try not to write large loop logic here or use getComponent method
     * This is a false method, rewrite overlaying when used.
     */
    onUpdate(): void {
        // If the role can be moved (if ismoveing is True)
        if (this.ismoveing) {
            // Call the role controller's move method to move the role according to moveVector vector
            this.characterController.move(this.moveVector);
        }
    }

    /**
     * Stop Role Moves
     */
    public moveStop(): void {
        // Mark role stops moving, no more updates per frame
        this.ismoveing = false;
        // Reset the move of the character to zero and make it stop moving
        this.characterController.move(Laya.Vector3.ZERO.clone());
    }
}
```

Based on the role controller, a complete example of a free control character walking is given by creating a template item `3D-RPG示例` to view the source code, using the LayaAirIDE 3.2 or more version.

<span id="43-角色跳跃-jump"></span>

<span id="43-character-jump"></span>


### 4.3 Role leaping

Role leaping controls the jump direction and height of the role controller, usually in the opposite direction of gravity (the positive direction of the Y axis), and the higher the absolute value, the higher the single jump.

Examples of code settings are as follows:

```typescript
const { regClass, property } = Laya;
@regClass()
export default class DirectMove extends Laya.Script {
    declare owner: Laya.Sprite3D;
    private characterController: Laya.CharacterController;
	/** Jumping Vector, Y-axis, altitude 5 */
    private jumpVector: Laya.Vector3 = new Laya.Vector3(0, 5, 0);

    onAwake(): void {
        // Fetch role controller component and value to characterController
        this.characterController = this.owner.getComponent(Laya.CharacterController);
        //Set birth point position
        this.characterController.position = new Laya.Vector3(0, 0, 0);
    }
    
    onKeyDown(evt: Laya.Event): void {
        switch (evt.keyCode) {
            case Laya.Keyboard.SPACE: //按键盘空格时
                this.characterController.jump(this.jumpVector); // Jump.
                break;
        }
    }
}
```

<span id="44-获得垂直速度-getverticalvel"></span>

<span id="44-get-vertical-velocity"></span>


### 4.4 Obtain vertical velocity getVerticalVel ()

Vertical velocity methods are used primarily to capture the current velocity of the role in the vertical direction (usually the Y axis). This value reflects the state of the role when it is affected by gravity, jump or other vertical motion.

Developer can determine whether the character is in the air or is just landing by measuring vertical velocity and achieving the corresponding logic according to the current state.

- **Value is 0**, indicating that the role is on the ground;
- **Positive**, indicating that the role is rising (e.g. jumps);
- **Negative**, indicating role in whereabouts.

Examples of code settings are as follows:

```typescript
const { regClass, property } = Laya;
@regClass()
export default class DirectMove extends Laya.Script {
    declare owner: Laya.Sprite3D;
    private characterController: Laya.CharacterController;

    onAwake(): void {
        // Fetch role controller component and value to characterController
        this.characterController = this.owner.getComponent(Laya.CharacterController);
    }

	onUpdate(): void {
        if (this.characterController.getVerticalVel() !== 0)
            // Vertical speed of the control output role
            console.log("垂直速度", this.characterController.getVerticalVel());
	}
}
```

<span id="45-判断是否在地面-isonground"></span>

### 4.5 Determining whether or not to be on the ground isOnGround ()

This method is used to determine whether the role is standing on the ground and returns to the boolean value. This is a very common method in role control, which can be used to control jump logic (e.g., leaping only on the ground) or to switch an animation of a walk/disappearance.

Examples of code settings are as follows:

```typescript
const { regClass, property } = Laya;
@regClass()
export default class DirectMove extends Laya.Script {
    declare owner: Laya.Sprite3D;
    private characterController: Laya.CharacterController;

    onAwake(): void {
        this.characterController = this.owner.getComponent(Laya.CharacterController);
    }

    onKeyDown(evt: Laya.Event): void {
        switch (evt.keyCode) {
            case Laya.Keyboard.SPACE:
                // You can only jump when you're on the ground.
                if (this.characterController.isOnGround()) {
                    this.characterController.jump(new Laya.Vector3(0, 5, 0));
                }
                break;
        }
    }
}
```

<span id="5关联文档"></span>

<span id="5-related-documentation"></span>


## 5. Associated documents

<span id="3d物理系统"></span>

### [3D Physics System](/ide/physicseditor/physics3d/)
