---
title: "The Making and Use of Bitmap Font"
description: "LayaAir 2.x tutorial on The Making and Use of Bitmap Font."
slug: "layaair-ts/2d/beginners/text/bitmapfont"
---

> author : charley  update: 2020-11-13

When we normally use text, we usually use system fonts. Bitmap fonts are understood to be a graphic font.

So, the nature of the bitmap fonts is a bitmap, showing them in the form of a bitmap, which not only makes them more beautiful, but also solves some of the problems that the fonts cannot use at different platforms because they are not installed by the user, and there are also fonts that show differences in different browsers or platforms, namely, the chrome browsers, which may also show deviations in the pixel level of the lower version and the higher version, which are all problems of font compatibility. These problems can be solved by bitmap fonts when the complexity of the text is not high.

> A scene such as chat rooms that cannot fix text content cannot be applied.

The LayaAir engine supports the use of bitmap fonts. This section will guide the developers in how to make bitmap fonts using the third-party tool Bitmap Font Generator and using them in the LayaAir engine.



[TOC]

## i. Download and install font production tools

Downloads the free bitmap font production tool under Windows.
 Download address:[http://www.angelcode.com/products/bmfont/](http://www.angelcode.com/products/bmfont/install_bmfont_1.13.exe)

>  Bitmap Font Generator currently supports only the Windows system



## II. Use fonts from the font library to make bitmap fonts

The bitmap fonts are made in two ways: in fonts in the font library, in bitmap fonts, and in bitmap fonts in finely designed bitmap characters. Let's first introduce the fonts in the font library to the bitmap fonts.

### Step one: prepare font text for use

Creates a bitmap font because it is too big and meaningless to export every font as a bitmap font. So you have to prepare as much as you want.

Put one of the texts we might use in the game.`.txt`It's in the text.

For example, the following figure shows:

![1](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-1-eb8fe08d.png) 

### Step 2: Change to Unicode (**UTF-16 LE**)

The text of txt must be stored in Unicode encoding format, and if we cannot confirm that the code is correct, select the type of code when saving it. The figure below shows.

![2](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-2-6cefb079.png) 

And here's a reminder that some of the operating systems are uncodified, because the old system Unicodes are out of order after the Windows system was upgraded. Let's go.**UTF-16 LE**And it's okay.

### Step 3: Font settings

In this step, we want to set the export configuration for fonts, which fonts to use when exporting the bitmap, the size of the fonts, the encoding of the source text characters, etc., and to configure them in this step.

We turn on the open software, we choose `Opotion` -> `Font Settings`, as shown in the figure below.

![3](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-3-dc853b99.png) 

The settings that are open are illustrated in the following graphs:

![4](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-4-11111617.png) 

**`Font Settings`Key parameters of the panel are described:**

| Parameter Name | Annotations                                                         |
| -------- | ------------------------------------------------------------ |
| Font     | The drop-down option contains the currently installed fonts on the Windows system, and here chooses to use the bitmap fonts to export |
| Charset  | It must be Unicode. It must not change.                              |
| Size     | Sets the font size that you want to use for the exported bitmap font. |
| Height   | Sets the stretch height of the font, keeping the default 100%.                   |

Sets these above, direct points OK, saves the exit interface.



### Step four: import source character files

In this step, we store txt files that were previously encoded by Unicode and import them into the tool used to create graphic fonts.

The operating steps of the menu bar are:`Edit` -> `Select chars from file`, as shown in the figure below, a text or character to be converted text file has been entered before the selection.

![5](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-5-547b397f.png) 

Check if the txt file is unicoded if the hint fails**UTF-16 LE**) files, and whether the font is used to contain the contents of the selected txt text file.

### Step 5: Set Export Options

 This is the last key step, where some bitmap text is configured for export style effects, and the export format.

We went through the menu bar first. `Options`->`Export Options` , open the Export Options settings export options as shown in the following graph:

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-6-1-b7deedfe.png) 

The effect after opening is shown in the following graphs:

![6](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-6-131bc135.png) 

In this interface, we are still here to present important parameters.

