# 设计模型（Design Model）：区域画像 → 形态语法 → 精准检索 → 工艺校验

> 版本 **4.5.0**。**Stage 3 第一步必读**。本文件是「区域该长成什么形态」的唯一权威；形态卡、检索工具与工艺准则各管一段，不互相替代。  
> 一句话：**先描述区域（Region Profile），再用四槽位语法组合形态（Form Grammar），通过 `scripts/query-cards.mjs` 精准检索形态卡（222 张：202 区域 + 20 工作台/状态/元素）作为样例或单槽位灵感，最后用 30 条工艺准则校验并落进 Region Inventory。**

## 0. 为什么需要这套模型

旧组织方式把四种不同知识混在一起，导致 AI 执行时出现三种典型失败：

| 混在一起的东西 | 实际是什么 | 失败表现 |
| --- | --- | --- |
| “设计点”清单 | 工艺准则（做得好不好） | 被当成形态选择器，选完 4–8 条仍然不知道区域该长什么样 |
| 222 张参考卡 | 别人组合好的形态与元素样例 | 没索引、一半以上成孤岛；非展示区域（规范/设置/数据表）搜不到就退回默认 HTML |
| 零散选型表 | 局部经验查表 | 覆盖不了常见内容类型，也缺少 Surface / 动效 / 拼贴过滤 |
| 区域形态本身 | 从未被单独建模 | AI 默认沿用 `<dl>` / `<ul>` / `<table>` / 等大圆角卡片网格 |

本模型彻底拆清这四层，并接上 [`cards-index.json`](cards-index.json) 与 [`../scripts/query-cards.mjs`](../scripts/query-cards.mjs)，让 AI 在**命中区域状态时自动精准召回**。

## 1. 五个概念与边界

```text
Region Profile（区域画像）         —— 输入：Surface / 内容类型 / 用户任务 / 体量状态 / 约束
        │  按 content-type-routing.md 触发检索命令
        ▼
query-cards.mjs + cards-index.json —— 召回：3-5 张去污染候选卡（或无卡兜底）
        │  槽位借用 / 组合
        ▼
Form Grammar（形态语法）           —— 解空间：Structure × Interaction × Evidence × Craft
        │  参考样例
        ▼
Form Cards（222 张形态与元素卡）  —— 样例：design-points/01..07-*.md（可只借一个槽位）
        │  质量校验
        ▼
Craft Criteria（30 条工艺准则）    —— 镜头：core-design-points.md（01–30）
        │  落盘验收
        ▼
Region Inventory（区域形态清单）   —— 过程产物：每个区域的画像 + 形态 + 召回卡 + 清洗说明
```

**模型公理（贯穿全部文档）**

- **L1 形态必须被显式选择，不能默认继承 HTML**：`<dl>` / `<ul>` / `<table>` / `<p>` / `<form>` 只是待定语义标签，不是最终形态；使用前必须在 Region Inventory 给出形态槽位或 `plain-by-intent` + 理由。
- **L2 平铺是合法形态，不是失败**：合法性由 `Surface × User Task` 决定（Read 文档 / 法务 / 设置说明合法；Persuade / Experience 禁止未声明平铺）。
- **L3 卡片是样例，不是模板**：可以只借一张卡的某一个槽位（如叠层结构、逐项采纳交互或编号发丝证据层），绝不照搬来源表皮或字面色。
- **L4 工艺准则不选形态，只校验形态**：`core-design-points.md` 的 01–30 条用于形态确立后的焦点、比例、留白、字体、色彩、动效与无障碍把关。
- **L5 没有整卡匹配时按四槽位合成**：严禁用“没搜到卡”退回默认 HTML；走 §8 无卡兜底协议。
- **L6 召回必过清洗**：命中卡片携带的 `[TOKEN_REMAP]`、`[LOOP_GUARD]`、`[SURFACE_GUARD]`、`[VOLUME]` 警告必须在落地前逐条消化。

## 2. Region Profile（区域画像）

| 字段 | 取值 | 说明 |
| --- | --- | --- |
| **Surface** | `persuade` / `experience` / `operate` / `read` / `utility` | 决定密度、自由度、动效预算与检索过滤参数 |
| **Content Kind** | 规范/规则、数据表、表单/设置、状态、文档/FAQ、搜索/筛选、账户/计费、活动/通知、分析/指标、引导/步骤、定价/对比、媒体/画廊、时间线、首屏/收尾 | 对应 `query-cards.mjs --content` 参数（见 [`content-type-routing.md`](content-type-routing.md)） |
| **User Task** | `orient` / `locate` / `compare` / `verify` / `operate` / `read` / `decide` / `browse` | 一个区域只留 1 个主任务 |
| **Volume & State** | `0 / 1 / 多`；空 / 加载 / 错 / 成功 / 部分 / 无权 / 离线 | 决定是否满足卡片的 `[VOLUME]` 门槛及状态覆盖 |
| **Constraints** | 严禁循环 / 严禁拼贴 / 严格 Token / 性能与 a11y 预算 | 对应 `--no-loop`、`--no-collage` 等检索过滤器 |

