---
title: "Associated system"
description: "Author: Gu Zhu"
slug: "ide/uieditor/fairygui/relation"
---

Author: Gu Zhu

The associated system is used to achieve a relative layout between UI node. Similar functions provided by other UI frames generally define only the relationship between node and the father node. The connected system can define any two node relationships and interact more intensively.

<span id="一编辑器操作"></span>

### I. EDITOR OPERATION

Sets the profile position of the association as shown in Figure 1-1 below:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-1.png" alt="1-1" style="zoom:100%;" />

(Figures 1-1)

Select the target node in the first input box, click on the second input box to show the following interface. Select or remove the connection to the target node in this interface, as shown in Figure 1-2 below:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-2.png" alt="1-1" style="zoom:100%;" />

(Figures 1-2)

The types of related relationship are: (For ease of reference, assume that it is A and the target element is T)
- `Left->Left` Assuming that the original left side distance of T and A is X, keep the left side distance of T and A as X when the left side of T changes its position. Note: Linking the container to the container component left-> left is meaningless because the element is in the container and the container component changes its position are the movement of the entire container and does not affect the coordinates of all parts within the container.

- `Left->Center` Assuming that the original T-centre and A-leaft side are X, when the T-centre moves, keep the T-centre and A-Left side X. There are two scenarios in which the T-centre moves, the T-step shift occurs, and the T-widening increases.

  For example, the text below is automatically increased and the icon establishes a left-> link to the text, so when text changes, the icon remains at the heart of the text, as shown in figures 1-3 below:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-3.png" alt="1-1" style="zoom:100%;" />

(Figures 1-3)

Note: The connection only works if the location or size of the target changes. For example, the left-> text setting the icon association text does not mean that the icon is in the centre. This is an error that beginners are more likely to make. Again, it only maintains the center point of T and the left side of A. Look at the following example:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-4.png" alt="1-1" style="zoom:100%;" />

(Figures 1-4)

It is still a left-> link, and this time we move the icon a little bit to the left, and it can be seen that, after a change in the length of the text, the position of the icon remains the same as that of the middle line of the text.
- `Left->Right` Assuming that the original T right side and A left side distance are X, the right side of T and the left side of A are X. There are two scenarios where T right side of T occurs, one where T is shifting and the other where T is increasing in width. At first glance, there seems to be no difference from the left side, but in a complex application scenario, there is room for left-right:

There is a middle-right connection, which is explained below, but not yet. It can be seen that the middle-line position of the text has not changed when the text is changed, so the question mark icon has remained unchanged; but the right side of the text has changed, so the sigh sign icon has moved and remains a distance from the text right side.

- `Center->Center` Assuming that the original centre of T and A are located at X, when the centre of T is moved, the centre of T is maintained at X. There are two scenarios where the centre of T is moved, the centre is moved at T and the width of T is increased.

For example, as shown in figures 1-5:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-5.png" alt="1-1" style="zoom:100%;" />

(Figures 1-5)

The text establishes a center link to the left and right of the container component. As can be seen, the text remains in the center when the conponent becomes wide. Here again, the center and center are not equal, and the text can be placed in any position. The link is just to ensure that the middle line is always constant.
- `Right->Left` Assuming that the original T left side and A's right side distance are X, maintaining T's left side and A's right side distance is X when T's left side moves. Another feature of the right line is that if A's width changes, A will also move automatically to keep X unchanged. For example, as shown in figures 1-6:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-6.png" alt="1-1" style="zoom:100%;" />

(Figures 1-6)

