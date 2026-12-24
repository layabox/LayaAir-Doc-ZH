---
title: "List (GList)"
description: "Author: Gu Zhu"
slug: "ide/uieditor/fairygui/glist"
---

Author: Gu Zhu

<img src="/zh/3.3/ide/uieditor-fairygui-glist-1-1.png" alt="1-1" style="zoom:60%;" />

- `Template Node` item node template. Drag a node from Hierarchy panel. This node must be GList node's child.
- `Init Item Num` The number of initial cases. If more than 0, the specified number of cases is created automatically.
- `Is Demo` If ticked, `Init Item Num` will function only within IDE and the running period will not work. That is, only as a demonstration use within IDE.
- `Item Data` Simple data for each unit can be provided.
- `Layout` References [Layout Containers](/ide/uieditor/fairygui/layout/)
- `Clipping` Whether to open clipping. After opening, the contents beyond the size of the container will be hidden.
- `Selection` References [Selection Support](/ide/uieditor/fairygui/selection/)
- `Scroller` References [Scroll Support](/ide/uieditor/fairygui/scroller/)

<span id="一-管理列表内容"></span>

### I. Managing list content

When running, you can modify the list of children directly through APIs such as ad Child/remove Child. However, in practical applications, the contents of the list are often frequently updated. The typical use is to empty the list when receiving backstage data and then re-add all items. If an UI object is created and destroyed every time, it consumes a lot of CPU and memory. Thus, the object pool is built in GList.

Display list management using object pool:

- `addItemFromPool` Take out of the pool (if any) or add a new object to the list. If you do not use parameters, use the " project resources " settings of the list; you can also specify a URL to create the specified object.
- `getFromPool` Remove (if any) or create a new object from the pool.
- `returnToPool` Return the object to the pool.
- `removeChildToPool` Delete an item and return the object to the pool.
- `removeChildToPoolAt` Delete an item from a given location and return the object to the pool.
- `removeChildrenToPool` Delete an inside item, or delete all, and return the deleted object to the pool

Smart as you should know, addItemFromPool = getFromPool + addChild, removeChildToPool = removeChild + returnToPool.

When applied to the pool, we should be very careful that a growing pool would be a disaster for the game, but if the pool was not used, it would also have an impact on the performance of the game.

The following are examples of several wrong uses:

Example Error:

```typescript
aList.addChild(obj);
aList.removeChildrenToPool();
```

Adds an object without using a pool, but last removes the list and puts it in the pool. This code continues to run, and the object pool will grow, which may result in an overflow of memory.

Correct approach: Create objects from the pool. Change add Child to addItemFrompool.

Example of error:

```typescript
for(let i=0;i<10;i++)
    aList.addItemFromPool();

aList.removeChildren();
```

The addition of 10 an item was removed without their references being preserved or returned to the pool, resulting in a memory leak. Change alist.remove Children to alist.removeChildrenToPool ();

**Removal and destruction are two different things.**When you remove the item from the list, if it is no longer in use, it should also be destroyed; if it is needed, please keep its references.**But if you put it in the pool, don't destroy it again.**。

When a large number of cases are added, a different way of echoing can be used in addition to dd Child or addItemFrompool. First, you define a callback function for the list, for example:

```typescript
function renderListItem(index:number, obj:GButton) {
    obj.title = "" + index;
}
```

If an object pool is used, the echo function may be called again for the same object, so it is very careful to register an event in the echo function to avoid using temporary functions and create duplicate additions.

Then set this function as the renderer function for the list:

```typescript
aList.itemRenderer = renderListItem;
```

At the end, you set the total number of items in the list directly, so that the list adjusts the number of objects in the current list container and then calls the echo function to render item.

```typescript
//Create 100 objects, note that no use can be made of Num Children, which is read-only.
aList.numItems = 100;
```

If the number of new items is less than the current number, so many of them will be put back into the pool.

Use the list generated this way, if you need to update an item, you can call your own renderListItem (index, getChildAt (index)).

If you want to listen to a click on an item, you do not have to add a Click to each item, but instead directly listen to the ClickItem incident on the list:

```typescript
list.on(Laya.UIEvent.ClickItem, this, this.onClickItem);

// The first parameter of the echo function is the object currently clicked
function onClickItem(item: GButton): void {
    console.log("点击了对象：" + item.title);

    //How to get indexes of this object in the list
    let childIndex = list.getChildIndex(item);
}
```

From the code above, the event returns can easily get the object that is currently clicked on. If you want an index, you can use the get ChildIndex. Note that the type of item must be a button, that is, a GButton, to trigger the ClickItem event.

<span id="二-虚拟列表"></span>

<span id="updating-virtual-lists"></span>

<span id="virtual-list-layout"></span>


### II. Virtual list

This UI system uses a virtual mechanism to house the list, i.e., it only creates objects for the item within the scope of the display, and it creates a large-volume list by dynamically setting data.

There are several conditions for enabling the virtual list:

- Need to define the caseRenderer.
- Needs to create Scroller. The list without Scroller cannot be turned on.

Virtual functions that can be opened when the conditions are met:

```typescript
aList.setVirtual();
```

**Nintendo: Virtual functionality can only be turned on and cannot be turned off.**

