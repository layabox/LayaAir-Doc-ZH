---
title: "The Making and Use of Custom Components"
description: "LayaAir 2.x tutorial on The Making and Use of Custom Components."
slug: "layaair-ts/ide/use-ide/customcomponent"
draft: true
---

LayaAir IDE provides a variety of common UI components to meet basic needs, but in actual development, developers often need custom UI components to meet their special needs. LayaAir provides an interface for custom components. Developers can modify or add components as needed. New components can be identified and used by LayaAir IDE. This article takes the zoom button as an example to show how to add a new component and how to use it in LayaAirIDE.

## 1. Understanding Component Structure and Rules

### 1.1 Component Directory Structure

The component directory is located in the  resources app out vs layaEditor renders directory under the LayaAirIDE root directory. As shown in Figure 1:

![1](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-1-82794bfd.png)<br / >
(Fig. 1)

**Introduction to Component Directory Structure**:

Custom: This directory is used to store JS and XML files of custom components.

"Laya. editorUI. js": LayaAirIDE's own component function implementation code;

"Laya. editorUI. xml": configuration information of LayaAirIDE's own components;

### Description of XML configuration information for 1.2 components

A complete component consists of JS and xml. JS is the functional implementation part of the component. XML is the component display and invocation part in the IDE, including the component image resource name (case-sensitive), the option and default value of the attribute panel, etc.

The following is an example of the TextArea component in laya.editorUI.xml:


```xml

<TextArea className="laya.editorUI.TextArea" inherit="TextInput" defaultValue="text='TextArea'" skinLabel="skin" resName="area" icon="TextArea" groups="公用,常用,宽高及位置,旋转及缩放" drag="3">
	<prop name="vScrollBarSkin" tips="垂直滚动条皮肤" type="string" default="" accept="res" group="常用" />
	<prop name="hScrollBarSkin" tips="水平滚动条皮肤" type="string" default="" accept="res" group="常用" />
</TextArea>
```

**Component XML Description**:

TextArea: TextArea tags serve as the beginning and end of components. TextArea can be named differently from categories, but it should be easy to understand and memorize for display of component names in IDE.

"ClasssName": The complete class path of the component, such as laya. editorUI. TextArea;

"Inherit": the parent class of inheritance;

"DefaultValue": the default value of component properties;

Skin Label: For skin-related settings in the property panel. The value of skinLabel corresponds to the name field and related settings of prop. If there is no one in prop, it will not be set, and there will be no such settings in the TextArea component.

"ResName": Component resource prefix (case-sensitive), resources with the prefix are recognized as the component; TextArea is configured as an abbreviation for TextArea, and TextArea is displayed on the component panel of the IDE. In terms of component naming, you can view the IDE component-based "Component Resource Naming Rules" document.

"Icon": The icon name (case-sensitive) displayed by the component in the IDE. The icon directory is located in the "resources app out vs layaEditor laya icons components" directory under the LayaAirIDE root directory. Here we can create a new icon icon, or multiple components can use one icon together. For example: TextArea will correspond to TextArea. PNG in the component directory

"Groups": Grouping display for attribute panels, separated by commas;

"Drag": drawing parameters: 1: there are two points, which can only be stretched horizontally, such as hscroll component; 2: there are two points, which can only be stretched vertically, such as vscroll component; 3: there are eight points, which can be stretched horizontally, vertically, enlarged and reduced;

"Prop": In prop is the setting of attributes in the attribute panel, and each prop tag corresponds to a component attribute.

"Name": The name of the property is displayed in the property panel.

"Tips": Tips prompt information displayed when mouse hovers over attribute name;

"Type": the type of attribute value in the input box;

"Default": the default value of this property;

"Accept": This property receives two values, res and files. Res represents that the property bar can be dragged into a single resource; files represent that the property bar can be dragged into multiple resources;

"Group": the group of this attribute; corresponds to the group in groups, and the nonexistent group belongs to "other" group;



### 2. Import LayaAirIDE Component Library

#### 2.1 Download LayaAirIDE Component Library (TS version)

