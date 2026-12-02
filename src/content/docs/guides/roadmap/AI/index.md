---
title: "AI开发路线"
description: "面向希望用 AI 提升 LayaAir3 开发效率的开发者：从 AI 协同认知、LayaAir MCP、命令行自动化，到 AIGC 内容生产的完整学习路径。"
slug: "guides/roadmap/ai"
---

这条路线面向希望在 LayaAir3 项目中引入 AI 的开发者与团队。目标不是“让 AI 替代你写完整游戏”，而是建立一套**可复用的 AI 协同工作流**：减少 API 幻觉、缩短 IDE 学习成本、加速原型与内容生产。

:::tip[适合谁]
- 已能使用 LayaAir3 做基础开发，希望用 AI 提升编码与搭建效率
- 团队希望降低“必须熟悉 LayaAir 才能上手”的招聘门槛
- 想用 AI 辅助生成资源、搭建场景、编写脚本，并愿意做结果验收
:::

:::caution[不适合当作]
- 纯编程入门路线 → 先走 [程序新手路线](/guides/roadmap/beginner/)
- Unity/Cocos 迁移对照 → 走 [Unity/Cocos迁移路线](/guides/roadmap/migration/)
:::



## AI 协同在 LayaAir3 中的能力层次

可以先按“能力层次”理解，再决定从哪一层开始：

| 层次 | 代表工具 | 主要解决什么 |
|---|---|---|
| **引擎协作层** | [LayaAir MCP](/basics/developmentenvironment/layaair-mcp/) | AI 查询指定引擎版本的 API，并操作项目、场景、节点、资源和预制体 |
| **命令行自动化层** | [LayaAir CLI](/basics/developmentenvironment/cli/) | 脱离 GUI：创建/预览/构建/校验/跑脚本，适配 Agent 与 CI |
| **AIGC 资源层** | [AIGC 工作台](/basics/developmentenvironment/aigc-workbench/) | 在浏览器或 IDE 中生成、处理并导出 2D、3D 与音频资源 |

更广泛的 AI 形态（问答、AIGC 创作、代码助手、Agent）可先阅读 [AI协同开发环境](/basics/developmentenvironment/aigc/)。



## 学习地图（建议 1～3 周）



## 阶段 0：建立 AI 协同认知（0.5 天）

**目标**：知道 LayaAir 生态里有哪些 AI 能力，避免“只用通用大模型硬写引擎代码”。

- **建议阅读**
  - [AI协同开发环境](/basics/developmentenvironment/aigc/)
  - [LayaAir3引擎功能概述](/basics/)（第四节 AI 与协同开发）
  - [如何阅读 LayaAir 的 API](/basics/developmentenvironment/api/)

- **产出**
  - 明确团队要用的 AI 形态：编码辅助 / IDE 操控 / AIGC 资源生产
  - 一份“AI 使用边界”约定：哪些任务可交给 AI，哪些必须人工验收



## 阶段 1：LayaAir MCP 引擎协作（2～3 天）

**目标**：让 AI 基于真实的 LayaAir 版本查询 API，并用自然语言参与项目、场景和资源操作。

- **建议阅读**
  - [LayaAir MCP 开发指南](/basics/developmentenvironment/layaair-mcp/)
  - [包管理器与资源包导入](/ide/layapackage/pluginimport/)

- **关键动作**
  1. 根据引擎版本选择安装方式：LayaAir 3.4 安装「LayaAir 智能体」时会自动安装 MCP；LayaAir 3.3 或主要使用外部 AI 工具时可单独安装 LayaAir MCP
  2. 在 Codex、Claude Code、CodeBuddy、OpenCode 等外部工具中配置标准 HTTP MCP 地址
  3. 先验证指定版本的 API 查询，再完成创建节点、添加组件、保存预制体、运行场景和读取控制台等实际操作
  4. 对照编译、预览与场景变化验收 AI 的执行结果

- **产出**
  - 能让 AI 查询当前项目版本的接口，并生成可编译的 `Laya.Script` 示例
  - 一条可复现的“AI 驱动项目操作”流程
  - 团队共用的 MCP 接入与验收约定



## 阶段 2：LayaAir CLI 命令行自动化（1～2 天）

**目标**：让 AI / CI 在不启动 IDE 图形界面的情况下完成创建、预览、构建、校验与脚本执行。

