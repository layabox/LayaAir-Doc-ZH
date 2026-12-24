---
title: "AI in collaboration with Development Environment"
slug: "basics/developmentenvironment/aigc"
---

> Author: Charley

In the current area of software development, it is difficult to be considered a front-line competitive programmer if the traditional Development Environment and work patterns are still entrenched. How to master and use the full range of AIGC tools to develop the full capacity of artificial intelligence in understanding, generating and creating is becoming the key to improving the ability to develop efficiency and innovation.

AI The pattern of co-development is rapidly evolving and the types of mainstreaming can be broadly divided into four categories: one is **AI Questions and answers**, used for knowledge retrieval and question and answer; second, yes **AIGC Creation**to create text, image or code content using a generator model; three are **Code Assistant and Smart Completion**, code generation and optimization through context understanding; fourth is **Agent Collaboration**Jean. AI The capacity to carry out tasks autonomously and to develop synergies on a continuous basis.

<span id="1ai问答"></span>

## 1. AI Questions and Answers

<span id="11-主流的ai问答模型推荐"></span>

### 1.1 Recommendations for the mainstream AI question-and-answer model

From the point of view of the interactive approach and the use of the scene, the AI question-and-answer system can be divided into three typical manifestations: **Questions and answers on the web**, **Development Environment built-in** and **API Call**. These three forms cover the main use of the current AI question-and-answer scenario, reflecting the integration and application depth of artificial intelligence at different levels.

Of these, **Development Environment built-in** will be presented separately in the subsequent section;**API Call** is not available because of the preference for enterprise integration and system development, which is less suitable for individuals.

