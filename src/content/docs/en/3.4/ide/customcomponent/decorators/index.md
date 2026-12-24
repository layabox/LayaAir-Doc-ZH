---
title: "Detailed Explanation of Component Decorator Identifiers"
description: "In the LayaAir engine structure ECS (entity - component - system), component is the core unit for carrying the data. Each component focuses on the content and state of a particular part of the storage entity, such as the position, speed, life values, etc.. These data provide the basis for the system to process the logic, and the system will perform the corresponding business logic based on the data of the component."
slug: "ide/customcomponent/decorators"
---

> Author: Charlie, Tan master, Mon Xinghai

Yes. LayaAir Engines used ECS In the structure (entity - component - system),**Component is the core unit that carries the data. Each component concentrates on the property and state of a certain aspect of the storage entity**. These data provide the basis for the system to process logic, which is based on component data to perform the corresponding business logic.

And the central role of the decorator in LayaAir- IDE is to help IDE identify the developer ' s custom component.**By decorator identification, the developer can quickly expose the data that the component needs to configure internally. IDE On the Infoctor.** In this way, the developer can directly adjust the component parameters in visualised interface, achieve efficient data transfer and co-poonent configurations, significantly increasing the efficiency of development and ease of operation.

This section will provide a comprehensive description of the role and use of the decorator logo. If you want to know **More comprehensive ECS-related knowledge**, please jump to the [Entity Component System](/basics/common/component/) document.

<span id="1识别组件脚本-regclass"></span>

## 1\. Identifying Component Scripts: @regClass()

<span id="11--代码中如何使用-regclass"></span>

<span id="11-how-to-use-regclass-in-code"></span>


### 1.1 How to use the code `@regClass()`

Compont script, prepared by developer, requires the logo of the decorator `@regClass()` before class is defined, with the following examples:

```typescript
const { regClass } = Laya;

@regClass()
export class Script extends Laya.Script {
}
```

<span id="12-ide中如何找到被识别的组件脚本"></span>

### 1.2 How to Find Identified Component Scripts in the IDE

Only used `@regClass()` Decorator identifier to be identified by LayaAir3-IDE as a self-defined component screent, which can be added by node (entity),

Adds the following process: `属性设置面板 -> 增加组件 -> 自定义组件脚本`. As shown in figure 1-1.

![1-1](/zh/3.0/basics/common-component-3-1.webp)

(Animation 1-1)

:::tip

A TS script file can only use one class `@regClass()`.

The class marked `@regClass()` will be subject to a compile in the IDE environment. However, at the end, if the class is not quoted in another class, not added to node, or if the prefab/ scenario is not available in public.
:::

<span id="2识别组件-property"></span>

## 2\. Identifying Component Properties: @property()

<span id="21-组件属性的常规使用"></span>

### 2.1 Standard Usage of Component Properties

When a developer wants to edit data by exposing the component to the outside world. Use the decorator's identifier before classproperty defines `@property()`, the example code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    //Standard writing for decorator product, which applies to IDE needs to show full functionality needs such as Chinese aliases for Tips or appropory
    @property({ type: String, caption: "IDE显示用的别名", tips: "这是一个文本对象，只能输入文本哦" }) 
    public text1: string = "";

    //Shortcut for Decorator Type, applicable to defined type requirements
    @property(String)   
    public text2: string = "";
    }
}
```
`@property()` is the IDE recognition icon label on IDE Inspector, the type of parameter the decorator perfect must carry.

If we don't need to write a tips description for the attribute, we don't need to redefine an alias for the attribute to be displayed in the IDE, etc. Just follow the abbreviation of the above example.

> If the simplified form contains a syntax warning, please use a new version of IDE and address it through the IDE function `开发者 -> 更新引擎d.ts文件`, or by standard writing.

The effect of the example code being recognized in the IDE is shown in Figure 2-1:

![](/zh/3.3/ide/customcomponent-decorators-2-1.png) 

(Figure 2-1)

<span id="22-访问器的装饰器使用"></span>

### 2.2 Decorator Usage for Accessors

In addition to regular data properties, sometimes developers control the read and write behavior of component properties through accessors (Getters and Setters).

When Getter and Sitter exist, the decorator 's property identifier `@property()` is available directly to Getter, and the component utility at this point is readable and written, as is the general usage described in the previous subsection.

If the screent **Only Getter, and this is read-only.** can only be displayed in IDE but cannot be edited.

The sample code for using a decorator with both getter and setter is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
class Animal {
    private _weight: number = 0;
    
    @property( { type : Number } )
    get weight() : number {
        return this._weight;
    }
    //If no Better, weight is read-only
    set weight(value: number) {
        this._weight = value;
    }
}
```


