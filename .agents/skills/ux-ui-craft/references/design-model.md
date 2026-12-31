# 设计模型（Design Model）：原则推导空间骨架 → 数据拓扑定形 → 按需参考样例

> 版本 **4.6.0** · **泳道 A Stage 3 与局部 L2 形态推导的权威模型**。  
> **前置必读**：[`principles/core-design-principles.md`](principles/core-design-principles.md)（10 条不可豁免核心原则与 S0–S4 冲突仲裁）。  
> 一句话：**先用核心原则定空间骨架（重心、图底明度、接近律、字阶、色彩面积、材质 Z 轴），再用「任务 + 数据拓扑」选几何形态，最后按需检索形态卡（222 张）作为可改造、可否决的参考样例，落进 Region Inventory。**

## 0. 为什么把顺序改成“原则先行”

旧模型把「检索形态卡」放在 Stage 3 必执行的第一步，结果产生三个系统性偏差：

1. **样例反客为主**：AI 为了完成检索任务，把某张卡的局部长相（发丝竖线、压暗侧栏、固定圆点样式）当成目标页面的骨架，而不是从任务出发推导。
2. **没有命中就手足无措**：遇到常见后台概览、键值详情、简单表单时硬凑卡槽，或者走向另一个极端——为了“反平铺”给规格表强加叠卡装置。
3. **语义标签被污名化**：把 `<table>`、`<dl>`、`<ul>` 本身当成“低级默认”。实际上**平庸的是未设计的默认样式，不是语义 HTML 本身**；后台详情区用排版精良的描述列表、数据对比用表格，恰恰是专业设计的常态。

本模型把知识拆成四层各司其职：

```text
Core Principles（10 条核心原则，不可豁免）
        │  决定：主焦点、图底明度预算、分组距离、字阶反差、色彩面积、Z 轴材质
        ▼
Spatial Contract（原则空间契约，Stage 2 产物）
        │  与 Region Profile（Surface / 任务 / 数据拓扑 / 体量状态 / 约束）汇合
        ▼
Data Topology + Form Grammar（任务与数据拓扑定几何，原则定强弱与质感）
        │  ① 直接生成候选形态（默认路径，无需卡片）
        │  ② 按需参考 Form Cards / Page Archetypes（可选路径，仅借槽位）
        ▼
Principle Review & Sanitization（原则否决/改造 + 卡库清洗红线）
        │  落盘验收
        ▼
Region Inventory（区域形态清单：记录推导依据与参考槽位，不记录“必须命中哪张卡”）
```

**模型公理（L1–L6）**

- **L1 形态由任务、数据拓扑与原则显式推导，不由 HTML 默认样式或样例卡继承**：`<table>` / `<dl>` / `<ul>` / `<form>` 是合法的语义起点，但必须明确其排印、分组、对齐、状态与空间比例；不允许“浏览器默认什么样就交什么样”，也不允许为了反默认拒绝语义标签。
- **L2 平铺与开放布局的合法性由 Surface × User Task 决定，平铺本身不是罪**：Read 正文、法务条款、设置说明、Operate 台账与规格参数**天然适合干净的平铺/列表/表格**；`plain-by-intent` 是正当声明而非需要羞耻解释的豁免。Persuade / Experience 需要避免无叙事节奏的长篇平铺，但也以内容真实为先。
- **L3 参考卡与原型是样例（S4 最低优先级），不是模板**：可整卡参考、只借一个槽位（结构/交互/证据层）或完全不参考；**原则对样例拥有否决与改造权**，禁止照搬来源表皮、字面颜色或硬编码槽位顺序。
- **L4 核心原则既生成形态，也终审形态**：[`principles/core-design-principles.md`](principles/core-design-principles.md) 的 P1–P10 **不可“每次只挑 4–8 条”**；它们参与每一次空间决策。`core-design-points.md` 的 01–30 条则是场景技法与细化镜头，按需选用。
- **L5 无卡命中就是正常默认路径**：没有合适的卡时，直接走 §8「原则 + 数据拓扑推导协议」生成专业形态，不需要把它当“兜底事故”处理。
- **L6 参考卡必过双重清洗**：① 工具与样式清洗（`[TOKEN_REMAP]`、`[LOOP_GUARD]`、`[SURFACE_GUARD]`、`[PROP_ABSTRACT]`、`[VOLUME]`）；② 原则审查 `[PRINCIPLE_OVERRIDE]`（卡的明度/线条/状态局部违背当前原则契约时直接改写）。

