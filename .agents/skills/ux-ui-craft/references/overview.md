# ux-ui-craft · 总览与阅读地图

> 版本 **4.5.0** · **统一 UX/UI 架构与状态触发引擎**（精简 `SKILL.md` 四支柱三泳道调度台 + 零依赖结构化检索脚本 + 分层按需参考手册）。  
> **用法**：永远先读 [`../SKILL.md`](../SKILL.md) 判定任务属于 **泳道 A（新建/整页改版）/ 泳道 B（局部功能/组件迭代）/ 泳道 C（只读审查）**；只有泳道 A（及局部 L2 重构）才运行 `scripts/query-cards.mjs` 精准召回 1 套原型 + 2–5 张卡，**不要把 222 张卡一次性全读进上下文，也不要在泳道 B 杀鸡用牛刀**。

## 1. 一句话定位

**UX 优先、四支柱闭环的统一 UX/UI 设计与审查引擎**：将 **① 规则与地基**（Gate S / WCAG）→ **② 方向与品牌隔离**（Gate A / B1 + Portal 品牌锁定）→ **③ 形态组装、手感与连续性**（10 套整页原型 + 222 张索引卡 / 工作台直接操纵标准 / Gate M）→ **④ 独立双镜头终审**（UX 启发式 6 问 + 7 维视觉终审 / Gate B2）串联为单一可执行闭环。

## 2. 相比传统“禁止清单型”UI Skill 的差异

| 维度 | 传统 UI Skill | `ux-ui-craft` v4.5.0 |
| --- | --- | --- |
| 任务缩放 | 全流程一锅煮，小改动也被重流程拖慢 | **三条任务泳道**：Create 走整页原型与形态卡；Fast-Track Iterate 直抓工作台惯例与直接操纵手感；Audit 强制红队只读 |
| 核心驱动 | 列出禁用套路 + 模糊审美词 | **正向形态语法**（`Structure × Interaction × Evidence × Craft`）+ **呼吸感五杠杆** + **Portal vs Operate 品牌隔离** |
| 设计点利用 | 堆在大文档里靠 AI 自觉参考 | **状态触发 + `query-cards.mjs` CLI**，按 Surface/内容类型/任务毫秒级召回 1–5 张卡 + `[TOKEN_REMAP]`/`[VOLUME]` 自动清洗 |
| 终审门禁 | 重视觉轻 UX，Builder 自写自吹 | **双镜头独立终审**：先过 `Lens 0` UX 启发式与产品常识 6 问，再过 7 维画家视觉终审 + 实机证据门槛 |

## 3. 文件地图与按需加载顺序