| Parameter Name        | Annotations                                                         |
| --------------- | ------------------------------------------------------------ |
| Bit depth       | There must be 32 places, otherwise there is no layer of transparency.                                 |
| Presets         | the initial color of the font. If white words are used, you can set to`White text with alpha`, i.e. white word transparency bottom. |
| Width           | Exported Bitmap Width                                               |
| Height          | Exported Bitmap Height                                               |
| Font descriptor | Font description file, must select xml                                 |
| Textures        | Texture image format, you have to select png                                 |

### Step 6: Export bitmaps

When these configuration steps are completed, the bitmap fonts can be exported.

Select Menu Bar `Options`-> `Save bitmap font as…`and as shown in the figure below:

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-6-3-4bf310d9.png) 

In a saved window, select the directory where you want to save the bitmap font file, pick up the filename, click on the saved file to guide birth into a font description file (.fnt formatting) and a font texture file (.png format).

## III. Use the bitmap to make bitmap fonts

### Step one: prepare single bitmap

To make bitmap fonts through the bitmap, all text text or characters to be used are prepared in single-map form.

The results of the single chart are as follows:

![11](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-11-e75fced4.png) 

### Step 2: Create bitmap font

In this step, we will import the bitmap into the tool and provide the ID information for the appropriate text.

Open Bitmap Font Generator tool, click in turn`Edit` -> `Open Image Manager`, open the interface of the character ID to the positioning map, as shown in the figure below:

![12](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-12-e0819924.png) 

Click on the Import image option in the Image menu in the popup Image Manager panel, which will need to be imported into the single bitmap.

![13](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-13-aa778f3d.png) 

The selection of one of the bitmap maps will be followed by a panel that binds the bitmap information, the most central of which is the Id value, as shown in the figure below:

![15](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-15-21fb5cb1.png) 

This Id value, as can be seen in the panel, is easier to find if the numbers are.

But there's more in Chinese. It's harder to find it.

At this point, you can write text or characters corresponding to the bitmap into the text of the txt in the last section and then click on the menu separately.`Edit` -> `Select chars from file`. Imports the text of txt to the tool. At this point, we note the text of the right green selection that corresponds to the character of the txt file, as shown in the figure below:

![16](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-16-8b01b6ea.png) 

As indicated in the above arrow, when we select the 005100 line, we can quickly draw it.`Rabbit`This text. Then we put the mouse on the rabbit character, and the lower right corner arrow position shows 20820 Id, which is the rabbit's character ID, which is used to bind a single bitmap.

When we bind all the single bitmap to the character Id, the effect is as follows:

![17](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-17-d45574ff.png) 

### Export attention:

Once the above steps have been completed, the export options are as good as the fonts for the export of the bitmap and step 5 and step 6 of the preceding section, and no more repeats the presentations, and if they are not remembered, they can be re-examined.

Here are some of the highlights.

#### First, clean up the text you don't need

If a Txt text character has previously been imported to help find a character ID, then it is necessary to remove these imported source characters before exporting the bitmap fonts, or export them, as shown in the blue box on the right side below, not only to produce the character attached to the bitmap, but also to generate the imported and selected characters.

![18](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-18-8eec6cca.png) 

Cleared by:`Edit` -> `Clear all chars in font`, after the cleanup, the bitmap text is exported as shown in the left red frame of the above figure.

#### Second, after export, change the name of the png to the same name as fent

Because the bitmap font is a tool that can actually match multiple png maps, the bitmap is named with`xxx_0\1\2...`This formatting is named, but the engine does not currently support multicharting, so there is more text to resize the map on the settings of the export options. Then replace the ft and png with the same name, as shown in the red box above.

#### Third, the processing of spaces and markers

Bitmap Font Generator has the greatest advantage over the FontClip component in LayaAirIDE, where, because FontClip is an equal cut of the atlas, even the creation of spaces and markers requires the same width as the text. Bitmap Font Generator has too much flexibility. Since he is single-mixed, the point and space can be made to match the size of the art needs, and when applied, the position is shown only according to the size of the design.

