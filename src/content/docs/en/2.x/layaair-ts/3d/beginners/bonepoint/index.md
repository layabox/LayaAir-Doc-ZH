---
title: "Skeletal Hanging Point of LayaAir3D"
description: "LayaAir 2.x tutorial on Skeletal Hanging Point of LayaAir3D."
slug: "layaair-ts/3d/beginners/bonepoint"
draft: true
---

### Summary of Skeletal Hanging Points

Skeletal hang-point technology is widely used in 3D games. For example, the weapon changes with the action of the character's hand. Then we can bind the weapon to the skeleton of the hand. As a sub-level of the skeleton of the hand, the weapon can naturally change with the action of the hand.

Of course, the binded 3D model can also be removed by code or replaced by another 3D model, which can realize the replacement function of weapons or equipment.

### Setting Bone Hanging Points in Unity

Skeletal hangpoints are very convenient to set up in Unity and can be directly operated in the resource level of the scene. The following figure (Fig. 1)

The objects that need to be bound can be a 3D container or just a 3D model. After adjusting their positions, dragging them under the specified skeleton as a sub-level, they can be bound successfully. When playing the animation, we can find that it changes with the skeleton animation.

Sometimes, we need to be weapon-free at the beginning, but also need a hang point to prepare for future weapons change. Then we can put an empty node container GameObject under the skeleton and add different 3D models or multiple models to it when needed.
![1](/zh/2.x/layaair-ts/3d-beginners-bonepoint-1-16c8402c.png)</br>

(Fig. 1)

**Tips: When our skeleton hangpoints are set up, skeleton and hangpoint objects are automatically exported to. LS or. LH files, which can be obtained by the getChildByName () method. However, it should be noted that if only empty container objects are bound to skeleton hangpoints for dynamic addition of child objects in the future, then Ignore Null Game Objects in GameObject Setting cannot be checked in the export plug-in to ignore empty node settings, otherwise empty container hangpoint objects will not be exported to. LS or. lh.**

### Implementing Skeletal Hanging Points in Code

In general, we add bone hang points in unity. However, the LayaAir engine also provides a way to add and remove skeletal hangpoints flexibly.

Animator animation component class provides two example methods**LinkSprite3D ToAvatarNode ()**And**UnLinkSprite3D ToAvatarNode ()**The addition and removal of hangpoints can be realized (Figures 2 and 3).

Tips: Before adding skeletal animation to the code, you need the art to provide the names of the skeletal nodes that need to be associated.

![2](/zh/2.x/layaair-ts/3d-beginners-bonepoint-2-66350a34.png)</br>

(Fig. 2)

![3](/zh/2.x/layaair-ts/3d-beginners-bonepoint-3-ae996588.png)</br>

(Fig. 3)

Specific code references are as follows:

Get the skeleton animation model from the scene - get the animation component of the model - create the hang-point object - bind the skeleton and hang-point object through the animation component.


```javascript

//Get animated models from the scene
var monkey = this.scene.getChildByName("monkey");
//Get animated components from animated models
 var ani:Laya.Animator = monkey.getChildAt(0).getComponent(Laya.Animator) as Laya.Animator;
//3D objects required to hang up
var box:Laya.MeshSprite3D = new Laya.MeshSprite3D(new Laya.BoxMesh(0.3,0.3,0.3));
//Load 3D objects into a character (must be added to the role 's Animator model)
 hero.getChildAt(0).addChild(box);
//Add a hanging item to a bone.
monkeyAni.linkSprite3DToAvatarNode("RHand",box);
//Remove the hanging item from the bone.
//monkeyAni.unLinkSprite3DToAvatarNode("RHand",box);
```


### Examples of Skeletal Hanging Points

Let's show you how to use the skeleton hanging point with a simple example of magic attack (Figure 4).

![4](/zh/2.x/layaair-ts/3d-beginners-bonepoint-4-c4b0f9d9.gif)</br>
(Fig. 4)