## 1. Region Profile（区域画像）

| 字段 | 取值 | 说明 |
| --- | --- | --- |
| **Surface** | `persuade` / `experience` / `operate` / `read` / `utility` | 决定密度、交互耐心、动效预算与装饰自由度（见 §4） |
| **Primary User Task** | `orient` / `locate` / `compare` / `verify` / `operate` / `read` / `decide` / `browse` | 一个区域只留 1 个主任务（P1 的前提） |
| **Data Topology** | 并列指标 / 键值属性 / 明细记录 / 主从集合 / 时间事件 / 多案对照 / 流程步骤 / 层级树 | 决定最自然的几何骨架（对照表见原则手册 [`principles/core-design-principles.md`](principles/core-design-principles.md) §11） |
| **Content Kind** | 规范、数据表、表单、状态、文档、筛选、账户、活动、指标、步骤、定价、媒体、时间线、首屏/收尾 | 仅用于按需检索时的 `--content` 过滤参数（见 `content-type-routing.md`） |
| **Volume & State** | `0 / 1 / 2 / 多`；空 / 加载 / 错 / 成功 / 部分 / 无权 / 离线 | 决定列数/行数是否成立，严禁为凑版式编造数据（P8） |
| **Spatial & Token Constraints** | 画布明度下限、禁循环、禁拼贴、语义 Token 命名、圆角家族、表面隔离 | 对应原则手册 S0 级硬约束，先满足约束再用原则求解 |

## 2. Form Grammar（四槽位形态语法 · 由原则驱动）

形态不是凭感觉选词，而是四个正交槽位的组合，**每个槽位的选择都要回指一条原则依据**：

1. **Structure Anchor 结构锚点（空间几何）**：`band`（开放横带）· `index`（编号/索引列表）· `matrix`（表格/对照矩阵）· `split`（主从/对照分栏）· `grid`（规则网格）· `tree`（层级目录）· `timeline`（时间轴）· `steps`（步进流程）· `stack`（叠层叙事）· `canvas`（画布/工作台）· `dock`（工具坞/底栏）· `bento`（非对称拼版）。
   - 选择依据：数据拓扑 + Surface 密度预算（P1/P2）。例：4 个同类 KPI 默认开放横带或等基线行，不默认 `grid` 白卡阵。
2. **Interaction Model 交互模型（用户怎么动）**：`read`（扫读/阅读）· `select`（选择联动）· `filter`（筛选搜索）· `expand`（展开披露）· `edit`（输入编辑）· `adopt`（勾选采纳）· `drag`（拖拽直接操纵）· `simulate`（运行预览）· `scroll-choreography`（滚动叙事）。
   - 选择依据：主任务（P1）与操作频率（P9/P10）。**单区域只选 1 个主交互**，低频辅助交互降级；键盘可达。只读数据不要为了“有交互”强加切换。
3. **Evidence Layer 证据层（凭什么可信）**：取值/数量 · 状态（双编码 P6）· 口径/单位（紧邻数值 P3）· 来源/守护 · 差异对比 · 下一步恢复动作。拒绝只有空泛形容词解释。
4. **Craft Treatment 工艺处理（视觉质感）**：由 Stage 2 的原则空间契约（P2 明度、P3 线条与距离、P4 字阶、P5 色彩面积、P7 材质边界/柔影/圆角）+ `core-design-points.md` 相关细化镜头落实。

## 3. 按需参考样例的使用时机与方法（222 卡 + 10 原型）

参考样例**不是 Stage 3 必打卡项**。只有出现以下信号才检索：

- 某个区域你脑中的第一方案明显落入行业俗套（如营销页又是居中标题 + 3 张卡），想通过外部样例打破定势；
- 某种交互机制（如时间轨道拨盘、前后拖拭对照、行内批量浮坞）需要具体构图与状态参考；
- 用户明确点名参考某张卡或某套原型。

**检索与借用流程**：
1. 用 CLI 按画像召回 3–5 张候选（Opera­te/Read/Utility 默认加 `--no-loop --no-collage`）：
   ```bash
   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --surface operate --content spec --no-loop --no-collage --limit 4
   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --slug heron-banchi-pattern-audit
   ```
