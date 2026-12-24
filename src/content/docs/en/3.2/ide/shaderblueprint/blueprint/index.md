---
title: "Program Blueprint"
slug: "ide/shaderblueprint/blueprint"
---

> Version > = 3.2 beta3

Before using the blueprint, you first need to check the blueprint module in the project settings panel of LayaAir-IDE.

![1](/zh/3.2/ide/shaderblueprint-blueprint-1.png)



<span id="一创建蓝图"></span>

## 1. Creating a Blueprint

Under the project resource directory, create a blueprint by clicking the "+" or right-clicking,

<img src="/zh/3.2/ide/shaderblueprint-blueprint-1-1.png" alt="1-1" style="zoom:80%;" />

(Figures 1-1)

Then double-click the class that the blueprint is to inherit, and the blueprint file will be created.

![1-2](/zh/3.2/ide/shaderblueprint-blueprint-1-2.png)

(Figures 1-2)

Double-click the created blueprint file to open the blueprint editor.

![1-3](/zh/3.2/ide/shaderblueprint-blueprint-1-3.png)

(Figures 1-3)

Different blueprint files have different usage methods:

- The blueprints that inherited Sprite3D were dragged directly to 3D scenes (and can also be dragged to the Hierarchy directory of 3D scenes).

![1-4](/zh/3.2/ide/shaderblueprint-blueprint-1-4.png)

(Figures 1-4)

- The blueprints that inherit the UI derivative category are dragged directly to 2D scenes (and can also be dragged to the Hierarchy directory of 2D scenes).

![1-5](/zh/3.2/ide/shaderblueprint-blueprint-1-5.png)

(Figures 1-5)

- The blueprint to inherit the component will automatically be filled in the IDE list of components, or it can be added directly to the Infoctor (as used in the IDE by the script component).

![1-6](/zh/3.2/ide/shaderblueprint-blueprint-1-6.png)

(Figures 1-6)



<span id="二蓝图编辑器的使用"></span>

## 2. The Use of the Blueprint Editor

<span id="21-节点类型"></span>

### 2.1 Node Types

- Events node, including some life-cycle methods (entry points to the blueprint running), only output kicks.

![2-1](/zh/3.2/ide/shaderblueprint-blueprint-2-1.png)

(Figure 2-1)



- function node, an execution type input excute, an object type talget, and an execution type output then.

![2-2](/zh/3.2/ide/shaderblueprint-blueprint-2-2.png)

(Figures 2-2)



- Branch node, including Sequence, Branch, forLoop, forEach.

Sequence is used for sequential execution without waiting for asynchronous operations.

![2-3](/zh/3.2/ide/shaderblueprint-blueprint-2-3.png)

(Figures 2-3)

Branch is used for judgment.

![2-4](/zh/3.2/ide/shaderblueprint-blueprint-2-4.png)

(Figures 2-4)

forLoop(withBreak) is used to create a loop structure.

![2-5](/zh/3.2/ide/shaderblueprint-blueprint-2-5.png)

(Figures 2-5)

forEach(withBreak) is used to traverse all elements.

![2-6](/zh/3.2/ide/shaderblueprint-blueprint-2-6.png)

(Figures 2-6)



- Parameters node, including some mathematical formulae, get of variables, etc.

Parameter nodes are only triggered by the input parameters of the function node being referenced. The output execution type pin can only be connected to one execution type pin (for example, one then can only be connected to one execute. If a second execute is forcibly connected, the previous connection will be broken). The input parameter type pin can also only be connected to one parameter type output pin.

As shown in the example in Figure 2-7, when the blueprint node triggers the onEnable lifecycle, it starts to print "game start", then waits for 2 seconds (here, add is the parameter node, and the result of 1 + 1 is input to waitTime), and then sequentially executes and prints "3", and prints "4" after 2 seconds.

![2-7](/zh/3.2/ide/shaderblueprint-blueprint-2-7.png)

(Figures 2-7)



<span id="22-蓝图编辑"></span>

### 2.2 Blueprint Editing

<span id="221-新建蓝图事件图表"></span>

#### 2.2.1 Creating a New Blueprint Event Graph

As shown in Figure 3-1, click the plus sign on the right side of the graph to add a new event graph and rename the event graph.

![3-1](/zh/3.2/ide/shaderblueprint-blueprint-3-1.png)

(Figure 3-1)

After creation, double-click to open the newly created event graph,

![3-2](/zh/3.2/ide/shaderblueprint-blueprint-3-2.png)

(Figures 3-2)



<span id="222-增加蓝图节点"></span>

#### 2.2.2 Adding Blueprint Nodes

As shown in the animated GIF 4-1, you can add blueprint nodes by right-clicking and support searching for nodes.

![4-1](/zh/3.2/ide/shaderblueprint-blueprint-4-1.webp)

(Animation 4-1)