TS Edition Download Address:[layaeditor.d.zip](https://www.layaair.com/demo/layaeditor.d.zip)

#### 2.2 Create a project and import it into the project directory

First, create a TS project with LayaAirIDE (see the relevant tutorials for creating the project, this article will not elaborate). Then the zip package downloaded is decompressed and the layaeditor.d.ts file is placed in the LIBS directory. As shown in Figure 2:

![2](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-2-c25dc84e.png)<br / >
(Fig. 2)



### 3. Making a custom component

#### 3.1 Create a Component Class

Create a component directory (package) "component" to facilitate the classification of other components in the future, and then create a scaleButton. TS class under the component directory, as shown in Figure 3:

![3](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-3-2a55482e.png)<br / >
(Fig. 3)

After the creation is complete, we begin to write the following code for the scaling component:


```typescript

import Button = laya.editorUI.Button;
//Scale Time in Unit
var scaleTime:number = 100;
module component{
    //Inherited by editorui. Button
    export class ScaleButton extends Button {
        constructor(skin:string=null,label:string=""){
            super(skin, label);
            /* Set button as a single button
			** Value taken:
			** 1: Monotype. The picture does not cut, the button has only one skin state.
			** 2: Two. The picture will be cut to two parts in a vertical direction equivalent to two parts, from top to bottom, in descending order of the skin, the skin that is bounced, the skin that is pushed down and passed and the skin that is selected.
			** 3:3. The picture will be cut in two parts in vertical and horizontal directions, from the top to the bottom, in descending order of the skin, through the skin, down and down.
			*/
            this.stateNum = 1;
            //Adds the mouse to the event listening. Zooms in on time.
            this.on(Laya.Event.MOUSE_DOWN, this, this.scaleSmall);
            //Adds the mouse to lift the event listening. Resume the button when you lift.
            this.on(Laya.Event.MOUSE_UP, this, this.scaleBig);
            //Adds the mouse to leave the event bug. Return the button when you leave.
            this.on(Laya.Event.MOUSE_OUT, this, this.scaleBig);
        }
        private scaleSmall():void{
            //Slow effect to decrease to 0.8
            Laya.Tween.to(this, {scaleX:0.8, scaleY: 0.8}, scaleTime);
        }
        private scaleBig():void{
            //The slow-down effect of the Greater Recovery
            Laya.Tween.to(this, {scaleX:1, scaleY:1}, scaleTime);
        }
    }
}
```




#### 3.2 Writing XML configuration files for components

According to the XML configuration instructions mentioned above, we complete the XML configuration of the zoom button, and the custom component is even completed. The XML configuration information of the zoom button is written as follows:


```xml

<?xml version="1.0" encoding="utf-8" ?>
<uiComp>
	<ScaleButton className="component.ScaleButton" runClass="component.ScaleButton"  inherit="Button" skinLabel="skin" 
	defaultValue="label=''" resName="sButton" icon="Box" groups="公用, 常用, 宽高及位置" drag="3">
		<prop name="scaleTime" tips="缩放使用的时间" type="number" default="100" group="常用" />
	</ScaleButton>
</uiComp>
```


Tips: XML Configuration Information Content Interpretation refers to the component XML description above.



### 4. Adding and Using Custom Components

#### 4.1 Adding components to the IDE's custom component directory

After compiling the XML configuration file, it is stored directly in the directory of the custom component (resources app out vs layaEditor renders custom) under the root directory of LayaAirIDE). The name of the component XML needs to be consistent with that of the component js. Here we call it ScaleButton. xml. Then we copy ScaleButton. JS generated by subcontracting compilation (under the "Project Root Directory / bin / js" directory, refer to Figure 4) to the directory of the custom component. As shown in Figure 5:

![5](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-4-6fe369fa.png)<br / >
(Fig. 5)

#### 4.2 Displayed in IDE Component Panel

Open the IDE component directory (LayaAirIDE root directory resources app out vs layaEditor laya basics) and create a custom component storage directory Custom to store self-defined components, as shown in Figure 6.

![6](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-5-b5732004.png)<br / >
(Fig. 6)



