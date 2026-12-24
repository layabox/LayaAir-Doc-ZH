---
title: "LayaAir3D skeletal bone point"
description: "LayaAir 1.x documentation for LayaAir3D skeletal bone point."
slug: "layaair-ts/3d/beginners/bonepoint"
---

### Skeletal bone point overview

Skeletal bone points are commonly used in the binding of 3D models to bones. For example, the weapon moves with the movement of the hand, so we can bind the weapon to the skeleton of the hand as the sub level of the hand skeleton.

The binding 3D model can also be used to remove the binding or replace the 3D model by code, which also implements the reloading function of weapons or equipment.



### Setting up skeletal bone points in Unity

Bone hanging points are very convenient to set up in Unity, which can be operated directly in the resource level of the scene. The following diagram (Figure 1)

The object needs to be bound can be a 3D container, or just a 3D model, adjust their position, put them into the designated as a sub level skeleton hanging point binding is successful, the animation, we can find that it follows the change of skeletal animation.

Sometimes, we need no weapons in the beginning, in order to prepare for the future for weapons for customize or upgrade characters, we can also add an empty container node GameObject in the bone, and then when you need to add different 3D models or multiple models.

![Figure 1](/zh/2.x/layaair-ts/3d-beginners-bonepoint-1-16c8402c.png)<br>（Figure 1）

**Tips: when our skeleton hang points are set up, skeletons and hanging objects will be automatically exported to.Ls or.Lh files. We can get them through getChildByName () method. But you have to pay special attention: if the skeleton hanging point only when bound to the empty container object, used after dynamically add sub object, then it can't check the GameObject Setting Null Game Objects Ignore ignore empty node set in the export plug-in, otherwise empty container hanging point object will not be exported to.Ls or.Lh.**  



### Implement bone hanging point in code

In general, we all add bone hanging points in Unity. But the LayaAir engine also provides the way to hang the code to add and remove the bones of the skeleton flexibly.

The Animator animation component class provides two instance methods **linkSprite3DToAvatarNode()** and **unLinkSprite3DToAvatarNode()** to enable attachment and removal of hanging points (Figure 2, Figure 3).

Tips：Before the code is added to the skeleton animation, you need to provide the name of the bone node that needs to be associated with the skeleton.

![Figure 2](/zh/2.x/layaair-ts/3d-beginners-bonepoint-2-66350a34.png)<br>（figure 2）

![Figure 3](/zh/2.x/layaair-ts/3d-beginners-bonepoint-3-ae996588.png)<br>（figure  3）

The specific code reference is as follows:

Get a Skeletal Animation Model from a Scene - Get a Model's Animation Component - Create a Drop Point Object - bind the skeleton and the point object through the animation component.

```javascript
//Get animated models from the scene
var monkey = this.scene.getChildByName("monkey");
//Get animated components from animated models
var monkeyAni = monkey.getComponentByType(Laya.Animator);
//3D objects required to hang up
var box = new Laya.MeshSprite3D(new Laya.BoxMesh(1,1,1));
//Load 3D objects into scene (must be added to scene)
this.scene.addChild(box);
//Add a hanging item to a bone.
monkeyAni.linkSprite3DToAvatarNode("RHand",box);
//Remove the hanging item from the bone.
//monkeyAni.unLinkSprite3DToAvatarNode("RHand",box);
```


### Example of application of bone hanging point

Let's demonstrate the use of bone hangs for you with a simple example of a magic attack (Figure 4).

![Figure 4](/zh/2.x/layaair-ts/3d-beginners-bonepoint-4-c4b0f9d9.gif)<br>（Picture 4）

First of all, as shown in Figure 1, in Unity, we set the magic node of the child node level of the right-handed skeleton in the Unity, change the name of the right-handed skeleton to “RHand”, the magic aperture is “weapon”, and export it into the.Ls resource file. After exporting, we can find that the hand skeleton and the aperture appear in the sublevel file of the model (Figure 5), wwhich can be retrieved by name when needed.

![Figure 5](/zh/2.x/layaair-ts/3d-beginners-bonepoint-5-3c5d8b5c.png)<br>（figure 5）

Magic attack in accordance with Figure 4 effect can be achieved through two classes, one is the main class Laya3D_BonePoint.as, used to achieve the animation player and generate magic weapon, the program is: in the attack animation to 36 frames or so, cloned a The same new magic weapon hanging point weapons, and add a weapon script for flight, the original point of hanging weapons temporarily hidden, the animated playback is complete and then re-display, to produce magic and throw magic effect.