<span id="23-是否序列化保存-serializable"></span>

<span id="23-serialization-saving-serializable"></span>


### 2.3 Sequencing Saveable

After the decorator is defined as a component condition, the property name and value are sequenced to the added scene file or prefab file. For example, the custom file is added to the scene.ls and this scene. ls is opened via vscode, and the post-sequent feature name and value can be found, as shown in Figure 2-2.

![2-2](/zh/3.0/basics/common-component-3-2.gif) 

(Animation 2-2)

After serialization and saving, it is not only convenient to visually view and edit component property values ​​in the IDE. During the running phase, you can also directly use serialized stored values. For data with complex structures, directly using serialized values ​​can also save the overhead caused by data structure generation. Therefore, sometimes, even if it does not need to be displayed and edited on the property panel, it can be set as a component property through a decorator, and the value can be serialized and stored in the scene or prefab file.

But sometimes, our component compliance is just so that it can be understood and adjusted in IDE, and when it's used, it's not practical, so it also provides control whether to sequence it. When the decorator definition is perfect, **Enter serializable as false in the object parameter, so the property will not be sequenced**.

For example, the developer's requirement is to serialize and save the radian value, but the radian value is not intuitive when manually adjusting the value. At this time, the angle value can be directly entered in the IDE without saving it, and only the converted radian value is stored. . The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {
    @property({ type: Number })
    _radian: number = 0;  //Underlined program, default will not appear on IDE Infoctor, only to store input radians
    
    @property({ type: Number, caption: "角度", serializable: false }) //这里设置serializable为false，所以degree不会被保存到场景文件中
     get degree() {
        return this._radian * (180 / Math.PI);//Because you do not have a sequenced saving, the _radian's radians need to be reversed to the angle for IDE Inspector displays
    }
    set degree(value: number) {
        this._radian = value * (Math.PI / 180);//Saves the input angle value into a radians for_radian.
    }
    
    onStart() {
        console.log(this._radian); 
    }
}
```

<span id="24-是否为私有属性影响面板可见"></span>

### 2.4 Is it a Private Property (Affects Panel Visibility)?

Except for what I mentioned earlier.`hidden` This property identifier affects whether the property is visible on the panel.`private` The parameters also affect the visibility of the profile on the panel.

Unlike `hidden`, `private` is primarily used to control whether the underlined program is displayed on the panel.

By default, the decorator process will only mark non-downlined classes of the class user guide as IDE. By underlined, the default is private feature, equivalent to the default private as true.

**The default is not to be displayed in IDE for underlined properties** At this point, the value of the component value is only saved in the scenario file, as mentioned above, and the example is also applicable.

> The underlined version is not required to use the decorator if it is not required to sequence it to the scene file.

Suppose, developer**Display on IDE if you want to underline the program**, or you can do so. Enter the emulator identifier into the object,**Sets the parameter private as false**All right.

The sample code is as follows:

```typescript
@property({ type: "number", private: false })
_velocity: number = 0;
```

Pravate parameters not only enable the underlined property display, but also **By setting private as True, you can create a plined property that does not appear in the IDE Infoctor.**

Here, we slightly modify the previous radian conversion example, the code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {
    @property({ type: Number , private: true })
    radian: number = 0;  //After prevate is set to True, Radian will not appear on IDE Inspect, but only to store the radians entered.
    
    @property({ type: Number, caption: "角度", serializable: false }) //这里设置serializable为false，所以degree不会被保存到场景文件中
     get degree() {
        return this.radian * (180 / Math.PI);//The radian's radians need to be reversed in an angle because they are not sequenced to save themselves. They need to be used for IDE Inspector displays.
    }
    set degree(value: number) {
        this.radian = value * (Math.PI / 180);//Saves the input angle value into a radian.
    }
    
    onStart() {
        console.log(this.radian); 
    }
}
```



