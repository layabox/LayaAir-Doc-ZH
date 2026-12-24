---
title: "How to read LayaAir It's... API"
description: "Learn to be official. API to find categories and methods, to understand succession and signature, and to API When dictionaries, source codes are fulfilled; combinations AI Analyses function and writes test examples."
lastUpdated: 2026-07-16
slug: "basics/developmentenvironment/api"
---

Engines are so many that they don't have to go down. What really matters is: **You know where to look, you'll see the inheritance, you'll understand the parameters and you'll return the values.**. This article describes the entrance, search and reading methods of official API documents, and how to combine the engine code with AI.

:::tip[Learning mentality]
Put it on. API The document is used as a dictionary for quick positioning functions, and the engine source code is used as an instruction for real understanding of what is achieved. API;exceeding to the source code when the behavior is not in line with expectations or if the idea is to understand the principles, if necessary AI I'll help you with the disassemble.
:::



<span id="一api-文档在哪里"></span>

## I. API Where are the documents?

<span id="11-官方入口"></span>

### 1.1 Official entrances

LayaAir3 Engine API Main entrance:

[/docs/en/3.4/api/index.html)

Opens and then enters the current main push version of the TypeDoc page (e. g. `3.4`). Different small versions can be switched within the site; the viewing is as consistent as possible with the engine version used for the project, avoiding using the old version interface as the current version.

Links to a specific category of the site are also usually included in the site ' s curriculum on the following types of pages, for example:

- [Sprite](/docs/en/3.4/api/Sprite.html)
- [Laya (global entrance module)](/docs/en/3.4/api/Laya.html)

<span id="12-和本站教程的分工"></span>

### 1.2 Division of labour with the station curriculum

| Contents | Where to? |
| --- | --- |
| Concepts, processes, IDE Operation, best practices | This station file (the site you are reading) |
| What kind of property/method, parameter type, inheritance relationship | [Engine API](/docs/en/3.4/api/index.html) |
| How exactly does it happen inside a method? | [Engine Source](https://github.com/layabox/LayaAir) |

:::note
Some early tutorials may still use the old version API link format. If you cannot open, go back to [/docs/en/3.4/api/index.html) and reposition the search box by a class name.
:::



<span id="二怎么查找-api"></span>

## II. How to find it API

Do not turn the list of classes from the front page to the end. The three most common ways are from high to low efficiency.

<span id="21-顶部搜索最常用"></span>

### 2.1 Top search (most commonly used)

page has a search box at the top right corner. Enter a class or method name keyword, for example:

- `Sprite`
- `loadImage`
- `RigidBody`
- `Loader`

Select the result and enter the corresponding module or class page. **When you know a name, use a search first.**

<span id="22-左侧目录按包浏览"></span>

### 2.2 Left side directory by package

left side is a module/ directory tree.LayaAir The organization is broadly packaged, for example:

| Path/Back | General |
| --- | --- |
| `Laya` | Global entrances `stage`、`timer`、`loader`、`init` Waiting) |
| `laya/display` | 2D display objects (`Sprite`, `Text`, `Stage` etc.) |
| `laya/ui` | UI  component |
| `laya/d3` | 3D Relevant |
| `laya/physics` / Physically-related module | 2D/3D physics |
| `laya/net` / Resource Load Related | Networks, loaders, etc. |

For example, look for 2D node base, open `laya/display`; look for buttons, look `laya/ui`.

<span id="23-从教程或示例反查"></span>

### 2.3 Retrospection from curricula or examples

In this station document and in the example code, a name is often written or given directly. API Links. For example, see `sprite.loadImage(...)`♪ I can go ♪ API Search. `loadImage` or open `Sprite` Classes, then point them in the Methodology index.

When writing code in IDE / VS Code, it can also:

1. Placing the cursor on a generic name or method;
2. View signatures and brief notes using smart tips;
3. If you need a more complete explanation, you'll have to go to the network. API Contrast.

Smart tip is "Critete as it goes", official network. API It's a "systemic understanding of a class."



<span id="三怎么阅读一个类页面以-sprite-为例"></span>

## iii. How to read a class page (for example, Sprite)

Take [Sprite](/docs/en/3.4/api/Sprite.html) as an example below, and explain what the blocks in the class page are. The other classes have essentially the same structure.

<span id="31-类说明en--zh"></span>

### 3.1 Category Description (En / Zh)

Read the Chinese summary first and create an intuition of what this class does.

For `Sprite`, the core information is roughly:

- It's basic **2D Display List none**;
- Default rejection of mouse events;
- Supports rotation, scale, displacement through `graphics` drawings;
- Also **Packagings**, you can hang node.

Read this paragraph and know that daily drawings, nodes, simple packagings, often starting with `Sprite`.

<span id="32-继承层级"></span>

### 3.2 Succession

The " hierarchy " area displays a succession/generative relationship. For example, `Sprite` successions are made from `Node` and are inherited from `Text`, `Stage`, `Animation`, etc.

