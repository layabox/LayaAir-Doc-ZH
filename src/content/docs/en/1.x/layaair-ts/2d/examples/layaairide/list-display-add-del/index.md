---
title: "List example: display, add, delete"
description: "LayaAir 1.x documentation for List example: display, add, delete."
slug: "layaair-ts/2d/examples/layaairide/list-display-add-del"
---

List is a fairly common function. This article combines LayaAir engine and IDE for List display, add, delete and other related operations for step-by-step explanation, for developers learning engine and IDE practical reference. To create basic operations such as projects, check out other documents, skip this article

### A. make UI with LayaAirIDE

##### 1.1 Create a View page of type UI

        ![1](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-1-36ce7059.png)
        （Picture 1）Create a View type UI page called ListPage

        First of all, we create a View type UI page in the LayaAirIDE project manager, which is 640*1136 wide. The page is named ListPage.

##### 1.2 Import UI resources

      Import the UI page resources of art production into the resource manager. (specific import methods refer to documents imported from LayaAirIDE resources)

        ![2](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-2-5fdbb3a6.png)
        （Picture 2）

##### 1.3 Making List background with nine squares

**1.3.1 Drag List background to the stage**

      ![3](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-3-b302f40c.png)
      （Picture 3）Drag the picture  bg_list.png to the stage

	 **1.3.2  Image Passing through attributes into sizeGrid settings.**

      ![4](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-4-e52d4042.png)
      （Picture 4）Click on the right button of the sizeGrid property to open the settings panel

	    **1.3.3 Set width to 640 (full screen width) in the property**

      ![5](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-5-4ce28b9b.png)
      （Picture 5）


 ##### 1.4 Making List containers

**1.4.1 Drag the checkbox.png to the stage and set the attribute name to check.**

    ![6](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-6-a31c05e5.png)
        （Picture 6）

**1.4.2 Drag a label.png to the stage, set the attribute name to listNumber, and other attributes refer to figure 7. **

      ![7](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-7-3a713aeb.png)
      （Picture 7）label component for the serial number.

	**1.4.3 Then drag a label.png to the stage and change the text to “List Sample text”, Property settings are shown in Figure 8:**

      ![8](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-8-fc4fff4e.png)
   (Picture 8) Label component for List text

	**1.4.4 Select the list background, serial number label, text label, checkbox, use Ctrl + B shortcut keys to create a Box container. Then select the Box container, set the Box property renderType to render. Figure 9, Figure 10. **

      ![9](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-9-53449182.png)
     （Picture 9）

     ![10](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-10-626ade16.png)
      （Picture 10）

	**1.4.5 Click the box container Ctrl + B again to create a List container, as shown in Figure 11. Note that all the List containers must be based on the Box container, so let's take a closer look at the hierarchy in Figure 12, which is based on the box loop.**

      ![11](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-11-1d892ba3.png)
      （Picture 11）

      ![12](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-12-ebb7c1a3.png)
      （Picture 12）

##### 1.5 Set the List property

	Select the List container, set the Lis property var to _list (this variable can be called under all the properties under the component), and then set the other properties as needed, repeatX is the number of X-axis list, repeatY is the number of Y-axis list, spaceX Is the X-axis list spacing, and spaceY is the Y-axis list spacing. As shown in Figure 13:

        ![13](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-13-5630a18e.png)
      （Picture 13）

##### 1.6 Add operation button

        Here, we use the template ButtonTab directly, drag and drop to the stage, and then click into the child node, set the VaR, label attributes, and nine squares, etc.. As shown in Figure 14, figure 15:

        ![14](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-14-d5c86755.png)
      （Picture 14）

        ![15](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-15-1193fe09.png)
      （Picture 15）

      Adjust the details of the UI position, as shown in figure 16. When F12 releases UI, you can enter the code phase

       ![16](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-16-8028583a.png)
      （Picture 16）

### 2. Using ActionScript language to realize List code logic

##### 2.1 Display the UI page.

      2.1.1 Create a ListDemo.as program file and set it as the startup class.

      ![17](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-17-424e3617.png)
     （Picture 17）

      2.1.2  Edit code, display UI

We first introduce the loading and the UI class, and then load the atlas resources used to display the UI. Finally, the example UI interface is added to the stage. The following three links are implemented through coding ：

