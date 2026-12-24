---
title: "The first program \"Hello Layabox\" in LayaAirIDE"
description: "LayaAir 2.x tutorial on The first program \"Hello Layabox\" in LayaAirIDE."
slug: "layaair-as3/2d/beginners/basic/layaairide-helloworld"
draft: true
---

>This article uses AS3 language to display the text Hello layabox in Laya air ide environment
>
> This is the first program to complete the LayaAir engine. Make sure you finish reading before you study this article.**"Creating AS3 Project with LayaAirIDE and Detailing Directory Structure"**
>




 **Step one**Open the AS3 project of LayaAirIDE, under the SRC directory, click "New File", as shown in Figure 1.



![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-1-7d4fd740.png)<br/>
Figure (1)



**Step two**: enter the class name hellolayabox.as and press enter to generate an AS3 class file of hellelayabox.as, as shown in Figure 2.

![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-2-4c10978d.png)<br/>
Figure (2)



**Step three**HelleLayabox. as is a document class. Click to open the Flash Development project file`“Project name.as3proj”`(here is`myLaya.as3proj`) modify`<compiletargets></compiletargets>`The compilation path of the document class in the label, as shown in Figure 3, is modified to the path of the new class file HelleLayabox. as in this example. The specific operation is shown in the following figure:

![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-3-92063622.png)<br/>
Figure (3)



**Step four**: one`“Hello Layabox”`The text of is added to the stage. Click on HelleLayabox. as to add the code as follows:
![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-4-500435fb.png)<br/>
Figure (4)



**HelleLayabox.as code:**


```javascript

package 
{
    /**
     * ...
     * @author lata_Aaron (Ming)
     */
    import laya.display.Text;
    public class HelloLayabox
    {
        public function HelloLayabox()
        {
            //Create stage, default background color black
            Laya.init(600, 300);
            var txt:Text = new Text();
             
            //Set text content
            txt.text = "Hello Layabox";
             
            //Set text color to white, default color to black
            txt.color = '#ffffff';
             
            //Add text content to stage
            Laya.stage.addChild(txt);       
        }
    }
 
}

```




**Step five**After coding, compile and run the code with F5 shortcut key as shown in the following figure:

![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-5-5c413955.png)<br/>
Figure (5)



**Step six**As shown in the figure above,`“Hello Layabox”`It's already shown, but it's a bit crude. Let's make it look like this.`“Hello Layabox”`To make it better, continue to modify the code as follows:

![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-6-d9f9838a.png)<br/>
Figure (6)

**Hellelayabox.as Code:**


```javascript

package 
{
    /**
     * ...
     * @author lata_Aaron (Ming)
     */
    import laya.display.Text;
    public class HelloLayabox
    {
        public function HelloLayabox()
        {
            //Create a stage
            Laya.init(600, 300);//The stage's default background color is black.
            var txt:Text = new Text();
            txt.text = "Hello Layabox";
             
            //Set text color
            txt.color = '#FF0000';
            //Set text font size in pixels
            txt.fontSize = 66;
             
            //Set Fontside
            txt.stroke = 5;  //Five pixels on the side.
            txt.strokeColor = '#FFFFFF';
             
            //Set to Bold
            txt.bold = true;
             
            //Set the starting position for textX,Y
            txt.pos(60, 100);
             
            //Set the stage background color
            Laya.stage.bgColor = '#23238E';
             
            //Add text content to stage
            Laya.stage.addChild(txt);
        }
    }
 
}
```




The results of the operation are as follows:

![blob.png](/zh/2.x/layaair-as3/2d-beginners-basic-layaairide-helloworld-7-608240c9.png)<br/>
Fig. (7)



So far, if you can follow this introductory tutorial, complete the display above, congratulations on your successful introduction, we have completed the first HTML5 program developed in AS3 language in LayaAirIDE, which also shows that the development environment configuration of LayaAir is correct. For more information on how to use the API for LayaAir engine development, please visit the Layabox Developer Center on the official website to view the online API and online DEMO.