- **建议阅读**
  - [AI命令行工具：LayaAir CLI](/basics/developmentenvironment/cli/)
  - Skills：[layabox/layaair-skills](https://github.com/layabox/layaair-skills)

- **关键动作**
  1. 安装 CLI（Node.js 20+），确认 `layaair --version`
  2. 用模板创建试验项目，并执行 `build web` / `validate`
  3. 为 Agent 安装 `layaair-skills`，验证其能选择正确命令与参数

- **产出**
  - 一条可复现的「CLI 创建 → 校验 → 构建」流水线
  - 团队共用的 CLI 版本与项目 `.laya` 版本对齐约定



## 阶段 3：AIGC 工作台（1～2 天，选修）

**目标**：在浏览器或 IDE 内使用 AIGC 工作台，完成游戏资源的生成、预览与导出。

- **建议阅读**
  - [AIGC 工作台](/basics/developmentenvironment/aigc-workbench/)
  - [LayaAir AI 专用教学网页](https://ai.layaair.com/index.html#/docs)

- **关键动作**
  1. 选择在线版，或在 IDE 中安装 LayaAir AI创作工作台
  2. 选择一种 2D 或 3D 资源类型并准备提示词、参考图或模型
  3. 检查参数与预计费用，生成并预览结果
  4. 导出资源并在 LayaAir 项目中验证效果

- **产出**
  - 至少一项由 AIGC 工作台生成并导入项目的资源
  - 记录有效的提示词、参数与人工修整步骤



## 阶段 4：AIGC 内容生产（按项目需要）

**目标**：用生成式 AI 加速美术与音频素材生产，并建立“生成 → 入库 → 引擎使用”的规范。

- **建议阅读**
  - [AI协同开发环境](/basics/developmentenvironment/aigc/)
  - 美术入库规范可参考 [美术路线](/guides/roadmap/artist/) 阶段 1

- **常见场景**
  - 文生图：背景、UI 草图、贴图灵感
  - 文生 3D：原型模型（需二次修整）
  - 文生音频：音效、配乐草稿

- **产出**
  - 一份 AIGC 资源规范：命名、尺寸、格式、是否需人工修图
  - 至少 1 组“AI 生成 → 导入 LayaAir → 场景验证”的样例



## 阶段 5：团队工作流与验收（持续）

**目标**：把 AI 协同变成稳定流程，而不是个人技巧。

- **建议实践**
  - **版本锁定**：项目引擎版本、MCP 能力与文档分支保持一致
  - **分层验收**：AI 生成代码 → 编译通过 → 运行预览 → 性能/兼容性检查
  - **分工清晰**：AI 搭场景与写样板代码；人负责架构、关键逻辑与上线验收
  - **知识沉淀**：把高频 Prompt、常见纠错写进团队 Wiki

- **产出**
  - 团队 AI 协同规范（工具链、Key 管理、验收清单）
  - 每周复盘：哪些任务 AI 省时最多，哪些仍需人工



## 推荐工具组合

| 你的场景 | 建议组合 |
|---|---|
| 只会写代码、不熟 IDE | LayaAir MCP |
| 希望生成游戏资源 | AIGC 工作台 + 项目资源规范 |
| Agent / CI 高频构建发布 | LayaAir CLI + layaair-skills |
| 独立开发者快速原型 | LayaAir MCP + CLI + Cursor Agent + AIGC 工作台 |
| 团队降本增效 | LayaAir MCP（查询与操作）+ CLI（自动化）+ AIGC 工作台（资源生产） |



## 你现在应该从哪开始？

- 如果你主要卡在 **AI 写错 API 或不会操作项目**：先做 **阶段 0 + 阶段 1（LayaAir MCP）**
- 如果你要做 **自动化构建 / Agent 无 GUI 开发**：优先 **阶段 2（CLI）**
- 如果你希望 **生成 2D、3D 或音频资源**：进入 **阶段 3（AIGC 工作台）**
- 如果你还要建立稳定的 **资源生产流程**：叠加 **阶段 4**，并对照 [美术路线](/guides/roadmap/artist/)

把 AI 当作“带 LayaAir 知识的协作者”，而不是“自动写完整游戏的黑盒”，收益会最稳定。