Firstly, in Figure 1, set the magic aperture to the child node level of the right-hand bone in Unity, change the name of the right-hand bone to "RHand" and the magic aperture to "weapon", and export it to. LS resource file. After exporting, we can find that hand bones and apertures appear in the sub-level file of the model (Fig. 5), which can be obtained by name when needed.

![5](/zh/2.x/layaair-ts/3d-beginners-bonepoint-5-3c5d8b5c.png)</br>
(Fig. 5)

According to the magic attack effect of Fig. 4, we can achieve it in two classes. One is the main class Main.ts, which is used to play animation and generate magic weapons. The scheme is that when the attack animation is played to about 36 frames, a new magic weapon similar to the hang-point weapon is cloned, and a weapon script is added for flight. The original hang-point weapon is temporarily hidden, and then re-displayed after the animation is played. Show, simulate the effect of magic and throw it out.

WeaponScript. TS implements magic flight and destruction. The code is as follows:


```typescript

/*:: Weapons cloning**/import weaponScript from "./WeaponScript"
// Program entrance
class Main {
  private scene:Laya.Scene3D;
  private ani:Laya.Animator;
  public weaponIsClone:Boolean = false;
  constructor() {
    //Initialize Engine
    Laya3D.init(0, 0);

    //Fitting Mode
    Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
    Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

    //Enable statistical information
    Laya.Stat.show();

    //Add 3D scene
    this.scene = Laya.stage.addChild(new Laya.Scene3D()) as Laya.Scene3D;

    //Add Camera
    var camera: Laya.Camera = ( this.scene.addChild(new Laya.Camera(0, 0.1, 100))) as Laya.Camera;
    camera.transform.translate(new Laya.Vector3(0, 3, 3));
    camera.transform.rotate(new Laya.Vector3(-30, 0, 0), true, false);
    camera.clearColor = null;

    //Add Direction Light
    var directionLight: Laya.DirectionLight =  this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
    directionLight.color = new Laya.Vector3(0.6, 0.6, 0.6);
    directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));

    //Create a cube for placement
    var box:Laya.MeshSprite3D = new Laya.MeshSprite3D(new Laya.BoxMesh(0.3,0.3,0.3));

    Laya.Sprite3D.load("LayaScene_monkey/ACG_man.lh",Laya.Handler.create(this,function(sp:Laya.Sprite3D):void{
      var hero:Laya.Sprite3D =  this.scene.addChild(sp) as Laya.Sprite3D;
      //Get Role Animation
      hero.getChildAt(0).addChild(box);
      this.ani = hero.getChildAt(0).getComponent(Laya.Animator) as Laya.Animator;
      //Gacube joins
      this.ani.linkSprite3DToAvatarNode("Dummy002",box);

      Laya.timer.frameLoop(1,this,this.onFrame,[box]);
    }));
  }

  public onFrame(box:Laya.MeshSprite3D){
    //Cloning when animated to between 50 and 60 percent.
    var s:number = (this.ani.getCurrentAnimatorPlayState(0)._normalizedPlayTime-Math.floor(this.ani.getCurrentAnimatorPlayState(0)._normalizedPlayTime));
    if (0.6>s&&s>0.5)
    {
      if (this.weaponIsClone)return;
      //Cloning models (location, matrix, etc.)
      var weaponClone:Laya.Sprite3D = Laya.Sprite3D.instantiate(box);
      //Adding Scripts to Models
      weaponClone.addComponent(WeaponScript);
      //Put the cloned weapons on the scene.
      this.scene.addChild(weaponClone);
      this.weaponIsClone = true;
    }
    else if (s>0.98)
    {
      this.weaponIsClone = false;
    }
  }
}
new Main();
```





```typescript

 export default class WeaponScript extends Laya.Script {
    /*♪ A weapon bound by a script ♪*/
    public weapon: Laya.Sprite3D;
    /**The life cycle of weapons**/
    public lifeTime: number = 100;
    constructor() {
        super();
    }
    //Get Bind Objects
    public onAwake(): void {
        this.weapon = this.owner as Laya.Sprite3D;
    }
    //Overlay component update methods to achieve weapon frame loops
    public onUpdate(): void {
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
