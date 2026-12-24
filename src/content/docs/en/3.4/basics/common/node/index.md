---
title: "Node Management"
description: "Similar to HTML, the entire HTML is composed of various nodes. The root node is the HTML tag, and then there are the child nodes, and then the child nodes nest the child nodes to form a node tree. Then the browser renders based on this node tree, and then The page we need is rendered, and Laya is actually the same. Different components and scenes form a node tree, which is rendered by the Laya engine."
slug: "basics/common/node"
---

<span id="节点的管理"></span>

## Node management

Similar to HTML, the entire HTML is composed of various nodes. The root node is the HTML tag, and then there are the child nodes, and then the child nodes nest the child nodes to form a node tree. Then the browser renders based on this node tree, and then The page we need is rendered, and Laya is actually the same. Different components and scenes form a node tree, which is rendered by the Laya engine.

Nodes are the basis of project development. Only by fully understanding how to operate nodes can complex requirements be realized faster. Each node component class inherits from the Node class, which is the base class for all objects that can be placed in the display list. This display list manages all objects displayed in the Laya runtime. Use the Node class to arrange display objects in a display list. Node objects can have child display objects.

Let’s get familiar with all the basic functions of the Node class

<span id="添加"></span>

### Add to

- ## Add node add Child (node:Node)


Without considering the hierarchy, we can add child nodes to a node, so that the child nodes can follow the parent node to display or move, and facilitate management. The added child nodes will be added to the end of all child nodes.

- # # Add subnode to the specified index positionadchildAt (node:Node, index: number)


It is often necessary to consider the hierarchical relationship or occlusion relationship of nodes, and if you already know that you need to add it to the specified hierarchical position, you can use this method.

- ## Quantities add node add Children(...args:any[])


Directly adding a group of child nodes to the parent node in order is equivalent to calling the addChild child node once in a loop.



<span id="查找"></span>

### Find

- ## By name, get a subget ChildByName (name: string)


When we know the name of a node, we can use this method to find a child node one level below the parent node.

- # # Take subnode object Get ChildAt (index: number)


When we know the index position of a node, we can use this method to find a child node one level below the parent node.

- ## By subnode object, get sub node index position


When we want to know the index position of a node, we can use this method to get the child nodes

- # # Get the number of node objects


By calling the numChildren attribute of the parent node, you can get the number of all child nodes at the next level of the parent node, which can be used to traverse all child nodes. Note that the child nodes under the child node are not included.

- # # Fetch father none object


You can directly obtain the parent node by calling the parent attribute of the child node.

- ## # Whether the current container contains the specified node object containins (node: Node)


To determine whether a node contains a child node, you can use this method. Note that this search process will traverse all nested child nodes.

- Check whether this node is annodeorof (node: Node)




<span id="改变"></span>

### Change

- ## Set ChildIndex index position for settings node (node:Node, index: number)


If you want to change the display level of child nodes, you can call this method. Note that if the index exceeds the number of nodes of the parent node, an exception will be thrown.

- ## Enter a new node to replace already existing subnode index positionreplacechild (newNode: Node, oldNode: Node)


If you want to replace an existing node with a new node, you can call this method. Note that the original child node will be removed but will not be destroyed.



<span id="移除"></span>

### Remove

- # Node remove Child (node: Node)


This method is called when deleting a child node. Note that the child node will be removed but will not be destroyed.

- ## Remove your own removeSelf() from the parent container


When you do not need to know the parent node, you can directly delete yourself from the parent node by calling this method. This method is used more frequently.

- ## Remove counterparts by name


When we know the name of a node, we can use this method to delete the child node from the parent node.

- ## Remove counterparts node remove ChildAt (index: number)


When we know the index position of a node, we can use this method to delete the child node from the parent node

- ## Remove all the children of the designated index area(beginIndex number, endIndex number, number, destroy?


This method can quickly delete all child nodes in the specified index range