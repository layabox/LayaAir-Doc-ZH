---
title: "AI Encoding Environment: CodingMCP"
slug: "basics/developmentenvironment/codingmcp"
---

> Author: Charley

The LayaAir engine introduced the LayaAir-CodingMCP service, so that AI's coding environment would never again have engine hallucinations. A major challenge for AIGC in developing a combination of engines was solved.

<span id="1codingmcp解决的痛点"></span>

## 1. The pains addressed by CodingMCP

<span id="11-零成本上手layaair抹平-api-熟悉期"></span>

### 1.1 Zero-cost hands on LayaAir, wipe out "API familiarization period"

In the development of games and interactive projects, regardless of the engine used, the developer goes through a similar phase at the beginning:

**Time is needed to familiarize themselves with the engine ' s API system, and the boundaries of the functions used.**

Even with experienced developer, when switching to a new engine, it is necessary to gradually build intuitions about the interface and the way in which it is used through actual coding.

This familiarization process is often not reflected in a particular obvious logical error, may be a misuse caused by differences in the usage of different engines APIs, or may be either unaware of or unfamiliar with the problems caused by engines API.

This is acceptable when the project's pace is relaxed; but, in a scenario that requires rapid push, the "future period of API" becomes a key factor affecting overall efficiency. The developer, with sufficient programming capacity, is still forced to spend a great deal of time on the accurate use of engine interfaces.

Even if it's introduced. AI Subordinate coding does not automatically disappear. AI Models often lack enough specific training data to face vertical engines, leading to different engines, even different versions of the same engine. API It's very easy to mix information with each other. AI Illustrative phenomena. The result is that the code produced seems to be reasonable, but calls an interface that does not exist or does not apply.

In this case, even the mainstream and famous AI It's hard to use a model on its own, using a specific version of the engine. API. The development efficiency may not be as efficient as the manual search of official documents, which also allows AI In practical projects, codes often have to be based on the premise of "engineing the bottom".

**The significance of LayaAir- CodingMCP is based on this objective reality and directly erases the main threshold of the engine stage.**

Accessing. LayaAir-CodingMCP ♪ And then, either directly or by ♪ AI Generate the code or use the dialogue AI All advisory engine-related issues can be specified LayaAir It's not based on speculation, it's based on truth. LayaAir Engine API A large number of examples and the results of official document training provide accurate and usable code generation and answers to the development of the data.

This has resulted in a significant compression and even a direct razing of the familiarization period API that would otherwise have required repeated error and manual validation.

<span id="12-解决必须有引擎经验的招聘难题"></span>

### 1.2 Addressing the recruitment challenge of "must have engine experience"

In a real project environment, teams are often not short of programmers, but short of **A programr familiar with the target engine.**.

Especially at critical stages of project start-up or version replication, the mere reliance on recruitment of a developer who "just happens to be familiar with a particular engine" is often costly, time-consuming and uncertain.

As a result, many teams have to choose a compromise solution: recruit a developer with common programming skills, familiar with any mainstream engine, and then fill the target engine with learning-by-doing experience. But the hidden costs of this approach are very high. Even if the developer is not weak in itself, it is inevitable that, without familiarizing with the engine API.

**LayaAir-CodingMCP Here, a different solution is provided.**

It does not require every newcomer to grow rapidly into engine specialists, but rather to give AI a true understanding of the LayaAir engine at the coding stage, thus making up to a large extent for the lack of experience with the engine.

In actual use, even if it had never been exposed before LayaAir , also available AI , directly generate code that meets engine specifications and the correct version. API Use problem. Moved forward. AI The generation stage is bound and modified. This makes the team "become familiar with" in terms of its user strategy. LayaAir This condition is highly restrictive, and more attention can be paid to the common competencies and business understanding capabilities of the developer.

In terms of results, **LayaAir- CodingMCP actually assumes the role of "engine experience amplifier" to enable teams to form development forces in a more flexible way.** at the same time maintaining the steady progress of the project.

<span id="2codingmcp配置与使用流程"></span>

## 2. Coding MCP configuration and usage processes

<span id="21-获取通信密钥"></span>

### 2.1 Access to communication keys