The blueprint editor also supports aligning nodes after multi-selecting nodes. You can use the function shown in Figure 4-2,

![4-2](/zh/3.2/ide/shaderblueprint-blueprint-4-2.png)

(Figures 4-2)

> This operation interacts with the UI editor on the same basis and is available for reference [UI Editor Basic Interactivity](/ide/uieditor/basic/).



<span id="223-创建函数"></span>

#### 2.2.3 Creating Functions

As shown in Figure 5-1, the blueprint supports creating static functions and ordinary functions.

![5-1](/zh/3.2/ide/shaderblueprint-blueprint-5-1.png)

(Figure 5-1)

After creating the function, you can rename the function. Double-click to enter the function editing. As shown in the animated GIF 5-2. After entering the function editing, there will be a default entry execution node of the function.

![5-2](/zh/3.2/ide/shaderblueprint-blueprint-5-2.webp)

(Animation 5-2)

You can also add function parameters and return nodes in the left attribute panel,

![5-3](/zh/3.2/ide/shaderblueprint-blueprint-5-3.png)

(Figures 5-3)

<span id="224-创建变量"></span>

#### 2.2.4 Creating Variables

Support creating variables and static variables,

![6-1](/zh/3.2/ide/shaderblueprint-blueprint-6-1.png)

(Figure 6-1)

After creating the variable, you can rename the variable. The eye icon on the right (as shown in Figure 6-2) can control whether the variable is externally visible,

![6-2](/zh/3.2/ide/shaderblueprint-blueprint-6-2.png)

(figures 6-2)

Drag the variable into the panel, and you can choose whether to set or get the variable.

![6-3](/zh/3.2/ide/shaderblueprint-blueprint-6-3.webp)

(Animation 6-3)

If it is to get the variable, then this variable entry has only one target, and the exit is the value of this variable.

![6-4](/zh/3.2/ide/shaderblueprint-blueprint-6-4.png)

(Figures 6-4)

If it is to set the variable, then the variable entry will have (execute, target, set) and the exit will have (then and return),

![6-5](/zh/3.2/ide/shaderblueprint-blueprint-6-5.png)

(figures 6-5)

If it is a static variable, the target cannot be set.

![6-6](/zh/3.2/ide/shaderblueprint-blueprint-6-6.png)

(Figures 6-6)



<span id="225-创建事件分发器"></span>

#### 2.2.5 Creating Event Dispatchers

Click the "+" icon in Figure 7-1 to create an event dispatcher,

![7-1](/zh/3.2/ide/shaderblueprint-blueprint-7-1.png)

(Figure 7-1)

After the event dispatcher is created and dragged into the panel, it will be divided into (call, bind, unbind, unbind all, event).

![7-2](/zh/3.2/ide/shaderblueprint-blueprint-7-2.png)

(Figures 7-2)



<span id="226-快速定位"></span>

#### 2.2.6 Quick Positioning

As shown in the animated GIF 8-1, on the "My Blueprint" panel on the left, double-click the event graph, variable, and event dispatcher to quickly position to the corresponding node.

![8-1](/zh/3.2/ide/shaderblueprint-blueprint-8-1.webp)

(Animated GIF 8-1)



<span id="227-注释"></span>

#### 2.2.7 Comments

Comments are divided into node comments and range comments.

- node comment

Move the mouse to the node, and then click the bubble in the upper left corner of the node to enter the comment, as shown in Figure 9-1.

![9-1](/zh/3.2/ide/shaderblueprint-blueprint-9-1.png)

(Figure 9-1)



- Scope Comment

Select multiple nodes and then right-click to select range comments.

![10-1](/zh/3.2/ide/shaderblueprint-blueprint-10-1.png)

(Figure 10-1)

After clicking the range comment, you can modify the color of the comment in the property panel. Drag the range comment, and all nodes within the range comment will move along.

<img src="/zh/3.2/ide/shaderblueprint-blueprint-10-2.png" alt="10-2" style="zoom:80%;" />

(Figure 10-2)



<span id="23-蓝图调试"></span>

### 2.3 Blueprint Debugging

Right-click on the node to be debugged, and then select Add Breakpoint to add a breakpoint to the node. After the breakpoint is successfully added, a red dot will appear in the upper right corner of the node.

![11-1](/zh/3.2/ide/shaderblueprint-blueprint-11-1.png)

(Figure 11-1)

Then click Debug,

<img src="/zh/3.2/ide/shaderblueprint-blueprint-11-2.png" alt="11-2" style="zoom:80%;" />

(Figure 11-2)

As shown in the animated GIF 11-3, when the program runs to this node, it will stop.

![11-3](/zh/3.2/ide/shaderblueprint-blueprint-11-3.webp)

(Animated GIF 11-3)



<span id="三蓝图装饰器"></span>

## 3. Blueprint Decorators

> The use of custom component screent and base decorator is referred to [Entity Component System](/basics/common/component/).