2. 对选中的 1–2 张卡写一行**借用声明**：`借 [Structure 或 Interaction 或 Evidence 的哪一点] + 改造 [与 P1–P8 冲突的哪一处]`。例如：借 `heron-banchi-pattern-audit` 的逐项核对反馈机制，但**去掉它的外框分格与字面色相**，按当前项目 Token 和 P3 距离分组重排。
3. 跨原型混搭与槽位替换同理：原型 `slots` 是“典型顺序参考”，允许按内容增删、调序或替换；`antiClash` 中关于材质打架的建议可参考，但涉及项目 Token 约束与可读性的冲突一律按 §S0–S4 优先级裁决。

## 4. Surface 密度与形态预算

| Surface | 密度与耐心 | 默认推荐形态倾向 | 动效预算 | 平铺 / 表格 / `dl` |
| --- | --- | --- | --- | --- |
| `persuade` / `experience` | 舒展，叙事驱动 | 强主锚点、尺度反差、叙事分栏、精选陈列、至多 1 个签名装置 | 可有 1 个编排时刻 | 避免未经设计的大段无层级平铺 |
| `operate` | 紧凑高频，效率第一（S1） | 开放指标带/摘要行、可扫读列表或表格、主从检视、分组表单、渐进披露 | 只做反馈与连续性（≤180ms 常见），常驻循环为 0 | **完全合法且常用**，把对齐、间距与状态做到位即可 |
| `read` | 阅读连贯优先 | 清晰字阶、合理行长、目录锚点、克制插图与注脚 | 只做反馈与阅读进度 | **合法默认**，无需为了变化硬换布局 |
| `utility` | 极简即时，任务单一 | 聚焦单控件或短表单、直接结果反馈 | 即时反馈为主 | 合法默认 |

> 注意：「相邻两章绝不使用相同布局」「长页至少 4 种布局家族」只是 Persuade 长页的**参考性节奏建议**，不是全表面铁律（P3/P4）。连续同质内容（如两组规格表）保持一致的版式反而降低学习成本。

## 5. Region Inventory（区域形态清单模板）

每个区域填一行（小视图 3–6 行即可，不要为凑行数拆碎区域）：

| 区域 | Surface / 主任务 | 数据拓扑与体量 | 原则推导的空间骨架（P1 重心 / P2 图底 / P3 分组 / P4 字阶） | Structure × Interaction × Evidence | 参考来源（纯原则推导 / 卡 slug + 借用与改造 / 原型参考） | 状态与 S0 约束核对 |
| --- | --- | --- | --- | --- | --- | --- |
| 概览指标区 | Operate / orient | 4 项并列状态计数，均可点击筛选 | P1 数字为主角；P2 直接落在画布或极轻面上不套卡；P3 组内 label-数字-hint 紧邻、组间 ≥32px；P4 36px 数字 vs 12px 标签 | `band` × `select` × 计数+占比轨道 | 纯原则推导（P1/P3/P4） | 3 项可筛+1 项只读区分；对比度达标 |
| 项目列表区 | Operate / locate+operate | 多维记录 N 条，含空/筛选无结果 | P1 列表为主工作面白底提亮；P2 侧栏近白后退；P3 行内字段基线对齐、行分组用留白与极淡 hover | `matrix`/`index` × `select` × 状态双编码 | 纯原则推导；参考 `op-master-detail-inspector` 的窄屏抽屉槽位 | 空态有恢复 CTA；行菜单不被 overflow 裁切 |
| 设置 · 外观 | Operate / operate | 少量偏好项 + 实时预览 | P3 标签在上控件在下、组间留白 ≥24px；P5 选中态用主色细条/浅底 | `stack` 分组表单 × `edit`/`select` × 当前值与保存态 | 纯原则推导 | 无即时脏表单风险则免保存条；≥16px 输入 |

规则：骨架列必须写出**具体数值或关系**（如“数字与标签 36px/12px、组间 32px”），禁止只写“更高级、更有呼吸感”。

## 6. Content Kind → 常见形态方向与检索速查

