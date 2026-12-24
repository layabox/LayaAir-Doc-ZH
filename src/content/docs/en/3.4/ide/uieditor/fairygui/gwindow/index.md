---
title: "Window (GWindow)"
description: "Author: Gu Zhu"
slug: "ide/uieditor/fairygui/gwindow"
---

Author: Gu Zhu

A window is an advanced UI component that can be popped up, closed, or hidden. In other UI systems, it may also be called a Dialog; they are essentially the same type of component.

In the editor, GWindow node cannot be created directly. GWindow needs to run build, but it is only a shell object, and we need to make window content for it in the editor. The window content is usually made in prefab. There is no specification of the type of root node. We usually place a node with the name "frame" in this prefab, as follows, and in this example, the faame is another prefab, which will make it easier to repeat.

<img src="/zh/3.3/ide/uieditor-fairygui-gwindow-1-1.png" alt="1-1" style="zoom:70%;" />

Fame node is usually the GLabel type, so it can easily change the title of the window. Also, the child named under the agreed name node activates some of the usual window functions:

- `closeButton` A button named closebutton automatically serves as a close button to the window. When you click this button, the window is automatically hidden.
- `dragArea` A sprite named dragArea will automatically be used as a detection area for the drag window, and the drag will then be taken when the user holds the drag in this area.
- `contentArea` A sprite named contentArea will be the main window area, which will be used only for how ModalWait. When calling on how ModalWait, the window will be locked, and if a conentArea is set, only the area specified by conentArea, otherwise the entire window will be locked. If you want the window to still be able to drag and close under the modalWait state, then don't let the conentArea cover the title bar area.

Note that all of the above agreements are optional and that the inclusion of the frame or the presence of the sprite with the agreed name does not affect the normal display and closure of the window.

When the prefab is finished, the window can be created and used in the following ways:

```typescript
let win = new GWindow();
win.contentPane = ((await Laya.loader.load("Examples/windows/Window1.lh")) as Laya.Prefab).create();
win.show();
```

It can also be extended to the GWindow class:

```typescript
class MyWindow extends Laya.GWindow {
    
    protected async onInit() {
        this.contentPane = ((await Laya.loader.load("Examples/windows/Window1.lh")) as Laya.Prefab).create(); 
    }
    
    protected onShown() {
        //Processs the logic of the window display, such as updating the UI.
    }
    
    protected onHide() {
        //Process logic after window closes
    }
}

let win = new MyWindow();
win.show();
```

Window has a special locking function. For example, a window can be locked when a network interface is requested so that the user cannot operate the interactive content in the window. Locking a window requires a prefab symbol or text to shield and display some hints, setting this prefab in "Project Settings->UI System-> Window Model Waiting".

```typescript
aWindow.showModalWait();

//Execute asymmetrical operations

aWindow.closeModalWait();
```

The window can also be a model. The mode window prevents the user from clicking on the contents behind any model window.

```typescript
aWindow.modal = true;

class MyWindow extends Laya.GWindow {
    constructor() {
        super();
        this.modal = true;
    }
}
```

When a model window is displayed, a gray colour is automatically covered behind the model window, which can be customised:

```typescript
Laya.UIConfig2.modalLayerColor = "#333333";
```

When the window closes by clicking on the closed button of the window, or calls the GWindow.hide method, the window is hidden rather than destroyed. This is because the idea is that the window will be opened and closed on a regular basis, and the life span is usually longer. If the window is no longer in use, a manual call is required.