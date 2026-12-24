---
title: "Plugin Development Description"
slug: "ide/layapackage/plug-in"
---

<span id="一插件能力"></span>

<span id="1-plug-in-capabilities"></span>


## i. Plugin capacity

The editor uses the Electron framework for development, which is essentially the encapsulation of the Chrome browser. The editor is actually a one-page application made by HTML+JS+CSS. We encapsulate most of the features, so neither the game developer nor the plugin need to learn HTML/CSS or the associated front-end frame. We need to use the UI framework provided by the editor to develop the plugin, and it is not usually allowed to directly modify the editor 's DOM structure. Given user experience and compatibility, Asset Store does not normally allow such plugins to be mounted.

In the project ' s ngine/types catalogue, there are three statement files related to the development of editor plugins,editor.d.ts, editor-ui.d.ts, editor- env.d.ts, which contain a large number of editor extensions of API.

- editor.d.ts is the editor ' s UI process API. Most commonly, the class and interface under the namespace of the global object Editor and IEditor.
- Editor-env.d.ts is the API of the landscape process.
- Editor-ui.d.ts editor UI library. Use IEditorUI to name classes and interfaces under the space.

Among these, IEditor.utils/IEditorEnv.utils exposed a large number of practical utility functions, including UUID generation, encryption decryption, ZIP compression/dismantling, file/direction copy/movement, HTTP requests, upload/download, etc.

The developer can use node directly, and IDE has built up some of the popular npm libraries, such as sharp, glob, pinyin, @svgdotjs/svg.js, etc.

```typescript
//The way you use the nodejs module
import fs from "fs";
import path from "path";
const sharp = window.require("sharp");
const glob = window.require("glob");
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



<span id="十七命令行支持"></span>

<span id="17-command-line-support"></span>


## Command line support

<span id="171-启动编辑器"></span>

### 17.1 Start Editor

After downloading LayaAir-IDE, add Path to the local environment variable, with `D:\Program Files\LayaAirIDE` as an installation path, as shown in figure 17-1.

![17-1](/zh/3.1/ide/layapackage-plug-in-17-1.png)

(Figure 17-1)

Then open the command line window and you can start the IDE in the terminal. The command is:

```
> LayaAirIDE --project=/path/to/project
```

**--project:**  The path of the item to open (full path). For example, in `C:\Users\ASUS\Desktop\LayaProject` There's a LayaAir project. Enter it in the terminal.`LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject` The project can be opened as shown in figure 17-2.

![17-2](/zh/3.1/ide/layapackage-plug-in-17-2.png)

(Figure 17-2)



<span id="172-执行脚本"></span>

### 17.2 Implementation

Commands can also be entered in the terminal and scripts can be executed in the background. The command is:

```
> LayaAirIDE --project=/path/to/project --script=MyScript.buildWeb
```

**--project:** Project path (full path).

**--script:** Specifies the execution of the Script file.

For example, add the `MyScript.ts` Script file to the project, and add the following code, and then use the command `LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildWeb` built Web platform, as shown in figure 17-3. The backstage script process automatically exits when the backstage execution is completed.

```typescript
@IEditorEnv.regClass()
class MyScript {
    static async buildWeb() {
        return IEditorEnv.BuildTask.start("web").waitForCompletion();
    }
}
```

![17-3](/zh/3.1/ide/layapackage-plug-in-17-3.png)

(Figures 17-3)

The publishing scripts for each platform are given below,

```typescript
@IEditorEnv.regClass()
class MyScript {
    // build web
    static async buildWeb() {
        return IEditorEnv.BuildTask.start("web").waitForCompletion();
    }

    // build  WeChat Mini Game
    static async buildWxgame() {
        return IEditorEnv.BuildTask.start("wxgame").waitForCompletion();
    }

    // build  Douyin Mini Game
    static async buildBytedancegame() {
        return IEditorEnv.BuildTask.start("bytedancegame").waitForCompletion();
    }

    // build oppo mini game
    static async buildOppogame() {
        return IEditorEnv.BuildTask.start("oppogame").waitForCompletion();
    }

    // build vivo mini game
    static async buildVivogame() {
        return IEditorEnv.BuildTask.start("vivogame").waitForCompletion();
    }

    // Build Mi-Quick Game
    static async buildXmgame() {
        return IEditorEnv.BuildTask.start("xmgame").waitForCompletion();
    }

    // build  Alipay Mini Game
    static async buildAlipaygame() {
        return IEditorEnv.BuildTask.start("alipaygame").waitForCompletion();
    }

    // ♪ Build mine ♪
    static async tbgame() {
        return IEditorEnv.BuildTask.start("tbgame").waitForCompletion();
    }
}
```

The corresponding terminal commands are:

```
// build web
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildWeb
// build  WeChat Mini Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildWxgame
// build  Douyin Mini Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildBytedancegame
// build oppo mini game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildOppogame
// build vivo mini game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildVivogame
// Build Mi-Quick Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildXmgame
// build  Alipay Mini Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildAlipaygame
// ♪ Build mine ♪
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.tbgame
```

Script parameters can also be specified for execution. The command is:

```
> LayaAirIDE --project=/path/to/project --script=Script.Speak --script-args="say \"hello world\""
```

**--project:** Project path (full path).

**--script:** Specifies the execution of the Script file.

**--script-args**: Specifies the script parameters to be executed. In the above example, the script parameters pass ("say", "ello world".

For example, create a new script file Script.ts in the project and then add the following code:

```typescript
@IEditorEnv.regClass()
class Script {
    
    static speak(arg1: any, arg2: any) {
        console.log(arg1); 
        console.log(arg2); 
    }
}
```

The terminal will then be opened and the command `LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=Script.speak --script-args="say \"hello world\""` entered, as shown in figure 17-4, can be seen to have been successfully produced.

> Note: In the parameters that are passed, the quotes of the outer layer are used to define the boundary of the parameter string. The reverse slash is the transliteration character, which is combined with the inner quotes to indicate here that the double quote is part of the content of the string, not the boundary identification.

![17-4](/zh/3.1/ide/layapackage-plug-in-17-4.png)

(Figures 17-4)



