---
title: "Skeletal Hanging Point of LayaAir3D"
description: "LayaAir 2.x tutorial on Skeletal Hanging Point of LayaAir3D."
slug: "layaair-as3/3d/beginners/bonepoint"
draft: true
---

### Summary of Skeletal Hanging Points

Bone hang point technology is widely used in 3D games. For example, if the weapon changes with the action of the character's hand, then we can bind the weapon to the bone on the hand. As a sub level of the hand bone, the weapon can naturally change with the action of the hand.

Of course, the binded 3D model can also be removed by code or replaced by another 3D model, which can realize the replacement function of weapons or equipment.



### Setting Bone Hanging Points in Unity

Skeletal hangpoints are very convenient to set up in Unity and can be directly operated in the resource level of the scene. The following figure (Fig. 1)

The objects that need to be bound can be a 3D container or just a 3D model. After adjusting their positions, dragging them under the specified skeleton as a sub-level, they can be bound successfully. When playing the animation, we can find that it changes with the skeleton animation.

Sometimes, we need to be weapon-free at the beginning, but also need a hang point to prepare for future weapons change. Then we can put an empty node container GameObject under the skeleton and add different 3D models or multiple models to it when needed.

![Figure 1](/zh/2.x/layaair-ts/3d-beginners-bonepoint-1-16c8402c.png)<br>(Figure 1)

**Tips: When our skeleton hangpoints are set up, skeleton and hangpoint objects are automatically exported to. LS or. LH files, which can be obtained by the getChildByName () method. However, it should be noted that if only empty container objects are bound to skeleton hangpoints for dynamic addition of child objects in the future, then Ignore Null Game Objects in GameObject Setting cannot be checked in the export plug-in to ignore empty node settings, otherwise empty container hangpoint objects will not be exported to. LS or. lh.**  



### Implementing Skeletal Hanging Points in Code

Normally, we add skeletal hangpoints to Unity. However, the layaair engine also provides the way of code hanging points, which can flexibly add and remove bone hanging points.

Animator animation component class provides two example methods**LinkSprite3D ToAvatarNode ()**And**UnLinkSprite3D ToAvatarNode ()**The addition and removal of hangpoints can be realized (Figures 2 and 3).

Tips: Before adding skeletal animation to the code, you need the art to provide the names of the skeletal nodes that need to be associated.

![Figure 2](/zh/2.x/layaair-ts/3d-beginners-bonepoint-2-66350a34.png)<br> (Figure 2)

![Figure 3](/zh/2.x/layaair-ts/3d-beginners-bonepoint-3-ae996588.png)<br> (Figure 3)

Specific code references are as follows:

Get the skeleton animation model from the scene - get the animation component of the model - create the hang-point object - bind the skeleton and hang-point object through the animation component.


```typescript

  //Get animated models from the scene
  var monkey:Sprite3D=scene.getChildByName("monkey") as Sprite3D;
  //Get animated components from animated models
  var monkeyAni:Animator=monkey.getComponentByType(Animator) as Animator;

  //3D objects required to hang up
  var box:MeshSprite3D=new MeshSprite3D(new BoxMesh(1,1,1));
  //Load 3D objects into a character (must be added to the role 's Animator model)
  monkey.getChildAt(0).addChild(box);
  //Add a hanging item to a bone.
  monkeyAni.linkSprite3DToAvatarNode("RHand",box);

  //Remove the hanging item from the bone.
  //monkeyAni.unLinkSprite3DToAvatarNode("RHand",box);
```




### Examples of Skeletal Hanging Points

Let's show you how to use the skeleton hanging point with a simple example of magic attack (Figure 4).

![Figure 4](/zh/2.x/layaair-ts/3d-beginners-bonepoint-4-c4b0f9d9.gif)<br> (Figure 4)

Firstly, in Figure 1, set the magic aperture to the child node level of the right-hand bone in Unity, change the name of the right-hand bone to "RHand" and the magic aperture to "weapon", and export it to. LS resource file. After exporting, we can find that hand bones and apertures appear in the sub-level file of the model (Fig. 5), which can be obtained by name when needed.

![Figure 5](/zh/2.x/layaair-ts/3d-beginners-bonepoint-5-3c5d8b5c.png)<br> (Fig. 5)

According to the magic attack effect of Fig. 4, it can be achieved by two classes. One is the main class Laya3D_BonePoint.as, which is used to play animation and generate magic weapons. The scheme is that when the attack animation is played to about 36 frames, a new magic weapon similar to the hanging point weapon is cloned, and a weapon script is added for flight. The original hanging point weapon is temporarily hidden, after the animation is finished. Re-display, the simulation produces magic and throws magic effect.

WeaponScript. as is a weapon script for magic flight and destruction. The code is as follows:


```typescript

package {
  import laya.d3.core.Camera;
  import laya.d3.core.MeshSprite3D;
  import laya.d3.core.Sprite3D;
  import laya.d3.core.light.DirectionLight;
  import laya.d3.math.Vector3;
  import laya.d3.math.Vector4;
  import laya.d3.resource.models.BoxMesh;
  import laya.display.Stage;
  import laya.utils.Stat;
  import laya.d3.core.scene.Scene3D;
  import laya.d3.core.material.BlinnPhongMaterial;
  import laya.webgl.resource.Texture2D;
  import laya.utils.Handler;
  import laya.d3.component.Animator;
  import laya.d3.component.Script3D;
  public class LayaAir3D {
    public var box :MeshSprite3D;
  public var scene:Scene3D;
  public var weaponIsClone:Boolean = false;
  public var heroAni:Animator;
  public function LayaAir3D() {

    //Initialize Engine
    Laya3D.init(0, 0);

    //Fitting Mode
    Laya.stage.scaleMode = Stage.SCALE_FULL;
    Laya.stage.screenMode = Stage.SCREEN_NONE;

    //Enable statistical information
    Stat.show();

    //Add 3D scene
    scene = Laya.stage.addChild(new Scene3D()) as Scene3D;

    //Add Camera
    var camera:Camera = (scene.addChild(new Camera( 0, 0.1, 100))) as Camera;
    camera.transform.translate(new Vector3(0, 3, 3));
    camera.transform.rotate(new Vector3( -30, 0, 0), true, false);
    camera.clearColor = null;

    //Add Direction Light
    var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
    directionLight.color = new Vector3(0.6, 0.6, 0.6);
    directionLight.transform.worldMatrix.setForward(new Vector3(1, -1, 0));

    box = new MeshSprite3D(new BoxMesh(0.3,0.3,0.3));

    Sprite3D.load("h5/LayaScene_monkey/ACG_man.lh",Handler.create(this,function(sp:Sprite3D):void{
      var hero:Sprite3D = scene.addChild(sp)as Sprite3D;
      hero.getChildAt(0).addChild(box);
      heroAni = hero.getChildAt(0).getComponent(Animator)
      heroAni.linkSprite3DToAvatarNode("Dummy002",box);

      Laya.timer.frameLoop(1,this,function():void{
        onFrame();
      })
    }));
  }
  private function onFrame():void{ 
    //Cloning when animated to between 50 and 60 percent.
    if (0.6>(heroAni.getCurrentAnimatorPlayState(0)._normalizedTime-Math.floor(heroAni.getCurrentAnimatorPlayState(0)._normalizedTime))>0.5)
    {
      if(weaponIsClone)return;
      trace("sssssss")
      //Cloning models (location, matrix, etc.)
      var weaponClone:Sprite3D = Sprite3D.instantiate(this.box);
      //Adding Scripts to Models
      weaponClone.addComponent(WeaponScript);		
      //Put the cloned weapons on the scene.
      scene.addChild(weaponClone);
      weaponIsClone = true;
    }
    else if ((heroAni.getCurrentAnimatorPlayState(0)._normalizedTime-Math.floor(heroAni.getCurrentAnimatorPlayState(0)._normalizedTime))>0.98)
    {
      weaponIsClone = false;
    }

  }
}
}
```



```typescript

package {
	import laya.components.Script;
	import laya.d3.core.MeshSprite3D;
	import laya.d3.core.Sprite3D;
	import laya.d3.core.material.RenderState;
	import laya.d3.core.material.PBRStandardMaterial;
	import laya.d3.math.Vector4;
	import laya.d3.math.Vector3;
	import laya.d3.core.material.PBRSpecularMaterial;
	import laya.d3.component.Script3D;

	public class WeaponScript extends Script3D {
		//**************** wq *****************************************
        //The object tied to the script.
        private var weapon:MeshSprite3D;
        //Weapons life cycle
        public var lifeTime:int = 30;
		public function WeaponScript() {

        }
        /**
		 * Implementation of rewrite 3D object components activated, when all nodes and components are created and the sub-method is implemented only once
		 */
        override public function onAwake():void{
            //Get 3D objects
            weapon  = this.owner as MeshSprite3D;
        }
        /**
		 * Overwrite component update method (equivalent to frame loop)
		 */	
        override public function onUpdate():void{
            //Synchronising folder
            weapon .transform.rotate(new Vector3(0,0.5,0),false,false);
            weapon.transform.translate(new Vector3(0,0,0.2),false);
            lifeTime--;
            if (lifeTime<0)
            {
                lifeTime = 100;
                //Direct destruction of scripts will be reported wrong (subjects will be updated once they are destroyed and no bindings will be found)
                //So we delayed the destruction of a frame.
                Laya.timer.frameOnce(1,this,function():void{
                    weapon.destroy();
                })
            }
        }
    }
}
```
