# LayaAir API 参考

各版本的公开 API 数据由上游发布的 `LayaAir.d.ts` 提取，统一保存在此目录中。1.x 使用 [LayaAir 1.8.17 TypeScript SDK](https://ldc-1251285021.file.myqcloud.com/download/Libs/LayaAirTS_1.8.17.zip) 的公开声明生成一次性归档（原声明 SHA-256：`f26eb9307d5174d238f1e85f26db08b8d49c2b3c4a72cff390ab50dea70b07af`）。2.x 使用 IDE 2.13.8 的公开声明生成的一次性归档数据（原声明 SHA-256：`d2466da84796aaa59b8573b69b929d12e7e15125226ef6e8c3181346f28a6936`）。

- `versions/1.x.json`、`versions/2.x.json` 及 `versions/3.0.json` 至 `versions/3.4.json`：独立的版本清单，以接口名为键、12 位内容哈希为值，构建时组合为 `<接口名>-<哈希>.json`。
- `symbols/<接口名>-<12位哈希>.json`：接口的声明、中英文注释、成员和继承关系。英文注释使用紧邻原文的 `summary-en`、`value-en` 等字段，内容一致时复用原字段。同一份接口数据跨版本只存一份，内容变化时产生新的哈希文件。

版本由清单文件名确定，接口和成员数量在构建时统计。共享文件名使用 SHA-256 的前 12 位。更新时比较完整文件内容以识别冲突。声明文件、解析中间产物及生成的 HTML 均可在仓库之外或忽略的构建目录中生成。

## 更新 API

从 3.x 引擎的构建输出或对应历史 IDE 获取 `LayaAir.d.ts`，然后执行：

```bash
npm run api:update -- 3.4 /path/to/LayaAir.d.ts
```

更新时解析输入，自动复用相同哈希的接口 JSON，生成新的版本清单，并清理所有版本均未引用的文件。其他版本仍引用的共享数据继续保留。审查清单和新增 JSON 后即可构建。1.x 和 2.x 的归档清单和所引用的共享数据在 3.x 更新及清理期间保留。

## 日常构建

`npm run build` 同时生成全部指南与 API。API 构建直接读取版本清单和共享 JSON，生成静态 HTML 与目录、搜索索引，无需读取声明文件或执行 TypeScript 解析。

也可执行 `npm run api:build -- 3.4` 、`npm run api:build -- 2.x` 或 `npm run api:build -- 1.x` 单独生成选定版本的 API。各版本独立生成中英文 API，语言切换保留当前接口。3.x 英文从声明的英文注释提取，声明与原注释一致时可复用其他版本英文；缺少英文的内容标记为 Chinese source。1.x 和 2.x 英文注释在归档前已补译，复用了匹配的已有注释并使用 OPUS-MT 辅助翻译。离线预览支持查阅、目录筛选和联合搜索。

构建完成后，官网直接安装 `_book/docs/`。