<span id="25-装饰器属性标识的类型"></span>

### 2.5 Types of Decorator Property Identifiers

Type support engine object type for decorator identifiers (e.g. Laya.Vector3, Laya.Sprite3D, Laya. Camera, etc.), custom object type (need to mark `＠regClass()`), and basic type of TS language.

<span id="251-引擎对象类型"></span>

#### 2.5.1 Engine Object Types

The understanding of engine object types is relatively simple. After exposing component attributes, you can directly pass in the value of the corresponding type. For example, Laya.Sprite3D can only pass in 3D nodes. Trying to drag in 2D nodes or resources is prohibited.

Examples of commonly used engine object types are as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Main extends Laya.Script {

    @property( { type:Laya.Camera } ) //摄像机类型
    private camera: Laya.Camera;  

    @property( { type:Laya.Scene3D } ) //3D场景根节点类型
    private scene3D: Laya.Scene3D;

    @property( { type:Laya.DirectionLightCom } ) //DirectionLight组件类型
    private directionLight: Laya.DirectionLightCom;

    @property( { type:Laya.Sprite3D } ) //Sprite3D节点类型
    private cube: Laya.Sprite3D;  

    @property( { type:Laya.Prefab } ) //加载 Prefab 拿到的对象
    private prefabFromResource: Laya.Prefab;    

    @property( { type:Laya.ShurikenParticleRenderer } ) //ShurikenParticleRenderer组件类型
    private particle3D: Laya.ShurikenParticleRenderer;  

    @property( { type:Laya.Node } ) //节点类型
    private scnen2D: Laya.Node; 

    @property( { type:Laya.Box } ) //拿到 Box 组件
    private box: Laya.Box; 

    @property( { type:Laya.List } ) //拿到 List 组件
    private list: Laya.List; 

    @property( { type:Laya.Image } ) //拿到 Image 组件
    private image: Laya.Image; 

    @property( { type:Laya.Label } ) //拿到 Label 组件
    private label: Laya.Label; 

    @property( { type:Laya.Button } ) //拿到 Button 组件
    private button: Laya.Button; 

    @property( { type:Laya.Sprite } ) //拿到 Sprite 组件
    private sprite: Laya.Sprite; 

    @property( { type:Laya.Animation } ) //拿到 Animation 组件
    private anmation: Laya.Animation; 

    @property( { type:Laya.Vector3 } ) //Laya.Vector3类型
    private vector3 : Laya.Vector3;
}
```

As shown in figure 2-3, drag the already well-enclosed Image into the Image portal of @property exposure so that you can get this node and then use the code to control Image in the Script.

![2-3](/zh/3.0/basics/common-component-3-3.gif)

(Animation 2-3)

> The code uses the property reference [Code Use for Component Production](/ide/customcomponent/componentproperties/).

<span id="252-自定义对象类型"></span>

#### 2.5.2 Custom Object Types

A custom object type is to set a custom imported object. Exposes component properties as identified by the object's decorator property.

For example, the following two TS codes:

```typescript
//MyScript.ts
const { regClass, property } = Laya;

import Animal from "./Animal";

@regClass()
export class MyScript extends Laya.Script  {
    @property({ type : Animal })
    animal : Animal;
}
```

```typescript
//Animal.ts
const { regClass, property } = Laya;

