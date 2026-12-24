---
title: "List example: display, add, delete"
description: "LayaAir 2.x tutorial on List example: display, add, delete."
slug: "layaair-ts/2d/examples/layaairide/list-display-add-del"
draft: true
---

List (list) is a commonly used function. This article, combined with LayaAir engine and IDE, gives a step-by-step explanation of List display, addition, deletion and other related operations for developers to learn engine and IDE for practical reference. (For basic operations such as creating projects, see other documents, skip this article)

### I. Making UI with LayaAirIDE

##### 1.1 Create a View-type UI page

![1](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-1-36ce7059.png)
(Figure 1) Create a View-type UI page called ListPage

First, in the project manager of LayaAirIDE, we create a View-type UI page with a width of 640*1136. The page is named ListPage.

##### 1.2 Importing UI Resources

Import the artistic UI page resources into the explorer. (Specific import method refers to documents imported from LayaAirIDE resources.)

![2](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-2-5fdbb3a6.png)
(Figure 2)

##### 1.3 Make List Background with Nine Palaces

**1.3.1 Drag List Background to Stage**

![3](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-3-b302f40c.png)
(Figure 3) Drag the picture background bg_list.png onto the stage

**1.3.2 In the Image attribute, nine palaces are set through the sizeGrid attribute.**

![4](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-4-e52d4042.png)
(Figure 4) Click on the right button of the sizeGrid property to open the Nine Palaces Settings Panel

**1.3.3 Set width to 640 (full screen width) in attributes**

![5](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-5-4ce28b9b.png)
(Fig. 5)





 ##### 1.4 Making List Containers

**1.4.1 Drag checkbox.png onto the stage and set the property name to check.**

![6](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-6-a31c05e5.png)
(Fig. 6)

**1.4.2 drag a label.png to the stage, set the attribute name to listnumber, and refer to figure 7 for other attributes.**

![7](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-7-3a713aeb.png)
(Figure 7) The label component for serial numbers

**1.4.3 Drag another label.png onto the stage and modify the text content to "List sample text". Attribute settings are shown in Figure 8.**

![8](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-8-fc4fff4e.png)
(Figure 8) The label component for List text

**1.4.4 Select list background map, serial number label, text label, checkbox, and create a Box container with Ctrl + B shortcut key. Then select the Box container and set the Box attribute renderType to render. Fig. 9 and 10.**

![9](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-9-53449182.png)
(Figure 9)

![10](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-10-626ade16.png)
(Figure 10)

**1.4.5 Click on the box container to create a List container again through Ctrl + B, as shown in Figure 11. Note that all List containers must be based on Box containers. Let's look at the hierarchical relationship in Figure 12 to make it clearer that lists are generated based on box loops.**



![11](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-11-1d892ba3.png)
(Fig. 11)

![12](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-12-ebb7c1a3.png)
(Fig. 12)

##### 1.5 Setting List Properties

Select the List container, set the Lis attribute VaR to _list (through which all the attributes under the component can be invoked), and then set other attributes according to actual needs. RepatX is the number of lists on the X axis, repeatY is the number of lists on the Y axis, spaceX is the distance between lists on the X axis, and spaceY is the distance between lists on the Y axis. As shown in Figure 13:

![13](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-13-5630a18e.png)
(Figure 13)

##### 1.6 Add operation button

Here, we directly use the Button Tab of the template, drag it onto the stage, then click on the sub-node, set var, label attributes, and the nine palaces. Fig. 14, Fig. 15:

![14](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-14-d5c86755.png)
(Figure 14)

![15](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-15-1193fe09.png)
(Fig. 15)

After adjusting the location details of the UI, see Figure 16. When F12 releases UI, you can enter the code phase.



![16](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-16-8028583a.png)
(Fig. 16)

### 2. Implementing List Code Logic with TypeScript Language

##### 2.1 Display the UI Page Made

2.1.1 Create a ListDemo.ts program file and set the corresponding JS as the startup class at the index.html entry.

![17](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-17-424e3617.png)
(Figure 17)

2.1.2 Edit the code and display the UI.

We first introduce the loading and UI classes, then load the atlas resources used to display the UI, and finally exemplify the UI interface and add it to the stage. The following three steps are realized by coding:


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


*Tips: the path of the atlas in the code should be adjusted flexibly according to the actual situation of the project.*

After 2.1.3 encoding is completed, it runs according to F5. As shown in Figure 18, when the effect of page display is consistent with that of IDE production, it begins to edit the logic code.



![18](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-18-7df4dbc0.png)
(Figure 18)

##### 2.2 Writing Code Logic

**2.2.1 Implementing List Sequence Logic**

In order to add the data of List serial number, we need to use list data source assignment array in the "laya.ui.List" API, renderHandler of cell rendering processor, and getChildByName, a method of obtaining child node object by child node name under the "laya.display.Node" API. Let's first look at the API description: Figure 19, Figure 20, and Figure 21.

![19](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-19-c573cd19.png)
(Figure 19)



![20](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-20-1928e813.png)
(Figure 20)

![21](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-21-688ae651.png)
(Figure 21)


 **List serial number add code as follows:**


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


The result of code running is shown in Figure 22, which successfully implements the introduction of serial data. Specific implementation logic and code description directly view code and comments.

![22](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-22-6b21ed7a.png)
(Figure 22)

2.2.2 Implementing List Sequential Scrolling
After running the above example, only 16 of the 30 simulated data can be seen. So we need to add a scrolling effect. VScrollBarSkin in the API of laya.ui.List can meet our needs. The API is illustrated in Figure 23:

![23](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-23-903f797e.png)
(Figure 23)
It only needs one line of code to add this function, so it won't stick all the code. Put the following code before the assignment list data source.


```typescript

//Add the list scrollbar function
this.listView._list.vScrollBarSkin='';
```


Re operation effect is shown in Figure 24:

![24](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-24-cc16d4e1.png)
(Figure 24)

2.2.3 add list function

To increase List, we need to use the event listening on () method in LayaAir engine laya. display. Sprite to listen for mouse click event CLICK, and add Item () to add cell data source in laya. ui. List API.



![25](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-25-92400128.png)
(Fig. 25)

![26](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-26-def070b7.png)
(Figure 26)



 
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


See the code and comments directly for details:


The code runs as shown in Figure 27:

![27](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-27-f76f3acc.png)
(Figure 27) Implementing List Enhancement

2.2.3 Implementing List Added Function Delete Function

To realize List deletion function, it is necessary to implement checkbox function of multiple check boxes, mouse listening of deletion buttons, and data re-rendering after deletion operation. See the code and comments directly for details:



 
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


The operation effect is shown in Figure 28.

![28](/zh/2.x/layaair-ts/2d-examples-layaairide-list-display-add-del-28-53fc77ea.png)
(Figure 28) Effect of deleting 2, 3 and 4 items


At this point, we have completed the UI production of the list, as well as the code logic for display, addition and deletion. If you have any questions, please go to the community and ask. layabox. com.
