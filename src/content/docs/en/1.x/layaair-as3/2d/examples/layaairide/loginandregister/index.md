---
title: "A landing registration interface to make games using LayaAir IDE"
description: "LayaAir 1.x documentation for A landing registration interface to make games using LayaAir IDE."
slug: "layaair-as3/2d/examples/layaairide/loginandregister"
draft: true
---

As long as the game developers believe that you are familiar with the login and registration pages of the game. How do you use LayaAirIDE to create a login page? Then just watch this lesson patiently.

**First, look at the effects that have been achieved.**

![1](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-1-7caf4a93.jpg)
(Figure 1) When the interface is combed in IDE, the login page is exemplified and added to the stage and the registration panel is populated by clicking on the registration button (see figure 2).

![2](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-2-2b8fd2f9.jpg)
(Figure 2) Click on the successful page for submitting registration alerts (as shown in figure 3) and click on the top right corner button to close the registration page.

![3](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-3-9c972b5e.jpg)
(Figure 3) Clicking on the OK or Top Right-Close button closes the registration success alert page

![4](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-4-b9b54c57.jpg)
(Figure 4) Click on the access button on the login panel to eject the landing success page (Note: Successful landing and registered success panels use one panel, with different data entered).

## #1. New items

Opens the installed LayaAirIDE and creates an empty project (this is version of AS). Naming the project, selecting the path, selecting the class of the project, and finally clicking on creation.

![5](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-5-755beccb.jpg)


(Figure 5) The project structure created is not detailed here. Please switch to the relevant document page for viewing

## #2 Create the landing page and complete the collation of the landing page UI

### #2.1 Add Resources

If the current IDE page is not edit mode, you need to switch to edit mode.

![6](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-6-d0f9fa3c.jpg)

(Figure 6)

The projects created using LayaAirIDE will have a resource file called Comp under the editing mode - Resource Directory, which contains some of the common UI component resources. The document does not use that much, so delete some of the resources and add a new resource. The resources retained in the final resource file are shown in figure 7.

![7](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-7-8641eb22.jpg)
(Figure 7) Resource operating step: To refresh the resource in the IDE resource panel, the right button - to open the directory where it is (the resource directory) - to remove the excess resources and add a resource.

![8](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-8-617a0546.jpg)
(Figure 8)

### #2.2 Create landing page

Right in Edit Mode Project Module - New - Create a page to land (as shown in figure 9) and then pop up the panel that created the page (as shown in figure 10)

![9](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-9-15292a95.jpg)
(Figure 9)

![10](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-10-b5367dbb.jpg)
(Figure 10)

**Page type:**

View and Dialog. The difference is that Dialog inherits from View, which has a function Dialog. Unlike View, the Dialog component is a pop-up dialogue box that allows pop-up, drags, mode window functions. View can be a fixed panel in the actual item, while Dialog can be displayed as a frame in the actual item.

**Page name:**

Name of this page

**Reference View:**

Some of the interfaces in the actual project may be very resourceful, and this time it will be necessary to follow the art map. It will take longer if there is no reference just to look at the map. The reference view is designed to add the art map to the picture.

**Page width, page height:**

page, you can see a tick box with the " Only as a reference " at the back. If this tick box is a ticking state, the width of the front page is invalid in the actual item and automatically calculates the width of the elements on the current page, thus allowing for the width of the entire page (this operation will be more expendable, use it carefully). If this option is not ticked, the width of the front page is the width of the actual page (if the resources exceed the set width, the excess will not be rendered and no event added).

**Background:**

color of the background when editing the page (for reference only, actual items will not be effective)

And then you click on the OK button to find out that there's a visual area in the IDE.

### 2.3 Edit access page

**One of the most common elements on the landing page is the game ' s Logo, title, user name, password, memory password option box, automatic access option box, registration button, landing button, etc., so we then create one of these. (Note: The properties of all components can be found in API. If you do not understand, search for the corresponding API.)**

**2.3.1. Add background**：

Select the background resource and place the background resource on the page as drag-and-drop. The sizeGrid properties are found in the right property bar (set to 35, 20, 20, 20), which is designed to avoid blurring the image when stretching out, and then set the width of the background map to the page. As shown in figure 11.