WeaponScript WeaponScript.ts Magic flying and destruction. All the code is as follows:

```typescript
class Laya3D_BonePoint {
    public scene: Laya.Scene;
    /**角色动画组件**/
    public monkeyAni: Laya.Animator;
    /**骨骼挂点绑定的武器**/
    public weapon: Laya.Sprite3D;
    /**武器克隆**/
    public weaponClone: Laya.Sprite3D;
    /**武器是否已克隆**/
    private weaponIsClone: boolean = false;
    constructor() {
        //Initialize Engine
        Laya3D.init(1280, 720, true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        //Enable statistical information
        Laya.Stat.show();
        //Load 3D resources
        Laya.loader.create("LayaScene_monkey/monkey.ls", Laya.Handler.create(this, this.onComplete));
    }
    public Laya3D_BonePoint() {
        //Initialize Engine
        Laya3D.init(1280, 720, true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        //Enable statistical information
        Laya.Stat.show();
        //Load 3D resources
        Laya.loader.create("LayaScene_monkey/monkey.ls", Laya.Handler.create(this, this.onComplete));
    }
    //Resource Loading Resume
    private onComplete(): void {
        //Create Scene
        this.scene = Laya.loader.getRes("LayaScene_monkey/monkey.ls");
        Laya.stage.addChild(this.scene);
        //Get animated models from the scene
        var monkey: Laya.Sprite3D = this.scene.getChildByName("monkey") as Laya.Sprite3D;
        //Get animated components from animated models
        this.monkeyAni = monkey.getComponentByType(Laya.Animator) as Laya.Animator;
        //Get a hanger bone (the hanger bone in Unity will be exported and can be obtained)
        var handBip: Laya.Sprite3D = monkey.getChildByName("RHand") as Laya.Sprite3D;
        //Get a hang-up model of weapons
        this.weapon = handBip.getChildByName("weapon") as Laya.Sprite3D;
        //Listen to Animation Finish
        this.monkeyAni.on(Laya.Event.COMPLETE, this, this.onAniComplete);
        //Frame loop to monitor the current frame for animation
        Laya.timer.frameLoop(1, this, this.onFrame);
    }
    private onAniComplete(): void {
        //Weapons active display after animation is finished
        this.weapon.active = true;
        //Once the animation is finished, set to uncloned to facilitate the next cloning of new weapons
        this.weaponIsClone = false;
    }
    //When animated attacks are broadcast to a certain frame, clone a new weapon special effects
    private onFrame(): void {
        //Cloning a flying weapon between 35 and 37 frames of animation
        //(No frame = 35 means that a frame can jump if the frame is not satisfied, leading to a failure of the cloning. The later version will support the frame labeling event, which can solve the problem.)
        if (this.monkeyAni.currentFrameIndex >= 35 && this.monkeyAni.currentFrameIndex <= 37) {
            //Ensure only one cloning between 35 and 37 frames
            if (this.weaponIsClone) return;
            //Cloning new weapons (models, locations, matrices, etc.)
            var weaponClone: Laya.Sprite3D = Laya.Sprite3D.instantiate(this.weapon);
            //Add Script for Weapon Effects
            weaponClone.addComponent(WeaponScript);
            //Putting cloned weapons on the scene
            this.scene.addChild(weaponClone);
            //Set as cloned
            this.weaponIsClone = true;
            //Hide the original weapon
            this.weapon.active = false;
        }
    }
}
new Laya3D_BonePoint;
```



```typescript
class WeaponScript extends Laya.Script {
    /**被脚本绑定的武器**/
    public weapon: Laya.Sprite3D;
    /**武器生命周期**/
    public lifeTime: number = 100;
    constructor() {
        super();
    }
    //Get Bind Objects
    public _load(owner:Laya.ComponentNode): void {
        this.weapon = owner as Laya.Sprite3D;
    }
    //Overlay component update methods to achieve weapon frame loops
    public _update(state: Laya.RenderState): void {
        //Weapons rotation update
        this.weapon.transform.rotate(new Laya.Vector3(2, 2, 0), true, false);
        //Weapons Movement Update
        this.weapon.transform.translate(new Laya.Vector3(0, 0, 0.2), false);
        //Life-cycle decline
        this.lifeTime--;
        if (this.lifeTime < 0) {
            this.lifeTime = 100;
            //The direct destruction of the object of the script will be reported wrong (the object will be updated once after destruction, and no error of the object could be identified).
            //So it delayed a frame for destruction.
            Laya.timer.frameOnce(1, this, function () { this.weapon.destroy(); });
        }
    }
}
```