```typescript
module demo{        
        import WebGL = Laya.WebGL;
        import Loader = laya.net.Loader;
        import Handler = laya.utils.Handler;  
 
        //Introduce the created List UI page class, here in conjunction with your own project, to see if the name is correct.
        import listPageUI = ui.test.ListPageUI;
                 
        export class list
        {                  
              private  listP:listPageUI;
              constructor()
           {
                //Initialize stage wideness
                Laya.init(640, 1136,WebGL);
                Laya.stage.bgColor = "#ffffff";
 
                //Perform regression after preloading resource files
                Laya.loader.load(["./res/atlas/ListPage.atlas","res/atlas/template/ButtonTab.atlas"], Handler.create(this, this.onLoaded));
              }
                 
              private  onLoaded():void 
            {
                    //Example UI interface
                    this.listP = new listPageUI();
                    //Add UI interface to stage
                    Laya.stage.addChild(this.listP);
       
              }
        }
}
new demo.list();
```

*      Tips：The path of the atlas in the code should be flexibly adjusted according to the actual situation of the project*

        2.1.3 After the encoding is completed, run according to F5, as shown in Figure 18, the page display and the effect of IDE production is consistent, began to edit the logic code.

        ![18](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-18-7df4dbc0.png)
        （Picture 18）

##### 2.2 Write code logic

**2.2.1 Implementation of List number logic**

      In order to realize the data adding of List serial number, we need to use the “laya.ui.List” API in the list data source assignment array, the cell rendering processor renderHandler, and “laya.display.Node” API through the sub node name to obtain the sub node object method getChildByName. Let's look at the API instructions as follows: figure 19, Figure 20, figure 21.

        ![19](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-19-c573cd19.png)
      （Picture 19）

      ![20](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-20-1928e813.png)
      （Picture 20）

      ![21](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-21-688ae651.png)
        （Picture 21）

 **List serial number to add the code below: **

```typescript
module demo{        
        import WebGL = Laya.WebGL;
        import Loader = laya.net.Loader;
        import Handler = laya.utils.Handler;  
        import Box = laya.ui.Box;
        import Label = laya.ui.Label;
 
        //Introduce the created List UI page class, here in conjunction with your own project, to see if the name is correct.
        import listPageUI = ui.test.ListPageUI;
                 
        export class list{                  
                private listP:listPageUI;
                private arr:Array;
                constructor()
                {
                        //Initialize stage wideness
                        Laya.init(640, 1136,WebGL);
                        Laya.stage.bgColor = "#ffffff";

                        //Perform regression after preloading resource files
                       Laya.loader.load(["./res/atlas/ListPage.atlas","res/atlas/template/ButtonTab.atlas"], Handler.create(this, this.onLoaded));
                  
                }
                 
                //Resume when resources are loaded
                private  onLoaded():void 
                {
                        //Example UI interface
                        this.listP = new listPageUI();
                        //Add UI interface to stage
                        Laya.stage.addChild(this.listP);
 
                        //Get List Analog and render
                        this.getListData();                
                }
 
                //List Data Simulation, Rendering
                private  getListData():void
                {
                  //Add List Data
                  this.arr = [];
                  for (var i:number = 1; i <= 30; i++) {
                      this.arr.push({listNumber:{text:i}});
                  }
 
                  //Gives this.arr data value to a list data source.
                  this.listP._list.array = this.arr;
                  //List rendering: Cell rendering processor (default returns parameter cell: Box, index:int).
                  this.listP._list.renderHandler=new Handler(this,this.onRender);
                }
 
                /**
                 *Render List
                 * @param cell
                 * @param index
                 * 
                 */                
                private  onRender(cell:Box,index:number):void
                {
                    //Disable the function if the index is no longer indexable range
                    if(index > this.arr.length)return;
                    //Get data for the current rendering entry
                    var data:any=this.arr[index];
                    //Get the subnominal object according to the name of the subnominal.
                    var listNumber:Label=cell.getChildByName("listNumber");
                    //Label rendering list text (sequence number)
                    listNumber.text=data.listNumber.text;
                }
        }
}
new demo.list();
```

        The code running results are shown in Figure 22, and the serial data is successfully brought in. Specific implementation of logic and code instructions to view code and annotations directly.

        ![22](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-22-6b21ed7a.png)
      （Picture 22）

