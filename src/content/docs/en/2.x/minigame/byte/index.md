---
title: "Byte game access and release debug guidelines"
description: "LayaAir 2.x tutorial on Byte game access and release debug guidelines."
slug: "minigame/byte"
---

> Date:  2020-07-28   LayaAirIDE-Version >=  2.7.1

Bytes game is a new game type that is based on bytes that beat the whole product matrix and does not require a user to download it.

Compared to APP, small games have short development cycles and low development costs that enable developers to participate more easily in the development process.

The bytes beat the whole product matrix to the core of the distribution of content, and drive the distribution of small games through content, with content to the size of the game and fission.

At present, small games support two ways of earning income: traffic advertising and insider purchases.



## 1. Overview of traffic entrances

So far, the bytes play has been rich, with today's headlines, tremors, today's headline top-of-the-art core traffic entrances

## #1.1 Headline flow entrance today

#### Nature search

When a applet is named or configured[Search for Tab Words](https://microapp.bytedance.com/dev/cn/mini-game/introduction/plugin-reference/publish-mini-app)The user searches, matching the algorithm, displays the corresponding little game in the search results, and the user can click on the search results and open the little game directly.

#### My-a little program

- When the name of the little game and its approximation are searched by the user, it is matched by algorithms, in **Search Results** Displays the corresponding little games;

- Run multi-dimensional filters, which will be obtained through a small game of filters **First screen, banner, everybody's using, editing, new delivery.** (a) The number of places to be displayed;

- Sort small games by algorithm, in **Guess you like it.** Displays the sorting results of algorithms for small games;

#### Feed promoted card position

You can distribute the game's promotional maps to the header feed stream. The recommended algorithms are recommended for display based on user behavioral properties;

#### Headline

The header author inserts a small game slot on the home page.

#### The tipping entrance

There are two styles of the microheader: a direct sharing of the micro-header card and a " headline " entry in the small game, which is accessible by clicking.

#### A little video entrance

- Videos shared from the game or videos with small game topics will automatically have a small video traffic entrance
- Click the top right corner of the game if the developers have a well-produced video**Triple-Share**The video will be released in such a way that the video will also be brought to the respective entry point of the game;

#### A little game shop

Today's headline, official game shop, distributes small games in the form recommended by algorithms

#### Game channel

Today's front-page little game channel, distributing small games in the form recommended by algorithms

## 1.2 Quick flow entrance

> Attention, twitch flow entrance, APP only.

#### Video mount

- Play your own game in a little game**Recording**(b) Functional recording of video, which is then released with the corresponding small game entry;

- Click the top right corner of the game if the developers have a well-produced video**Triple-Squeezing**The video will be released in such a way that the video will also be brought to the respective entry point of the game;

- The video details portal is a larger flow source, with video distributions and precision to meet user needs.

#### Video review area

- (b) Video recording or video recording using tremors and sharing features from small games, where the top of the comment area of the post-distribution video displays the entrance to the small game;
- The top entrance to the little game has a super-high conversion rate, enabling the comment to be a little game.

#### Enterprise owner mount applets

The enterprise home page can be used to add a small game component to the backstage, which can be displayed on the enterprise home page and click to open the corresponding game.

#### Search the display

- When a small game name or configured search tab word is retrieved by the user, it matches by algorithm and displays the corresponding little game in the search results, and the user can click on the search result and open the little game directly.
- When you find a search box at the top of the page, type a keyword to show the small game entrance, match the demand, and get straight.

#### Recently used

User-friendly access to common applets. Sorting them according to time, the more you can click on the entry point of the usual applet.**More Applets**Shows all the small programs used.

#### A little game shop

An official game store with a shivering voice, distributing small games in the form recommended by algorithms

## #1.3 Headline top-of-the-clock traffic entrance

#### Natural search results

When a applet is named or configured[Search for Tab Words](https://developer.toutiao.com/docs/intro/create.html#第三步：设置搜索关键词与分享)The user is retrieved and matches the algorithm and displays the corresponding little game in the search results, and the user can click on the search results and open the little game directly.

#### Feed promoted card position

You can distribute the game maps to the header feed stream.




## 2. Development of environmental preparedness

## 2.1 LayaAirIDE

LayaAirIDE is the basis for the development and distribution of byte games. Please download a version of LayaAirIDE greater than or equal to 2.7.1 at:

[https://ldc2.layabox.com/layadownload/?language=zh&type=layaairide](https://ldc2.layabox.com/layadownload/?language=zh&type=layaairide)

## #2.2 Byte Game`Developer Tool`

The project developed by the LayaAir engine and IDE requires debugging and posting online in the Byte Game Developer tool after the byte game project is exported. Please continue downloading the byte Game Developer's latest version. Downloading address:

[https://microapp.bytedance.com/dev/cn/mini-app/develop/developer-instrument/developer-instrument-update-and-download](https://microapp.bytedance.com/dev/cn/mini-app/develop/developer-instrument/developer-instrument-update-and-download)

> Note that the download address given by this document (or the developers tool download address found in the byte applet document) is used here. As of the writing of this document, the byte byte tool that points to the developers in the byte sub-document is older and not usable.



## #3, release of LayaAirIDE

Starting with version 2.7.1 of LayaAirIDE, items of byte games can be directly exported in IDE.

Releases the process and the micro-mails, which are basically identical to the hundreds. Select the bytes to beat the little game, as shown in the figure below.

![Figure 1](/zh/2.x/minigame/byte-1-aa27e756.png) 

In contrast to the micromail distribution, the byte game has not yet had an engine plugin release option. That is, the engine plugin is not supported for the time being.

As for other publishing functions, there is no difference from other distribution little games. You can see the documents used by the LayaAirIDE publishing function:

[https://ldc2.layabox.com/doc/?nav=zh-ts-3-0-6](/layaair-as3/ide/code-mode/release3/)

### Watch out

1. Note that if bytes beat the developers ' tool for small game items, you can publish a directory. When you issue, you need to close the running and debugging interface of the small game items.

2. Not only do you upgrade the IDE, but the engine must also use version 2.7.1 or more.

## 4. Create byte developers platform account number

The byte platform accounts are created and logined, and little game items are created, tools are used, products are published, and the byte beat small game developers documents are viewed:

https://microapp.bytedance.com/dev/cn/mini-game/introduction/plugin-reference/registration


## 5. Debug

For debugging, the byte beat tool is also divided into PC debugging and real machine debugging.

The way PC debugs is basically the same as Chrome.

Real machine debugging needs to be done in front of the headline APP.

More debugging on byte-opener tools to read byte beat developers documents:

https://microapp.bytedance.com/dev/cn/mini-game/introduction/plugin-reference/develop-and-adjust
