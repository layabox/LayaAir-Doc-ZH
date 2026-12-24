---
title: "LayaAir3 - IDE plugin development description"
description: "The plugin system is a vital component of the engine integration Development Environment (LayaAir3-IDE) that enables the development of a develpper to greatly expand and enhance the core functions of the IDE by adding and using the third-party plugin of the engine Asset Store, or by custom plugins. This extension not only allows the development of a customized work environment for specific project needs, but also improves the efficiency of development and code quality. The plugins cover functions and are supported from language..."
slug: "ide/layapackage/plug-in"
---

> Author: Tani master, Charlie

The plugin system is a vital component of the engine integration Development Environment (LayaAir3-IDE that enables the development of a develpper to greatly expand and enhance the core functions of the IDE by adding and using third-party plugs in the engine Asset Store, or by custom plugins. This extension not only allows develpper to customize the work environment to specific project needs, but also improves the efficiency of development and code quality. The plugins can cover a variety of functions, ranging from language support, code editing and formatting tools to advanced code analysis, performance optimization tools and new Compile technologies. In addition, the plugins also support a closer integration of other software development tools and services, such as database management, version control systems, and cloud service access, thus providing a comprehensive, seamless and collaborative service environment for developer, and thus not only an expanded tool for learning and cooperation.

<span id="一插件能力"></span>

<span id="1-plug-in-capabilities"></span>


## i. Plugin capacity

The editor uses the Electron framework for development, which is essentially the encapsulation of the Chrome browser. The editor is actually a one-page application made by HTML+JS+CSS. We encapsulate most of the features, so neither the game developer nor the plugin need to learn HTML/CSS or the associated front-end frame. We need to use the UI framework provided by the editor to develop the plugin, and it is not usually allowed to directly modify the editor 's DOM structure. Given user experience and compatibility, Asset Store does not normally allow such plugins to be mounted.

In the project ' s ngine/types catalogue, there are three statement files related to the development of editor plugins,editor.d.ts, editor-ui.d.ts, editor- env.d.ts, which contain a large number of editor extensions of API.

- editor.d.ts is the editor ' s UI process API. Most commonly, the class and interface under the namespace of the global object Editor and IEditor.
- Editor-env.d.ts is the API of the landscape process.
- Editor-ui.d.ts editor UI library. Use IEditorUI to name classes and interfaces under the space.

Among these, IEditor.utils/IEditorEnv.utils exposed a large number of practical utility functions, including UUID generation, encryption decryption, ZIP compression/dismantling, file/direction copy/movement, HTTP requests, upload/download, etc.

Developer can use the node module directly, and IDE has built up some of the popular npm libraries, such as sharp, glob, pinyin, @svgdotjs/svg.js, etc.. The nde built-in module can be referenced using the mode of import x from "xx". All IDE built-in cjs modules can be referenced through IEditor.require or IEditorEnv.require.

```typescript
//The node built-in module can be imported via the import
import fs from "fs";
import path from "path";

//Or through require
const fs = IEditor.require("fs");
const sharp = IEditor.require("sharp");
const glob = IEditor.require("glob");
```



<span id="二插件运行环境"></span>

<span id="2-plug-in-operating-environment"></span>


## The plugin operating environment

The editor is a multi-processor system with three main processes: the Main/UI/Scene process. The plugin can only run in the UI process and the Scene process. The UI process does not load the engine library, i.e., there is no LayaAir engine environment; the Scene process has a LayaAir engine environment, and communication with the UI can only be provided by the editor as an avatar API. In addition, the plugin script may run in the preview (including an editor preview and an external browser preview), which is different from the Scene process, where node environments are available. To summarize, the plugin script has three possible environments:

(1) UI process: local modules such as Node can be used directly and no Laya engine can be used;

(2) The Scene process: local modules such as Node can be used directly and the Laya engine can be used;

(3) Preview process: local modules such as Node cannot be used and the Laya engine can be used;

If the plugin script wrongly uses features that do not exist in the current environment, script may not be able to run. For example, using node's fs module in a Laya custom script to access the file system, it will cause the script to run an error while previewing or ultimately public.

In order for the Script to run correctly in various environments, the code itself needs to be isolated at the file level when the developer prepares the script. For example, a custom panel TS file, which does not refer to the Laya engine because it is running in the UI process. For example, a Laya.Script, which does not use the fs, path, etc., because it may run in the preview process. But what should be done if both needs are common?



<span id="21-在layascript中使用本地能力"></span>

<span id="21-using-native-capabilities-in-layascript"></span>


### 2.1 Use of local capacity in Laya.Script

The following is a recommended practice:

```typescript
//Script.ts
@Laya.regClass()
class Script extends Laya.Script {

    wantToUseNode() {
        EditorEnv.scene.runScript("TestSceneScript.visitNode");
    }
}

//TestSceneScript.ts
import fs from "fs";

//Attention, IEditor Env. regClass, not Laya. regClass!
@IEditorEnv.regClass()
class TestSceneScript {

    static visitNode() {
        fs.readFileSync(....)        
    }
}
```

> TestSceneScript.ts this file will be cropped in public because it is not directly quoted by Laya.Script.



<span id="22-ui进程脚本和scene进程脚本通讯的方式"></span>

<span id="22-how-to-communicate-between-ui-process-script-and-scene-process-script"></span>


### 2.2 UI Process Script and Scene Process Script mode of communication

1. After setting node/ component compliance, node/ component in the scene will be automatically updated without the code. For example:

```typescript
//Here's the UI process code.

//Fetch Selected Node
let node = Editor.scene.getSelection()[0];

//Modify node compliance. Objects in the scene are automatically synchronized without manual
node.props.x = 100;

//Modifying component feature, objects in the scene are automatically synchronized without manual
node.getComponent("MeshRenderer").props.enabled = false;
```



2. A method to call node/ component and return values. For example:

```typescript
//Here's the UI process code.

//Fetch Selected Node
let node = Editor.scene.getSelection()[0];

//Call the test method from MyScript component to enter parameter abc
let ret = await Editor.scene.runNodeScript(node.id, node.getComponent("MyScript").id, "test", "abc");
console.log(ret);
```



3. Customize a function and perform it. For example:

```typescript
//Here's the code for the scene process.

//Note: IEditorEnv. RegClass is necessary.
@IEditorEnv.regClass()
export class TestSceneScript {
    //Note: This is the current IEditorEnv.IGameScene object and, if not required, this statement can be omitted
    static test(this: IEditorEnv.IGameScene, msg: string) {
        console.log(msg); //hello
        
        return "ok";
    }
}
//Here's the UI process code.

let ret = await Editor.scene.runScript("TestSceneScript.test", "hello");
console.log(ret); //ok
```

Special use can be made by calling the eval script through a window object for simple needs such as:

```typescript
let str = await Editor.scene.runScript("window.eval", `
    (function() {
        //do something
        return "hello";
    }())
`);
```



4. The scene process sends a message to the UI process:

```typescript
//Select Assets panel a resource
EditorEnv.postMessageToPanel("ProjectPanel", "select", assetId);

//Call a custom Panel method and return the result
let ret = await EditorEnv.sendMessageToPanel("MyPanel", "getResult");

//Execute some simple script using the eval
let ret = await EditorEnv.runUIScript("window.eval", `
    (function() {
        //do something
        return "hello";
    }())
`);
```



<span id="23-预览运行进程和ui进程的通讯方式"></span>

<span id="23-script-isolation-mechanism"></span>


### 2.3 Modes of communication for the preview and run processes and the UI processes

1. preview and run processes call UI processes

```typescript
let EditorClient = (<any>window).EditorClient;
EditorClient.postMessageToPanel("ProjectPanel", "select", assetId);

//Call a custom Panel method and return the result
let ret = await EditorClient.sendMessageToPanel("MyPanel", "getResult");

//Execute some simple script using the eval
let ret = await EditorClient.runUIScript("window.eval", `
    (function() {
        //do something
        return "hello";
    }())
`);
```



2 UI process calls preview and run processes

```typescript
//Here's the logical code for the game.

@Laya.regClass()
export class TestGameScript {
    static test(msg: string) {
        console.log(msg); //hello
        
        return "ok";
    }
}

//Here's the UI process code.

//Here, runScriptMax instead of runScript, because, in the air state, runScript still sends to the source, not the scene that is playing.
let ret = await Editor.scene.runScriptMax("TestGameScript.test", "hello");
console.log(ret); //ok
```

The mechanism by which the editor achieves the script isolation is to create a script interpretation in three js, bindle.js containing versions that can be run in preview environments, i.e. at browser; bundle.editor.js is run by the UI process; bundle.scene..js is the Script of the Scene process. The mechanism is automatic, but the developer needs to know how it works:

1 All scripts with @Laya.regClass decorations will compile into bindle.js and bindle.scene.js. Note that this refers to "all" only in the Debug version. In released version of bindle.js, only the script that is quoted in the scene. bundle.scene.js will not appear in the public version.

2. All scripts with the @IEditorEnv.regClass decorations will combile into bindle. scene.js. This js only runs within the editor and can be used safely.

3. All scripts with @IEditor.xx decorations will compile into bindle.editor.js. This js only runs in the UI process and can be assured of using node, but if you quote the Laya class, you will be mistaken.

While this identification mechanism solves the problem of marking different script uses, it is recommended that developer separates itself by way of a directory. For example, by placing a script running from the UI process into a directory with the editor name, the script only running from the editor into a directory with the scene name, which will be maintained with greater clarity.



<span id="三制作编辑器ui"></span>

## iii. Production Editor UI

LayaAirIDE provides a visual editor for the development editor UI. In the menu of the`Project` panel, add a new `Editor UI Prefab`, such as MyWidget.widget. It is suggested that such prefabs be placed in the editorresources directory or its subdirectories.

> The directory of editorresources is a special directory of names agreed to in LayaairIDE, similar to the characteristics of the resources, that is, the path of the resources can start with the editorresources regardless of how deep it is in the subdirectories. For example, a resource is located."MaDaHa/v1/editoResources/a/b.png", direct to be filled in when resources are cited"editorResources/a/b.png"and ignore what's ahead."MaDaHa/v1/“。
>
> This is important in the plugin system because, in developing the plugin, the plugin developer cannot determine under which directory the plugin resource will be placed when the user is using it, but only that the user will not disrupt the directory structure within the plugin.
>
> The difference is that the list of resources will be copied to the public directory when it is available, but the indexorresources will never be available.

Double-click opens MyWidget.widget and uses the built-in UI editor to make the UI interface required for plugins.

![3-1](/zh/3.0/ide/layapackage-plug-in-3-1.png)

For example, using the panel, the code contains the prefab by:

```typescript
@IEditor.panel("Test")
export class MyPanel extends IEditor.EditorPanel {
    async create() {
        this._panel = await gui.UIPackage.createWidget("editorResources/UI/MyWidget.widget");
        let input: gui.TextInput = this._panel.getChild("TextInput").getChild("title");
        input.on("changed", () => {
            console.log("改变了！");
        })
    }
}
```



<span id="四程序化生成界面"></span>

## IV. PROCEDURAL PRODUCTION

<span id="41-常用方法"></span>

<span id="41-common-methods"></span>


### 4.1 Common methodology

In addition to making an interface using the UI editor, it is possible to create common UI components in IEditor.GUIUtils using code.

```typescript
export interface IGUIUtils {
    /**
     * The background colour of the editor defaults
     */
    bgColor: gui.Color;
    /**
     * The default split line colour for the editor
     */
    lineColor: gui.Color;
    /**
     * The default text colour for the editor
     */
    textColor: gui.Color;

    createButton(autoSize?: boolean): gui.Button;
    createIconButton(flat?: boolean): gui.Button;
    createCheckbox(autoSize?: boolean): gui.Button;
    createIconCheckbox(flat?: boolean): gui.Button;
    createRadio(): gui.Button;
    createComboBox(): gui.ComboBox;
    createTextInput(): TextInput;
    createTextArea(): TextArea;
    createSearchInput(): SearchInput;
    createNumericInput(): NumericInput;
    createColorInput(): ColorInput;
    createGradientInput(): GradientInput;
    createCurveInput(): CurveInput;
    createResourceInput(): ResourceInput;
    createNodeRefInput(): NodeRefInput;
    createProgressBar(): gui.ProgressBar;
    createSlider(): gui.Slider;
    createListItem(): ListItem;
    createIconListItem(): ListItem;
    createCheckboxListItem(): ListItem;
    createCheckboxIconListItem(): ListItem;
    
    createInspectorPanel(): InspectorPanel;
}
```



<span id="42-示例"></span>

### 4.2 Example:

For example, to dynamically create a button, the following codes can be used.

```typescript
let button = IEditor.GUIUtils.createButton();

//It actually achieves the same function as the following code, but it's simpler.
//let button = gui.UIPackage.createWidgetSync("~/ui/basics/Button/Button.widget");
```

IEditor. Inspector Panel is a generic interface class that is generated by configuration of the interface, and the following is an example of a fully configured panel.

```typescript
@IEditor.panel("Test")
export class MyPanel extends IEditor.EditorPanel {
    private _data : any;
    declare _panel : IEditor.InspectorPanel;
    async create() {
        this._panel = IEditor.GUIUtils.createInspectorPanel();
        
        Editor.typeRegistry.addTypes([
            {
                name : "MyPanelType", //请注意，名字是全局唯一的，一定要长
                properties : [
                    { name : "text", type : "string" },
                    { name : "count" , type: "number" },
                    { name : "actions", inspector: "Buttons",
                        options : { buttons : [ { caption : "点我", event: "my_click" } ] }
                    }
                ]
             }
        ]);
        
        this._panel.allowUndo = true; //Set as required
        //If the undo function is not required, it can also be directlythis. _data= {};
        this._data = IEditor.DataWatcher.watch({}); 
        
        //Inspect can be called several times, and multiple data can be combined in a panel to edit
        this._panel.inspect(this._data, "MyPanelType");
        
        this._panel.on("my_click", ()=> {
            alert("hello");
        });
    }
} 
```

The results of the implementation are as follows:

![4-1](/zh/3.0/ide/layapackage-plug-in-4-1.png)

If the top 'My Panel Type' column is not required, the code can be slightly modified by adding the following red words:

```typescript
{
    name : "MyPanelType",
    catalogBarStyle: "hidden",
    properties : [
       ....
    ]
 }
```

The effect is as follows:

![4-2](/zh/3.0/ide/layapackage-plug-in-4-2.png)

The configuration can generate a very complex interface, which can be used not only to create a single panel, but also to embed it in other UI. For example, to drag into an interface with the UI editor into the Instituto Panel prefab (which is "editor-widgets/baisc/Inspector/InspectorPanel.widget) and then automatically to IEditor.InspectorPanel, which can be filled through the API (inspect, etc.) above.

> The syntax for types and definitions of production are referred to [Document](/basics/common/component/).


The above example is done by hand-written type definition, and we can also be more visualized by means of component, using the above example as an example, and can be rephrased to read:

```typescript
@IEditor.regClass()
export class MyPanelType {
    @property(String)
    text: string;
    
    @property(Number)
    count: number;
    
    @IEditor.property({ inspector: "Buttons", options: { buttons: [{ caption: "点我", event: "my_click" }] } })
    actions: any;
}

@IEditor.panel("Test")
export class MyPanel extends IEditor.EditorPanel {
    delcare _panel : IEditor.InspectorPanel;
    private _comp : IEditor.DataComponent;
    
    async create() {
        this._panel = IEditor.GUIUtils.createInspectorPanel();
        
        this._panel.allowUndo = true; //Set as required
        //DataComponent can easily bind your component to data.
        this._comp = new IEditor.DataComponent(MyPanelType); 
        
        //Inspect can be called several times, and multiple data can be combined in a panel to edit
        this._panel.inspect(this._comp.props, MyPanelType);
        
        this._panel.on("my_click", ()=> {
            alert("hello");
        });
    }
} 
```



<span id="五自定义inspector字段编辑界面"></span>

<span id="5-customize-inspector-field-editing-interface"></span>


## Customally defined Inspector field editing

When we prepare a component and expose certain fields to IDE editing, sometimes we wish to customize the editing of a field interface, we can do the following steps:

1. Preparation of an Inspector Field

 ```typescript
@IEditor.inspectorField("MyTestField")
export class TestField extends IEditor.PropertyField {
    @IEditor.onLoad
    static async onLoad() {
        await gui.UIPackage.resourceMgr.load("MyField.widget");
    }
    
    create() {
        let input = gui.UIPackage.createWidgetSync("MyField.widget");

        return { ui: input };
    }
    
    refresh() {
        //This is to set the data on the interface
    }
}
 ```

MyTestField is a registered name, and its practical application requires assurances that the names given by other people will not conflict, so it is recommended that it be called "com.layabox.test".

The computer Field method is synchronized, so instead of using the CreateWidget here, it needs to use the CreateWidgetSync. This needs to ensure prefab is loaded before it is created. So an IEditor.onLoad is used here to preload resources.



2- Setup field for the name just given: MyTestField

 ```typescript
@Laya.regClass()
export class Script extends Laya.Script {
     @property({ type : Laya.Node, inspector: "MyTestField" })
     public node: Laya.Node;
}
 ```



3. Actual effects:

<img src="/zh/3.0/ide/layapackage-plug-in-5-1.png" alt="5-1" style="zoom:50%;" />



<span id="六自定义面板"></span>

<span id="6-customized-panel"></span>


## Custom Panels

An additional panel for the editor could be added by:

```typescript
@IEditor.panel("test", {
    title: "Test",
    icon : "editorResources/20230710-161955.png"
})
export class TestPanel extends IEditor.EditorPanel {

    async create() {
        this._panel = await gui.UIPackage.createWidget("MyPanel.widget");
    }
}
```

The effect is as follows:

<img src="/zh/3.0/ide/layapackage-plug-in-6-1.png" alt="6-1" style="zoom:50%;" />



<span id="七使用对话框"></span>

<span id="7-use-dialog-boxes"></span>


## VII. USE DIALOGUE

You can create a pop-up dialogue box by:

```typescript
//MyDialog.ts
export class MyDialog extends IEditor.Dialog {
    async create() {
        this.contentPane = await gui.UIPackage.createWidget("MyDialog.widget");
    }
    
    onShown() {
    }
    
    onHide() {
    }
}
```

In the editor, all dialogue boxes are single cases. This dialogue box is shown in the following manner:

```typescript
import { MyDialog } from "./MyDialog";

Editor.showDialog(MyDialog, null);
```



<span id="八扩展内置菜单"></span>

## VIII. EXPLOITATION OF THE BUSINESS LEVEL

Supports the expansion of the existing menu of the editor. For example, the following code adds a test menu to the tool menu of the application menu bar and clicks on the menu to call the test function.

```typescript
class AnyName {
    @IEditor.menu("App/tool/test")
    static test() {
        console.log("click menu");
    }
}
```

Menu's first parameter indicates the path of the menu. The path is "/"separated. "App/tool/test" means the test sub entry of the tool menu under the App menu. Note that the path here is id, not the text displayed by the menu. All menu names and submenu of the menus that support the expansion within the editor can be printed for reference by the following method:

<img src="/zh/3.0/ide/layapackage-plug-in-8-1.png" alt="8-1" style="zoom:50%;" />

The second parameter of the menu method is the optional parameter through which some additional configurations can be made. For example:

```typescript
class AnyName {
    @IEditor.menu("App/tool/test", { position: "before openDevTools" } )
    static test() {
        console.log("click menu");
    }
}
```

This new test menu can be set with the position option before the original menu "Open the developer tool - editor" instead of adding the default to the last.

Common options are:

`position`: Set the location of the menu, supported by syntax: "first" / "last" / "before ids" / "after ids" / " beforeGroup ids" / " afterGroup ids".

> "Before" and "beforeGroup"The difference is that "before" is inserted in front of the reference menu, and... beforeGroup"is inserted before the most recent split line in front of the reference menu.
>
> "after" and "and."afterGroup"The difference is, "after" is inserted behind the reference menu, and then..."afterGroup"is inserted behind the reference menu after the most recent split line.
>
> In the extension definition of the same class, the default is to be added to the back of the previous expanded menu. If not in the same class, the default is to add the position to the last side of the menu.
>
> The id values of multiple reference menus are separated by commas.

`checkbox`: Set the menu for a ticking effect.

`sepBefore`: Show a split line before this menu.

`sepAfter`: Show a split line after this menu.

`enableTest`: A function given to return a boolean value will be executed before the menu is displayed, to determine the active (fuzzy) status of the menu. **The App menu is not supported.**

`visibleTest`: A function given to return a boolean value will be performed before the menu is displayed to determine the hidden state of the menu. Only the menu that is populated by the way of the show is valid. **The App menu is not supported.**

`checkedTest`: A function given to return a boolean value will be performed before the menu is displayed and will be used to determine the hidden state of the menu. **The App menu is not supported.**

The following example illustrates the use of the enableTest. This new menu, if there is no selected object in the scene, shows ash and does not trigger the clickback.

```typescript
class AnyName {
    static testEnable() {
        return Editor.scene.getSelection().length > 0;
    }
    
    @IEditor.menu("Hierarchy/test", { enableTest: ()=> AnyName.testEnable() } )
    static test() {
        console.log("click menu");
    }
}
```



<span id="九创建菜单"></span>

<span id="9-create-menu"></span>


## IX. Creating menus

You can create a new menu and control the ejection using code. The method is:

```typescript
let menu = IEditor.Menu.create([ 
    { label: "test" , click : function() { console.log("clicked"); } }
 ]);

//♪ When it takes to pop ♪
menu.show();
```

menus also support cascades and do not limit the number of layers. For example:

```typescript
IEditor.Menu.create([ 
    { 
        label: "test" , 
        submenu: [ 
            { label : "a" },
            { 
                label : "b",
                submenu : [
                    { label : "c" }
                ]
            }
        ]
    }
 ]);
```

You can assign an ID to the menu, and use the ID reference menu. Note that the ID value does not conflict with the ID of the editor ' s built-in menu or the other person ' s menu.

```typescript
IEditor.Menu.create("MyTestMenu", [ 
    { label: "test" , click : function() { console.log("clicked"); } }
 ]);
 
 //♪ When it takes to pop ♪
 IEditor.Menu.getById("MyTestMenu").show();
```



<span id="十在场景视图中绘制形状以及交互式手柄"></span>

<span id="10-draw-shapes-and-interactive-handles-in-the-scene-view"></span>


## Draw shapes and interactive handles in the view of the scene

Draw shapes and interactive handles in the scene view using interfaces provided by IEditorEnv.Gizmos/IEditorEnv.Handles/IEditorEnv. Gizmos2D. Assuming that we already have a custom component Script1, bind a CstomoEdript 1 to achieve custom editing in the editor, via the decorator IEditorEnv.customEdit.

```typescript
//Script1.ts

@regClass()
export class Script1 extends Laya.Script {
    declare owner : Laya.Sprite3D;
}
//TestCustomEditor.ts

@IEditorEnv.customEditor(Script1)
export class TestCustomEditor extends IEditorEnv.CustomEditor {
    declare owner: Laya.Sprite3D;

    onSceneGUI(): void {
        IEditorEnv.Handles.drawHemiSphere(this.owner.transform.position, 2);
    }
    
    onDrawGizmos(): void {
        IEditorEnv.Gizmos.drawIcon(this.owner.transform.position, "editorResources/UI/ready1.png");
    }
}
```

The results achieved are as follows:

![10-1](/zh/3.0/ide/layapackage-plug-in-10-1.png)

The 2D was achieved in a different way, through the IEditor Env. Gizmos2D interface and currently supports only the ondrawGizmosSelected event, and not the ondrawGizmos and onSceneGUI events.

The following is an example of 2D:

```typescript
@IEditorEnv.customEditor(Script2)
export class TestCustomEditor extends IEditorEnv.CustomEditor {
    private _c: IEditorEnv.IGizmoCircle;

    onDrawGizmosSelected(): void {
        if (!this._c) {
            let manager = IEditorEnv.Gizmos2D.getManager(this.owner);
            this._c = manager.createCircle(10);
            this._c.fill("#ff0");
        }
        this._c.setLocalPos(10, 10);
    }
}
```

The results achieved are as follows:

![10-2](/zh/3.0/ide/layapackage-plug-in-10-2.png)



<span id="十一自定义配置"></span>

<span id="11-custom-configuration"></span>


## Custom Configurations

Plugins developer can customize some configuration data that can be saved to a file or only in memory. For example:

```typescript
@IEditor.onLoad
static onLoad() {
    //Watch out for the type of engine in here, not in the Laya engine, like Vector 3.
    Editor.typeRegistry.addTypes([
        {
            name: "MyTestSettingsType",
            properties: [
                {
                    name: "option1",
                    type: "boolean",
                    default: true
                },
                {
                    name: "option2",
                    type: "string",
                    default: "",
                }
            ]
        }
    ]);
    Editor.extensionManager.createSettings("MyTestSettings", "project", "MyTestSettingsType");
}
```

The first parameter of the configuration Settings is the name of the configuration, which is global, and a name that does not conflict with others. The second parameter is the place where the configuration data are placed, with the following optional values:

- Project: Saves to Path " Project/Settings ". This is the location of the configuration file that all members of the project share. Saves the filename "plugin-configuration name. json ", the prefix to plugin, which enables the user to clearly identify the configuration file created by a third-party plugin.

- Local: Saves to the path "Project/local". This is the IDE user's personal setup for the project. The files here do not usually recommend sharing among project members.
- Application: Saves to the system ' s user data directory. This is the IDE user ' s personal setup for IDE, which should not be relevant to specific items.
- Memory: exists only in memory and will not be saved to a file.

The third parameter is the type name, which corresponds to the addTypes operation above. If the type name and configuration name are identical, the third parameter can also be omitted.

The above examples are handwritten type data, which can also be made more intuitive by means of component, such as:

```typescript
@IEditor.regClass()
export class MyTestSettingsType {
    @property({ type: Boolean, default: true })
    option1: boolean = true;
    
    @property(string)
    options2: string = "";
}

@IEditor.onLoad
static onLoad() {
    Editor.extensionManager.createSettings("MyTestSettings", "project", MyTestSettingsType);
}
```

When configuration is created, the UI process can access the configuration data through Editor.getSettings and then read and write, for example:

```typescript
let data = Editor.getSettings("MyTestSettings").data;
data.option2 = "hello";
```

Configuration is automatically loaded and saved without manual operation.

Scene processes can be configured through Editor Env.getSettings,**But it's read-only. It can't be modified.**. And because of cross-processes, to get up-to-date data, call sync first, for example:

```typescript
let settings = EditorEnv.getSettings("MyTestSettings");
await settings.sync();
console.log(settings.data.option2); //hello
```

In general, configuration files are used only in the editor environment, and if the configured data is read at the time of operation (premise or post-publish), another load of the configurationSettings can be used, e. g.:

```typescript
Editor.extensionManager.createSettings("MyTestSettings", 
    { location: "project", contributeToPlayerConfig: true});
```

This is how you can access:

```typescript
console.log(Laya.PlayerConfig["MyTestSettings"]);
```

<span id="十二扩展编辑器配置界面"></span>

<span id="12-extended-editor-configuration-interface"></span>


## XII. Extension Editor Configuration

If we create some custom configuration data through the previous section, we can show it in the project configuration interface, or preference interface to let users change it. For example:

```typescript
@IEditor.panel("TestSettings", { usage: "project-settings", title: "测试" })
export class TestSettings extends IEditor.EditorPanel {
    async create() {
        let panel = IEditor.GUIUtils.createInspectorPanel();
        panel.inspect(Editor.getSettings("MyTestSettings").data, "MyTestSettings");
        this._panel = panel;
    }
}
```

@IEditor.panel, which has already been introduced to the decorator in the sixth, use panel, will not be repeated here, except for the settings of the user-age option. The values available for usage are:

- Project-settings: Shows in project configuration
- Build-settings: displayed on build public interface
- preference: display in preference

The effects of the above codes are:

<img src="/zh/3.0/ide/layapackage-plug-in-12-1.png" alt="12-1" style="zoom:80%;" />



<span id="十三扩展构建流程"></span>

<span id="13-expand-the-build-process"></span>


## XIII. Extensions of the build process

The builder process can also be called through API, in addition to being started in interface, and the following example demonstrates the start of the build task through a custom menu:

```typescript
class Abc {
    IEditor.menu("App/my/build")
    static build() {
        IEditor.BuildTask.start("web");
    }
}
```

The viewing process can also be manually started on the build task:

```typescript
IEditorEnv.BuildTask.start("web");
```

Customize the plugin process through the builder plugin, the interface for the builder plugin is IBuildTask. IBuildTask is defined as:

```typescript
export interface IBuildPlugin {
    /**
     * When the build task is initialized, you can modify the configurations of config and platformConfig and so forth in this event.
     * @param task 
     */
    onSetup?(task: IBuildTask): Promise<void>;

    /**
     * Starts the task of building. You can initialize the structure of the target directory in this event, or perform the necessary checks and installation.
     * @param task
     */
    onStart?(task: IBuildTask): Promise<void>;

    /**
     * Collects the resources that need public. Assets collects all the required public objects that the system collects according to all valid rules, such as dependency, resources directory rules, etc. You can add additional objects to the pool.
     * @param task 
     * @param assets 
     */
    onCollectAssets?(task: IBuildTask, assets: Set<IAssetInfo>): Promise<void>;

    /**
     * ExportInfoMap contains information about the exported resource, including the location where you save it. You can modify the output position of the unPath customized resource.
     * @param task 
     * @param exportInfoMap 
     */
    onBeforeExportAssets?(task: IBuildTask, exportInfoMap: Map<IAssetInfo, IAssetExportInfo>): Promise<void>;

    /**
     * Export completion of the script. If the code generated needs to be modified, it can be handled in this event. Because at this point the script has not been compressed or confused (if any).
     * @param task
     */
    onExportScripts?(task: IBuildTask): Promise<void>;
 
    /**
     * Export resources are complete. If a developer needs to add its own file or perform compressions, it can be handled in this event.
     * @param task 
     * @param exportInfoMap 
     */
    onAfterExportAssets?(task: IBuildTask): Promise<void>;

    /**
     * Build has been completed to generate some list files, configuration files, etc. in this event.
     */
    onCreateManifest?(task: IBuildTask): Promise<void>;

    /**
     * If there's a raw build process, handle it here.
     * @param task 
     */
    onCreatePackage?(task: IBuildTask): Promise<void>;

    /**
     * Build task completion event.
     * @param task 
     */
    onEnd?(task: IBuildTask): Promise<void>;
}
```

All hook functions are optional, and the required logic can be realized. The plugin needs to be registered through the IEditorEnv. regBuildPlugin decorator. The following example shows how to manually add a resource to the builder of the web platform.

```typescript
@IEditorEnv.regBuildPlugin("web")
class MyBuildPlugin implements IEditorEnv.IBuildPlugin {
    async onCollectAssets(task : IEditorEnv.IBuildTask, assets: Set<IAssetInfo>) {
        let myAsset = ...
        assets.add(myAsset);
        
        //In the public plugin, use task.logger output log
        task.logger.debug("add my asset");
    }
}
```

If you want the builder plugin to be effective on all platforms, the first parameter of regBuildPlugin can pass "* ". The second parameter of regBuildPlugin can pass a value of priority, the higher the priority, the earlier the builder is called.

Some of the tools frequently used in plugins are:

(1 logs using the task.logger interface;

(2) The use of the IEditor Env.utils.rederTemplateFile renderer template file, which is used in the mustache library;

(3) Combining the configuration files using task.mergeConfigFile. That is, if the profile files in json format with the same path and name are included in the built-in template directory and the project template directory (buld-templates), they can be merged by this method;

(4) Use IEditorEnv.utils.intallCli to install some public cli packages which will be installed under library/cli-package. For example:

```typescript
await IEditorEnv.utils.installCli("@oppo-minigame/cli", options);
```

(5) Execution of npm/npx using IEditorEnv.utils.exeCli or installation of cli using installCli. For example:

```typescript
await IEditorEnv.utils.exeCli("npm", ["install"], options);

await IEditorEnv.utils.exeCli("quickgame", args, options); //Assuming Quickgame is installed through installCli
```

(6) Use IEditorEnv.utils.exec to execute any local order.

(7) Download files using IEditorEnv.utils.downloadFile.

(8) Use IEditorEnv.utils.ZipFileR to unpressure the file.

You can expand the build-option panel by adding some custom parameters, as described in the " Custom Panels" section, and we can set the panel 's usage as "Build-settings".

```typescript
@IEditor.panel("TestBuildSettings", { usage: "build-settings", title: "测试" })
export class TestBuildSettings extends IEditor.EditorPanel {
@IEditor.onLoad
    static start() {
        Editor.typeRegistry.addTypes([
            {
                name: "MyBuildSettings",
                catalogBarStyle : "hidden",
                properties: [
                    {
                        name: "option1",
                        type: "boolean",
                        default: true
                    },
                    {
                        name: "option2",
                        type: "string",
                        default: "2332",
                    }
                ]
            }
        ]);
        Editor.extensionManager.createSettings("MyBuildSettings", "project");
    }

    async create() {
        let panel = IEditor.GUIUtils.createInspectorPanel();
        panel.allowUndo = true;
        panel.inspect(Editor.getSettings("MyBuildSettings").data, "MyBuildSettings");
        this._panel = panel;
    }
}
```

The effect is as follows:

![13-1](/zh/3.0/ide/layapackage-plug-in-13-1.png)

These parameters can be accessed through the Settings mechanism in the builder plugin, for example:

```typescript
@IEditorEnv.regBuildPlugin("web")
class MyBuildPlugin implements IEditorEnv.IBuildPlugin {
    async onSetup(task : IEditorEnv.IBuildTask) {
        let mySettings = EditorEnv.getSettings("MyBuildSettings");
        await mySettings.sync();
        
        task.logger.debug(mySettings.data.option1);
    }
}
```



<span id="十四自定义发布目标平台"></span>

<span id="14-customize-publishing-target-platform"></span>


## Custom public target platform

This can be done by adding a new public target platform to IDE via plugins. For example:

```typescript
Editor.extensionManager.createBuildTarget("test",  //平台的唯一id，不能冲突
{ 
    caption: "自定义平台", //目标名称
    settingsName:"MyBuildPlatformtSettings", //需要先用Edition.extensionManager.createSettings注册
    inspector: "TestBuildSettings"  //一个usage为build-settings的面板
    templatePath : "editorResources/testTemplate" //可选的一个参数，指定的目录内放置构建模版文件，构建时将会自动拷贝到输出目录
});
```

The following is a complete example:

```typescript
@IEditor.panel("TestBuildSettings", { usage: "build-settings", title: "测试" })
export class TestBuildSettings extends IEditor.EditorPanel {
    @IEditor.onLoad
    static start() {
        Editor.typeRegistry.addTypes([
            {
                name: "MyTestSettings2",
                catalogBarStyle : "hidden",
                properties: [
                    {
                        name: "option1",
                        type: "boolean",
                        default: true
                    },
                    {
                        name: "option2",
                        type: "string",
                        default: "2332",
                    }
                ]
            }
        ]);
        Editor.extensionManager.createSettings("MyBuildPlatformtSettings", "project");
        Editor.extensionManager.createBuildTarget("test", { caption: "自定义平台", settingsName:"MyTestSettings2", inspector: "TestBuildSettings" });
    }

    async create() {
        let panel = IEditor.GUIUtils.createInspectorPanel();
        panel.allowUndo = true;
        panel.inspect(Editor.getSettings("MyBuildPlatformtSettings").data, "MyBuildPlatformtSettings");
        this._panel = panel;
    }
}
```

The effect is as follows:

![14-1](/zh/3.0/ide/layapackage-plug-in-14-1.png)

In the scene process, one or more builder plugins are needed for this new custom platform.

```typescript
@IEditorEnv.regBuildPlugin("test")
export class TestBuildPlugin implements IEditorEnv.IBuildPlugin {

    async onCreatePackage(task: IEditorEnv.IBuildTask) {
        //Here's the platformConfig, which corresponds to MyBuildPlatformsSettings.
        task.logger.info(task.platformConfig.option2);
    }
}
```

When you complete the buld, the buld plugin needs to define runHandler if you need to support " running ". The following example shows what you want to see after web access buld, the root directory of the Web site is the target directory of buld, so an empty string is passed in and if you are a subdirectory, the path to the subdirectories can be passed into.

```typescript
@IEditorEnv.regBuildPlugin("test")
export class TestBuildPlugin implements IEditorEnv.IBuildPlugin {

    async onCreatePackage(task: IEditorEnv.IBuildTask) {
        task.config.runHandler = {
            serveRootPath : ""
        };
    }
}
```



<span id="十五资源导入预处理和后处理"></span>

<span id="15-resource-import-pre-processing-and-post-processing"></span>


## XV. Resource Import Pre- and Reprocessing

We sometimes need to automate the import of resources, for example, by automatically setting the image to a standard texture, setting the compressed format, etc., using the IAssetProcessor interface, which is defined as follows:

```typescript
export interface IAssetProcessor {
    //Call before the image resource is imported
    onPreprocessImage?(assetImporter: IImageAssetImporter): void | Promise<void>;
    //Call before any type of resource is imported
    onPreprocessAsset?(assetImporter: IAssetImporter): void | Promise<void>;

    //Call after the image resource is imported
    onPostprocessImage?(assetImporter: IImageAssetImporter): void | Promise<void>;
    //Call after any type of resource is imported
    onPostprocessAsset?(assetImporter: IAssetImporter): void | Promise<void>;
}
```

The class for achieving the IAsetProcessor interface needs to be registered through the decorator IEditorEnv.regAssetProcessor. Here is a simple example of AssetProcessor, which sets the type of image that is not the prime texture to a compressed format.

```typescript
@IEditorEnv.regAssetProcessor()
export class TestAssetProcessor implements IEditorEnv.IAssetProcessor {
    onPreprocessImage(assetImporter: IEditorEnv.IImageAssetImporter): void | Promise<void> {
        if (assetImporter.config.textureType != 2) {
            assetImporter.config.platformDefault = { format: 10 };
        }
    }
}
```

> (1) The use of adsetImporter.isNew can be used to distinguish between new and additional resources;
>
> (2) After adding or modifying IAsetProcessor, the library does not automatically re-impose the script behavior for existing resources. The user needs to " re-import " the context menu " using the resource library itself. EditorEnv.assetMgr.importAsset (asset).



<span id="十六国际化支持"></span>

<span id="16-international-support"></span>


## XVI. INTERNATIONALIZATION SUPPORT

Use the interface provided by LayaAirIDE to internationalize the plugin interface internationalization and the information output in the plugin code. First we need a new configuration file, and if this configuration is used for interface internationalization, please create a new directory or a higher directory where all of your interface files are located.

<img src="/zh/3.0/ide/layapackage-plug-in-16-1.png" alt="16-1" style="zoom:50%;" />

<img src="/zh/3.0/ide/layapackage-plug-in-16-2.png" alt="16-2" style="zoom:50%;" />

**Marking**: The only identifier for the internationalized configuration file is automatically generated and cannot be modified (if it is true that the configuration file can be changed directly by text, but it needs to be guaranteed only by itself. However, all those that have been tied to the interface will be lost.

**Scope of use:** Runs or edits extensions. Runs are for games (not supported). We currently select editor extensions, which are used in plugins interface.

**Default language ID**: Text language used in the design of the interface when the editor prefab is made visualally. For example, if you make interface in Chinese, here is zh-CN, here is en, and so on, if you make interface in English. If the language set here is the language of the running, then text on interface will be used directly and not replaced with translated files.

**Backup language ID**: If a translation file matching the running language is not available, the translation file will continue to be matched using the back-up language ID. For example, if the running language is German, the translation document does not contain a translation document in German (de), the back-up language ID (en) is used.

**Translation reference**: Usually used to automatically collect text on the interface and form a reference file. This reference file is then translated into various languages and added to the list of translated files. The reference file does not need to be added to the list of translated files because the text in the reference file is already available on the interface.

**Collecting text:**After clicking, analyse all prefab files under the directory and sub-directories where the profile is, collect all text that needs to be translated into the reference file, and internationalize them. If the reference file is not set, an automatic one is generated.

**Sync**: Click sync to match all translated files with the reference file. For example, if a new text "abc " is added to the interface, the reference file will add an entry "abc " after clicking on the collection text. Click sync, all translated files will add an entry "abc ".

In addition to automatically collecting text on interface, we can also set it manually, for example, the title of a button:

<img src="/zh/3.0/ide/layapackage-plug-in-16-3.png" alt="16-3" style="zoom:80%;" />

Click on the button at the top right corner to eject the interface:

<img src="/zh/3.0/ide/layapackage-plug-in-16-4.png" alt="16-4" style="zoom: 50%;" />

Here you can choose or add entries to a new language file. After selecting one, the input box update is shown as:

<img src="/zh/3.0/ide/layapackage-plug-in-16-5.png" alt="16-5" style="zoom:50%;" />

The green crossbar displays the key value of the translated document, indicating that the text has been internationalized.

**After internationalization, language adaptation is fully automatic and does not require code intervention.**



In addition to internationalization of interfacement, information on code output also needs to be internationalized. Usually we suggest using a separate configuration file, without confusing it with the profile used by interface. We create a new international configuration:

<img src="/zh/3.0/ide/layapackage-plug-in-16-6.png" alt="16-6" style="zoom:50%;" />

Here you can simply create multiple translated files manually and drag them into the list of translated files. The keys of these files need to be synchronised.

The translation reference function can be ignored because it does not need to be collected from interface.

![16-7](/zh/3.0/ide/layapackage-plug-in-16-7.png)

The modes used in the code are:

```typescript
myI18n: gui.Translations;

@IEditor.onLoad
async onLoad() {
    myI18n = await gui.UIPackage.resourceMgr.load("editorResources/i18nSettings.i18ns");
}

test() {
    console.log(myI18n.t("a"));
}
```

In many cases, if only a small amount of internationalized support is used in the code and does not want to create multiple json files, there is also a full code approach.

```typescript
//The first parameter requires global only
let myI18n = gui.Translations.create("LodSimplify");
myI18n.setContent("zh-CN", {
    meshRate : "模型压缩比例",
    meshRateTips : "根据设置的比例对模型网格进行压缩2x"
});

Editor.typeRegistry.addTypes([
{
    name: "LodSimplifyData",
    properties: [
        {
            name: "meshRate",
            type : "number",
            caption: myI18n.t("meshRate", "Mesh Rate"),
            tips: myI18n.t("meshRateTips", "Compress the model mesh based on the set ratio."),
        }
     ]
 }
```

Interprets in different languages can be called on several times by SetContent, and translations in the language en are added in the example below, so the default value can be omitted when applying the t function.

```typescript
//The second parameter is the alternative language ID, default is en, so it can be omitted here.
let myI18n = gui.Translations.create("LodSimplify", "en");
myI18n.setContent("zh-CN", {
    meshRate : "模型压缩比例",
    meshRateTips : "根据设置的比例对模型网格进行压缩2x"
}).setContent("en", {
    meshRate: "Mesh Rate2",
    meshRateTips: "Compress the model mesh based on the set ratio."
});

Editor.typeRegistry.addTypes([
{
    name: "LodSimplifyData",
    properties: [
        {
            name: "meshRate",
            type : "number",
            caption: myI18n.t("meshRate"),
            tips: myI18n.t("meshRateTips"),
        }
     ]
 }
```



<span id="十七添加新的资源类型"></span>

## XVII. Adding new types of resources

New and identifiable types of resources for IDE can be added through plugins, which are usually identified using special extensions.

<span id="171-设置资源的显示图标"></span>

### 17.1 Set resource display icons

The sample code is as follows:

```typescript
class AssetHelper {
    @IEditor.onLoad
    onLoad() {
        //Sets the icon for the extension of the file named abc to abc.svg, emitorResources is the directory name under the asets directory
        Editor.extensionManager.setFileIcon(["abc"], "editorResources/abc.svg");
    }
}
```



<span id="172-设置资源的分类名称"></span>

### 17.2 Set the classification name of resources

 When resources need to be selected by users, they need to be classified using them.

```typescript
class AssetHelper {
    @IEditor.onLoad
    onLoad() {
        //Set classification name for the extension file named abc
        Editor.extensionManager.setFileType(["abc"], "ABC Files");
    }
}
```

 If the resources to support the selection of the abc extension are needed on the criptt extension, it could read as follows:

```typescript
@property({ type: "string", isAsset:true, typeAssetFilter: "ABC Files"})
abcResource: string;
```



<span id="173-设置资源的操作"></span>

### 17.3 Set resource operations

```typescript
class AssetHelper {
    @IEditor.onLoad
    onLoad() {
        //Open VSCode when double-click abc type files
        Editor.extensionManager.addFileActions(["abc"], {
            onOpen: async (asset) => IEditor.utils.openCodeEditor(Editor.assetDb.getFullPath(asset))
        });
    }
}
```

 The following operations are supported here:

- onOpen Trigger when you double-click file.
- onCreateNode If the resource supports instantiate as node, then it is done here. For example:

```typescript
const sharp = IEditor.require("sharp");

class AssetHelper {
    @IEditor.onLoad
    onLoad() {
        console.log("AssetHelper onLoad");
        Editor.extensionManager.addFileActions(["png"], {
            onCreateNode: async (asset) => {
                let imageMeta = await sharp(Editor.assetDb.getFullPath(asset)).metadata();
                return Editor.scene.createNode("Sprite", { texture: { _$uuid: asset.id }, width: imageMeta.width, height: imageMeta.height });
            }
        });
    }
}
```

- onDropToScene Resources are called when they are dragged to the scene. If this method is not defined, or if this method returns the false, the call is made to create node using the onCreateNode, and if it is created successfully, the new node is added to the scene.
- onCreateInField When a resource input box that limits the acceptance of the current resource type is blank, double-click triggers the method. This is usually used to create new files.



<span id="十八自定义的资源缩略图"></span>

## XVIII. SELECTED TABLES OF RESOURCES

Resources are generally shown as icons in the resource library, but some special resources can support a thumbnail. For example, IDE already supports pictures, models and models as thumbnails.

(Note: Two red arrows are shown in figure II below. Double column displays are required and icon sizes are not as high as hour before thumbnails are shown, otherwise they are icons)

![18-1](/zh/3.2/ide/layapackage-plug-in-18-1.png)

The addition of a resource thumbnail for a resource is achieved by:

```typescript
class AssetHelper {
    @IEditor.onLoad
    onLoad() {
        //Set thumbnails for expanding a file named abc. DemoThumbnailPlugin is a scene script name
        Editor.extensionManager.setFileThumbnail(["abc"], "DemoThumbnailPlugin");
    }
}
```

```typescript
//Script scene to generate thumbnails

@IEditorEnv.regClass()
export class DemoThumbnailPlugin extends IEditorEnv.AssetThumbnail {
    async generate(asset: IEditorEnv.IAssetInfo): Promise<string | Buffer> {
        //Here you can return to two types.
        //String type. An absolute path for a png/jpg/svg file.
        //2. Buffer type. Data in a png/jpg/svg format.
        //Photo size suggested assetThumbmail.imageSize
    }
}
```

 The following is a brief version of IDE-in-house ImageThumbmail for information:

```typescript
const sharp = IEditorEnv.require("sharp");
       
@IEditorEnv.regClass()
export class DemoThumbnailPlugin extends IEditorEnv.AssetThumbnail {
    async generate(asset: IEditorEnv.IAssetInfo): Promise<string | Buffer> {
        let file = EditorEnv.assetMgr.getFullPath(asset);
        let img = sharp(file);
        let meta = await img.metadata();
        if (meta.width < 200 && meta.height < 200)
            return "source"; //Source is a special string that returns the source file.
        else
            return await img.resize(AssetThumbnail.imageSize, AssetThumbnail.imageSize, 
                { fit: "inside" }).png().toBuffer();
    }
}
```



<span id="十九自定义资源的预览面板"></span>

## XIX. PROVIDED PAIN OF SELECTED RESOURCES

The resource preview refers to the interface in the red box below:

![19-1](/zh/3.2/ide/layapackage-plug-in-19-1.png)

This part of interface can be customised by plugins:

```typescript
/**
    面板的usage必须为preview
    当一个资源被选中时，会调用所有usage为preview的面板的accept方法，第一个返回true的将显示出来
    面板的顺序通常是由注册顺序决定，但也可以通过order参数制定，order越小，判断顺序越前。例如
    { usage : "preview", order: -1 }
*/    
@IEditor.panel("TestPreview", { usage: "preview" })
export class TestPreview extends IEditor.EditorPanel implements IEditor.IPreviewPanel {

    async create(): Promise<void> {
        this._panel = new gui.Widget();
        let btn = IEditor.GUIUtils.createButton();
        btn.setPos(150, 180);
        this._panel.addChild(btn);
    }
    
    accept(asset: IEditor.IAssetInfo): boolean {
        return asset.ext === "abc"; //The extension is a resource for abc
    }

    async refresh(asset: IEditor.IAssetInfo, render3DCanvas: IEditor.IRender3DCanvas): Promise<void> {
        //Here, perform specific Rendering Logic, such as updating UI._panel
        
        //If you want to draw 3D contents in an engine, you can use the redder3DCanvas interface. If you do not need it, ignore it.
        //Render3DCanvas usually uses a createObject interface. The first parameter is the name of the scene script, the second is the name of the script function, the remaining parameter is the parameter of the function
        return render3DCanvas.createObject("DemoPreviewPlugin", "setAssetById", asset.id);
    }
}
```

```typescript
//AssetPreview is an IDE-enclosed base class with offline Rendering Engine object function, and it's a key to the process.
//A fully configured 3D scene can be obtained through this. scene. Set this.enderTarget to this.scene.scene3D, and the content of the scene can be returned to UI interface.
//You can also draw pure 2D content from this. sprite, and then set this. renderTarget to this. sprite, and return 2D content to interface.

@IEditorEnv.regClass()
export class DemoPreviewPlugin extends IEditorEnv.AssetPreview {
    constructor() {
        super();

        this.sprite.graphics.drawCircle(100, 100, 50, "#ffff00");
        this.sprite.size(100, 100);
    }

    async setAsset(asset: IEditorEnv.IAssetInfo): Promise<any> {
        this.renderTarget = this.sprite;
    }
}
```

The effects are as follows:

![19-2](/zh/3.2/ide/layapackage-plug-in-19-2.png)



<span id="二十自定义资源的导入导出"></span>

## XX. Import export of custom resources

The resource triggers the IDE import process when it is first imported or the file is modified. The core part of the import process is performed by AssetImporter. Each resource has its own Importer. The resource Importer is defined as follows:

```typescript
@IEditorEnv.regAssetImporter(["abc"])
export class DemoAssetImporter extends IEditorEnv.AssetImporter {
    async handleImport(): Promise<any> {
        console.log("importing abc file");
    }
}
```

Not every resource requires the definition of Importer. Importer is usually used to pre-process resources during the import phase, for example, to generate temporary file information in the library directory.

> Note: Importer does not allow changes to the source file of the resource, which leads to circular import.

When you are in the build public stage, the resource is processed by the corresponding Exporter. Registering the Exporter is done as follows:

```typescript
@IEditorEnv.regAssetExporter(["abc"])
export class DemoAssetExporter extends IEditorEnv.AssetExporter {
    async handleExport(): Promise<void> {
        //Export Processing
        //The resources currently being processed are this.asset.
        //Output information at this.exportInfo
    }
}
```

In the IDE editor, resources are quoted mainly by uid, but after public, the resources are quoted by path. So, when you build it, you need to convert it from uid to path references. The primary function of the Exporter is to analyse the dependence of the resources, then the builder automatically converts them. If the resources are dependent on other resources, they can be added with add Queueue, but it is usually easier to use the parseLinks method:

IAsetLinkInfo structure filled and uploaded by developer, for example

```typescript
const links = [ { obj: "data", prop: "url", url : "b5b5975b-3d93-4ee5-83a3-68d25c2354bf" };
this.exportInfo.deps = this.parseLinks(links);
```

During output, the builder automatically updates these dependencies. In the example above, if the output path of `b5b5975b-3d93-4ee5-83a3-68d25c2354bf` is `test/123.xyz`, the builder automatically sets `data[url] = "test/123.xyz"`.

In addition to analysing and converting reliance, Exporter can rewrite the output of the resource mainly through the exportInfo.contents array. By default, exportInfo.contents contains an element which means that the source file is copied to the output directory. The following example is the direct replacement of the output of the source file and instead of the output of a text.

```typescript
this.exportInfo.contents[0] = { type: "text", data: "this is demo text" };
```

The optional value for type parameters is text/json/xml/arraybuffer/bytes/filePath/custom, in particular, the filePath is an absolute path of a file, which can specify a custom echo function.

If the resource does not require output, the output can be placed directly into an empty array, namely:

```typescript
this.exportInfo.contents.length = 0;
```

If the resources do not need to be exported and are not cited by other resources, such as the configuration document used in IDE only, then you can declare exclulde as true in the registered Exporter:

```typescript
@IEditorEnv.regAssetExporter(["abc"], { exclude: "true" } )
export class DemoAssetExporter extends IEditorEnv.AssetExporter {} //Do not need any realization code
```

In the above example, the resource extension is abc, but in practical application, the extension is not necessarily supported by a part of the Web server or mini game environment, so we can define an extension conversion:

```typescript
this.fileExtensionOverrides["abc"] = "abc.json";
```

This way, test.abc public becomes test.abc.json. Note that this conversion is a bottom-up act, which means that if the code is to be included in test.abc, it is still a test.abc instead of a test. abc.json.



<span id="二十一自定义资源配置界面"></span>

## XXI. Custom Resource Allocation

The configuration of the resource package, which needs to be considered in the light of the characteristics of the resource, is described below in terms of the typical resource characteristics:

<span id="211-素材型资源"></span>

### 21.1 Material-type resources

This type of resource is typically derived from DCC software, which is not edited twice in the IDE, and which does not need to be loaded when selected. Typically, like pictures, models. It requires a profile that is mainly used for Importer, which is the custom import parameter. The custom import parameter is stored in the mapr version of the Meta file. So, the configuration of this resource is defined as:

```typescript
@IEditor.regClass()
export class DemoABCImportSettings {
    @IEditor.property(String)
    name: string = "";

    @IEditor.property(Number)
    age: number = 18;

    @IEditor.property(Number)
    gender: number =1;
}

@IEditor.inspectorLayout("asset")
export class DemoInspectorLayout extends IEditor.MetaDataInspectorLayout {
    constructor() {
        super(DemoABCImportSettings);
    }

    accept(asset: IEditor.IAssetInfo): boolean {
        return asset.ext === "abc";
    }
}
```

DemoABCype is a custom class that must be defined by IEditor.regClass. It is used in a way that is somewhat similar to the component class defined by Laya. regClass, and also the object that can be defined by @property as a variety of products, unlike the object that survives the UI process and therefore cannot use the engine.

IEditor. Inspector Layout registers an editor layout, with the first parameter specified as triggering when selecting a resource (in the case of "node", in the case of the selected scenario). IEditor. MetaDataInspector Layout is a typical way to read and write data from a Meta file to a Meta file processing.

Shows if:

![21-1](/zh/3.2/ide/layapackage-plug-in-21-1.png)

Changes the data and clicks on the application button to observe changes in the Meta file. You can see that the data is written into the keyer profile of the Meta file. This part of the data is read at the settings profile of AssetImporter.

![21-2](/zh/3.2/ide/layapackage-plug-in-21-2.png)



<span id="212-实时读写的资源"></span>

### 21.2 Real-time resources for reading and writing

The characteristics of this type of resource, when IDE displays this type of resource, need to load the resource in the engine (or is already loaded by the scene node) and the same resource is always the same example. Typically, this is the case. When you change a matricial file, all objects that use it here change.

First, there is a need to define a Laya.Resource derivative for resources:

```typescript
//Because this class needs to be used in the actual game environment, do not mix with any other script containing @IEditorEnv decorations

@Laya.regClass()
export class ABCResource extends Laya.Resource {
    @Laya.property(String)
    name: string = "";

    @Laya.property(Number)
    age: number = 18;

    @Laya.property(Number)
    gender1: number = 100;

    constructor() {
        super();
    }
}
```

Then define how resources are loaded:

```typescript
//Because this class needs to be used in the actual game environment, do not mix with any other script containing @IEditorEnv decorations

//The third parameter is True, which means that resources support heat loads. If resources need to support heat loads, the load method will have to determine whether there are tasks.obsoluteInst, and if there is a need to support heat loads, then there will be a need to determine whether there are tasks.[9900000].
//If yes, this example needs to be used to reload the actual content of the resource and to return it. If no heat load is required, it is ignored.
@Laya.regLoader(["abc"], null, true)
export class DemoAssetLoader implements Laya.IResourceLoader {

    async load(task: Laya.ILoadTask): Promise<any> {
        let json = await task.loader.fetch(task.url, "json");
        let res = task.obsoluteInst ? task.obsoluteInst : new ABCResource();
        Object.assign(res, json);
        return res;

    }
}
```

When you register Loader, you can use Loader to load resources in the game code:

```typescript
let res: ABCResource = await Laya.loader.load("xx.abc");
```

Resources also need to define how to save, since saving operations only occur within IDE, so IEditorEnv is used here, not mainly in combination with the game code.

```typescript
//AssetSaver only uses in IDE, not public to the final game

@IEditorEnv.regAssetSaver(["abc"])
export class DemoAssetSaver implements IEditorEnv.IAssetSaver {
    async onSave(asset: IEditorEnv.IAssetInfo, res: ABCResource): Promise<any> {
        //SerializeUtil is a tool class that can be used most easily by converting the component sequence into json.
        let data = IEditorEnv.SerializeUtil.encodeObj(res, null, { writeType: false });
        await IEditorEnv.utils.writeJsonAsync(EditorEnv.assetMgr.getFullPath(asset), data);
    }
}
```

Define resource in the UI process, a resource of this type, using the base type ResourceInspectorLayout without additional encoding

```typescript
@IEditor.inspectorLayout("asset")
export class DemoInspectorLayout extends IEditor.ResourceInspectorLayout {
    constructor() {
        super();
    }

    accept(asset: IEditor.IAssetInfo): boolean {
        return asset.ext === "abc";
    }
}
```

The effects of interface are:

![21-3](/zh/3.2/ide/layapackage-plug-in-21-3.png)

You can see that there are no "applies" or "cancellation" buttons, and that all changes in the profile are immediately synchronized to the resource case of the scene and affect the impact of the scene in real time.

The files saved are:

![21-4](/zh/3.2/ide/layapackage-plug-in-21-4.png)

The resource will be saved to a file at the right time, such as any scene save, build public, close the editor, etc.



<span id="213-离线的资源"></span>

### 21.3 Offline resources

This type of resource is characterized by editing and viewing of the resource, without the need to generate resource examples in the engine. It is usually the normal format of `json/xml/bin`, which may need to be used in actual games or just a configuration in IDE. Typically, a bitmap font, atlas, etc.

Here we also use a custom class, which means that the contents of the document will be a json file that is created by DemoABCtype sequenced.

```typescript
@IEditor.regClass()
export class DemoABCType {
    @IEditor.property(String)
    name: string = "";

    @IEditor.property(Number)
    age: number = 18;

    @IEditor.property(Number)
    gender: number =1;
}

@IEditor.inspectorLayout("asset")
export class DemoInspectorLayout extends IEditor.FileInspectorLayout {
    constructor() {
        super(DemoABCType);
    }

    accept(asset: IEditor.IAssetInfo): boolean {
        return asset.ext === "abc";
    }
}
```

If the target file is not a json file, for example, xml, or binary, you can rewrite the FieldFile and writeFile of FileInspector Layout, and return to the transferred json object.



<span id="二十二场景钩子"></span>

## Twenty-two, the scene hook.

The scene hook is used to achieve a custom logic that is inserted into a particular process, such as creating a new object for the scene, loading, saving, etc.

```typescript
@IEditorEnv.regSceneHook()
export class TestSceneHook implements IEditorEnv.ISceneHook {
    onLoadScene() {
    }

    onSaveScene(scene: IEditorEnv.IGameScene, data: any) {
    }

    onCreateNode(scene: IEditorEnv.IGameScene, node: Laya.Node) {
    }

    onCreateComponent(scene: IEditorEnv.IGameScene, comp: Laya.Component) {
    }
}
```

For example, if it is hoped that all new UI nodes will be initially converted to (0.5,0.5), such a plugin could be written:

```typescript
@IEditorEnv.regSceneHook()
export class TestSceneHook implements IEditorEnv.ISceneHook {

    onCreateNode(scene: IEditorEnv.IGameScene, node: Laya.Node) {
        if (node instanceof Laya.Sprite)
            node.anchorX = node.anchorY = 0.5;
    }
}
```



























