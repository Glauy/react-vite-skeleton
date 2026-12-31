# 文档

本骨架的文档采用意图式结构：**guides 怎么做事、reference 查事实、decisions 为什么**。项目简介见根 [README](../README.md)，开发约定见 [AGENTS](../AGENTS.md)。

## guides — 我要完成什么

| 文档 | 内容 |
| --- | --- |
| [01-getting-started.md](guides/01-getting-started.md) | 从骨架落地新项目：复制、替换身份与示例页面、换主题、开始写业务 |
| [guides/README.md](guides/README.md) | 指南索引与新增约定 |

## reference — 查具体事实

| 文档 | 内容 |
| --- | --- |
| [architecture.md](reference/architecture.md) | 目录、分层、依赖方向、主题与动效状态流、扩展步骤与脚本 |
| [design-system.md](reference/design-system.md) | 三层令牌体系、双表面词汇与配对约束、动效与连续性规则、组件规格与交互 |
| [themes.md](reference/themes.md) | 主题推导方法 + Portal / Admin 各自的浅色 / 暗色值、结构令牌与预览色板 |
| [current-state.md](reference/current-state.md) | 当前运行方式、阶段、验证记录与已知限制（落地后替换） |
| [reference/README.md](reference/README.md) | 参考索引与各文档的更新时机 |

## design — 设计依据与业界参考

| 文档 | 内容 |
| --- | --- |
| [design/README.md](design/README.md) | 设计文档索引与新增约定（长文模型分析 + 提示词子目录） |
| [design/prompts/README.md](design/prompts/README.md) | 执行级设计原则提示词索引（`*-prompt.md`，每条 300–500 字，可直接喂给 AI） |
| [design/thinking/README.md](design/thinking/README.md) | 设计师思考方式（五步推理）与站点审查方法（六视角）提示词索引 |
| [01-color-family-model.md](design/01-color-family-model.md) | 颜色家族模型：四家族骨架评估、Material 3 / Radix / Apple / Carbon / Atlassian / Primer / shadcn / Ant / Stripe 的拆分方式、缺的家族与推荐的六组 + 工具层模型 |
| [02-current-token-audit.md](design/02-current-token-audit.md) | 当前 Admin / Portal 颜色令牌清点、别名与撞色、与六组模型的差距、页面层级疲劳的 token 外成因、改造同步清单 |
| [03-token-naming.md](design/03-token-naming.md) | 令牌词表统一记录：从四套说法到一套角色词、四条命名原则、全量改名映射、唯一词表来源与同名绑定守卫 |

## decisions — 为什么这样设计

| 文档 | 内容 |
| --- | --- |
| [decisions/README.md](decisions/README.md) | 四段式决策记录规则与索引 |
| [0001-foundation-repair-and-dual-surface.md](decisions/0001-foundation-repair-and-dual-surface.md) | 地基限定修复与 Portal / Admin 双页面范式（共用令牌部分已被 0002 取代） |
| [0002-split-portal-admin-token-layers.md](decisions/0002-split-portal-admin-token-layers.md) | Portal 与 Admin 拆分独立表面令牌层：三层令牌、表面作用域、命名空间守卫与分叉校验 |
| [0003-motion-and-choreography.md](decisions/0003-motion-and-choreography.md) | 动效作为独立第三层：动效契约令牌、View Transition / 保活退场 / FLIP / 滚动揭示、减弱动效与骨架区域扩充 |
| [0004-overlay-primitives-and-flat-settings.md](decisions/0004-overlay-primitives-and-flat-settings.md) | 浮层原语族与扁平化设置窗口：模态内核 `useModalOverlay`、五种浮层原语的分工、`usePresence` 时序修复与 Admin 落地 |
| [0005-admin-paper-themes-reset.md](decisions/0005-admin-paper-themes-reset.md) | Admin 配色重置：三种纸面温度 × 三种主色、共用明度骨架、主色与三级文字下限与 `check:ui` 结构护栏 |
| [NNNN-template.md](decisions/NNNN-template.md) | 决策记录模板 |

> 可选目录（如 `design/`、`research/`、`adjustments/`）第一次有真实内容时再建，不预建空目录。不建 `notes/`、`misc/`、`temp/` 之类的杂物目录。