2.2.2 List order scroll
      30 simulated data in the above example run, you can only see 16. So we need to add a scroll effect. The vScrollBarSkin in the laya.ui.List API fits our needs. The API description is shown in Figure 23:

        ![23](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-23-903f797e.png)
        （Picture 23）
This function adds only one line of code, and it doesn't stick to all the code, and puts the following code before assigning the list data source.

```typescript
//Add the list scrollbar function
this.listView._list.vScrollBarSkin='';
```

       Again run the effect shown in Figure 24:

        ![24](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-24-cc16d4e1.png)
        （Picture 24）

2.2.3 List to increase functionality

       To achieve List increase, you need to use LayaAir engine in the laya.display.Sprite event listener on () method in the LayaAir engine laya.display.Sprite to listen to the click event CLICK, and the method of adding cell data sources in laya.ui.List API addItem ();

    ![25](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-25-92400128.png)
       （Picture 25）

       ![26](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-26-def070b7.png)
       （Picture 26）

 ```typescript
module demo{        
        import WebGL = Laya.WebGL;
        import Loader = laya.net.Loader;
        import Handler = laya.utils.Handler;  
        import Box = laya.ui.Box;
        import Label = laya.ui.Label;
        import Event = laya.events.Event;
 
        //Introduce the created List UI page class, here in conjunction with your own project, to see if the name is correct.
        import listPageUI = ui.test.ListPageUI;
                 
        export class list{                  
                private listP:listPageUI;
                private arr:Array;
                constructor()
                {
                        //Initialize stage wideness
                        Laya.init(640, 1136,WebGL);
                        Laya.stage.bgColor = "#ffffff";
 
                        
                        //Perform regression after preloading resource files
                        Laya.loader.load(["res/atlas/ListPage.atlas","res/atlas/template/ButtonTab.atlas"], Handler.create(this, this.onLoaded));
                }
                 
                //Resume when resources are loaded
                private  onLoaded():void 
                {
                        //Example UI interface
                        this.listP = new listPageUI();
                        //Add UI interface to stage
                        Laya.stage.addChild(this.listP);
 
                        //Get List Analog and render
                        this.getListData();                
                        //Listening to Additional Button Clicking Event
                        this.listP.add.on(Event.CLICK,this,this.onAddClick);
                }
 
                //Simulate List Data
                private  getListData():void
                {
                        //Add List Data
                        this.arr = [];
                        for (var i:number = 1; i <= 30; i++) {
                                        this.arr.push({listNumber:{text:i}});
                        }
                         
                        //Add the list scrollbar function
                        this.listP._list.vScrollBarSkin='';
                        //Gives this.arr data value to a list data source.
                        this.listP._list.array = this.arr;
                        //List rendering: Cell rendering processor (default returns parameter cell: Box, index:int).
                        this.listP._list.renderHandler=new Handler(this,this.onRender);
                }
 
                /**
                 *Render List
                 * @param cell
                 * @param index
                 * 
                 */                
                private  onRender(cell:Box,index:number):void
                {
                        //Disable the function if the index is no longer indexable range
                        if(index > this.arr.length)return;
                        //Get data for the current rendering entry
                        var data:any=this.arr[index];
                        //Get the subnominal object according to the name of the subnominal.
                        var listNumber:Label=cell.getChildByName("listNumber");
                        //Label rendering list text (sequence number)
                        listNumber.text=data.listNumber.text;
                }
 
                //Add a new list entry
                private  onAddClick():void
                {                
                        //Add Cell Data Source
                        this.listP._list.addItem({listNumber: {text:this.arr.length+1}});
                }
        }
}
new demo.list();
 ```

       See the code and notes directly:


       The code runs as shown in figure 27:

       ![27](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-27-f76f3acc.png)
       (Figure 27) increase the list effect

