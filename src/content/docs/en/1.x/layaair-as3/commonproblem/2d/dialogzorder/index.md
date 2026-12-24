---
title: "Set the page depth level order above dialog"
description: "LayaAir 1.x documentation for Set the page depth level order above dialog."
slug: "layaair-as3/commonproblem/2d/dialogzorder"
draft: true
---

In the development of the project, the pop-up dialog, the drag of the dialog box, the mode window and other functions, are used in the development of the project; that is, the Dialog component.

Developers may have a common problem in the process of using Dialog page pops up, if you want to click a button on the page display other pages, this time will find that the page to display is not displayed, Why is this?

Because the default level, dialog box manager DialogManager class is 1000, so if you want the display object to be displayed on Dialog, you need ** setting the level zOrder>1000 ** of the display object. Otherwise the final page to be displayed will be covered by the Dialog. The key code and the effects are shown below : 

```typescript
//Example Dialog Pages
var dia:TestDialogUI = new TestDialogUI();
//Show dialogue box (in mode window)
dia.popup();
//Show dialogue box (in a non-modern window)
//dia.show();
//Click a button on the dialogue box to pop up another UI page
dia.btn.on(Event.CLICK,this,onClick);
private function onClick():void
{
    // TODO Auto Generated method stub
    //Example UI interface
    var testView:TestView = new TestView();
    Laya.stage.addChild(testView);
  	//Set the level of the page > 1000
    testView.zOrder = 1001;

}
```

![1](/zh/1.x/layaair-as3/commonproblem-2d-dialogzorder-1-f76e0034.png)