| 层次 | 文件 | 解决什么 | 何时读 |
| --- | --- | --- | --- |
| 入口 | [`../SKILL.md`](../SKILL.md) | 四支柱优先级、**三条任务泳道**、检索命令、按需地图、5 问自查（精简调度台） | 每次开始 |
| 索引 | [`cards-index.json`](cards-index.json) | 222 张索引卡的结构化检索元数据（由 `scripts/build-index.mjs` 从卡库自动生成） | 由 `query-cards.mjs` 读取，无需手读 |
| 原型 | [`page-archetypes.json`](page-archetypes.json) | 10 套非业务相关整页组装原型（有序槽位 / 极性节奏 / 防冲突红线） | 由 `query-cards.mjs --archetype` 读取 |
| 工具 | [`../scripts/query-cards.mjs`](../scripts/query-cards.mjs) | 按原型 / Surface / Content / Task / Structure / Interaction / Style 检索 | **Stage 3 必执行** |
| 工具 | [`../scripts/build-index.mjs`](../scripts/build-index.mjs) | 扫描 `design-points/01..07-*.md` 重建 `cards-index.json` | 增删改卡后 |
| 工具 | [`../scripts/validate-skill.mjs`](../scripts/validate-skill.mjs) | 校验 0 断链、版本一致、`SKILL.md` 体积预算、222 卡与原型引用完整 | 修改 skill 后 |
| 工具 | [`../scripts/audit-ui.mjs`](../scripts/audit-ui.mjs) | 可移植 TSX/CSS 静态检测（裸色值/小输入框/缺减弱动效/跨表面泄漏/软底比例） | **Stage 5 / Gate B2 必跑** |
| 配方 | [`design-recipes.json`](design-recipes.json) | 8 套视觉方向配方（字体配对 / 流体字阶 / 色板温度 / 圆角人格 / 色彩契约 / 8 精修动词） | 新建无品牌项目起步时 |
| 0 | 本文件 `overview.md` | 定位、文件地图、术语、冲突裁决、维护约定 | 第一次使用或维护时 |
| 1 | [`design-system-and-tokens.md`](design-system-and-tokens.md) | Stage 0.5 Foundation Audit / Decision / Contract / Gate S | 旧项目/改 token/大建前 |
| 2 | [`ux-architecture-playbook.md`](ux-architecture-playbook.md) | Stage 1 UX/IA、§6.5 交互形式、§6.6 Focus、§6.7–6.10 真实场景/WCAG、§9 门卫规范 | Create/Optimize/Redesign |
| 3 | [`surface-component-playbook.md`](surface-component-playbook.md) | 多 Surface 边界、Utility、单组件 8 状态、Operate/Workbench 壳层与移动端 | 多 Surface/后台/组件/移动 |
| 4 | [`optimization-playbook.md`](optimization-playbook.md) | 八维诊断、L1–L4、§4.3 审美上限升级、§4.4 整体视觉方向升级、报告模板 | Optimize/Redesign/Audit |
| 5 | [`modern-craft-floor.md`](modern-craft-floor.md) | Direction Plan、2026 AI 套路、Hard Floor、例外协议、Gate 0–4 与 §5 UI Rubric | Gate B1 / B2 视觉审查 |
| 5.15 | [`visual-direction-and-materiality.md`](visual-direction-and-materiality.md) | **视觉方向 7 决定因素 + 数字材质语言**（饰面/边界/光影/倒角/触觉物理与互斥） | 定调视觉方向与材质时 |
| 5.2 | [`color-direction-playbook.md`](color-direction-playbook.md) | 高明度微染画布、墨色透明阶梯、单强调色统治、去胶囊状态与五轴主题人格 | 定调色彩方向/去模板感时 |
| 5.25 | [`image-art-direction.md`](image-art-direction.md) | 去 AI 感编辑摄影五条红线（物理光学 / 负空间 / 单向光 / 三不拍 / 极性锁定） | 生成或筛选配图提示词时 |
| 5.3 | [`anti-cheapness-critique.md`](anti-cheapness-critique.md) | **Stage 5 双镜头终审**：UX 启发式 6 问 + 7 维画家镜头 / 定级处方 / PASS·REWORK 门禁 | **每次完稿与纯审查必读** |
| 5.4 | [`before-after-patterns.md`](before-after-patterns.md) | 常见反模式前后对照与多断点视觉自检清单 | Stage 4–5 复盘与验收 |
| 5.5 | [`motion-and-choreography.md`](motion-and-choreography.md) | Stage 2.5 Motion Plan、反馈/连续性/编排、减弱动效、Gate M | 任何动效/切换/浮层/滚动 |
| 6 | [`design-model.md`](design-model.md) | **设计模型唯一权威**：Region Profile / 4 槽位 Form Grammar / Region Inventory / 无卡兜底 | **Stage 3 第一步必读** |
| 6.2 | [`page-archetypes.md`](page-archetypes.md) | 10 套非业务相关整页组合蓝图与 5 条组装铁律 | 新建/重排整页节奏时 |
| 6.5 | [`content-type-routing.md`](content-type-routing.md) | 14 类内容类型 × Surface 速查表与对应 `query-cards.mjs` 命令 | **Stage 3 检索速查** |
| 7 | [`core-design-points.md`](core-design-points.md) | 30 条工艺准则（质量镜头）+ 反默认公理（31 号条款） | 形态选定后细化与校验 |
| 8 | [`design-points/overview.md`](design-points/overview.md) + 7 维度文件 | 222 张形态与元素卡原始正文（202 区域 + 20 工作台/状态/元素） | 仅通过 `query-cards.mjs --slug` 精确读取 |

## 4. 关键术语

- **Region Profile（区域画像）**：`Surface × Content Kind × User Task × Volume & State × Constraints`。
- **Form Grammar（形态语法）**：`Structure Anchor × Interaction Model × Evidence Layer × Craft Treatment` 四个正交槽位。
- **Form Cards（形态与元素卡，222 张）**：去品牌、去行业的构图与元素实例（202 区域 + 20 工作台/状态/元素），可整卡参考也可只借单个槽位；通过 `cards-index.json` 100% 可检索。
- **Dual-Lens Critique（双镜头终审）**：完稿后切换红队只读视角，先过 UX 启发式与产品常识 6 问（品牌隔离/入口位置/静止锚点/直接操纵/可逆路径/真机证据），再过 7 维画家视觉终审，输出 `FATAL/MAJOR/MINOR` 处方并强制返工归零。
- **Page Archetypes（整页组装原型，10 套）**：定义章节顺序、极性交替、动效预算、槽位门槛与防冲突红线的纯提示词蓝图；通过 `page-archetypes.json` 可查询。
- **Craft Criteria（工艺准则，30 条）**：质量镜头（焦点/比例/空间/字体/色彩/动效/状态/文案/适配/系统），只校验不选形态。
- **Region Inventory（区域形态清单）**：逐区域记录画像、形态槽位、召回卡或 `plain-by-intent` 理由的过程产物。
- **Gate S / A / B1 / M / B2（B2-P）**：Design System / UX Focus / Visual Direction / Motion & Continuity / Visual Craft & Render（或 Prompt-only 规格评审）五道独立门卫。

## 5. 维护约定

- **为什么有 `scripts/`**：本 skill 的检索对象达到 222 张卡、体量 600+ KB；无脚本仅靠自然语言检索会导致超过一半卡片沦为孤岛、上下文被无关卡污染。零依赖 Node 脚本负责建索引、按状态与整页原型精确召回、静态检测与校验完整性。
- **单源真相**：卡片正文只留在 `references/design-points/01..07-*.md`；`references/cards-index.json` 由 `scripts/build-index.mjs` 派生，严禁手改 JSON。
- **校验门禁**：每次增删改卡片或调整文档后，必须运行 `node .agents/skills/ux-ui-craft/scripts/build-index.mjs && node .agents/skills/ux-ui-craft/scripts/validate-skill.mjs`（保证 0 断链、版本统一、`SKILL.md` ≤18 KB、222/222 全索引与原型引用 100% 合法）。