2.2.3 Make List able to delete features

       List delete functions need to achieve checkbox function, delete the mouse button interception, delete the data after the re rendering. See the code and notes directly:

 ```typescript
module demo{        
    import WebGL = Laya.WebGL;
    import Loader = laya.net.Loader;
    import Handler = laya.utils.Handler;  
    import Box = laya.ui.Box;
    import Label = laya.ui.Label;
    import Event = laya.events.Event;
    import CheckBox = laya.ui.CheckBox;
    //Introduce the created List UI page class, here in conjunction with your own project, to see if the name is correct.
    import listPageUI = ui.test.ListPageUI;
         
    export class list{                  
        private listP:listPageUI;
        private arr:Array;
        constructor()
        {
            //Initialize stage wideness
            Laya.init(640, 1136,WebGL);
            Laya.stage.bgColor = "#ffffff";
 
 
            //Perform regression after preloading resource files
            Laya.loader.load(["res/atlas/ListPage.atlas","res/atlas/template/ButtonTab.atlas"], Handler.create(this, this.onLoaded));
        }
         
        //Resume when resources are loaded
        private  onLoaded():void 
        {
            //Example UI interface
            this.listP = new listPageUI();
            //Add UI interface to stage
            Laya.stage.addChild(this.listP);
 
            //Get List Analog and render
            this.getListData();    
            //Listening to Additional Button Clicking Event
            this.listP.add.on(Event.CLICK,this,this.onAddClick);
            //Listen to Delete button click on event
            this.listP.del.on(Event.CLICK,this,this.onRemoveClick);
        }
 
        //Simulate List Data
        private  getListData():void
        {
            //Add List Data
            this.arr = [];
            for (var i:number = 1; i <= 30; i++) {
                    this.arr.push({listNumber:{text:i,isCheck:false}});
            }
             
            //Add the list scrollbar function
            this.listP._list.vScrollBarSkin='';
            //Gives this.arr data value to a list data source.
            this.listP._list.array = this.arr;
            //RederHandler: Cell Rendering Processor (default returns parameter cell: Box, index:int).
            this.listP._list.renderHandler=new Handler(this,this.onRender);
            //MouseHandler: list cell event handler
             this.listP._list.mouseHandler = new Handler(this,this.onMouse);
        }
 
        /**
         *Render List
         * @param cell
         * @param index
         * 
         */                
        private  onRender(cell:Box,index:number):void
        {
            //Disable the function if the index is no longer indexable range
            if(index > this.arr.length)return;
            //Get data for the current rendering entry
            var data:any=this.arr[index];
            //Get the subnominal object according to the name of the subnominal.
            var listNumber:Label=cell.getChildByName("listNumber");
            //Label rendering list text (sequence number)
            listNumber.text=data.listNumber.text;
 
            //Get a check component for the current rendering entry
            var check:CheckBox=cell.getChildByName("check");
            //Determines whether the current check assembly is a ticking state based on the value of the issCheck (other redundant selections can be avoided)
            if(data.isCheck)
            {
                    check.selected=true;
            }
            else
            {
                    check.selected=false;
            }
        }
 
        //Add a new list entry
        private  onAddClick():void
        {      
            //Add Cell Data Source
            this.listP._list.addItem({listNumber: {text:this.arr.length+1},isCheck:false});
        }
 
        /**
         *Mouse Event Add
         * @param e
         * @param index
         * 
         */                
        private  onMouse(e:Event,index:number):void
        {
            //Mouse click event trigger
            if(e.type == Event.CLICK)
            {
                //Deciding the type of click-in event if the touchbox component is executed at the point
                if((e.target) instanceof CheckBox)
                {
                    //Record data information on components contained in the current entry (avoids errors in the structure of data after subsequent deletion of entries)
                    var tempObj:any = this.arr[index];
                     
                    //Set data information for entries based on the check state
                    if(((e.target) as CheckBox).selected)
                    {
                        this.listP._list.setItem(index,{listNumber:{text:tempObj.listNumber.text} ,isCheck:true});
                    }
                    else
                    {
                        this.listP._list.setItem(index,{listNumber:{text:tempObj.listNumber.text},isCheck:false});
                    }
                }
            }
        }
 
 
        //Remove the selected entry
        private  onRemoveClick():void
        {
            //Create a new array to store data after removing entries
            var temp:any = [];
            for(var i:number=0;i<this.arr.length;i++)
            {
                //Storage of non-selected entry data
                if(!this.arr[i].isCheck)
                {
                    temp.push(this.arr[i]);
                }
            }
            // this.arr = null;
            this.arr = temp;
            //Give new arrays to List
            this.listP._list.array = this.arr;
        }
 
 
    }
}
new demo.list();
 ```

       The running effect is shown in figure 28:

       ![28](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-28-53fc77ea.png)
       （Picture 28）After removing the effect of 2,3,4


        So far, we have completed the list of UI production, as well as display, add, delete code logic. If you have any questions, please go to the community：ask.layabox.com。