@regClass()
export default class Animal {
    @property({ type : Number })
    weight : number;
}
```

In the above example, the custom Animal object is quoted in the component cript MyScript and the decorator identifier type is set to Animal.

Although Animal didn't inherit from Laya.Script's copont cript, it was quoted by the copont cript MyScript and needed to be identified by IDE.

So you need to use a decorator before you can define the Animal class.`＠regClass()`, and in the Animall class, the required exposure is used `@property()` Decorator identification.

The effect of the example code in the IDE is shown in Figure 2-4:

![](/zh/3.3/basics/common-component-3-5.png)  

(Figures 2-4)

<span id="253-ts语言基本类型"></span>

#### 2.5.3 Basic TS Language Types

Finally, there are the commonly used basic types of TS language. However, it should be noted that the basic types need to be described using strings. Only numbers, strings, and Boolean types can be marked by their object types.

| Type               | Type Writing Model                                                 | Type description                                            |
| ------------------ | ------------------------------------------------------------ | --------------------------------------------------- |
| Number type           | "number"                                                     | You can also mark this type with Number.                          |
| Single-line string text type | "string"                                                     | You can use String to mark this type.                          |
| Boolean Type         | "boolean"                                                    | You can also mark this type with Boolean.                         |
| Integer type           | "int"                                                        | Equivalent on {type: Number, fractionDigits: 0}          |
| Positive integer type         | "uint"                                                       | Equivalent on {type: Numer, fractionDigits: 0, min: 0} |
| Type of text for multiline string | "text"                                                       | {type: string, multiline: true}            |
| Any type           | "any"                                                        | The type is only sequenced and cannot be displayed and edited.                  |
| Type of array     | Int8Array、Uint8Array、<br />Int16Array、Uint16Array、<br />Int32Array、Uint32Array、Float32Array | Support seven types of typographical arrays                               |
| Type of array           | ["number"]、["string"]                                       | Include the type of elements in the array with the middle brackets,                          |

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

//Enumeration
enum TestEnum {
    A,
    B,
    C
};
//Embrace in String form
enum Direction {
    Up = 'UP',
    Down = 'DOWN',
    Left = 'LEFT',
    Right = 'RIGHT'
};

@regClass()
export class Script extends Laya.Script {

    @property(Number)//数字类型，等价于{ type : "number" }
    num : number;

    @property(String)//单行字符串文本类型，等价于 { type: "string"}
	str : string;

    @property(Boolean)//布尔值类型，等价于 { type: "boolean"}
	bool : boolean;

	@property("int")//整数类型，等价于 { type: Number, fractionDigits: 0 }
	int : number; 

    @property("uint") //正整数类型，等价于 { type: Number, fractionDigits: 0 , min: 0 }
    uint : number; 

    @property("text")//多行字符串文本类型，等价于 { type: String, multiline: true }
    text : string; 

    @property("any")//any类型只会被序列化，不能显示和编辑。
	a : any; 
    
    @property(Int8Array)//类型化数组类型,除了Int8Array，还支持Uint8Array、Int16Array、Uint16Array、Int32Array、Uint32Array、Float32Array，使用方式都类似
    i8a: Int8Array;
        
    @property({ type: ["number"] })//数组类型，用中括号包含数组元素类型
    arr1: number[];

    @property({ type: ["string"] })//数组类型，用中括号包含数组元素类型
    arr2: string[];
    
    //Normal enumeration type (which can be short), which is shown as a drop box for the user to choose
    @property(TestEnum)
    enum: TestEnum;
    
	//List of string forms, which cannot be summarized by type, e. g.:@property(Direction). The standard formula specified by the typee parameter must be followed
    @property({ type: Direction })
    direc: Direction;
    
    //Dictionary type, which requires the type to be set with array parameters, the Record type in the following example needs to be placed in the string as the first element of array parameters, and the second element of array parameters is the type of dictionary input value used to determine the type of input control in Inspector
    @property({ type: ["Record", Number] })
    dict: Record<string, number>; 

}
```

The example effect is shown in Animation 2-5:

 ![2-5](/zh/3.0/basics/common-component-3-4.webp)

(Animation 2-5)

<span id="26-组件属性值的输入控件"></span>

### 2.6 Input Controls for Component Property Values

The IDE has built-in number (number input), string (string input), boolean (multiple selection box), color (color box + color palette + color picker), vec2 (XY input combination), vec3 (XYZ input combination) , vec4 (XYZW input combination), asset (select resources), these input controls.

Normally, the IDE will automatically select the corresponding attribute value input control based on the component attribute type.

But in some cases, it is also necessary to force the input control to be specified. For example, the data type is string, but it actually expresses color. The default string editing control is not suitable. You need to set the parameter inspector of the component attribute identification here to "color". The sample code is as follows:

