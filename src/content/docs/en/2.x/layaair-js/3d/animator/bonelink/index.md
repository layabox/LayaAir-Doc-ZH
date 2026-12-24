---
title: "Animation hanging point"
description: "LayaAir 2.x tutorial on Animation hanging point."
slug: "layaair-js/3d/animator/bonelink"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

Skeletal hang-point technology is widely used in 3D games. For example, the weapon changes with the action of the character's hand. Then we can bind the weapon to the skeleton of the hand. As a sub-node of the skeleton of the hand, the weapon can naturally change with the action of the hand.

Of course, the binded 3D model can also be removed by code or replaced by another 3D model, which can realize the replacement function of weapons or equipment, riding function and so on.

#### (1) Setting Bone Hanging Points in Unity

Skeletal hangpoints are very convenient to set up in Unity and can be directly operated in the resource level of the scene. The following figure (Fig. 1)

The objects that need to be bound can be a 3D container or just a 3D model. After adjusting their positions, dragging them under the specified skeleton as a sub-level, they can be bound successfully. When playing the animation, we can find that it changes with the skeleton animation.

Sometimes, we need to be weapon-free at the beginning, but also need a hang point to prepare for future weapons change. Then we can put an empty node container GameObject under the skeleton and add different 3D models or multiple models to it when needed.

![](/zh/2.x/layaair-ts/3d-beginners-bonepoint-1-16c8402c.png)<br> (Figure 1)

**Tips: When our skeleton hangpoints are set up, skeleton and hangpoint objects are automatically exported to. LS or. LH files, which can be obtained by the getChildByName () method.**

#### (2) Implementing Skeletal Hanging Points in Code

Animator animation component class provides two example methods`linkSprite3DToAvatarNode()`And`unLinkSprite3DToAvatarNode()`The addition and removal of hangpoints can be realized (Figures 2 and 3).

Tips: Before adding skeletal animation to the code, you need the art to provide the names of the skeletal nodes that need to be associated.

![](/zh/2.x/layaair-ts/3d-beginners-bonepoint-2-66350a34.png)<br> (Figure 2)

![](/zh/2.x/layaair-ts/3d-beginners-bonepoint-3-ae996588.png) < br > (fig. 3)

The specific code used is excerpted from the official example. More detailed usage can be seen as follows:___________（[Deco Address](http://localhost/LayaAir2_Auto/%3Chttps://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Animation3D&name=BoneLinkSprite3D%3E))

**Get the skeleton animation model from the scene - get the animation component of the model - create the hang-point object - after the button clicks, bind the skeleton and hang-point object through the animation component.**

Click on the add code for the part of the hangpoint in the event:


```typescript

//Add dragons to the scene.
this.scene.addChild(this.dragon1);
//Add role nodes to dragon nodes
this.aniSprte3D1.addChild(this.role);
//Link elf nodes to Avatar nodes
this.dragonAnimator1.linkSprite3DToAvatarNode("point", this.role);
//Fatso plays the ride.
this.animator.play("ride");
//Dragons play run action
this.dragonAnimator1.play("run");
//Adjusting the relative rotation, relative displacement, and scaling of fats.
this.pangzi.transform.localRotation = this._rotation;
this.pangzi.transform.localPosition = this._position;
this.pangzi.transform.localScale = this._scale;
```


Click on the removal code of part of the hangpoint in the event:


```typescript

//Remove role from the node of Dragon 2.
this.dragonAnimator2.unLinkSprite3DToAvatarNode(this.role);
this.aniSprte3D2.removeChild(this.role);
//Remove Dragon2
this.dragon2.removeSelf();
//Add role to scene and play hello animation
this.scene.addChild(this.role);
this.animator.play("hello");
```


![](/zh/2.x/layaair-ts/3d-animator-suspended-animation-17-c026b4bd.gif) < br > (fig. 4)
