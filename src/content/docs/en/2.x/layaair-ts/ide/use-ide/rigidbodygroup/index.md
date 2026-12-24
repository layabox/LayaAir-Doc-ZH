---
title: "2D physical collision grouping details"
description: "LayaAir 2.x tutorial on 2D physical collision grouping details."
slug: "layaair-ts/ide/use-ide/rigidbodygroup"
---

> Author：charley           Date：2020-12-08

When a 2D game is developed, the use of physical collisions makes development simpler for the business logic of feedback after collision contact. Engines provide a life-cycle approach to collisions.

| Life-cycle approach associated with collision    | Usage                                     |
| -------------- | ---------------------------------------- |
| onTriggerEnter | When physical collisions occur, they are the first collisions to occur within the life cycle, the auto-implementing life-cycle false methods. |
| onTriggerStay  | A life cycle virtual approach is automatically implemented when a continuous physical collision occurs, i.e. a second collision within the life cycle of the collision to the time of its departure. |
| onTriggerExit  | At the end of a physical collision, an automatic life-cycle virtual approach is implemented.                    |

> The above approach occurs throughout the life cycle of each collision, for example, from entry to departure as "Enter, Stay, Stay,, Exit"

We add solids, collisions to the show nodes of the game. As long as the collision conditions are established, the corresponding collision life-cycle approach is automatically implemented.

However, in the face of complex collision needs, some developers do not understand how to deal with collision relationships well, so this paper will provide a detailed description of several rigid properties of the collision clusters.

## Base group `group`

Grouping of physical collisions can be assigned through rigid group properties.

This sub-group also has the highest priority, and its rules are:

- If both objects have an identical physical group and the group value is greater than zero, they will always collide.
- If two objects have an identical physical group and the group value is less than zero, they will never crash.

For example, the aircraft war game, which targets only the enemy, and sets the bullet and the solid body of the enemy group above zero positive integer values, can, once encountered, perform the game logic of the hit through a life-cycle approach (usually anonTriggerEnter).

If the need for online access is increased and friendly warplanes are never hit, both the bullet and the friendly warplane will be set at negative integer values of less than zero.

However, after the bullet ' s physical group was changed to negative numbers, it was not possible to collide with the enemy aircraft under the rules described above.

So, to solve complex collision applications, remember the third rule of the group:

- If the rigid group value of the two objects is equal to 0 or not equal, then the rigid collision category category and the collision mask mask are used to determine whether the collision is true.

The third rule, the scenes of application, are rich, but it's a bit difficult to understand for newcomers.

## Collision category  `category ` Collision mask `mask`

Category and mask will only be effective if the physical group value of the two impact objects is equal to 0 or not.

Category is the category used to distinguish between different collision groups and mask is the mask used to identify which collision groups can be associated with.

And how does category and mask identify a collision?

It's a binary biting exercise.

mask and category,`Bitwise with`The result of the calculation is not zero, and zero, you cannot.

For example, mask is set at 3 (2-editorial 11) and category at 2 (2-edged 10),

It's binary.`Bitwise with`This calculation is shown in the figure below:

 ![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-1-ed42d783.png)  

By way of illustration, we can see that 10 is the binary result of 11 to 10, while the decimal ratio of 10 is 2 and not 0, so that when the mask is 3 and the category is 2 it can collide.

In reverse, as shown in the figure below, no collisions can occur at 0.

![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-2-b1617990.png) 

The theory of category and mask collision processing, and here we all know.

But how exactly are the category and mask values set and not using memories, especially when faced with multiple collision groups, how are we going to fast set the category and mask values?

You can understand memory in this way, and we'll set the category value to only two. From zero to two, it's up to twenty-one, that is, one to 21,47483648. You can set 32 different collision categories.

And mask is category.`Bitwise or`Values earned. For example, 1|2)`Bitwise or`The value is 3, as shown in the figure below:

![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-3-dea39272.png)  

By way of illustration, we can see that, since binary systems 1 are 10 for binary systems 1, 2 for binary systems, and toppings 1 are 01, the corresponding values are 11 by bit or by operation, and decimal systems 11 are 3.

Inversely, (8%)|32|It's not even a car.`Bitwise or`Value 168, (8)|16|4th`Bitwise or`The value is 28, as shown in the figure below:

![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-4-dd5d077d.png) 

> For the sake of memory, mask values can be understood as the type of collision to be made.`category`The sum of the decimal values.
>
> But understand that the substance is binary.

Except through.`Bitwise or`Get the mask's value to specify the group that you want to crash. We can also use it.`Different or different`Compute to exclude groups that don't want to crash.

First of all, we need to understand the N-1 and any two.`Bitwise with`It's all a punctuation, yes.**Non-0**And...**It's collide.**. That means that one can collide with all groups (2 N-points).

![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-5-45c95604.png) 

Then we'll use one.`Different or different`Calculate any two N-points, and the result is done with the silicon.`Bitwise with`It must be.**It's zero.**That's what it is.**Don't crash.**. Validate the test process as shown in the figure below.

![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-6-1deb51c8.png) 

> The difference or process of conversion to binary is not captured, except that the rules for the variation or operation are: two numbers of participation, the corresponding "different" (different values), the result being 1 or 0.

Through the validation process in the above chart, we can see that the results are assigned to groups that we want to exclude by de- or by calculating the groups that we want to exclude. Except for those specified groups (e.g., groups 8 and 16 in the above chart), the other groups are collidable, as shown in the figure below.

![img](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-7-b4596e74.png) 

> For intuitive calculations, mask values can be understood as a sum for categories that do not want to collide to category +1. But to understand that the essence is binary variations or biting.



After understanding these, and looking back at the chestnuts that were raised before, it would be easier to deal with the changes in collision relations.







## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![pay](/zh/2.x/wechatpay-e161a9be.jpg)