```typescript
//Displays as colour input (if the type is Laya.Color, this definition is not necessary, if the type is a string type)
@property({ type: String, inspector: "color"})
color: string;
```
> Note: Colours obtained according to the above method are colour values of 2D component, e. g. rgba (217, 232, 0, 1) 

The effect is shown in Animation 2-6:

![2-6](/zh/3.0/basics/common-component-3-5.webp)

(Animation 2-6)

If the inspector parameter is null, the property input control will not be constructed for the property, unlike if the hidden parameter is set to true. If hidden is true, it is created but not visible, and if inspector is null, it is not created at all.



<span id="27-组件属性分类与排序"></span>

### 2.7 Component Property Categorization and Sorting

Component properties are by default displayed uniformly under the property category named after the component script, as shown in Figure 2-7:

![2-7](/zh/3.0/basics/common-component-3-6.png)  

(Figures 2-7)

If the developer wants to categorize certain attributes within the component, this can be achieved through the object parameter catalog identified by the decorator attribute. The sample code is as follows:

```typescript
    @property({ type : "number" })
    a : number;

    @property({ type: "string"})
    b : string;

    @property({ type: "boolean",catalog:"adv"})
    c : boolean;

    @property({ type: String, inspector: "color" ,catalog:"adv"})
    d: string;
```

As can be seen from the code above, when the same catalog name ("adv") is set for multiple properties (c and d), it is classified by catalog name. The effects are shown in Figure 2-8:

![2-8](/zh/3.0/basics/common-component-3-7.png) 

(Figures 2-8)

If we want to give this category a Chinese alias, we can do it through the parameter catalogCaption. The sample code is as follows (change the d attribute of the above example):

```typescript
    @property({ type: String, inspector: "color" ,catalog:"adv", catalogCaption:"高级组件"})
    d: string;
```

The effect is shown in Figure 2-9:

![2-9](/zh/3.0/basics/common-component-3-8.png) 

(Figures 2-9)

When faced with multiple component attribute classifications, we can also customize the display order of columns through the parameter catalogOrder. The smaller the value is displayed in front, if not provided, it will be displayed in the order in which the attributes appear. The sample code is as follows:

```typescript
	@property({ type : "number", catalog:"bb", catalogOrder:1 })
    a : number;

    @property({ type: "string"})
    b : string;

    @property({ type: "boolean", catalog:"adv"})
    c : boolean;

    @property({ type: String, inspector: "color", catalog:"adv", catalogCaption:"高级组件", catalogOrder:0})
    d: string;
```

The effect is shown in Figure 2-10:

![](/zh/3.0/basics/common-component-3-9.png) 

(Figure 2-10)

>  The title of the category of product catalogCaption is sorted into the category of productlogorder, and is configured in the same name as any other catalog, without all profiles having to be configured once.



<span id="28-装饰器属性标识参数总结"></span>

### 2.8 Summary of Decorator Property Identifier Parameters

The above introduces the parameter functions of commonly used decorator attribute identifiers (those in bold are those that appeared above). Here we give an overview and summary of all parameters.