The performance of the virtual list is closely related to the processing logic of the caseRenderer, and you should try to simplify the logic in this, which should not occur here. Promise, IO, high-density calculations, or Caden will occur. If an anecdotes are to be initiated in the caseRenderer, do not allow a step-by-step operation to save the ITEM case and directly modify the ITEM case in the return. The correct approach is to allow an an asynchronous operation to save the ITEM index, and once the astrometric operation is completed, to ask if the ITEM of this index has a corresponding display object, or if it is updated, or if it is not updated.

Also, there should be no new operation in the case where the GC would be generated, because during the rolling process, the frequency of the call would be very high.

In the virtual list, ITEM is reused, and when an ITEM needs to be refreshed, it's called. You don't have to worry about the timing of the call, you can't rely on it.

In the virtual list, the number of objects and item is not consistent in number and order, and the number of objects can be obtained through NumItems, while the number of objects can be obtained by the component API Num Children.

In the virtual list, attention is drawn to the difference between the index of item and the index of the object. The value obtained through the selectedIndex is the index of the item, not the index of the object. selection.add/section.remove and other APIs also require index of the item. The conversion of the item index and the index of the object can be done by two means:

```typescript
//Converts the item index to show the object index.
let childIndex = aList.itemIndexToChildIndex(1);
    
//Converts the display object index to the item index.
let itemIndex = aList.childIndexToItemIndex(1);
```

When using virtual lists, we rarely need to access external objects. If you do need to get a display of an item in the list that is indexed, for example 500, because the current item is not visible, and for virtual lists, not to the object that has no corresponding display, you need to scroll the list to the target position. For example:

```typescript
//Note here that because we have to immediately visit the object of the new scrolling position, the second parameter ai cannot be true, i.e., without animated effects.
aList.scroller.scrollTo(500, false);

//Convert to Display Object Index
let index = aList.itemIndexToChildIndex(500);

//That's your 500th target.
let obj = aList.getChildAt(index);
```

The essence of the virtual list is the separation of data and rendering, and often people ask how items of the virtual list can be deleted or modified. The answer is to change your data first and then update the list without having to get an item to handle.

There are two ways to refresh the virtual list:

- Reset the number using NumItems.
- GList.refreshVirtualList。

**Do not allow add to or delete objects from the virtual list using add Child or remove Child. If you want to empty the list, you must set the numberem=0 instead of remove Children.**

Virtual lists support variable sizes of an item that can be dynamically resized in two ways:

- Use width, height or size to change the size of anteem inside the intemRenderer.
- Item creates a connection to an internal widget and then changes the contents in the intemRenderer to trigger a change in the internal element, thereby automatically changing the height of the intem. For example, item creates a high-high-altitude connection to a variable text within the text, so that when the text changes, the intem height changes automatically.

**In addition to these two ways, the size of an item can not be changed by other means than the size of an item Render, otherwise the virtual list can be confused. But you can force the trigger to an item Renderer by calling refresh Virtual List.**

Virtual lists support different types ofitem blends. First, you define an echo function for the list, for example

```typescript
//Returns different resource URL string according to index 
function getListItemResource(index:number) {
    let msg = _messages[index];
    if (msg.fromMe)
        return "url1.lh";
    else
        return "url2.lh";
}
```

This function is then set to the list's intem provider:

```typescript
aList.itemProvider = getListItemResource;
```

For horizontal, vertical and page-by-page lists, unlike the non-virtual lists, the number of cases per row or column is fixed. The list is initialized by creating a default item to measure this amount.

If you still need a layout of the number of item sizes per row or column, and you have to use virtualization, then you can use some empty components or empty graphics for the position and set their width according to actual needs to achieve that typesetting effect.

<span id="三-循环列表"></span>

### III. Cycle list

The loop list refers to a list that is connected at the end, and the loop list must be a virtual list. The loop list is enabled by:

```typescript
    aList.setVirtualAndLoop()。
```

The loop list only supports single-line or single-column layouts and does not support mobile layouts and page segments.

Because the loop list is linked at the end, the designation of an index of an item may appear at different locations requires that the roll-in location be specified so as to avoid using the index of an item as much as possible. For example, if the loop list is required to roll one grid to the left/up or one to the right/down, the best way to do so is to call Scroller's API:scrollLeft/scrollRight/scrollUp/scrollDown。

<span id="四列表项runtime"></span>

### iv. List item Runtime

Lists can set the Runtime type of an item through the code dynamic to achieve the logical encapsulation of an object for an item.

```typescript
//Assuming that there is a custom class of coponents MyItem, note that the base class must match the prefab root node type, which is usually GButton.
class MyItem extends Laya.GButton {
    //Attention! Only sub-objects can be acquired in the conConstruct, and it is suggested that the initialization should be done here, not in the construction function.
    onConstruct() {
        //this.xx = this.getChild("xx");
        //this.xx.on(Laya.Event.CLICK, this, this.onClick);
    }

    sayHello() {
        console.log("Hello from MyItem");
    }
}

//Sets the list's item's Runtime is MyItem
aList.itemPool.defaultRuntime = MyItem;
//Sets out Runtime for the unit, and itemRenderer has direct access to MyItem's methods and production
aList.itemRenderer = (index: number, item: MyItem) => {
    item.sayHello();
};
```

This mechanism is very useful for virtual lists and allows for a more concise and efficient code for itemRenderer.