Of course, for non-related styles such as spaces, or characters that do not matter. You can also use the character of the system directly. For example, in the top 00000 area, we select the spaces shown in the arrows in the figure below, and then export them when the green selection is displayed on the right side. You can use the spaces in the text.

The following figures are used:

![19](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-19-e104a884.png) 

## IV. Use bitmap fonts in code

In this section, we guide developers to create a scenario node in LayaAir and then load and register bitmap fonts by code, and then use and add to the scene node.

### Operational guidelines:

Step 1: Create a scene page in LayaAirIDE (export type separation mode) and add a Sprite empty node to the scene, and var name bf. Save and F12 export.

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-21-39d8bdec.png) 

Step two, select the Scene scene and create an empty class that will be dragged to the Runtime property bar of the scene, as shown in the figure below, and saved and exported to F12.

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-22-266973e6.png)

Step three, open the newly created class, take over the scene page and prepare the bitmap fonts for loading and using codes.

The full code is as follows:

```typescript
import { ui } from "./ui/layaMaxUI";

//ui scenes to inherit BitmapFont
export default class AllText extends ui.examples.text.BitmapFontUI {
    //Name your registered font
    private fontName: string = "diyFont";
    
    constructor() {super();}

    onAwake(): void {
        //Load bitmap fonts
        this.loadBitmapFont();
    }

    /**
     * Example bitmap font class and load bitmap fonts
     */
    loadBitmapFont(): void {
        let bitmapFont: Laya.BitmapFont = new Laya.BitmapFont();
        bitmapFont.loadFont("res/vvv.fnt", new Laya.Handler(this, this.onFontLoaded, [bitmapFont]));

    }

    /**
     * Returns method after the bitmap font is loaded
     * Bitmap font object after @parambitmapFont instance
     */
    onFontLoaded(bitmapFont: Laya.BitmapFont): void {
        //If you use a bitmap font generated by a system word, you can control the width of the spaces here, and if the system word contains a space, there is no need to set it.
        // bitmapFont.setSpaceWidth(10);  

        //Register bitmap fonts
        Laya.Text.registerBitmapFont(this.fontName, bitmapFont);

        //Create text using registered bitmap fonts
        this.createText(this.fontName);
    }
    
    /**
     * Create Text Text for Text
     * Font registered by @paramfont
     * @readme When registered to complete bitmap fonts, in this method, use bitmap fonts and Text to use other fonts
     */
    createText(font: string): void {
        var txt: Laya.Text = new Laya.Text();
        //Set the display width per line
        txt.width = 260;
        //Turn on the automatic line break
        txt.wordWrap = true;
        txt.text = "鼠牛虎兔龙蛇马羊猴鸡狗 猪年快乐";
        //Use post-registration fonts
        txt.font = font;
        txt.leading = 15;
        //Add text to scene below bf node
        this.bf.addChild(txt);
    }
}
```

The operation effect of the code above is shown in the blue box of the figure below:

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-20-866e666c.png) 

> The effect of the FontClip component is the non-blue frame above, and if it is a simple one-line bitmap text, the FontClip can be satisfied and is simpler to use.

In addition to the codes and notes above, if you want to know more about the API associated with the bitmap fonts, you can search through the official network API documents.

### **Relevant interfaces in the Text class:**

[Laya.Text](/docs/en/2.x/api/Text.html)

### Related interface in BitmapFont class:

[Laya.BitmapFont](/docs/en/2.x/api/BitmapFont.html)



## V. Placing of bitmap fonts in IDE

Using bitmap fonts in the code may not be conducive to layout, and this subsection continues to guide the use and operation of IDEs in order to directly edit the bitmap fonts in convenient settings.

### Step one: register bitmap fonts in IDE

