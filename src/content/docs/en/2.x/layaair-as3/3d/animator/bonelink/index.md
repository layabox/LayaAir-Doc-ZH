---
title: "Animation hanging point"
description: "LayaAir 2.x tutorial on Animation hanging point."
slug: "layaair-as3/3d/animator/bonelink"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-13*

Skeletal hang-point technology is widely used in 3D games. For example, the weapon changes with the action of the character's hand. Then we can bind the weapon to the skeleton of the hand. As a sub-node of the skeleton of the hand, the weapon can naturally change with the action of the hand.

Of course, the binded 3D model can also be removed by code or replaced by another 3D model, which can realize the replacement function of weapons or equipment, riding function and so on.

#### (1) set bone hanging point in unity

Skeletal hangpoints are very convenient to set up in Unity and can be directly operated in the resource level of the scene. The following figure (Fig. 1)

The objects that need to be bound can be a 3D container or just a 3D model. After adjusting their positions, dragging them under the specified skeleton as a sub-level, they can be bound successfully. When playing the animation, we can find that it changes with the skeleton animation.

Sometimes, we need to be weapon-free at the beginning, but also need a hang point to prepare for future weapons change. Then we can put an empty node container GameObject under the skeleton and add different 3D models or multiple models to it when needed.

![](/zh/2.x/layaair-ts/3d-beginners-bonepoint-1-16c8402c.png)<br> (Figure 1)

**Tips: When our skeleton hangpoints are set up, skeleton and hangpoint objects are automatically exported to. LS or. LH files, which can be obtained by the getChildByName () method.**

#### (2) implement bone hang point in code

Animator animation component class provides two example methods`linkSprite3DToAvatarNode()`And`unLinkSprite3DToAvatarNode()`You can add and remove hanging points (Figure 2, figure 3).

Tips: Before adding skeletal animation to the code, you need the art to provide the names of the skeletal nodes that need to be associated.

![](/zh/2.x/layaair-ts/3d-beginners-bonepoint-2-66350a34.png)<br> (Figure 2)

![](/zh/2.x/layaair-ts/3d-beginners-bonepoint-3-ae996588.png) < br > (fig. 3)

The specific code used is excerpted from the official example. For more details, you can see:（[Deco Address](http://localhost/LayaAir2_Auto/%3Chttps://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Animation3D&name=BoneLinkSprite3D%3E))

**Get the skeleton animation model from the scene - get the animation component of the model - create the hang-point object - after the button clicks, bind the skeleton and hang-point object through the animation component.**

Click on the add code for the part of the hangpoint in the event:


```typescript

//Add dragons to the scene.
scene.addChild(dragon1);
//Add role nodes to dragon nodes
aniSprte3D1.addChild(role);
//Link elf nodes to Avatar nodes
dragonAnimator1.linkSprite3DToAvatarNode("point", role);
//Fatso plays the ride.
animator.play("ride");
//Dragons play run action
dragonAnimator1.play("run");
//Adjusting the relative rotation, relative displacement, and scaling of fats.
pangzi.transform.localRotation = _rotation;
pangzi.transform.localPosition = _position;
pangzi.transform.localScale = _scale;
```


Click on the removal code of part of the hangpoint in the event:


```typescript

//Remove role from the node of Dragon 2.
dragonAnimator2.unLinkSprite3DToAvatarNode(role);
aniSprte3D2.removeChild(role);
//Remove Dragon2
dragon2.removeSelf();
//Add role to scene and play hello animation
scene.addChild(role);
animator.play("hello");
```


![](/zh/2.x/layaair-ts/3d-animator-suspended-animation-17-c026b4bd.gif) < br > (fig. 4)