The text here has a right->left connection to the question mark icon. When the text 's contents change, the width changes. Normally, the text should extend to the right side, but to keep the text 's right side from the left side, the text automatically extends to the left: the Chinese text in this example has the same effect as the packaging 's component 'to the right-> left.
- `Right->Center` Assuming that the original centre of T and the right side distance of A is X, the centre of T and the right side distance of A is X when the centre of T is moved.
- `Right->Right` Assuming that the original T's right side and A's right side are X, keep T's right side and A's right side X when T's right side moves.
- `LeftExt->Left` Assuming that the distance of T's left side and A's left side are X, when T's left side moves, A's left side moves, but keeps A's right side unchanged, which means A produces a extension (wided variation).
  The green squares have a link to the white square left extension->left.

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-1.webp" alt="1-1" style="zoom:100%;" />

(Animation 1-1)

When the white square moves to the left, the green square's left side follows the white square, but the green square's right side stays still, and the effect is that the green squares are stretched.
- `LeftExt->Right` Assuming that T's right side and A's left side are at X, A's left side will move when T's right side moves, but keep A's right side unchanged, which means A produces an extension (wided change).

- `RightExt->Left` Assuming that T's left side and A's right side are at X, A's right side will move when T's left side moves, but keep A's left side unchanged, that is, A produces an extension (wided variation).

- `RightExt->Right` Assuming that T's right side and A's' right side are at X, A's right side will move when T's right side moves, but keep A's left side unchanged, which means A produces a extension (wided variation). Right extension- > right extension is also used to automatically extend containers.

  Example: This container component sets a right extension->right association to the text (the way to set a connection to the container component is by clicking on the blanks in the editor's area, i.e., do not select any widgets, right side will have a connection setting for the container component), which means that when the text is extended the container component's width will increase.
  The width of the packaging is determined by the width of the text when the container component creates a connection to the right extension of the text. So when this component is dragged to use elsewhere, its width cannot be changed manually, and the pull-down is small or directly input width is not working.

- `Width` Assuming that the difference between T's width and A's width is X, the same variation occurs in A's width when T's width changes.

- By way of illustration, the following figures 1-, 7:
The background picture is associated with the container component.

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-7.png" alt="1-1" style="zoom:100%;" />

(Figures 1-7)

Use the completed component: when the component is widened, the icon widens accordingly. Without the relation, the result is as shown in Figure 1-8:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-8.png" alt="1-1" style="zoom:100%;" />

(Figures 1-8)

The associated system does not maintain a wide ratio. If you need a picture to keep a ratio when it fits, use the loader. The filling function of the loader meets the demand.
- `Top->Top` `Top->Middle` `Top->Bottom` `Middle->Middle` `Bottom->Top` `Bottom->Middle` `Bottom->Bottom` `TopExt->Top` `TopExt->Bottom` `BottomExt->Top` `BottomExt->Bottom` `Height` These linkages are designed and characterized in the same way as the above-mentioned ones, but are transformed from horizontal to vertical, and are not repeated here.

As can be seen from the discussion above, the connection is always keeping the set distance, the distance is absolute, the distance of pixels. Sometimes what we need is a proportional distance. The connection system provides such a function that, in setting the connection, a proportional distance can be used. All you need to do is just check the "%" next to the connection.
Examples of the functional aspects of the percentage relationship are shown in figure 1-9 below:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-9.png" alt="1-1" style="zoom:100%;" />

(Figures 1-9)

The smiley icon has a **Left → Center** relation to its container, with Use Percent enabled. The container is 200 pixels wide and the icon’s x-coordinate is 50 pixels. The icon is one-quarter of the way across the container and one-quarter of the container width from its center.
Now drag the designed component out of use and stretch the width of the component to 400 pixels. As can be seen, the smileface icon has been moved according to the left-> association rules, and it is now located in 100 pixels, still maintaining a width of 1/4 from the container 's centre. As figure 1-10 shows:

<img src="/zh/3.3/ide/uieditor-fairygui-relation-1-10.png" alt="1-1" style="zoom:100%;" />

(Figures 1-10)


1.3.2 Common APIs

Linkage also supports dynamic additions and deletions.
```typescript
aWidget.addRelation(bWidget, Laya.RelationType.Size);

aWidget.removeRelation(bWidget, Laya.RelationType.Size);
```