| Parameter Name             | Example for parameter use                                                 | illustrate                                                         |
| ------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| name               | name: "abc"                                                  | It's not usually necessary.                                               |
| **type**           | type: "string"                                               | Type of value that can be entered by the component product, as described above                       |
| **caption**        | Caption: Angle                                              | An alias for component feature, commonly used in Chinese, which can be set without setting, default will use the copont profile name     |
| **tips**           | Tips: "It's a text object, you can only enter text."                     | Tips description for use to further describe the role of the product         |
| **catalog**        | catalog:"adv"                                                | Sets the same value for multiple properties that can be displayed in the same field         |
| **catalogCaption** | catalogCaption: "Advanced component"                                    | Property classbar entry aliases, use the column name directly if not provided                 |
| **catalogOrder**   | catalogOrder:0                                               | column item displays the order in which the value is displayed. The smaller the value is displayed in the front. If not provided, the order in which the column appears is in the order in which it appears |
| **inspector**      | inspector: "color"                                           | Property value input control with numbers, string, boolean, color, vec2, vec3, vec4,asset |
| hidden             | hidden: "!data.a"                                            | True hides, false displays. You can use either a boolean value directly or an expression to obtain the result of a boolean type of operation by placing the condition expression in a string. Within the <br /> string expression, dataa is a fixed name variable that is the data set of all registered products of the current type. The expression can use all js syntax, but it cannot refer to the engine-related type or to global objects such as Laya. |
| readonly           | readonly: "data.b"                                           | True means read-only. You can use either a boolean value directly or an expression to obtain the result of a boolean type of operation by placing a condition expression in a string. (The format of the expression is as above) |
| validator          | valictor: "if (value = data.text1) return 'can't be the same as text1' " | You can use an expression to put it in a string. For example, if the value entered in IDE is equal to the value of text1, it will show "not equal to the value of text1. " |
| **serializable**   | serializable： false                                         | Controls whether the component process is saved in sequence, true: save in sequence, file: do not save in sequence |
| **multiline**      | multiline: true                                              | String type, whether to enter multiple lines, True: Yes, False: No          |
| password           | password: true                                               | Whether or not to enter a password, True: Yes, False: No. Password input hides the input |
| submitOnTyping     | submitOnTyping: false                                        | If set to True, then a character is submitted once every time you enter it. If set to False, then only once will the text input box be submitted when you have finished the input and click elsewhere to lose focus. |
| prompt             | Prompt: "Text Tip Information"                                       | Before entering text, there will be a hint in the text box                       |
| enumSource         | enumSource: [{name:"Yes", value:1}, {name:"No",value:0}]     | displays and input values in the form of a copont profile below                         |
| reverseBool        | reverseBool: true                                            | Reverse boolean values, display multi-bars as no ticking when the value is true             |
| nullable           | nullable: true                                               | Whether the null value is allowed by default to True                                   |
| **min**            | min: 0                                                       | Minimum value of a number when it is a number type                                     |
| max                | max: 10                                                      | Max of number when number type                                     |
| range              | range: [0, 5]                                                | When number type, component value displays and input values in a slider manner within a range   |
| step               | step: 0.5                                                    | Minimum change accuracy value to slide or roller in input box when number type     |
| **fractionDigits** | fractionDigits: 3                                            | Keep several decimals after the value of the number type                         |
| percentage         | percentage: true                                             | Set the range parameter to [0,1] to allow percentage to be True, showing as a percentage |
| fixedLength        | fixedLength: true                                            | Fixed array length when array type is not allowed to change                         |
| arrayActions       | arrayActions: ["delete", "move"]                             | When array types are available, they can be restricted. If not provided, the arrays allow all operations, and if provided, only listed operations. The types provided are: "append", "insert", "delete", "move" |
| elementProps       | elementProps: { range: [0, 10] }                             | Applyes to array type. This defines the group element 's property               |
| showAlpha          | showAlpha: false                                             | If the colour type indicates whether a change in the value of an opacity a is provided. True means a change in the value, False means no. |
| defaultColor       | defaultColor: "rgba(217, 232, 0, 1)"                         | Defines the default colour value for a non-null colour type                     |
| colorNullable      | colorNullable: true                                          | When setting a colour type, you can display a checkbox to determine whether the colour is null   |
| isAsset            | isAsset: true                                                | Description of this program is a reference to a resource                                     |
| assetTypeFilter    | assetTypeFilter: "Image"                                     | Sets the type of resources to load when the resource type                               |
| useAssetPath       | useAssetPath: true                                           | The option determines whether the property value is the original path of the resource or res://uid when the resource is selected. Defaults, if true, are the original path of the resource, which is usually not used because if the resource is renamed, the path is lost. |
| position           | position: "before x"                                         | The order shown by the program is by default in the order that appears in the type definition, and position can change the order artificially. The phrases you can use are: "before x", "after x", "first", "last" |
| **private**        | private：false                                               | Controls whether the component production is displayed in IDE, false: Display, True: Do not show       |
| addIndent          | addIndent:1                                                  | Increase indentation in hierarchy, note not pixels                           |
| onChange           | onChange: "onChangeTest"                                     | When the program changes, call the function named "onChangeTest". The function needs to be defined on the current component class |

The code examples are as follows (only those not introduced above are listed):

