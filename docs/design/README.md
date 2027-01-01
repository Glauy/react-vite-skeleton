# Design 索引

设计原则、业界参考与审查结论：**为什么这样设计颜色 / 层级 / 节奏**，以及对照成熟体系得出的差距与候选方案。这里只沉淀可复用的判断依据，不记录逐日改动流水（流水见 `reference/current-state.md` 与工作日志）。

- 根目录长文用 `NN-kebab-case.md` 编号递增；提示词子目录用 `<主题>-prompt.md`、正文 **300–500 字**、结构为「【标题】+ 规范正文 + 专业术语」，保证能整篇复制给 AI。
- 事实性令牌值与组件规格仍以 `docs/reference/` 为准；本目录结论落地为代码时，必须同步更新 `reference/themes.md`、`reference/design-system.md` 与校验脚本。
- 新文档在本页登记，并在 [docs/README.md](../README.md) 的 design 区块登记。

| 文档 | 回答什么 |
| --- | --- |
| [01-color-family-model.md](01-color-family-model.md) | 颜色系统按“角色家族”而非色相数量组织：四家族骨架是否够用、Material 3 / Radix / Apple / Carbon / Atlassian / Primer / shadcn / Ant / Stripe 各家怎么拆、缺的是哪几组（Secondary 与 Tertiary 分离、Container 浅底层、Neutral Variant、Data Viz、工具层） |
| [02-current-token-audit.md](02-current-token-audit.md) | 本项目 Admin / Portal 现有颜色令牌清点（数量、色相、别名与撞色）、与六组模型的差距、页面层级疲劳的 token 外成因，以及改造前必须同步的守卫脚本与文档 |
| [03-token-naming.md](03-token-naming.md) | 已落地的词表与分层统一：同义词翻译与退化映射的消除、四条命名原则、改名映射、唯一词表来源与同名绑定守卫；Admin 色值替换见 [01](01-color-family-model.md) §6 |

## 提示词子目录

- [prompts/](prompts/README.md)：执行级设计原则提示词（颜色角色、层级明度、KPI、状态徽标、去模板说明书），直接约束 AI 的输出。
- [thinking/](thinking/README.md)：设计师思考过程与站点审查视角提示词（五步设计推理、六视角专业审查、资深设计师八维评估总纲），让 AI 学会设计师的推理方式而不是只背结论。
