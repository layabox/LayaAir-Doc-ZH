---
title: "Skeletal Animation Advancement"
description: "LayaAir 2.x tutorial on Skeletal Animation Advancement."
slug: "layaair-js/2d/advanced/animation/bone"
draft: true
---

The use of skeleton animation in an engine is the same whether it's Spine or DragonBone, because the conversion tool converts both animations into the same format that the engine can use. This section will further introduce the use of skeletal animation.

**I. Skeletal Animation Template**

To make better use of skeleton animation, we must mention the concept of template, which is a special concept in LayaAir engine, representing a data structure that can be reused. Skeletal animation uses templates. For the same animation, you can create only one animation template and then exemplify multiple playing instances, so that there is only one animation data in memory, but multiple animations can be displayed on the stage.

Code example:


```javascript

var templet;
Laya.init(1000,900,Laya.WebGL);
//Create Animation Template
templet=new Laya.Templet();
templet.on(Laya.Event.COMPLETE,this,parseComplete);
templet.on(Laya.Event.ERROR,this,onError);
//Load Animated Files
templet.loadAni("res/spine/goblins/goblins.sk");
function onError()
{
    console.log("parse error");
}
function parseComplete()
{
    //Create the first animation
    var skeleton0;
    //Create animated play object from animated templates
    skeleton0=templet.buildArmature(0);
    skeleton0.pos(200,700);
    //Toggle Animated Skin
    skeleton0.showSkinByIndex(1);
    //Play
    skeleton0.play(0,true);
    Laya.stage.addChild(skeleton0);

    //Create a second animation
    var skeleton1;
    skeleton1=templet.buildArmature(0);
    skeleton1.pos(500,700);
    skeleton1.showSkinByIndex(1);
    skeleton1.play(0,true);
    Laya.stage.addChild(skeleton1);
}

```


**2. Skeletal Animation Play Mode**

You can see this line of code in the example code in the previous section


```javascript

 //Create animated play object from animated templates
    skeleton0=templet.buildArmature(0);
```


When we create an animation from a template, we pass a parameter 0, which represents the playback mode of the animation. Animation has three playback modes, which are described below.

0: Data buffered by templates, data buffered by templates, not allowed to modify (memory overhead is small, computing overhead is small, do not support replacement)

1: Using the animation buffer, each animation will have its own buffer, which is quite memory-consuming. (High memory overhead, low computational overhead, support for replacement)

2: Use dynamic way to draw in real time (memory overhead is small, computing overhead is large, support replacement, not recommended)

Among these three modes, 0: does not support changing, and 1,2 supports changing.

**3. Skeletal Animation Replacement**

You can see this line of code in the previous example:


```javascript

//Toggle Animated Skin
    skeleton0.showSkinByIndex(1);
```


Here we pass a parameter 1 to switch to Skin 1. In fact, this animation has three skins. No. 0 is the default skin, No. 1 is the male skin, No. 2 is the female skin. Let's give an example to show different skins.


```javascript

var templet;
Laya.init(1000,900,Laya.WebGL);
//Create Animation Template
templet=new Laya.Templet();
templet.on(Laya.Event.COMPLETE,this,parseComplete);
templet.on(Laya.Event.ERROR,this,onError);
//Load Animated Files
templet.loadAni("C:/Users/jiangwanjiang/Desktop/res/res/spine/spineRes1/dragon.sk");
function onError()
{
    console.log("parse error");
}
function parseComplete()
{
    //Create the first animation
    var skeleton0;
    //Create animated play object from animated templates
    skeleton0=templet.buildArmature(0);
    skeleton0.pos(200,700);
    //Toggle animated skin with a sign 0.
    skeleton0.showSkinByIndex(0);
    //Play
    skeleton0.play(0,true);
    Laya.stage.addChild(skeleton0);

    //Create a second animation
    var skeleton1;
    skeleton1=templet.buildArmature(0);
    skeleton1.pos(450,700);
    //Toggle animated skin with a sign number 1.
    skeleton1.showSkinByIndex(1);
    skeleton1.play(0,true);
    Laya.stage.addChild(skeleton1);

    //Create a third animation
    var skeleton2;
    skeleton2=templet.buildArmature(0);
    skeleton2.pos(700,700);
    //Toggle animated skin with a sign number two.
    skeleton2.showSkinByIndex(2);
    skeleton2.play(0,true);
    Laya.stage.addChild(skeleton2);
}
```


**4. Skeletal Animation Switching Action**

In addition to switching skin, skeletal animation can also switch animation actions when playing, such as running attacks of characters and other actions can be placed in the same animation file, when used, it can be done by switching actions through code.


```javascript

var templet;
Laya.init(1000,900,Laya.WebGL);
test();
var skeleton;
var text;
function test()
{
    skeleton =new Laya.Skeleton();
    skeleton.url="res/spine/alien/alien.sk";
    skeleton.pos(300,700);
    Laya.stage.addChild(skeleton);

    text=new Laya.Text();
    Laya.stage.addChild(text);
    text.color="#00ff00";
    text.fontSize=30;
    Laya.stage.addChild(text);

    Laya.stage.on(Laya.Event.MOUSE_DOWN,this,changeAction);
}
var tActionID;
function changeAction()
{
    tActionID++;
    var aniCount;
    //Get Animated Actions
    aniCount=skeleton.getAnimNum();
    tActionID=tActionID%aniCount;
    //Displays the animation name that is currently playing
    text.text=skeleton.getAniNameByIndex(tActionID);
    //Toggle Play-Aims
    skeleton.play(tActionID,true);
}
```