## 3. Form Grammar（四槽位形态语法）

1. **Structure Anchor 结构锚点（空间怎么组织）**：`stack`（叠层）· `steps`（步骤）· `index`（编号索引）· `matrix`（矩阵/对照轴）· `timeline`（时间轴）· `grid`（网格）· `split`（分栏/分屏）· `tree`（目录树）· `canvas`（画布/工作台）· `bento`（非对称 Bento）· `dock`（缩略尺/底栏）· `band`（通栏/宣言带）。
2. **Interaction Model 交互模型（用户怎么动）**：`read`（阅读/滚动）· `select`（切换/联动）· `expand`（展开/手风琴）· `filter`（筛选/搜索）· `drag`（拖拽/擦拭）· `edit`（行内编辑/实时计算）· `adopt`（逐项采纳/勾选）· `simulate`（运行/预览）· `scroll-choreography`（滚动编排）。**单区域只选 1 个主交互，键盘可达。**
3. **Evidence Layer 证据层（凭什么可信/可核对）**：取值/数量 · 状态（通过/失败/待处理）· 来源/守护（文件/脚本/规则/时间）· 差异（前后/版本对比）· 下一步行动。不要只有形容词解释句。
4. **Craft Treatment 工艺处理**：由 [`core-design-points.md`](core-design-points.md) 的 01–30 条准则与 [`modern-craft-floor.md`](modern-craft-floor.md) 约束（字体角色、语义色、呼吸感五杠杆、动效节奏、响应式折叠）。

## 4. Surface 预算

| Surface | 密度 | 检索默认过滤器 | 动效预算 | 平铺（`plain-by-intent`） |
| --- | --- | --- | --- | --- |
| `persuade` / `experience` | 舒展 | 按品牌调性选加 `--no-collage` / `--no-loop` | 可有 1 个编排时刻 | **禁止未声明平铺** |
| `operate` | 紧凑 | **强制** `--surface operate --no-loop --no-collage` | 只做反馈与连续性 | 仅限局部设置说明 |
| `read` | 可读优先 | `--surface read --no-loop --no-collage` | 只做反馈与进度 | 合法默认（需声明） |
| `utility` | 极简 | `--surface utility --no-loop --no-collage` | 即时 | 合法默认 |

## 5. Form Cards（222 张形态与元素卡）检索方式

1. 卡片正文位于 [`design-points/overview.md`](design-points/overview.md) 下的 7 个维度文件；全量 222 张卡的结构化索引位于 [`cards-index.json`](cards-index.json)；10 套整页组装原型位于 [`page-archetypes.md`](page-archetypes.md)。
2. **先按画像检索，再拉取 1–2 张完整配方**：
   ```bash
   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --surface operate --content spec --no-loop --no-collage --limit 4
   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --slug heron-banchi-pattern-audit
   ```
3. **跨槽位借用示例**：规范区可借 `teepin-portapu-stack-promises` 的「叠层结构 + 参数面板」、`heron-banchi-pattern-audit` 的「逐项核对 + 采纳交互」或 `crevo-qiongtong-cobalt-wireframe-ledger` 的「编号发丝证据列表」。

## 6. Region Inventory（区域形态清单模板）

| 区域 | Surface | Content Kind | User Task | 默认实现 | Structure | Interaction | Evidence | 召回卡 / 准则 | 备注 / 清洗 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `#system` 规范 | Persuade | 规范/规则 | 定位 + 核对 | 两列 `dl` | `stack` 三层叠层 | `select` 选择切换 | 令牌取值 + 守护脚本 | `teepin-portapu-stack-promises` / 准则 09、12 | 已 remap 语义色 |
| 设置 · 外观 | Operate | 表单/设置 | 操作 + 预览 | 表单行 | 分组 `split` | `edit` + `select` | 当前值 + 保存状态 | 准则 17、19 | — |
| 帮助文档正文 | Read | 文档 | 阅读 + 查阅 | 标题 + 段落 + 目录 | `index` + `tree` | `read` | 锚点 + 更新时间 | 准则 07、11 | `plain-by-intent`：查阅优先 |

规则：每个区域必须有行；默认实现是 `dl` / `ul` / `table` / `p` / `form` 必须换成语法组合或写明 `plain-by-intent` + 理由；选定机制写成可验收动作，不写“更高级一点”。