Two things were captured while reading:

1. **What's a parent?**: Subclass inherits the parent's method. A lot of it. `Sprite` Members on page, actually defined in `Node` Up (pages are usually marked with "defined in... Node.ts」）。
2. **Who inherited it?**: Help you to judge whether this capability is a generic or a subcategory.

:::tip
When a method is not found, a look at the parent in the inheritance chain is often found.
:::

<span id="33-索引属性--访问器--方法"></span>

### 3.3 Index: Property/ Accessor/ Method

Below the description is **Index**, which divides the membership into categories to facilitate the jump:

| Blocks | Meaning | Examples |
| --- | --- | --- |
| **Attributes** | Field-style membership, direct reading and writing | `name`、`tag` |
| **Accessor** | `get` / `set`, looks like protection | `x`、`y`、`alpha`、`visible`、`width` |
| **Methodology** | function, call with brackets | `addChild`、`loadImage`、`on` |

Beginner can easily confuse "property" with "accessor": the same is often used in business codes (both) `sprite.alpha = 0.5`），API . Read more with concern:**Name, type, description, value, note**。

<span id="34-读懂一个成员以-loadimage-为例"></span>

### 3.4 Read one member: take `loadImage` as an example

In the Methodology index, click `loadImage`, typical messages include:

**Signature**

```typescript
loadImage(url: string, complete?: Handler): this
```

By the meaning of the subparagraph:

| Snippets | What does that mean? |
| --- | --- |
| `loadImage` | Method name |
| `url: string` | Completing parameters: Picture address, type string |
| `complete?: Handler` | Optional parameter (`?`: Load complete echo |
| `: this` | Return value is the current `Sprite` self, easy to call chain |

**Description**

The document will write the boundaries of behaviour. For `loadImage`, the main points are: the equivalent of the loading settings `texture`; **Multiple calls only show a picture**. These " notes" are often more important than the signature itself and avoid stepping on the pit.

**Defined in**

For example: `定义于 src/layaAir/laya/display/Sprite.ts:1975`. This is the source location, which needs to be seen when it is realized (see next chapter).

<span id="35-读懂访问器以-alpha-为例"></span>

### 3.5 Reader accessor: take `alpha` as an example

`alpha` Such accessors usually write:

- Value range (e.g. `0–1`;
- default value (e.g. `1` (a) Expressed opacity;
- Side effects (e.g. changes `alpha` may affect drawcall).

So read. API When, not just the type `number` And look at the instructions.**Value engagement and performance tips**。

<span id="36-一个最小对照示例"></span>

### 3.6 One minimum comparison example

Put it on. API Can not open message

```typescript
// Create node → equivalent: Sprite
const sp = new Laya.Sprite();

// Loading pictures → Response method: loadImage (url, complete?)
sp.loadImage("res/boy.png");

// opacity → corresponding accessor: alpha( 0~1)
sp.alpha = 0.8;

// Add Display List → Corresponding Method: addChild (often inherited from Node)
Laya.stage.addChild(sp);
```

Read API The objective is not to carry all members, but to: **When you meet a strange name, you can confirm within 1 minutes "if you can use it, how you can pass it on, what you return, if you have a pit."**



<span id="四把-api-当字典用源码理解实现"></span>

## iv. Put API as a dictionary, understand it by source code

<span id="41-为什么还要看源码"></span>

### 4.1 Why do you have to look at the source code?

API The answer is, "What interfaces do you have, how do you call?" The following questions often depend on the source code:

- Is this method going to change inside?
- When did you write it down?
- Why is it only effective once after multiple calls?
- It's similar to the other one. API What exactly is the difference?

It is therefore recommended that the workflow be fixed:

1. **Use API Positioning**: Category/method to confirm signature and description;
2. **Use source for proof**: Point "defined in" links, or to GitHub open matching `.ts` files;
3. **Write a little bit of code authentication**: After running off, we will conclude.

<span id="42-源码在哪里"></span>

### 4.2 Where's the source code?

Engine open source repository:

[https://github.com/layabox/LayaAir](https://github.com/layabox/LayaAir)

Main TypeScript Source code is generally at:

`src/layaAir/...`

For example, `Sprite` corresponds to:

`src/layaAir/laya/display/Sprite.ts`

API Page "Defined to... Sprite.ts: Line number "is usually able to jump directly to GitHub Counterline.

:::caution
When reading the source code, watch that the branch/label is in line with your engine version. The main branch may be ahead of you. IDE A built-in engine version.
:::

<span id="43-怎么读一段源码实用顺序"></span>

### 4.3 How to read a source code (functional order)

By `loadImage` For example, it is suggested that this order be followed:

1. **Method signature and parameters** - and API, in contrast, confirm that there are no understood deviations;
2. **Initial boundary determination** - empty URL, repeated calls, destroyed none;
3. **Key Call Chain** — who is it calling internally (e.g. loader, settings `texture`]);
4. **Side effects** - which fields have been changed, whether the events were dispatched and whether the rendering was influenced;
5. **and notes/API** - Inconsistencies are based on the current version of the source code and a note is sent to our colleagues in the project.

Do not have to read the entire file. Use API when the directory, **Just open the dozens of lines that are relevant to the current problem.**, is the most efficient.



<span id="五结合-ai-阅读-api-与源码"></span>

## V. Combining AI Reading API and source code

The engine is large, and the manual feeding cost is high. It is recommended that AI be used as a "reading assistant": you provide context that allows you to summarize logic, compare interfaces, generate minimum recovery or test examples.

<span id="51-推荐提问方式"></span>

### 5.1 Recommended Question Method

Asking questions is obviously better than "Sprite for me".

**Example: Explain a certain API**

```text
我在使用 LayaAir 3.x。请根据下面这段 Sprite.loadImage 源码（或我粘贴的 API 说明）：
1）用通俗中文说明它做什么；
2）列出参数、返回值、调用注意点；
3）给出一个可在空项目里运行的最小 TypeScript 示例；
4）再给 2～3 个容易踩坑的反例（错误写法）。
```

**Example: Compare two similarities API**

```text
请对比 LayaAir 中 Sprite.loadImage 与直接设置 texture / 使用 Loader 加载的差异：
适用场景、异步时机、多次调用行为、对显示列表的影响。最后用表格总结。
```

**Example hint: To test the example**

```text
针对 Sprite 的 alpha、visible、addChild，请给出一组最小测试步骤：
每步期望画面/日志现象是什么，以及如何用代码验证。不要写大而全的框架，只要能粘贴运行的片段。
```

<span id="52-提高准确度的技巧"></span>

### 5.2. Techniques for improving accuracy

- **Put a real piece on it.**: Put API Descriptions or source functions are sensitive to dialogue, reducing the model's `manufacturing non-existent methods';
- **Statement version**: written `LayaAir 3.3 / 3.4` et al.;
- **Jean AI Positioning before explaining.**: It is required to give a name and file path and then explain;
- **Official MCP / Engine Information Constraint AI** (Recommend): Access [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/), can be consulted by project version API and operate the project to significantly reduce engine hallucinations API; capacity [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/), [AI Collaboration Environment Environment](/basics/developmentenvironment/aigc/) etc.

<span id="53-可用的-ai-工具免费与付费"></span>

### 5.3 Available AI tools (free and fee-paying)

The following are the most common options, which do not constitute a commercial endorsement by using the example of " Write code + Read source " scenario; they are based on the current package of products.

| Type | Tools | illustrate |
| --- | --- | --- |
| Engine up. | [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) | Availability of LayaAir knowledge/API query and project operation capabilities suitable for reducing hallucinations in environments such as Cursor |
| Resource creation | [AIGC Workstation](/basics/developmentenvironment/aigc-workbench/) | Generate and process 2D, 3D and audio resources in browser or IDE |
| Free/free amount | [DeepSeek](https://www.deepseek.com/), [Google Gemini](https://gemini.google.com/), [General Questions](https://tongyi.aliyun.com/), etc. | Explanatory, illustrative example appropriate for pasting source code; be mindful of context length and privacy |
| Free/free amount | Web pages [ChatGPT](https://chatgpt.com/), [Claude](https://claude.ai/) etc. | Fits questions and generalizations;long-source suggested entries are pasted |
| Pay-for-programing assistant | [Cursor](https://cursor.com/), [GitHub Copilot](https://github.com/features/copilot), ChatGPT Plus / Claude Pro, etc. | Fits for reading, reconstructing and generating tests in the editor with the entire project file |

:::tip
For LayaAir special questions, priority is given to " Universal large model + LayaAir MCP / Official document clips "; do not rely solely on old memories of models.
:::



<span id="六建议的日常工作流小结"></span>

## VI. Recommended daily workflow (summary)

1. **Let's search first. API**: Identification of categories, methods, parameters, return values and considerations;  
2. **Cross-reference the chain of succession**: look at the parent when the member is not available;  
3. **Write the smallest example.**: Validation of understanding with a code line of 5～20;  
4. **We'll look at the source code for behavioral anomalies.**: Jump from "defined in" to the corresponding `.ts`;  
5. **Complex Logic handed over to AI**: It is required to explain, compare, test and verify with official information.

To do these five steps, you don't need to be "back API" to be able to locate problems and extend functions in LayaAir on a steady basis.

Next we can continue:

- [Develop process: Hello World](/basics/ide/helloworld/) - to use the identified API for the first running project;  
- [Engine Structure Overview](/basics/architecture/) - Create modular maps to know which floor capacity is probably located;  
- [Program beginner route. Prepare environment and language](/roadmap/beginner/prepare/) - Back to getting started on the road map to move on to the next phase.
