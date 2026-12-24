---
title: "One that knows all the LayaAir text components."
description: "LayaAir 2.x tutorial on One that knows all the LayaAir text components.."
slug: "layaair-ts/ide/component-detailed/alltext"
---

> Author: Charley      Updated Date: 2020-11-06       Engine Version：LayaAir 2.9.0beta

The LayaAir engine and IDE provide a wealth of text components for various text applications. This section provides a comprehensive overview of the text components of the LayaAir engine, with the display text components, HTML text components, bitmap text components, and inputable text components in IDE.

## I. Show text components

Displays text is a basic text that can only be seen and cannot be edited. The three basic display text components, Text, FillText, Label, are provided in LayairIDE.

### 1.1. Bottom rendering mechanism for text

There are two ways that the LayaAir engine is rendering the text at the bottom.

The text is submitted in a uniform manner in the Text text class and in the Graphics class in a fillText text character drawing.

If Text text is used, the text characters in each Text object are presented together in a small set to a large collection, such as 300 words for a text object in a game, one of which is changed, and the whole 300-word text set of the text object is referred to a large collection again.

And if, in a drama game, two people are talking. One of the text objects is constantly re-drawn and assigned, which makes the display of the text object subject subject subject subject to frequent changes. At this point, the Text object is constantly submitting text at the large Atlas, which fills the large set, and needs to create a new set of images to continue to be submitted without the old one remaining if GC conditions are not met, so if you look at memory statistics this time, you can see that the memory will increase until GC conditions are met and will not be destroyed.

The text of the Graphics class is drawn using the FillText text, which is presented as a single character in a large collection, and the characters that already exist in the large pool are not submitted again. So the use of the atlas is better, and even when text changes, many garbage atlases are not created as they are in the Text text.

Is it the best way to use them?

If the text did not need to be changed, the efficiency of submitting the Atlas word for word would be less than one-time direct submission.

So we'd better look at the type of text, the type of text used, and choose the corresponding engine API.

### #1.2 Static and dynamic text

On the basis of the mechanism for rendering the text in the previous subsection, and the differences that the text uses only for display or interactive purposes, we divide into two concepts: text that is used only to show that the content of the text does not change is called static text. Text that needs to change the text is called dynamic text.

Both Text and Label are in the category of static text processing, and they are the rendering mechanism for submitting each text change to the large atlas in a uniform manner.

FillText, fillBorderText, strokeText, etc., are all the text drawing methods used in the Graphics class for single character submissions.

In LayaAirIDE, Text and Label are static text components, and FillText are dynamic text components. In the LayaAir engine, text drawing methods such as BillBorderText, StrokeText, etc., are not enclosed as components, and API is required to use the engine directly in the project code.

### 1.3 Differentiation and selection of different text components

If we've understood what is static and dynamic text, then the choice is simpler: for example, some navigation and label buttons, he has no need to change the UI, he can use static text. The scripts and tasks, etc., require dynamic text.

What choice do you have if the static text components are Text and Label?

Of these, Text is the most basic text component, which he inherits directly from Sprite, while Label inherits from UIComponent, which is the preferred route, the shorter the path, and the better the performance. So, the simpler text, when Text meets, gives priority in principle to Text, and Label, because of its properties, applies to applications that are not satisfied by Textt and so forth.

For the FillText component, we know not only its advantages, but also his shortcomings. The FillText text, because it was drawn by the engine itself, is currently only available in mainstream national languages, such as Chinese and English, and may be unusual for complex languages, such as Thai and Arabic.

### 1.4. Beware when using

Static text prefers the Text component because static text only is shown in the best way. Dynamic text prefers FillText unless the need for internationalization etc. is not met.

Static text, with a relatively high functionality for a complex need such as relative layout.

Specific attributes are used in a particularly simple way, as described in the attribute panel in IDE, which does not need to write codes to run directly to see effects, and in the web of documents and video instruction, where the use and attribute effects of each component are also described, not one by one, highlighting the fact that the Font properties in FillText are different from the other text Font properties.

In Text and Label, font only refers to system fonts, for example, where the text is`Microsoft YaHei`Or...`Arial`, select or enter the corresponding font. In FillText, the font is the set value of the font and the font size, and you can specify all the relevant text styles (size, font, italics, thick) here.

For example, when `60px simHei` is the text size set to 60 pixels, using the Simhi fonts. The following graph shows:

![Figure 2](/zh/3.0/2d/advanced-usetext-1-1.png)

Value as`60px simHei italic` Italic effects have been added. The following graphs are shown:

![3](/zh/3.0/2d/advanced-usetext-1-2.png) 

Value as`bold 60px simHei italic` The text has been added to the text with a rough effect.

![4](/zh/3.0/2d/advanced-usetext-1-3.png) 

> Tips:
>
> - Sizes and fonts must be set and fonts must be placed behind text px size.
> - Bold needs to be in front of text px.
> - The FillText component can only be added to the empty display node without skin filling before version 2.8, 2.8 starts and can be added to any UI node.

## II. Bitmap display of text components