**Questions and answers on the web** With the web page as the main interactive interface, users can engage in direct dialogue with the AI model through natural languages (e.g. beginner's confusion about language and grammar), inspiration or creative aids.

International mainstream products include: [ChatGPT](https://chatgpt.com/), [Gemini](https://gemini.google.com/), [Perplexity AI](https://www.perplexity.ai/), [Claude.ai](https://claude.ai/);

Mainstream domestic products include: [Bean buns.](https://www.doubao.com/chat/), [We're going to have to do something.](https://yuanbao.tencent.com/chat/), [Tsing mixer](https://hunyuan.tencent.com/), [Just a word.](https://yiyan.baidu.com/), [General Questions](https://www.tongyi.com/), [I don't know what to say.](https://chatglm.cn/main/), [Kimi](https://www.kimi.com/), etc.

<span id="12-推理与检索的ai模型推荐"></span>

### 1.2 Reference to the AI model for reasoning and retrieval

In earlier large language models, because of a lack of **Network search capabilities**, models can only rely on training materials to generate answers. This mechanism is prone to "hallucation" problems and is often old-fashioned, and when searching for specialized technical information, especially new knowledge, models may give seemingly reasonable but factually wrong information.

Users therefore often have to rely on traditional search engines when using AI questions and answers to ensure the accuracy of answers.

As the technologies of **Online search and retrieval enhancements (RAG, Retrieval-Augmented General)** mature, an increasing number of AI models have begun to have real-time access to Internet information, thus achieving a better balance between factual accuracy and the depth of reasoning.

In general, the reasoned AI question-and-answer model, which has the capability to search online, is gradually replacing the traditional search-and-answer boundaries and bringing about more efficient and reliable ways of acquiring knowledge for those who develop and create content.

Among the current mainstream products, I believe that the models that are better balanced between the terms "**Networking search capabilities** and **Logical reasoning** are mainly: **[We're going to have to do something.](https://yuanbao.tencent.com/)** and **[DeepSeek](https://chat.deepseek.com/)**.

<span id="2aigc-创作"></span>

## 2、**AIGC Creation**

AIGC (Artificial Intellation General Center), meaning **Artificial intelligence generating content**, refers to the manner in which text, images, audio, video, code, etc. are produced using artificial intelligence technology.

<span id="21-常规的aigc创作"></span>

### 2.1 General AGC creations

The dominant natural language processing models (NLP) now all have the ability to produce texts, e.g., to produce commercial texts, literary works, codes, etc.

As AIGC competes and develops, the ability to generate images is increasingly becoming the standardised capacity of large models.**ChatGPT, bean bun, tungsten, tungsten, tweak, tweak, tweak, tweak.**Wait.

<span id="22-垂直领域的aigc创作"></span>

### 2.2 AGC creation in the vertical field

In addition to the universal model of natural languages, there are a number of large AIGC models specializing in the vertical field. For example, text drawings, text-book 3D models, audio-symphonic video, graphic games, etc., are rarely used for LayaAir developer.

<span id="221-文生图图生图"></span>

#### 2.2.1 Textbooks, graphs and charts

AI generates pictures that can be used to generate game background maps, texture map texture, 2D characters, UI, etc. Some requirements can be generated directly and others require anartist processing (and efficiency enhancement).

In addition to the generic large models with self-generated images, the following are relatively high-quality models of image generation: [Midjourney](https://www.midjourney.com/editor/), Stable Diffusion, [That's dream AI.](https://jimeng.jianying.com/ai-tool/home) and [Tsing mixer](https://hunyuan.tencent.com/image/).

These large models can generate stylish, high-quality images by using user input (prompt) text. There are also large models with the ability to map and modify by uploading reference maps.

<span id="222-文生3d模型"></span>

#### 2.2.2 Culture 3D model

The current maturity of the Rensen 3D model is somewhat lower than that of the present, and I recommend a few 3D models that are now in the mainstream and that you can experience and try.

[**Tripo 3D**](https://studio.tripo3d.ai/home), [**Fast3D**](https://fast3d.io/zh), [**Luma AI - Genie**](https://lumalabs.ai/genie?view=create), [**Meshy AI**](https://www.meshy.ai/)

<span id="223-文生音频"></span>

#### 2.2.3 Textual audio

And the most interesting thing about Vincent's audio is that**ElevenLabs SFX **and **MusicGen**，

**ElevenLabs SFX v2** Launched by ElevenLabs, ALI Audio Research and Development, online:[https://elevenlabs.io/](https://elevenlabs.io/)

**MusicGen**It is a large model developed and opened up by Meta, the address of Github being:[https://github.com/facebookresearch/audiocraft](https://github.com/facebookresearch/audiocraft)

<span id="224-文生游戏"></span>

#### 2.2.4 Vincent Game

Rensen games are more difficult at the moment, and the JS game code generated by the universal large model, which is only the basic DEMO level, is difficult to commercialize.

Only LayaIdea is currently able to generate a prototype game, a simple game and commercial products for advertising.

More information can be found in the article on public domain: [https://mp.weixin.qq.com/s/8ANLuz4vcnexhoija9eumA](https://mp.weixin.qq.com/s/8ANLuz4vcnexhoija9eumA)



<span id="3代码辅助开发"></span>

## 3. Code-aided development

AI Application in the code area is one of the most direct directions for enhancing development efficiency. It not only supports the programmer in auto-comparison, function generation, code optimization, but also develops an intelligent programming environment with deep understanding and self-reforming capabilities.

<span id="11-代码辅助开发插件"></span>

### 1.1 CAD Plugins

The code-aid plugins were the first to be popular. AI Programming tool forms, the most representative of which is **GitHub Copilot**. It is based on a large-scale code training model that allows for automatic completion, re-engineering and comment recommendations when entering the code in a developer, which greatly improves the coding efficiency.

And then there was a multiplicity of similar functions in the country. AI Programming plugins, such as: CodeBuddy for tweaking, Baidu Committee, etc.

These plugins can be installed in the encoded environment in the form of vscode plugins, which can be based on context-based automatic completion of codes, generation of functions, documents, heavy build sessions, etc. are more practical tools for efficiency enhancement.

<span id="12-深度辅助开发的编辑器"></span>

### 1.2 Editor for in-depth assistive development

Unlike traditional plugins, **Smart Editor (Agentic IDE)** is a higher level of co-development AI. It is no longer just a "code recommendation tool", but rather a more comprehensive contextual understanding and mission planning capability **AI programming partner**.

The most representative of these products is **[Cursor](https://www.cursor.com/)**.

Cursor 's open source-based VS Code architecture, which combines AI smarts (Agent) functions, has the ability to think in depth. It can:

- Global understanding of project structure and dependency;
- Adding or modifying code files in accordance with natural language instructions;
- Implementing multistep logical reasoning and code generation;
- Functional overlaps with Bug restoration, etc. to support large projects.

The presence of this editor marks AI From Code Support to Code Synergy.

Domestic smart body coding platform products similar to Cursor are also developing rapidly, for example under the by-line flag [Trae](https://www.trae.cn/) and Alibaba under the flag [Qoder](https://qoder.com/).

It is recommended that you download it.



## 4、MCP

MCP (Model Context Protocol, Model Context Protocol) is an open-standard agreement developed by Anthropic to standardize large language models (e.g., large language models). LLM The interaction with external data sources, tools and applications is considered to be the USB-C interface in the AI community.

Its core strengths are to break the "fragmentation" barrier between AI and external resources through a unified agreement, to achieve "one-time development, multi-end fit", to significantly reduce the integration complexity of AI applications with data sources/tools; to support real-time data interactions and multitool synergies and to enhance the accuracy and flexibility of AI's response in the real-time landscape;

MCP has now become the mainstream agreement in the AI field, supported by such scientific and technical giants as Google, Notion, Figma and OpenAI, and applied to multiple scenarios such as cross-bank analysis, 3D design, smart agenda generation, etc.

LayaAir3 In -IDE, collaborative development of AI smarts based on the MCP agreement has been supported.

MCP plugin address and instructions for the LayaAir engine: [https://store.layaair.com/info.php?id=10326](https://store.layaair.com/info.php?id=10326)