```typescript
	//Hide Control
    @property({ type: Boolean })
    a: boolean;
    @property({ type: String, hidden: "!data.a" })//将条件表达式!data.a放在了字符串中，如果a为true（在IDE中为勾选状态），则!data.a返回false，此时hidden属性表示的是显示
    hide: string = "";

	// Read-only control
    @property({ type: Boolean })
    b: boolean;
    @property({ type: String, readonly: "data.b" })//将条件表达式data.b放在了字符串中，如果b为true（在IDE中为勾选状态），则data.b就返回true，此时readonly属性表示只读
    read: string = "";

	//Data inspection mechanisms
    @property(String)
    text1: string;
    @property({ type: String, validator: "if (value == data.text1) return '不能与a值相同' " })
    text2: string = "";

	//Password input
    @property({ type: String, password: true })
    password: string;

	//If true or default, text input is submitted for each input; otherwise, it is submitted only when it is lost
    @property({ type: String, submitOnTyping: false })
    submit: string;

	//Enter a hint for text
    @property({ type: "text", prompt: "文本提示信息" })
    prompt: string;

	//Show as DownBox
    @property({ type: Number, enumSource: [{name:"Yes", value:1}, {name:"No",value:0}] })
    enumsource: number;

	//Invert Boolean Values
    @property({ type: "boolean", reverseBool: true })
	reverseboolean : boolean;
	
	//Allow null value
    @property({ type: String, nullable: true })
    nullable: string;

	//Control the accuracy and range of digital input
    @property({ type: Number, range:[0,5], step: 0.5, fractionDigits: 3 })
    range : number;

	//Show as a percentage
    @property({ type: Number, range:[0,1], percentage: true })
    percent : number;

	//Fixed array length
    @property({ type: ["number"], fixedLength: true })
    arr1: number[];

	//Enabled operations in arrays
    @property({ type: ["number"], arrayActions: ["delete", "move"] })
    arr2: number[];

    //Limit maximum and minimum values when editing array elements
    @property({ type: [Number], elementProps: { range: [0, 100] } })
    array1: Array<Number>;
    //If it's a multidimensional array, so does the use of multiple layers.
    @property({ type: [[Number]], elementProps: { elementProps: { range: [0, 10] } } })
    array2: Array<Array<Number>>;

	//Do not provide changes to opacity a value
    @property({ type: Laya.Color, showAlpha: false })
    color1: Laya.Color;

	//Color type, define a non-null-time default value
    @property({ type: String, inspector: "color", defaultColor: "rgba(217, 232, 0, 1)" })
    color2: string;

	//Show a checkbox to determine if the color is null
    @property({ type: Laya.Color, colorNullable: true })
    color3: Laya.Color;

	//Load Image resource type, set resource path format
    @property({ type: String, isAsset: true, assetTypeFilter: "Image" })
    resource: string;

    //x progress before testposition advance
    @property({ type: String })
    x: string;
    //Use position to put the testposition profile before x compliance
    @property({ type: String, position: "before x" })
    testposition: string;

	//Increase Indentation in hierarchy
    @property({ type: String, addIndent:1 })
    indent1: string;
    @property({ type: String, addIndent:2 })
    indent2: string;

    //Call a function with the name ononChangeTest when the property changes
    @property({ type: Boolean, onChange: "onChangeTest"})
    change: boolean;
    onChangeTest() {
        console.log("onChangeTest");
    }
```



<span id="29-装饰器属性标识特殊用法"></span>

### 2.9 Special Usages of Decorator Property Identifiers

> In addition to the basic parameters listed above, there are a number of special combinations of usages.

- Type Profile Embedded arrays or dictionarys

Examples are as follows:

```typescript
    @property([["string"]])
    test1: string[][] = [["a", "b", "c"], ["e", "f", "g"]];

    @property([["Record", "string"]])
    test2: Array<Record<string, string>> = [{ name: "A", value: "a" }, { name: "B", value: "b" }];

    @property({ type: ["Record", [Number]], elementProps: { elementProps: { range: [0, 10] } } })
    test3: Record<string, number[]> = { "a": [1, 2, 3], "b": [4, 5, 6] };

    @property(["Record", [Laya.Prefab]])
    test4: Record<string, Laya.Prefab[]>;
```

