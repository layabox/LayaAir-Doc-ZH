---
title: "LayaAir component development"
description: "LayaAir 2.x tutorial on LayaAir component development."
slug: "layaair-ts/ide/scriptuse/componentdevelopment"
---

> Author: charley            updated date: 2020-11-17

In fact, LayaAir 2.0, when it was released, said that support for component development was one of the most important new features of the 2.0 engine and the IDE, compared to the 1.0 engine. However, until today, there are some developers who do not understand the modular development of the LayaAir engine. This is a simple introduction to the LayaAir modular development.

## One, what is component development

There are actually many different understandings of component development, and here I would like to elaborate on my understanding, which I hope will be useful to you.

As long as you have some work experience, you will be faced with re-engineering, or you will take over the project code to maintain others. It would be a very painful thing to meet the code with a high degree of coupling, and it would be difficult to re-construct once the need arises.

The development of component development is precisely the way to alleviate the sufferings.

Because the core idea of component development is to solve the problem.**Single responsibility** 。

Let's get a literal understanding of how components can be combined, and what they are, is individual, and independent. So, the idea of component-based design must not be compatible with other modules, because it's hard to be independent when they are.

If decoupling is the central design idea for the development of components, then a single duty is the guiding approach to achieving this core design idea.

When one category of duties is too many, the possibility of coupling is inevitable, so that each category of duties is as clear and single as possible, avoiding coupling.

The 2D example created through LayaAirIDE is also an example of component development thinking, with due regard for understanding typologies and single responsibilities. For example, a bullet's script is responsible only for its own removal, recycling, no need to think about what to do with a box. The box will have its own script to deal with the impact of a bullet, the box's collision, its downgrade, the death explosion, and so on. So, no matter how many bullets in the scene, how many boxes, each bullet or box's script is responsible only for its own nodes.

After understanding the underlying concept of modular development, the next step would be to use the LayaAir engine to develop the component-based design.

## II. Script components and life cycle

The LayaAir engine itself provides a large number of components, such as the UI component, the physical component, while we also allow developers to add script components to nodes to achieve separate control of nodes.

Engines also provide a wide range of life-cycle approaches to better enable scripts to manage their own nodes.

> The life cycle is a series of important nodes from birth to death, such as the activation of the node, the addition to the stage, the updating of each frame, collisions, destruction, etc.

### Mainline life cycle approach:

| Life-cycle approach | Brief description                                                     |
| ------------ | ------------------------------------------------------------ |
| onAwake      | The component is activated and then all nodes and components are created and this method will only be implemented once. |
| onEnable     | Component executed after enabled, e.g. node added to stage executed               |
| onStart      | It will only be implemented once before the first implementation of the update.                    |
| onUpdate     | Do it on every frame update, try not to write large cycle logic here or use the GetComponent method. |
| onLateUpdate | Once each frame is updated, try not to write large loop logic here or use the getComponent method. |
| onDisable    | When components are disabled, e.g. after removal from stage from node                     |
| onDestroy    | Execute manual call node destruction                                       |
| onReset      | Resets the component parameter to the default value, and if you rewrite this function, the component will be reset and automatically recovered to the object pool to facilitate the next recovery, and no recovery will take place without the replacement. |

In addition to the above, there are the life cycle of physical events, the life cycle of click events, the life cycle of keyboard events, etc.

You can see the specific API.

[Laya.Script](/docs/en/2.x/api/Script.html)

## III. The difference between the use of Runtime and the script

At the core of the component development of LayaAir is the rational application of the Runteme and Script (Script components) categories and the use of the life-cycle approach.

The differences between the Runtume and script components of IDE are not well understood by many developers.

The Runtime category, in fact, is the UI inheritance category.

The UI Inheritance Group is divided into two main categories, one on scenes and the other on components.

In the context of the scenario succession category, which is easier to find and control nodes for the entire scenario, the usual role is to act as a manager and to be responsible for the overall presentation of the current scene without having to do specific game logic.

The scripts of the scenes, in terms of the division of labour, are designed to avoid showing relevance, and to show that control is passed directly to the scenario succession class for coordination. The scripts of the scenes are essentially for logical regulation. They are for the logical controllers. They are for node scripts. Each node scripts are for behavior control of their nodes. In these node scripts, there is no need to comb, just mind their own business logic. They are entirely a design idea for a single function.

In contrast to the node script that is responsible for the business logic of the true project, the node succession category complements the ability of the UI component itself and is a generic component display effect, for example, when buttons are clicked to achieve a click-scaling effect. It is possible to write a Runtime class that has inherited the button to do the click-scaling in this category. When the node is tied to the button, all the nodes of the node of the inheritance have the scaling effect. Although he is used for multiple nodes, he inherits the component and the expansion of the component, which is essentially a enrichment of the component function, is independent of the product-specific business logic, and is consistent with the idea of a solution and a single duty.

Therefore, clarity of responsibility can be achieved only if there is a clear understanding of the engine ' s functionality.

#### To sum up,

The Runtume category of the scene is responsible for the overall control of the entire scene, such as the beginning and end of the global picture, changes in the global score, etc.

The script type of the scene is responsible for all the logical controls in the scene, such as the start of the player's call, the listening to the click in the succession category, not immediately starting the game, but informing the script type of the scene, the beginning of the game, the control script of the scene being given the power to decide whether or not to start the game, which logic to start, who to come next, where to go and so on.

The nodes scripts, which are responsible for specific logical execution, each of which is dealt with when the role of the game and the NPC is present, and the specific attacks and injuries, etc., are dealt with separately, not all of them in the scene. For example, the squares fall from gravity, when they bounce, when they break, and when they break, they are handled by the square scripts based on their collision feedback, and the scene control scripts need not be taken care of. Only in the square logical scripts, when they are judged to have touched the floor, they need to be notified of the scene control script: the game is over. The scenario control scripts are then sent to inform the scenario succession class: the game is over, so the end panel is shot.

Thus, a clear understanding of their respective functions, a clear division of labour and a single responsibility would allow for the development of components for decoupling.

The development of modular development using the LayaAir 2.0 engine will improve efficiency and maintenance efficiency and the code structure will become clearer and more understandable.

If you read this, you still don't understand.

And welcome to a more visual video and teaching video.

#### Basic introductory video on component development:

https://ke.qq.com/course/427324

#### 2D component of a field lesson video:

https://ke.qq.com/course/2646524