Bitmap displays the text, which is based on the bitmap, although it shows the content of the text, which is in essence a bitmap. A bitmap text is usually used for fonts that are not common to the system or for individual fonts designed for fine art, which ensures their compatibility and beauty by way of bitmap. For games that require more stringent text effects and location, it is recommended that the bitmap text be used.

> Normal text, in different operating environments, may have a pixel-level bias. For example, there is a position deviation in both the low and the high versions of Chrome. So a high static UI text is required to display text using a bitmap.
>
> Bitmap text is suitable for header text such as X-ray, X-string, which is not required for the total number of text words.

### #1, FontClipcut Component

The FontClip component is that LayaAir cuts the complete bitmap into a separate text unit based on the principle of equal cutting, and then edits it into a single piece of text. The effect is as shown in the graph below.

![2-1-1](/zh/3.0/2d/advanced-usetext-2-1.png) 

The 0-9 above is a display of the effects of the art blueprints and 999 is the effects of the FontClip component.

On the property panel on the right side of the above chart, the number is fully matched by nine numbers of the shell value corresponding to the bitmap, since this value is not only a reference for engine cutbacks, but also a text mapping relationship. Only then, what values are entered in the attribute value, such as 999 above. And the FontClip component controls the text spacing equivalent effect of the cut.

If the bitmap text is not a number, letter or Chinese, etc., and contains a lot of content, it can also be arranged in more rows when the fine drawings are made, but each text must be arranged at a higher width equivalent. The shell value used for the mapping is added to a space at the end of each line, so that the engine knows that the bitmap text is typed in more rows. The effect is as follows:

![2-1-2](/zh/3.0/2d/advanced-usetext-2-2.png) 

We can see the sheet properties through the above graph.`Happy New Year to you!`The text on the bitmap is matched and a space is added after the sheep, so that the text characters on the value bitmap can be entered, and we show the effect of the vertical layout, which means that the cut text can also be typed.

If a careful developer finds that the bitmap is formal and the shell value is not in effect, the effect of the display is not affected. This is because the shell value is only a map, even if the text of the 12-year-old text corresponds to a raw picture, it will show the corresponding logm. But the map text and the number of bitmap numbers must be complete, otherwise the number of slices is incorrect, leading to an error in the display of the bitmap clip.

And finally, the current FontClip component is a whole text for one line, which does not support it. If you add a space to the value of Value, we can see from the figure above that a full text location is empty. In fact, not just a blank, all text that does not exist in the shell will be given a place with an empty full character.

> Future version. There's a plan to support spaces and lines.

### #2 BitmapFont Font Class

Usually FontClip can already meet the needs of a single-line text such as a level, special effects, etc. If there is a special case, you want a space, it can also be done by using the BitmapFont font type. In LayaAir 2.x IDE, the current version cannot visualize the BitmapFont bitmap font, which can be called by code, the exact way of using it, there is too much to describe, and it is not here, and you can look at the web of bitmap technical files.

![](/zh/2.x/layaair-ts/ide-component-detailed-alltext-2-1-3-da37dadc.png) 

BitmapFont not only meets the need for bitmap spaces, but can also easily be exported through a third-party free tool, Bitmap Font Generator, when using commercial or free fonts that need to be installed in the system (e.g., top fonts, mind fonts, station fonts, etc.), and then used directly in LayaAir.

> Tips：
>
> Bitmap Font Generator is available only on Windows, and is achieved as far as possible through FontClip, for which there is no windows system, which is less complex.

## III. HTML Text Component

HTML text is a text component used for a mix of graphics, called HTMLDivElement. The component is usually used for dynamic text scene needs, such as chat rooms, so the engine is also a model for single character submission atlases, similar to Graphics text drawings, but not so much, because it is drawn using system characters and supports common HTML labels.

The following are the common HTML labels currently supported by engines:

| Tag Name   | Tag Description                                                     |
| -------- | ------------------------------------------------------------ |
| `div`    | Div container labels, e.g.:`<div> Text at the outermost level can set the width of HTML text </div> via style` |
| `span`   | Row element labels, such as:`<span> No automatic line break between multiple spans unless width limits have been met` |
| `h`      | H1 to h6 are title labels, for example:`<h1>h1Max</h1>` …… `<h6>h6Min</h6>` |
| `p`      | Paragraph labels, such as:`<p> row breaks between multiple p tabs, each complete p tab being a separate paragraph </p>` |
| `br`     | Line break labels, such as:`<span' to break > /span' <br/>`                  |
| `&nbsp;` | Space labels, such as: `&nbsp;&nbsp;`                              |
| `style`  | Style labels, such as:`<div style='width:880px;height:100px;font-family:SimSun;'><span style='font-weight:bold;font-size:70px;'>HTMLText</span></div></style>` |
| `img`    | Picture labels, for example:`<img src='res/laya.png' width='50' height='50'></img>` |
| `color`  | Text color labels, such as:`<span color='#e3d26a'>Color</span>`      |

The properties specified to the style label support the following:

| Example of style label properties              | Properties description                    |
| ------------------------------ | --------------------------- |
| `italic:true｜false;`          | It's an italic or not.                  |
| `bold:true｜false;`            | Bold or not?                  |
| `letter-spacing:10px;`         | Word spacing                      |
| `font-family: Song body;`            | Fonts                        |
| `font-size:20px;`              | Font Size                    |
| `font-weight:bold;`            | Whether fonts are bold and functional with Bold  |
| `color:#ff0000;`               | Font Colour                    |
| `stroke:2px;`                  | Font Side Width                |
| `strokeColor:#ff0000;`         | Fontside Color                |
| `padding:10px 10px 20px 20px;` | Distance of the edge (top-right, bottom-left)        |
| `line-height:100px;`           | Row height (used only in div)         |
| `align:left｜right｜center`    | Horizontal alignment (used only in div) |
| `background-color:#ff0000;`    | Background color (used in div only)     |
| `border-color:#ff0000;`        | Border color (div only)     |
| `width:100px;`                 | Width (used in div only)         |
| `height:100px;`                | Height (used only in div)         |

The code below is the applicable example code.

```html
<div style='width:880px;height:600px;color:#ff0000;font-size:50px;font-family:SimSun;vertical-align:bottom;line-height:100px;border-color:#ff0000;'>
    <span color='#e3d26a' style='font-weight:bold;'>使</span>用<br/>
    <span style='color:#FFFFFF;font-size:70px;stroke:2px;italic:true;'>HTMLDivElement</span>&nbsp;&nbsp;组件
    <span color='#6ad2e3'>创建的</span><br/> 
    <img src='res/laya.png' width='50' height='50'></img><span color='#d26ae3'>HTML文本</span>
    <p style='height:350px; bold:true;letter-spacing:20px;'>P标签，不需要br也会自动换新一行</p>
</div>
```

 When we copy the code above into the innerHTML properties of the HTMLDivElement component, the effects of the operation are shown in the graph below.

![](/zh/2.x/layaair-ts/ide-component-detailed-alltext-3-1-1-2deb2673.png) 

## IV. Enterable text components

You can enter text components for a single line component TextInput and a multi-line text field component TextArea.

In fact, the difference between the names of the components is clear.

One cannot be replaced by a single line input. For example, the single line input boxes on the registered information are set to TextInput.

The other is a lined text component, TextArea, that can be replaced by a line, such as a profile, a note, etc. And a text component, TextArea, supports a vertical scrollbar on the right, and a horizontal scrollbar on the bottom.

Because the use of the text component is easier to enter, the component is easier to understand. This is not detailed here. In the process of using it, you can see the hint to try or see directly the corresponding component attribute description document.

## V. PERFORMANCE OF THE TEXT

### 1. Static display of text optimization

Static display text, described above, of the Text and Label components.

These two components, if they are simple single-line text, do not change the properties of the text (e.g. size, color, thickness, italics, alignment, etc.) except for changes in the text content. We can replace the text with ChangeText(), which will skip the last command drawn by the text and thus optimize the rendering efficiency.

Example:

```typescript
this.text.text="原text文本";
Laya.stage.addChild(this.text);
//Unoptimised writing is:this.text.text="substituting text";
this.text.changeText("替换的text文本");
```

### #2. Use corresponding text components where possible

Each of the different components has its own unique role, so it is important to fully understand the role of the components and to use the corresponding characteristics.

As already mentioned above, static displays of the best performance of the text Text component so that when the project is developed, Text can use the Text component as much as possible.

For static text that does not change content, we can turn on cacheAs when there are more parts of the text, set normal to optimize the number of nodes, set bitmap to optimize the number of DrawCall.

When text content needs to be changed, even if it is only one character, and if FillText is able to meet the need, the FillText text component is preferred to the extent possible. When FillText is unable to meet, the bitmap text component is considered for satisfaction, followed by static text components.

### #3 Avoid using text edges as much as possible

When running, the text on the edge is set to call a drawing command more often than the text on the other side. At this point, the text uses the CPU in proportion to the number of text. Therefore, try to use alternatives to fulfil the same demand. For example, when there are fewer characters, the bitmap text can be used.

### 4. DrawCall optimized by text interrupted

In 2D UI layouts, if the developers mix text with other UI nodes, then it will inevitably disrupt the combined rendering of the Atlas, increase the number of DrawCalls, and generate unnecessary performance costs. So there are two options to optimize.

One is that all text components are arranged in order of nodes when LayaAir IDE edits the layout, and do not interpolate with other UI components.

![](/zh/2.x/layaair-ts/ide-component-detailed-alltext-5-1-e3fdffa6.jpg) 

Second, there is a drawCall Optimize attribute in the part of Layair IDE, and we set a True value for the parent node of all texts. When set up, the engine automatically allows for text consolidation and extracts all text to the top level, while the developers do not have to deliberately reorder the sorting of the resources and text in order to achieve the goal of drawCall ' s automatic optimization, and the optimisation is more complete.

> It should be recalled that the DrawCall Optimize optimisation scheme does not apply to the special need to keep text semi-shielded, since it automatically raises the display level. Of course, the text is in most cases to be displayed in its entirety, and if there is a complete hiding situation, the hidden properties can be set directly. So, it is suggested that the developers open the optimisation scheme.





## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