An important application is to achieve dynamic drop-downs. The first 2.8 describes two ways in which you can achieve the drop-downs: by setting the profile type to Enum and by setting the number of enumSource. Both of these options allow for a fixed list of drop-down options, but if you want the list of options to be dynamic, the following can be used:

```typescript
    //This program provides a get method, returns the drop-down option. This data is usually only used for editors, so settings are not saved
    @property({ type: [["Record", String]], serializable: false })
    get itemsProvider(): Array<Record<string, string>> {
        return [{ name: "Item0", value: "0" }, { name: "Item1", value: "1" }];
    }
    //Set enumSource as a string to use the name 's property as a drop-down data source
    @property({ type: String, enumSource: "itemsProvider" })
    enumItems: string;
```



<span id="3ide中执行生命周期方法-runineditor"></span>

## 3\. Executing Lifecycle Methods in the IDE: @runInEditor

Besides exposure on IDE Inspector, developer can be marked with a decorator `@runInEditor` To allow components to load in IDE to trigger a life-cycle approach (onEnable, onStart, etc., all component script lifecycle methods. Example code:

```typescript
const { regClass, property, runInEditor } = Laya;

@regClass() @runInEditor     //重点看这里，要放到类之前，@regClass()与@runInEditor谁先谁后都可以。
export class NewScript extends Laya.Script {
    @property({ type: Laya.Sprite3D })
    sp3: Laya.Sprite3D;

    constructor() {
        super();
    }

    onEnable() {
        console.log("Game onStart", this.sp3.name);
    }
}
```

Unless there are special needs, we do not recommend this. On the one hand, static objects are more conducive to editing in the IDE. On the other hand, because in order to optimize the performance of the scene editor, the frame rate refresh is much slower than normal operation, so the effect will be significantly different from normal operation.



<span id="4组件的分组管理-classinfo"></span>

## 4\. Component Group Management: @classInfo()

The decorator identification `@classInfo()` has two main functions, the subgroups **List of component script** and the subgroups **component  property**.

<span id="41-加入ide的组件脚本列表分组"></span>

### 4.1 Joining IDE Component Script List Groups

Custom default for developer `Inspector` Panel.`Add Component → Custom Component Script` and below, as shown in figure 4-1 below.

![4-1](/zh/3.0/basics/common-component-3-10.webp) 

(Animation 4-1)

If we want to add this component to our own defined list of components in this `Component List`, we can use the decorator identifier `@classInfo()`, with the following example code:

```typescript
const { regClass, property, classInfo } = Laya;

@regClass()
@classInfo( {
    menu : "MyScript",
    caption : "Main",
})
export class Main extends Laya.Script {

    onStart() {
        console.log("Game start");
    }
}
```

Then we save the code and return to the IDE, and we will find that the custom category has appeared in the component list, as shown in Animation 4-2.

![4-2](/zh/3.0/basics/common-component-3-11.webp) 

(Animation 4-2)

<span id="42-属性分组"></span>

### 4.2 Property Grouping

Assume that the decorator is used to expose 5 attributes A, B, C, D, and E. The display effect is as follows:

![4-3](/zh/3.0/basics/common-component-3-12.png) 

(Figures 4-3)

When there are many attributes, the attributes can be displayed in groups, and @classInfo() is used. @classInfo() can add non-data type attributes to the type. For example, to display two attributes BC in a group, the implementation is as follows:

```typescript
const { regClass, property, classInfo } = Laya;

@regClass()
@classInfo({
    properties: [
        {
            name: "Group1",
            inspector: "Group",
            options: {
                members: ["b", "c"]
            },
            position: "after a"
        }
    ]
})
export class NewScript extends Laya.Script {

    @property(String)
    public a: string = "";

    @property(String)
    public b: string = "";

    @property(String)
    public c: string = "";

    @property(String)
    public d: string = "";

    @property(String)
    public e: string = "";

}
```

Among these, members specify a list of property names that belong to this group. If there is more property, you can also use this format [ "b~c " ] for all property from property b to property c. The position is optional, indicating where this group is displayed. The effects are as follows:

![4-4](/zh/3.0/basics/common-component-3-13.png) 

(Figures 4-4)