14 类内容的路由表与可直接执行的检索命令见 [`content-type-routing.md`](content-type-routing.md)。这里只给**原则推导的起点**（都可以因数据量与 IA 改变）：

- **规范 / 规则 / 参数**：Operate 优先「分组编号表或 `dl` + 状态标签 + 锚点筛选」；Persuade 若需展示规则可信，可用「分层结构 + 选中联动证据面板」（参考 `teepin-portapu-stack-promises` 或 `heron-banchi-pattern-audit` 的交互槽位）；Read 直接平铺目录 + 锚点。
- **数据表 / 台账**：语义 `<table>` + 数字右对齐 `tabular-nums` + 行 hover/选中态（参考 `goodgarms-borderless-value-matrix` 的无重框对照思路或 `heron-gongdu-budget-ledger` 的账本对齐）。
- **搜索 / 筛选**：单行紧凑工具条 + 激活条件可清除 chips + 结果计数 + 无结果重置路径（参考 `ui8-dark-asset-filter-grid` 的状态同步）。
- **分析 / 指标**：先分“分布概览（开放指标带 + 比例轨道）”还是“趋势洞察（折线/面积图 + 同口径基准）”，**不为每个数字套一张装饰大卡**（参考 `longeva-biomarker-sample-card` 的单位与口径层次）。
- **首屏 / 宣言**：先定唯一主锚点（产品真实界面 / 核心主张 / 主视觉素材）与主 CTA，文案与行动首屏可达；用 `--content hero` 找反差构图灵感，不照搬来源配色。
- **流程 / 步骤**：真实步骤数 + 当前步状态 + 可返回与草稿保护（参考 `markfolio-yanzhi-process-deck` 的步骤关系，Operate 不需要 3D 叠卡表演）。
- **时间线 / 活动**：按日/周分组的事件列表优先于重装饰竖线轴；时间戳次级化（参考 `oven-zhuoyi-split-timeline` 的分栏对照思路）。

## 7. 设计点的正确角色（与 `core-design-points.md` 对齐）

- **P1–P10 核心原则**是骨架级的“宪法”，不可挑着用；
- `core-design-points.md` 的 01–30 条是**专业镜头清单**（例如 07 间距尺度、11 字体人格、15 光学对齐、17 微交互、19 完整状态、26 文案即设计、27 响应式、28 无障碍、29 Token 健康），适合在方案成形后查漏补缺或在做精细 polish 时按病灶选 4–8 条深化；但选哪几条**只影响深化重点，绝不豁免 P1–P10**。
- 该文件的 04 非对称、05 签名装置、20 滚动叙事、23–25 陈列/定价/收束等属于**特定场景技法**——只在 Surface 与内容需要时启用（如 Operate 默认不需要签名装置，规范页不需要定价转化）。

## 8. 无卡正常推导协议（Principle-Driven Composition · 默认路径）

当不查卡或检索无命中时，按以下 6 步直接完成形态设计：

1. **定画像**：`Surface + Primary User Task + Data Topology + Volume & State`。
2. **选主几何**：按原则手册 [`principles/core-design-principles.md`](principles/core-design-principles.md) §11 的数据拓扑对照表选 1 个最贴合数据的 Structure Anchor；如果语义 `table` 或 `dl` 最清楚，直接选它。
3. **定交互与键盘路径**：只选 1 个主 Interaction Model；明确 Tab 顺序、方向键/Home/End/Esc 行为与焦点归还。
4. **定 Evidence 与状态锚点**：每个数字/状态旁边放什么口径或单位（P3 紧邻）；把正常态、空态、加载态、错误态、无权限态的版面位置一并画出（哪怕是文字级 ASCII 草图）。
5. **过 10 条原则落视觉参数**：写出主焦点、侧栏/地面明度策略、间距比、字号/字重/明度三级值、主色与状态色落点、主面与浮层的边界/柔影方案。
6. **写一句“不做什么”**：例如“不加竖向发丝分割线、不做 4 张圆角白卡、不加英文大写眉标、不编第 4 条假数据”。

**Gate B2 形态抽查**：主焦点清晰（P1）？大面积地面不抢戏（P2）？组内组间距离关系正确（P3）？语义标签使用恰当且键盘/对比/极值状态过关（P10）？Operate 没有把装饰当效率、Persuade 没有把默认模板当方向？