![11](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-11-19333d82.jpg)
(figure 11)

**2.3.2. Add logo resources:**

Add the Logo monkey of LayBox to the page and put it to the left. (Now, let's not cut it off, see in figure 12)

**2.3.3. Add title:**

Drags the Label component of the resource panel to a page. Sets the right attribute -- common properties -- the text attribute to " Welcome to the LayaAir World ", the color color to " #ff0400 ", the color to " true ", the bold to " brought ", and the font to " young circle ". Note that the font must be an existing computer font.**All the words in this project will be set as a larvae, and they'll never be mentioned again.**), set the font size of the font for the FontSize to '35 ', and set the horizontal alignment of the anign to the center 'center'. As shown in Figure 11

![12](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-12-edc7e50e.jpg)
(Figure 12)

**2.3.4. Add username and password:**

Drag from the Resource List to the right position of two Label on the page and set text to " Username: " and " Password: " in the right attribute panel, set fonts to " Young Circles " and font size to " 20.

Drag from the resource list to the location where the user name and password correspond to the input box "TextInput" on the page, declaring the difference between the var variable "userName" (var and name) in the right-hand property bar for the user name input box: var is the only variable in the global context through which all properties under the component can be modified directly. The name can be obtained from the parent node.get ChildByName("name") to modify the object, setting the prompt prompt for the user name to "Intose username" and the font to "minimum" as shown in figure 13, figure 14.

![13](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-13-9f38164b.jpg)
(figure 13)

![14](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-14-de5f1bfc.jpg)
(Figure 14)

**2.3.5. Add a tick box:**

Add a memory password and an automatic login checkbox to record the state

Drags two tickbox components out of the resource directory, sets Laborel as " Remember passwords " and " auto login " on the right attribute panel, and then sets in other options whether or not LaborBold is " true " and LaborFont as " young circle ". As shown in Figure 15, Figure 16

![15](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-15-5791db6a.jpg)
(Figure 15)

![16](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-16-e1933f1a.jpg)
(Figure 16)

**2.3.6. Add registration, landing buttons:**

Registration button: pops up the registration page after clicking; landing buttons: click popup landing tips

Button Properties Setup as Figure 17, Figure 18

![17](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-17-1cadbec2.jpg)
(Figure 17)

![18](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-18-7c810cac.jpg)
(Figure 18)

**The landing interface is complete here, and the collage window and the hint window continue. When the UI interface is complete, the corresponding functionality will be performed by code.**

## 3, create registration page and complete the puzzle of registration page UI

**3.1 Create a registration page**

The steps are the same as the 2.2 landing page. The difference is that the registered page is the Dialog type (the difference between Dialog and View was explained in detail at the time the interface was created in 2.2 above, and is not described in more detail here), and the page is created by clicking on the OK button.

![19](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-19-cba54999.jpg)
(Figure 19)

**3.2 Add Page Background**

Reference step 2.3.1, drag background resources into the page, set the nine mesh and picture size

**3.3 Add title**

Reference step 2.3.3. Drags the Label component into the page, places it in the title position, and sets the properties corresponding to it.

![20](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-20-23f8a7af.jpg)
(Figure 20)

**3.4 Add username, username input box, password, etc.**

Drags out a Label component from the resource panel with fonts called " Young Circles ", fontSize size " 16 ", aligns algin to " left " and displays text text text. Label is selected to copy five identical components with Ctrl+R using the shortcut.

![21](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-21-eec9e342.jpg)
(Figure 21) When you click, you can see five identical Label pages, repositioned as appropriate, and modify the text of text for each Label.

![22](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-22-da6bc58a.jpg)
(Figure 22)

Displays that text is identical to text except for text text from text text from text from text. The red box name can be left unattended. The contents are automatically generated when copying the components using shortcuts, without prejudice to any content. With the text in front, the text displays the corresponding input box at the back. Drags out a text input box from the resource panel to textInput to the back of the user name, copys five identical text input boxes using the shortcut Ctrl+R, fine-tunes the location, input the hint prompt content, sets the font font to " Young Circle ", as shown in figure 23.

![23](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-23-8606aef7.jpg)
(Figure 23)

**3.5 Add Registration Submission button and Close Page buttons**

Drags a Button component from the resource panel to the right-down position, with a label text set to " submit registration ", var variable named "btn "_Submit (Close the registered page when clicking on the button). Then drag a closed button from the resource panel to the top right corner, name the closed button by " close " (the component name on the Dialog page can be named by " closee ", and click on the component will close the Dialog page), and remove the label text displayed by default by the closing button. As shown in figures 24 and 25.

![24](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-24-028f2a79.jpg)
(Figure 24)

![25](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-25-46d9f974.jpg)
(Figure 25)

## #4, create the tip page and complete the spell-out of the tip page UI

**4.1 Create Pages**

The step is the same as 3.1. The name of the page is NormalDig, click OK.

**4.2 Add display component**

Drag a Label component from the resource panel to define the var variable as "txtConcent" and set the usual properties as shown in figure 26

![26](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-26-6986186a.jpg)
(Figure 26)

**4.3 Add OK buttons and close page buttons**

Consistent with 3.5 steps, define the var variable for the set button as "btn"_"As shown in figures 27 and 28

![27](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-27-496f0aaf.jpg)
(Figure 27)

![28](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-28-1ef13c9c.jpg)
(Figure 28)

## 5. Use codes to achieve effects in figures 1, 2, 3 and 4

The code is written before exporting the resource under edit mode F12, then checking whether the corresponding atlas file is generated under the bin/h5/res/atlas directory under code mode, and then returning to editing mode to use the shortcut Ctrl+F12 to clean and export the resource. (AS project developers suggest using FB or FD, for example, in this article.)

**5.1 Import items with FB**

Import Item Step: Open the FB - File - Import the FlashBuilder Project (Eject Import Item Selection Box) - Select the project folder to copy the item directory - Complete. (Reference basic document for unknown)

**5.2 Preload resources and display landing pages**

The preloading of resources is intended to avoid the use of resources for an excessive time frame (button resources must preload!) and after the preloading of resources, the login page is exemplified after the resource is loaded to complete the echo. The code is as follows:

```typescript
package {
	import laya.net.Loader;
	import laya.utils.Handler;
	
	import ui.LoginUI;

	public class LayaSample {
		public function LayaSample() {
			//Initialize Engine
			Laya.init(1136, 640);
			//Preload Resources
			Laya.loader.load("res/atlas/comp.json",Handler.create(this,onLoaded),null,Loader.ATLAS);
		}		
		//Resource Loading Resume
		private function onLoaded():void
		{
			//Example landing page
			var login_ui:LoginUI = new LoginUI();
			//Add landing pages to the stage
			Laya.stage.addChild(login_ui);
		}
	}
}
```

The compilation effect is shown in figure 29.

![29](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-29-b6071500.jpg)
(Figure 29)

If there is a lot of action on the elements on the UI page in the actual project, then it is not recommended to exaggerate the UI page directly in the portal category, suggesting that an UI logical class be created to inherit the UI page and then to operate the elements in it. So change the code here to create a login page to the corresponding ui page, and to exaggerate the login page in the portal category.

New landing logic class as shown in figure 30

![30](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-30-85fe903d.jpg)
(Figure 30)

Then change the code for the entrance class to the following code:

```typescript
package {
	import laya.net.Loader;
	import laya.utils.Handler;
	
	import ui.LoginUI;

	public class LayaSample {
		public function LayaSample() {
			//Initialize Engine
			Laya.init(1136, 640);
			//Preload Resources
			Laya.loader.load("res/atlas/comp.json",Handler.create(this,onLoaded),null,Loader.ATLAS);
		}		
		//Resource Loading Resume
		private function onLoaded():void
		{
          	/////Modify here/////
			//Example landing page
			var login_view:LoginView = new LoginView();
			//Add landing pages to the stage
			Laya.stage.addChild(login_view);
		}
	}
}
```

**5.3 Add event to the landing, registration button to the corresponding page**

Create a logical category for the landing page and a logical category for the registered page before adding a click to the landing, registration button to the respective UI page, and thus operate the corresponding UI interface as shown in figures 31 and 32.

![31](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-31-9a71d91f.jpg)
(Figure 31)

![32](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-32-6588148f.jpg)
(Figure 32)

Open the LoginView class, add a click event to the registration button, click on the registration button to pop out the registration page. The code is as follows:

```typescript
package
{
	import laya.events.Event;
	import ui.LoginUI;

	public class LoginView extends LoginUI
	{
		public function LoginView()
		{
			//Adds a click event to the registration button
			this.btn_reg.on(Event.CLICK,this,onReg);
		}
		private function onReg(e:Event):void{
			//Eviction and popup of registered pages
			var reg:RegDlg = new RegDlg();
			//Popup Registration Page
			reg.popup();
		}
	}
}
```

The effect achieved by the above code is shown in figure 33 (the effect is consistent with figure 2).

![33](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-33-4d83bcea.jpg)
(Figure 33) Clicking the close button to close the registration page (because the name of the close button is named "close" on the UI page)

Adds a click event to the submitted registration button and then pops the tip panel. But the popup needs to be accompanied by a value for the tipboard contents, so switch to the NormalDig class on the tip page and add a public method to give value to the text while adding a click event to the identified button and click closes the tip page. The code is as follows:

```typescript
package
{
	import laya.events.Event;
	
	import ui.NormalDigUI;

	/**
	 * Hint Page
	 * @author Laya
	 * 
	 */
	public class NormalDig extends NormalDigUI
	{
		public function NormalDig()
		{
			//Close the panel after clicking to confirm buttons to listen to click events
			this.btn_sure.on(Event.CLICK,this,onClick);
		}
		private function onClick(e:Event):void{
			//Close Page
			this.close();
		}
		public function popupContent(msg:String):void{
			//Give value to text
			this.txtContent.text = msg;
			//Popup Page
			this.popup();
		}
	}
}
```

Open the registration page RegDlg class and send display text " registered successful! " to the tip panel. The code is as follows:

```typescript
package
{
	import laya.events.Event;
	import ui.RegDlgUI;
	/**
	 * Register Page
	 * @author Laya
	 * 
	 */
	public class RegDlg extends RegDlgUI
	{
		public function RegDlg()
		{
			//To register button to listen to click events
			this.btn_submit.on(Event.CLICK,this,onClick);
		}
		private function onClick():void
		{
			//Example reminder page (to give value to text in the reminder panel)
			var dlg:NormalDig = new NormalDig();
			dlg.popupContent("注册成功！");
		}
	}
}
```

The operation effects of the above codes are shown in figure 34 (similar to figure III)

![34](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-34-8e06ae84.jpg)
(Figure 34)

**Sign the relevant code for the page here and continue with the logical code for the page.**

Open access to LoginView class, register the click event for the landing button, click on the popup alert page and display the successful landing. The code is as follows:

```typescript
package
{
	import laya.events.Event;
	import ui.LoginUI;
	public class LoginView extends LoginUI
	{
		private var dlg:NormalDig;
		public function LoginView()
		{
			//Example tip panel (to give value to text on the tip page when clicking on the landing button)
			dlg = new NormalDig();
			//Adds a click event to the registration button
			this.btn_reg.on(Event.CLICK,this,onReg);
			//Add a click event to the landing button
			this.btn_login.on(Event.CLICK,this,onLogin);
		}
		private function onReg(e:Event):void{
			//Eviction and popup of registered pages
			var reg:RegDlg = new RegDlg();
			//Popup Registration Page
			reg.popup();
		}
		private function onLogin(e:Event):void 
		{
			//Gives value to the tip panel
			dlg.popupContent("登陆成功！");
		}
	}
}
```

The operation effects of the above codes are shown in figure 35 (consistent with the effects of figure 4)

![35](/zh/2.x/layaair-as3/2d-examples-layaairide-loginandregister-35-bf862fff.jpg)
(Figure 35)

So this log-in, registration example files are all completed, and the developers can use this as a basis to achieve a more complete landing and registration function.[http://ask.layabox.com/](http://ask.layabox.com/)