Drag the exported bitmap fonts by the same name file (.fnt and.png) under Assets at LayaAirIDE (or right-click the IDE ' s Assets directory to copy the past), as shown in the figure below:

![24](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-24-7e389922.png) 

> You can put root or subdirectories under Assets, without restriction, provided that the ft and png files are named and under the same directory.

You can then update the IDE, as shown in the diagram operation below. You can complete the bitmap font registration in the IDE.

![24-2](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-24-2-ae667587.png) 

> It is automatically registered in IDE, and the first time IDE is open to drag requires a manual refresher of the editor, which we will optimize in the future and try not to update to complete the registration.

### Step 2: Set bitmap fonts for text components

We created Text, Label, TextInput, three components in the scene.

These text components are, normally, in system fonts and, since we have already registered bitmap fonts in IDEs, they can be set up directly.

Click on each of these component nodes in the scene.`font`property bar,**Manual input**bitmap font file name (in IDE registered by filename) with a separate var name as shown in the following graph:

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-25-febb985a.png) 

> Special reminder: In the IDE forfont properties, the bitmap font name can only be manually entered and will not appear in the drop-down option.

### Step three: register in code

IDE registrations are only used to show bitmap font previews in IDEs. If you do not register in the project code, there is no bitmap fonts running.

So we go back to the code and register, all of which are as follows:

```typescript
import { ui } from "./ui/layaMaxUI";

export default class AllText extends ui.Text.aaaaUI {
    /** To register the fonts for the bitmap */
    private fontName: string = "ccc";
    /** To register graphic characters, bitmap fonts, aliases */
    private texturFontName: string = "ggg";
    constructor() {
        super();
        //Load system bitmap font
        this.loadBFont("bitmapFont/ccc.fnt", this.fontName);
        //Load image bitmaps
        this.loadBFont("bitmapFont/ggg.fnt", this.texturFontName);
    }

    /**
     * Load bitmap fonts, register back in
     */
    loadBFont(fntPath: string, fontName: string): void {
        let _bitmapFont: Laya.BitmapFont = new Laya.BitmapFont();
        _bitmapFont.loadFont(fntPath, new Laya.Handler(this, (bitmapFont: Laya.BitmapFont) => {

            //Registers the bitmap fonts with different names by the name of the entry
            Laya.Text.registerBitmapFont(fontName, bitmapFont);

        }, [_bitmapFont]));
    }

    onEnable(): void {

        //Loads fonts and registers take time, delaying a few patches of comparison insurance. You can also put the entrances to the bitmap fonts after you load the fonts back to your register.
        Laya.timer.frameOnce(5, this, () => {
            //Create text using registered bitmap fonts
            this.createText(this.texturFontName);
            
            //Bind the registered bitmap font to the UI component, otherwise the bitmap font could not be displayed
            this._text.font = this.texturFontName;
            this._label.font = this.fontName;
            this._input.font = this.texturFontName;

        });
    }

    /**
     * Create Text Text for Text
     * @readme When registered to complete bitmap fonts, in this method, use bitmap fonts and Text to use other fonts
     */
    createText(fontName: string): void {

        var txt: Laya.Text = new Laya.Text();
        //Set the display width per line
        txt.width = 260;
        //Turn on the automatic line break
        txt.wordWrap = true;
        txt.text = "鼠牛虎兔龙蛇马羊猴鸡狗 猪年快乐";
        //Use post-registration fonts
        txt.font = fontName;
        txt.leading = 15;
        //Add text to scene below bf node
        this.bf.addChild(txt);
    }


    onDisable(): void {
    }
}
```

The code above, the operational effect of which is shown in the figure below:

![img](/zh/2.x/layaair-as3/2d-beginners-text-bitmapfont-26-9dee5c94.png) 

By running effects maps, we can see that either the text of Text-Text, which is created by the code, binds to the positioning font or sets the bitmap fonts for the text components of the IDE scenario.

The core principle is to load the bitmap font resources and register the fonts produced by the bitmap, which can then be used for text classes or text components in the scene.

## VI. Attention running in little games

Because the bitmap font involves the resolution of the XML file (.fnt). In a small game environment, the Xml library must be used`domparserinone.js`. In LayaAirIDE, we're going to check if you have a check in the library setup of the project setting (fast key F9).`domparserinone.js`, then click and edit and release the micro-mail game. You can see the correct effect.

![27](/zh/2.x/layaair-ts/2d-beginners-text-bitmapfont-27-2983551d.png) 



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