To use LayaAir-CodingMCP Service, first you need to get a communication key. LayaAir 3.3.6 and above IDE, open the menu `AI 服务 -> CodingMCP 服务`, as shown in figure 2-1, or enter the address directly in the browser (https://client.layaair.com/mcp/index.html.

![](/zh/3.3/basics/developmentenvironment-codingmcp-2-1.jpg) 

(Figure 2-1)

When you open the page, click on the login button at the upper right corner, select the account login or micromail sweep login, and complete the registration or login. As shown in figure 2-2.

![img](/zh/3.3/basics/developmentenvironment-codingmcp-2-2.png) 

(figure 2-2)

After a successful login, click on the button on the subscription option, or click on API Keys, which is the top navigation, to enter the **API Keys**.

![img](/zh/3.3/basics/developmentenvironment-codingmcp-2-3.png) 

(figures 2-3)

On the **API Keys** page, click on the Create API Key button. Enter the name of the Key in the popup window and confirm the creation, immediately generate the key value. As shown in Figure 2-4.

![img](/zh/3.3/basics/developmentenvironment-codingmcp-2-4.png) 

(Figures 2-4)

> [Tip]
>
> The generated Key needs to be copied and properly saved by the developer, because when the page is closed it will not be possible to see it again. In the subsequent configuration MCP, this Key needs to be filled in to the corresponding location to complete the service authorization.

<span id="22-配置-codingmcp-服务"></span>

### 2.2 Configure services CodingMCP

Before configuration, the developer needs to download the installation **Cursor Editor**. In the editor, open the "`Tools & MCP”` configuration field, click on" **New MCP Server“**, add the LayaAir- CodingMCP service configuration. As shown in figure 2-5.

 ![Pictures](/zh/3.3/basics/developmentenvironment-codingmcp-2-5.png) 

(figures 2-5)

NOTE: When added, the API of the MCP service will be displayed, as in the figure above, and it will be important to ensure that the addition is successful and that the start state is maintained.

The following is a recommended configuration template:

```json
{
    "mcpServers":{
        "laya_mcp_server": {
          "url": "https://laya-knowledge-mcp.layaair.com/mcp",
          "headers": {
            "LAYA_PRE_VERSION" : "v3.3.5",
            "LAYA_VERSION" : "v3.3.5",
            "LAYA_ALLOWED_DATASETS": "LayaAir",
            "LAYA_MCP_API_KEY": "YOUR_API_KEY"
          }
        }
    }
}
```

Each configuration item is described as follows:

- **url：** MCP Service access address, which is provided by directly copying the address in the template.
- ***LAYA_PRE_VERSION***: The engine version number used for version contrast query. By default, it is consistent with `LAYA_VERSION`. When comparing changes between versions API is required, it may be assigned to the old version number. For example, if the current project is developed on the basis of v3.1.1 and the engine has been upgraded to v3.3.5, set `LAYA_PRE_VERSION` to v3.1.1, `LAYA_VERSION` to v3.3.3.5, the full change information during the knowledge base can be obtained from the knowledge base, including additions, deletions or modifications of classes, changes in methods and adjustments of parameters, changes in interface behaviour, etc.
- ***LAYA_VERSION***：MCP Targets for services reading and working AI What is the basis for the query and return? LayaAir version. The version can be modified according to the version actually used by the project.
- * **LAYA_ALLOWED_DATASETS***: The knowledge base of MCP that is allowed to be accessed is currently supported only LayaAir, and the engine training API and documentation are from this knowledge base. The following will support other training results, and this parameter can be updated at that time.
- * **LAYA_MCP_API_KEY***: MCP service access keys, i.e. API Key created and saved in front.

<span id="23-设置-cursor-规则文件"></span>

### 2.3 Set Cursor Rule File

After completing the LayaAir- CodingMCP configuration, if the main AI does not know how to work with the MCP service, it may affect the effect and quality of the final generation code. To this end, we have provided a rule template that can be used directly or optimized on the basis of project needs.

In Cursor Editor, enter "**Rules and Commands”** Configure Bar, Click "`Project Rules -> Add Rule` Creates a rule file. As shown in figures 2-6. The text of the rule template to be provided is copied to `.mdc` The rule document will enter into force on the basis of the suffix.

![Pictures](/zh/3.3/basics/developmentenvironment-codingmcp-2-6.png) 

(Figures 2-6) 

The template of the rules reads as follows:

~~~text
---
alwaysApply: true
---
## Namespace engagement
** Access to all engine classes and static methods must be used in the prefix `Laya.`.
✅ `Laya.Sprite`, `Laya.Handler.create(...)` ❌ `Sprite`, `Handler`
---
## Entry code Entry.ts
The entry function structure is fixed and must not be modified:
```typescript
export async function main() { /* Production initialization logic */ }
```
❌ Do not commit test code to the `main` function.
---
## Version and Query API
- Include the `<LAYA_VERSION>` version number when querying APIs.
- When migrating, compare API differences between `<LAYA_PRE_VERSION>` and `<LAYA_VERSION>`.
- Use the authoritative documentation returned by MCP and correct inaccurate assumptions.
---
## UI System recognition
Read `settings/PlayerSettings.json` to determine the UI type:
| `addons["laya.ui"]` | Type | Constraint |
|---|---|---|
| Field absent | classic | Use only classic UI (Box/Button/Label, etc.) |
| `"both"` | both | Both are supported; use a consistent system within each module. |
| `"ui2"` | new | Use only the new UI (GBox/GButton/GLabel, etc.). |
---
## physics engine identification
Read `settings/PlayerSettings.json` to identify the physics engine:
| `physics3dModule` | Engine |
|---|---|
| Field present | PhysX |
| Field absent | Bullet |
Filter physics API queries by engine type.
---
## MCP Knowledge base
Query MCP for LayaAir API questions, including the engine version, UI type, and physics engine type.
~~~

The primary role of the rules document is to:

- **Uniform agreement**: There is no need to repeat rules such as "unified use of `Laya.` prefixes" or "a new version of the project UI system" every time they interact with AI. Once the rules document is defined, AI will automatically follow these commitments, and the develler will simply describe the business needs.
- **Automatically identify the project environment**: AI Reads and interprets the `PlayerSettings.json` document in the project, automatically judging the functional modules and the API version of the current project based on its configuration items `addons`, `physics3dModule` etc., thus avoiding misuse or mixing of interfaces.
- **Keep the code style consistent.**: Regardless of who uses AI to generate the code, the final output follows the uniform norms, avoiding the use of parts of documents `Laya.Sprite`, direct use of parts of documents `Sprite` and improving the maintenanceability of the whole code.
- **Priority for real documents**: The rule document explicitly requires AI that the API and knowledge base trained through the MCP service search LayaAir engine ensure that the code generated is reasoned and generated on the basis of the true document and API, rather than relying on memory or creating hallucinations, thereby avoiding wrong or non-existent interface calls.

Development efficiency and code quality are significantly enhanced by setting up rule documents,**Let Cursor pass. LayaAir-CodingMCP Services get accurate engines API With documents, etc.** **Information** **, provide reliable support for the AI code**, thereby avoiding problems of error and inefficiency.

<span id="3codingmcp开发实践"></span>

### 3. Coding MCP development practice

When you complete the LayaAir-CodingMCP configuration and rule file settings, the projecter will normally use the AI service in Cursor. When the primary AI model encounters engine-related development needs, the rule file will coordinate with LayaAir- CodingMCP to obtain accurate API information from the service to ensure that the code generated is correctly called.

In actual tests, we use Cursor+ LayaAir-CodingMCP Most projects can generate a reliable and runable prototype at one time when a mini game prototype is developed. LayaAir Engine API Errors, usually AI It's a logical problem. It's a problem that you can use with the Lord. AI Model communication error, or switch to internationally recognized AI Models (e.g. GPT-5.x) Amend.

With the combination of LayaAir-CodingMCP and Cursor, a developer can quickly convert ideas into a running 2D or 3D game prototype or generate specific functional modules that significantly reduce the development error cost and increase several times the project development efficiency.

We have a full-flow video of our development practice from station B ([https://space.bilibili.com/1736809941](https://space.bilibili.com/1736809941)) or from the LayaAir engine.

Through LayaAir- CodingMCP, developer not only acquires a reliable support tool, but also has a future-fulfilling model of productivity — AI — in-depth collaboration with the engine, allowing every idea to be realized quickly and every project to be located efficiently and securely, not only as a sign of increased efficiency in development, but also as a sign of the new age of intelligence in play and interactive development.