In custom component scripts, using blueprint decorators can expose classes, functions, variables, etc. to the blueprint editor.

<span id="31-类"></span>

### 3.1 Category

The identifier of the decorator `@bpClass` needs to be used before class definition, with the following example code:

```typescript
const { bpClass } = BP;

@bpClass({
    name:"TestBluePrint",
    canInherited: true,
    extends:"Script"
})

export class TestBluePrint extends Laya.Script {
}
```

It should be noted that only when the constructor is registered can an instance of this class be created in createNew in the blueprint editor, as shown in Figure 12-1.

```typescript
const { bpClass } = BP;

@bpClass({
    name: "TestBluePrint",
    canInherited: true,
    extends: "Script",
    construct: {
        params: [
            {
                "name": "testParams",
                "type": "string"
            }
        ]
    }
})

export class TestBluePrint extends Laya.Script {

    constructor(testParams: string) {
        super();
    }

}
```

![12-1](/zh/3.2/ide/shaderblueprint-blueprint-12-1.png)

(Figure 12-1)



<span id="32-属性"></span>

### 3.2 Properties

Use the logo of the decorator before the variable `@bpProperty` and the logo of the decorator before the get and set `@bpAccessor`, with the following examples:

```typescript
const { bpClass, bpAccessor, bpProperty } = BP;

@bpClass({
    name: "TestBluePrint",
    extends: "Script",
    construct: {
        params: [
            {
                "name": "testParams",
                "type": "string"
            }
        ]
    }
})

export class TestBluePrint extends Laya.Script {

    constructor(testParams: string) {
        super();
    }

    // Attributes
    @bpProperty({
        "type": "boolean"
    })
    aaa: boolean = true;

    // Static
    @bpProperty({
        "type": "boolean",
        "modifiers": {
            "isStatic": true
        }
    })
    static bbb: boolean = true;

    // get & set
    @bpAccessor({
        "type":"string"
    })
    get testParams():string{
        return "test";
    }

    set testParams(value:string){
        console.log(value);
    }

    // Static
    @bpAccessor({
        "type":"string",
        "modifiers": {
            "isStatic": true
        }
    })
    static get testStaParams():string{
        return "test";
    }

    static set testStaParams(value:string){
        console.log(value);
    }
    
}
```

After creating an instance of the TestBluePrint class through createNew, as shown in the animated GIF 12-2, these properties can be used.

![12-2](/zh/3.2/ide/shaderblueprint-blueprint-12-2.webp)

(Animation 12-2)



<span id="33-函数"></span>

### 3.3 Functions

Use the logo of the decorator before the function `@bpFunction`, with the following example code:

```typescript
const { bpClass, bpFunction } = BP;

@bpClass({
    name:"TestBluePrint",
    extends:"Script",
    construct: {
        params: [
            {
                "name": "testParams",
                "type": "string"
            }
        ]
    }
})

export class TestBluePrint extends Laya.Script {
    
    constructor(testParams: string) {
        super();
    }
    
    // Functions
    @bpFunction({
        params: [
            {
                name: "PrimaryAssetId",
                type: "string"
            }
        ],
        returnType: "string"
    })
    testFunction(PrimaryAssetId: string): string {
        return "";
    }

    // Static Functions
    @bpFunction({
        params: [
            {
                name: "PrimaryAssetId",
                type: "string"
            }
        ],
        modifiers: {
            isStatic: true
        },
        returnType: "void"
    })
    static testStaFunction(PrimaryAssetId: string) {
    }

}
```

After creating an instance of the TestBluePrint class through createNew, these methods can be used, as shown in Figure 12-3.

![12-3](/zh/3.2/ide/shaderblueprint-blueprint-12-3.png)

(Figures 12-3)



<span id="34-事件"></span>

### 3.4 Events

Vents would need to be added to the label `@bpClass` with the following example code:

```typescript
const { bpClass, bpFunction } = BP;

@bpClass({
    name: "TestEvents",
    extends: "Sprite",
    construct: {
        params: [
            {
                "name": "eee",
                "type": "string"
            }
        ]
    },
    events: [{
        name: "onTest",
        params: [{ name: "name", type: "string" }]
    },
    {
        name: "onEventTest",
        params: [{ name: "name", type: "string" }]
    }]
})

export class Main extends Laya.Sprite {
    
    constructor(eee: string) {
        super();
    }

    onTest(name: string, type: string) {
        this.event('onTest', 'test');
    }

    @bpFunction({
        params: [{ name: "name", type: "string" }],
        type: "event",
        returnType: "void"
    })
    onEventTest(name: string) {
    }

}
```

After creating an instance of the TestBluePrint class through createNew, you can see these events, as shown in Figure 12-4.

![12-4](/zh/3.2/ide/shaderblueprint-blueprint-12-4.png)

(Figures 12-4)