## 7. Content Kind → 形态建议与检索入口

完整 14 类路由表及可直接复制的 `query-cards.mjs` 命令见 [`content-type-routing.md`](content-type-routing.md)。常用锚点示例：
- **规范 / 规则**：`teepin-portapu-stack-promises`、`heron-banchi-pattern-audit`、`longeva-clinical-step-compare`、`crevo-qiongtong-cobalt-wireframe-ledger`
- **数据表 / 账本**：`goodgarms-borderless-value-matrix`、`heron-gongdu-budget-ledger`
- **搜索 / 筛选**：`northeasttomato-sku-catalog-grid`、`ui8-dark-asset-filter-grid`、`goodgarms-typographic-cloud`
- **首屏 / 宣言**：`design-points/01-hero-stage.md`、`design-points/06-narrative-footer.md`（优先用 `--content hero|footer` 检索）
- **分析 / 指标**：`longeva-biomarker-sample-card`
- **引导 / 步骤**：`brightpath-shiyue-staggered-steps-guarantees`、`markfolio-yanzhi-process-deck`
- **定价 / 对比**：`freshfold-pricing-ledger`、`goodgarms-borderless-value-matrix`
- **媒体 / 画廊**：`filip-yinjian-proof-sheet-matrix`、`filip-qixu-sheet-strip-morph`、`filip-yinjian-filmstrip-inspector`
- **时间线 / 文档 / 活动**：`oven-zhuoyi-split-timeline`、`northeasttomato-cannery-faq-modal`、`crevo-jizhen-chat-bubbles-quotes`

## 8. 无卡兜底协议（Compose when no card fits）

1. 写清画像：`Surface + Content Kind + User Task + Volume & State`。
2. 选 1 个 `Structure Anchor`（叠层 / 步骤 / 编号 / 矩阵 / 时间轴 / 分栏 / 目录）。
3. 选 1 个 `Interaction Model`（键盘可达，Tab / 方向键 / Home / End / Esc）。
4. 定 `Evidence Layer`（取值 / 状态 / 来源或守护 / 时间 / 数量 + 必要异常态）。
5. 用 [`core-design-points.md`](core-design-points.md) 的 01–30 条工艺准则过一遍焦点、比例、留白、字体、色彩、动效、移动与无障碍。
6. 写清「不做什么」（不堆装饰、不加死令牌、不为装置而装置）。
7. 仅 Read / 法务 / 设置说明允许标 `plain-by-intent` 平铺。

## 9. 反模式与 Gate B2 抽查

- **跳过检索直接写 HTML**：无 Region Inventory 行、无 `query-cards.mjs` 召回、无 `plain-by-intent` 声明。
- **盲搬营销拼贴到后台**：`Operate` 未加 `--no-collage --no-loop` 召回并照搬了贴纸/回形针/跑马灯。
- **忽略清洗警告**：把 `[TOKEN_REMAP]` 的字面色词直接写成硬编码颜色，或在 `[VOLUME]` 不足时编造假数据。
- **Read 强加表演 / 只有形容词没有证据**。
- Gate B2 抽查：Persuade/Experience 无未声明平铺；Operate 可扫描定位带状态；所有交互键盘可达、减弱动效内容完整可见；320/390/768/1440 无横向溢出。

## 10. 视觉品味与令牌边界门禁（防「干净但廉价」）

交互结构正确不等于页面精致。交付前需配合 `scripts/audit-ui.mjs` 守住四条品位底线（细则不再重复抄写，按对应单一权威文档执行）：

1. **令牌边界与品牌锁定**：各表面维持独立词表与取值（Portal 锁定唯一品牌色，Operate 才可切换主题），共享原语只消费抽象契约角色（详见 [`surface-component-playbook.md`](surface-component-playbook.md) §0.2）。
2. **微染画布与单一强调色**：拒绝默认 Tailwind 蓝灰（`#2563eb` / `#f8fafc` / `#e2e8f0`）与彩色状态胶囊汤，同温墨阶与 1:1 单强调色细则见 [`color-direction-playbook.md`](color-direction-playbook.md)。
3. **去盒化与降噪预算**：用单向发丝线与微弱明度差替代套娃卡，元说明文案同屏最多 1 处（前后对照与多断点自检见 [`before-after-patterns.md`](before-after-patterns.md)）。
4. **节拍与双镜头终审**：整页节奏按 [`page-archetypes.md`](page-archetypes.md)，真实配图按 [`image-art-direction.md`](image-art-direction.md)，完稿过 [`anti-cheapness-critique.md`](anti-cheapness-critique.md) UX 启发式 + 7 维终审。

