---
title: "Skeletal Animation Advancement"
description: "LayaAir 2.x tutorial on Skeletal Animation Advancement."
slug: "layaair-ts/2d/advanced/animation/bone"
---

The use of skeleton animation in an engine is the same whether it's Spine or DragonBone, because the conversion tool converts both animations into the same format that the engine can use. This section will further introduce the use of skeletal animation.

**I. Skeletal Animation Template**

To make better use of skeleton animation, we must mention the concept of template, which is a special concept in LayaAir engine, representing a data structure that can be reused. Skeletal animation uses templates. For the same animation, you can create only one animation template and then exemplify multiple playing instances, so that there is only one animation data in memory, but multiple animations can be displayed on the stage.

Code example:


```typescript

module laya{
  export  class SkeletonTempletSample {
    templet: Laya.Templet;
    constructor() {
        Laya.WebGL.enable();
        Laya.init(1000, 900);
        //Create Animation Template
        this.templet = new Laya.Templet();
        this.templet.on(Laya.Event.COMPLETE, this, this.parseComplete);
        this.templet.on(Laya.Event.ERROR, this, this.onError);
        this.templet.loadAni("res/spine/goblins/goblins.sk");
    }
    onError() {
        console.log("parse error");
    }
    parseComplete() {
        //Create the first animation
        var skeleton0: Laya.Skeleton;
        //Create animated play object from animated templates
        skeleton0 = this.templet.buildArmature(0);
        skeleton0.pos(200, 700);
        //Toggle Animated Skin
        skeleton0.showSkinByIndex(1);
        //Play
        skeleton0.play(0, true);
        Laya.stage.addChild(skeleton0);

        //Create a second animation
        var skeleton1: Laya.Skeleton;
        skeleton1 = this.templet.buildArmature(0);
        skeleton1.pos(500, 700);
        skeleton1.showSkinByIndex(1);
        skeleton1.play(0, true);
        Laya.stage.addChild(skeleton1);    
    }
}
}
new laya.SkeletonTempletSample();
```


**2. Skeletal Animation Play Mode**

You can see this line of code in the example code in the previous section


```typescript

//Create animated play object from animated templates
skeleton0=this.templet.buildArmature(0);
```


When we create an animation from a template, we pass a parameter 0, which represents the playback mode of the animation. Animation has three playback modes, which are described below.

0: Data buffered by templates, data buffered by templates, not allowed to modify (memory overhead is small, computing overhead is small, do not support replacement)

1: Using the animation buffer, each animation will have its own buffer, which is quite memory-consuming. (High memory overhead, low computational overhead, support for replacement)

2: Use dynamic way to draw in real time (memory overhead is small, computing overhead is large, support replacement, not recommended)

Among these three modes, 0: does not support changing, and 1,2 supports changing.

**3. Skeletal Animation Replacement**

You can see this line of code in the previous example:


```typescript

 //Toggle animated skin,
 skeleton0.showSkinByIndex(1);
```


Here we pass a parameter 1 to switch to Skin 1. In fact, this animation has three skins. No. 0 is the default skin, No. 1 is the male skin, No. 2 is the female skin. Let's give an example to show different skins.


```typescript

module laya {
    export class SkeletonTempletSample {
        templet: Laya.Templet;
        constructor() {
            Laya.WebGL.enable();
            Laya.init(1000, 900);
            this.templet = new Laya.Templet();
            this.templet.on(Laya.Event.COMPLETE, this, this.parseComplete);
            this.templet.on(Laya.Event.ERROR, this, this.onError);
            this.templet.loadAni("res/spine/goblins/goblins.sk");
        }
        onError() {
            console.log("parse error");
        }
        parseComplete() {
            //Create the first animation
            var skeleton0: Laya.Skeleton;
            //Create animated play object from animated templates
            skeleton0 = this.templet.buildArmature(0);
            skeleton0.pos(200, 700);
            //Toggle animated skin with a sign 0.
            skeleton0.showSkinByIndex(0);
            //Play
            skeleton0.play(0, true);
            Laya.stage.addChild(skeleton0);

            //Create a second animation
            var skeleton1: Laya.Skeleton;
            skeleton1 = this.templet.buildArmature(0);
            skeleton1.pos(450, 700);
            //Toggle animated skin with a sign number 1.
            skeleton1.showSkinByIndex(1);
            skeleton1.play(0, true);
            Laya.stage.addChild(skeleton1);

            //Create a third animation
            var skeleton2: Laya.Skeleton;
            skeleton2 = this.templet.buildArmature(0);
            skeleton2.pos(700, 700);
            //Toggle animated skin with a sign number two.
            skeleton2.showSkinByIndex(2);
            skeleton2.play(0, true);
            Laya.stage.addChild(skeleton2);
        }
    }
}
new laya.SkeletonTempletSample();
```


**4. Skeletal Animation Switching Action**

In addition to switching skin, skeletal animation can also switch animation actions when playing, such as running attacks of characters and other actions can be placed in the same animation file, when used, it can be done by switching actions through code.


```typescript

module laya{
 export class SkeletonChangeActionSample {
  constructor()
   {
       Laya.WebGL.enable();
       Laya.init(1000,900);
       this.test();
   }
   skeleton:Laya.Skeleton;
   text:Laya.Text;
   test()
   {
      var skeleton=new Laya.Skeleton();
      skeleton.url="res/spine/alien/alien.sk";
      skeleton.pos(300,700);
      Laya.stage.addChild(skeleton);

      this.text=new Laya.Text();
      Laya.stage.addChild(this.text);
      this.text.color="#00ff00";
      this.text.fontSize=30;
      Laya.stage.addChild(this.text);

      Laya.stage.on(Laya.Event.MOUSE_DOWN,this,this.changeAction);
   }
   tActionID:number=0;
   changeAction()
   {
       this.tActionID++;
       var aniCount:number;
       //Get Animated Actions
       aniCount=this.skeleton.getAnimNum();
       this.tActionID=this.tActionID%aniCount;
       //Displays the animation name that is currently playing
       this.text.text=this.skeleton.getAniNameByIndex(this.tActionID);
       //Toggle Play-Aims
       this.skeleton.play(this.tActionID,true);
   }
}
}
new laya.SkeletonChangeActionSample();
```