Then place a PNG icon named ScaleButton in the Custom directory (the recommended size is 16*16), as shown in Figure 7. Once you complete this step, you can find the scaleButton component we created in the component panel of the IDE, as shown in Figure 8.



![7](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-6-0013d0ee.png)<br / >
(Figure 7) Icon naming the value of resName attribute in the corresponding component XML



![8](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-7-53266ba8.png)<br / >
(Figure 8) The component name of the IDE corresponds to the tag name of the component XML

**Tips:**Additionally, the icon icon of the component is not sButton.png in the "LayaAirIDE root directory resources app out vs layaEditor laya basics Custom" directory. Icon icon is located in the "resources app out vs layaEditor laya laya icons components" directory under the root directory of LayaAirIDE, corresponding to the value of icon attribute in xml, which is described in the XML description above. If you create your own icon, refer to the icon size identification in the components directory, make it into the components directory, and then set the corresponding file name in xml.



#### 4.3 Displayed in IDE Resource Panel

In the resource panel, by default, skin resources of common UI components are placed in the comp file, and skin resources are easily identified as components by component naming rules (resources must be stored in the "project root directory laya assets" before they can be identified as components). Unlike the component attribute skin value of the component panel, the default value of the component attribute skin in the resource panel is the relative path in the " laya assets" directory.

To facilitate project use of components with skin resources, we continue to describe how to display components in the resource panel. First, we prepare a skin resource. Since the custom component in the above example is the zoom button, we can directly copy any picture to experience the zoom effect of the zoom button component. Picture resources can be copied to the "project root directory laya assets" directory. Picture resources are named sButton or prefixed with sButton in xml, as shown in Figure 9.

![9](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-9-494b607a.png)<br / >
(Fig. 9)



After the resource replication is completed, we open the resource management panel of LayaAirIDE again, click the refresh resource tree button to see the newly replicated ScaleButton_monkey.png, click the picture, and we can see the preview of the picture. This shows that our custom component with skin default value was successfully added to the project's resource management panel, as shown in Figure 10.



![10](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-8-05618355.png)<br / >
(FIG. 10)

Tips: The components shown in the resource panel are only used for the current project, and adding them to the component panel is the common component for all projects.



#### 4.4 Use custom components

Create a demo page in the project management panel (this page is only for demonstrating the effects of components, without detailed description of the operation steps). There are two ways to use our custom zoom button component.

##### 4.4.1 Used from Resource Panel

In the Resource Management Panel, find the component prefixed by sButton, drag it to the page directly, and click to see the zoom effect, as shown in Figure 11.

![11](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-ide11-f939dbd6.gif)<br />

(FIG. 11)

##### 4.4.2 Used from Component Panel

Find the scalebutton component in the component panel, drag it directly to the page, and click to see the zoom effect, as shown in Figure 12.

![12](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-ide12-ca1048fe.gif)<br / >
(Figure 12) The component panel does not contain image resources and needs to be set through the property skin



### 5. Debugging of Components

According to the above, we have completed the whole process of making and using LayaAirIDE components. However, in the formal process of customizing components, there is a very important step. In order to simplify the process and achieve the goal of customizing components as soon as possible, this step is the debugging of components.

With the smooth operation of documents, the lack of debugging links is no problem, but in the actual development process, most people can not guarantee that there are no errors in coding. Adding components with errors to the IDE will not go as smoothly as in this document, and components are difficult to debug in the IDE. Therefore, in this section, we add the missing steps. After compiling the components, we debug them first, and then subcontract and compile them.

#### 5.1 Resource Path to Copy Pictures to Projects

Copy a picture to the project's resource path under the project root directory / RES / img directory, as shown in Figure 13.

![13](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-12-19f319a5.png)<br />

(FIG. 13)

#### 5.2 Modify class references for components

Open the scaleButton.ts code written above, and introduce the original component library into "import Button = laya.editorUI.Button;" instead of "import Button = laya.ui.Button"; the engine's UI library into "import Button = laya.ui.Button;", and the rest remains unchanged. Because laya. editorUI is used for LayaAirIDE, the engine library laya. UI must be referenced for project running. As shown in Figure 14:

![14](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-13-bd47b309.png)<br / >
(FIG. 14)

#### 5.3 Create an entry class

Create an entry class Main.ts under Project Root Directory/src, coded as follows:


```typescript

import GameConfig from "./GameConfig";
import ScaleButton from"./component/ScaleButton";
class Main {
	constructor() {
		//Initialize engines based on IDE
		if (window["Laya3D"]) Laya3D.init(GameConfig.width, GameConfig.height);
		else Laya.init(GameConfig.width, GameConfig.height, Laya["WebGL"]);
		Laya["Physics"] && Laya["Physics"].enable();
		Laya["DebugPanel"] && Laya["DebugPanel"].enable();
		Laya.stage.scaleMode = GameConfig.scaleMode;
		Laya.stage.screenMode = GameConfig.screenMode;

		//Open debug panel (debug panel can be opened by setting debug mode through IDE, or by adding debug=true parameters to the URL)
		if (GameConfig.debug || Laya.Utils.getQueryString("debug") == "true") Laya.enableDebugPanel();
		if (GameConfig.stat) Laya.Stat.show();
		Laya.alertGlobalError = true;

		//Activate resource version control, automatically generated by the IDE release function, without or without impacting the follow-up process
		Laya.ResourceVersion.enable("version.json", Laya.Handler.create(this, this.onVersionLoaded), Laya.ResourceVersion.FILENAME_VERSION);
	}

	onVersionLoaded(): void {
		//When the size map is activated and the small picture is loaded, if the small picture is found in the large set, the large set is preferred instead of the small one.
		Laya.AtlasInfoManager.enable("fileconfig.json", Laya.Handler.create(this, this.onConfigLoaded));
	}

	onConfigLoaded(): void {
		//Loading IDE-designated scenes
		//GameConfig.startScene && Laya.Scene.open(GameConfig.startScene);
		Laya.loader.load("res/img/monkey.png",Laya.Handler.create(this,this.onLoaded),null,Laya.Loader.IMAGE)
	}

	onLoaded():void{
		var scaleButton:ScaleButton = new ScaleButton();
		scaleButton.skin = "res/img/monkey.png";
		Laya.stage.addChild(scaleButton);

	}
}
//Activate start class
new Main();

```


Main is set as the startup class in the. laya/gulpfile.js file, as shown in Figure 15. Then click in the browser to achieve the zoom effect, as shown in Figure 16. It shows that this is an effective custom component, which can be safely added to the IDE. (Note: The normal step is to debug before subcontracting, and the subcontracting operation introduced in this article will cause errors if debugging directly, so the subcontracting configuration file module. def needs to be renamed or deleted before compiling and running.)

![15](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-14-7bac328b.png)<br / >
(FIG. 15)

![16](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-15-559bb9b1.gif)<br / >
(Figure 16) Tips: Successful debugging. When you are ready to release components, don't forget to restore the subpackage configuration file module. def. In addition, when issuing subcontracted JS code, laya. UI imported during debugging should also be restored to laya. editor.



### 6. Registration of Components

Component registration is to associate a custom component with a class name, which is displayed as an instance according to the registration mapping. Additional custom components need to be registered for use.

The component ScaleButton registration example:


```typescript

View.regComponent("ScaleButton",component.ScaleButton);//Registered Component
```






### 7. Other Notes

If the custom component is a container class component, and if it needs to be used in the project, you need to open the project settings panel by pressing F9 in the Editor Mode of the LayaAir IDE project and add a custom container component class name (in comma interval) to the Container List, as shown in Figure 17.

![17](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-16-22efdc57.png)<br / >
(FIG. 17)

If the custom component is a page class component, if you need to use it in the project, you need to open the project settings panel in the Editor Mode of the LayaAir IDE project and add a custom page component class name (in comma interval) to the Page List, as shown in Figure 18.

![18](/zh/2.x/layaair-ts/ide-use-ide-customcomponent-17-6fb98564.png)<br / >
(Fig. 18)

This is the end of this article. If you have any questions, please go to the community and ask: http://ask.layabox.com.
