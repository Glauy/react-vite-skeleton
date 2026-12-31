# ux-ui-craft · 总览与阅读地图

> 版本 **4.6.0** · **原则驱动的 UX/UI 设计、手感与审查引擎**（精简 `SKILL.md` 三泳道调度台 + **不可豁免核心原则层** + 按需参考检索脚本 + 分层参考手册）。  
> **用法**：永远先读 [`../SKILL.md`](../SKILL.md) 判定任务属于 **泳道 A（新建/整页改版）/ 泳道 B（局部功能/组件迭代）/ 泳道 C（只读审查）**。**所有视觉方向与形态推导先过核心原则，设计点卡库与原型只在需要局部参考时按需检索**，绝不从 222 张卡反推页面。

## 1. 一句话定位

**原则（Why）先行、技法（How）支撑、样例（Reference）可选、硬底线（Floor）兜底**的统一 UX/UI 引擎：
- **① 核心设计原则（P1–P10）** 负责定主次重心、图底明度、接近分组、字阶反差、色彩面积、状态双编码、材质 Z 轴、信息减法、反馈连续与可用性底线，并裁决一切冲突；
- **② 场景技法与工程契约（Token/WCAG/组件状态/动效曲线）** 把原则翻译成宿主项目可落地的参数；
- **③ 设计点与原型样例（222 卡 + 10 原型）** 仅作局部构图与交互机制的按需参考，可借槽位、可改造、可不命中；
- 最后用**同一套原则尺子**做 UX + 视觉双镜头实机终审，防止“脚本全绿即好看”的幻觉。

## 2. v4.6.0 相比旧版（设计点/卡片驱动）的核心修正

| 维度 | 旧模式病灶 | `ux-ui-craft` v4.6.0 |
| --- | --- | --- |
| 原则的地位 | 工艺准则被降级为“选完形态后只校验”“每次挑 4–8 条”，底层因果律缺席 | **10 条核心原则不可豁免、参与生成空间骨架**，并配有 S0–S4 冲突仲裁优先级 |
| 形态来源 | Stage 3 强制查原型与检索卡，原型 prompt 写“结构严格为…”，把参考当模板 | **任务 + 数据拓扑 + 原则直接推导为默认路径**；原型只是参考槽位顺序，可增删调序 |
| 图底与明度 | 一边要求画布 `L ≥ 97.5%`，一边要求侧栏压暗 3%–4%，白卡零影，再因纯 `border-y` 判 MAJOR，形成死循环 | **A 陪衬后退 / B 纸底白卡 / C 开放无框三种图底策略**任选；高亮画布下用「主面纯白提亮 + 浅轮廓边 + 双层柔影」 |
| 局部经验固化 | 状态文字必须深墨只点着色、6px 圆点、border 与 shadow 绝对互斥、相邻区块必须换布局家族 | 回归原则：状态**颜色+文字双编码同轨**；边界与柔影按 **Z 轴协同**；同质系列允许一致版式 |
| 事故补丁膨胀 | 把 `undefined` NaN、BrandMark 悬浮、设置必须左下弹窗等特定项目补丁塞进 Lens 0 与一票否决 | **事故代码 bug 单列工程自检/缺陷清单**；入口位置与窄轨交互作为“推荐默认”服从产品既有 IA；FATAL/MAJOR 只对应真实 UX 与核心原则 |
| 语义 HTML 态度 | 把 `<dl>`/`<table>` 平铺视为低级默认，逼 AI 给参数表套叠卡装置 | 语义标签与视觉品质解耦：`plain-by-intent` 是正当声明，精良排印的表格/`dl` 在 Operate/Read 完全专业 |

## 3. 文件地图与按需加载顺序

| 层级 | 文件 | 解决什么 | 何时读 |
| --- | --- | --- | --- |
| 入口 | [`../SKILL.md`](../SKILL.md) | 三层知识边界、三条任务泳道、检索 CLI、按需地图、交付 5 问 | 每次开始 |
| **核心原则（最高）** | [`principles/core-design-principles.md`](principles/core-design-principles.md) | **P1–P10 定律 + 推导式 + 提示词 + 反例 + 数据拓扑推导表 + S0–S4 冲突仲裁** | **泳道 A Stage 2 与泳道 C 必读全文；泳道 B 按需读对应原则** |
| 模型 | [`design-model.md`](design-model.md) | Region Profile / 数据拓扑 × 四槽位 Form Grammar / Region Inventory / 原则正常推导协议 | Stage 3 形态落位时 |
| 硬底线 | [`design-system-and-tokens.md`](design-system-and-tokens.md) · [`ux-architecture-playbook.md`](ux-architecture-playbook.md) · [`modern-craft-floor.md`](modern-craft-floor.md) | Gate S Token 三层与迁移 / UX-IA-Focus-WCAG / Hard Floor 与 Direction Plan | 旧项目地基、Stage 0.5–1、B1/B2 |
| 技法与手感 | [`visual-direction-and-materiality.md`](visual-direction-and-materiality.md) · [`color-direction-playbook.md`](color-direction-playbook.md) · [`surface-component-playbook.md`](surface-component-playbook.md) · [`motion-and-choreography.md`](motion-and-choreography.md) | 7 方向因素与材质 Z 轴 / 色彩面积与双编码 / 组件 8 状态与拖拽工程自检 / 反馈连续与编排 | 翻译空间骨架、落组件与动效时 |
| 技法与起步 | [`design-recipes.json`](design-recipes.json) · [`image-art-direction.md`](image-art-direction.md) · [`core-design-points.md`](core-design-points.md) | 8 套起步字体/字阶/材质配方 / 去 AI 摄影五红线 / 30+1 条深化镜头与场景技法 | 新建起步、配图、局部精修深化 |
| 按需样例 | [`page-archetypes.md`](page-archetypes.md) · [`page-archetypes.json`](page-archetypes.json) · [`content-type-routing.md`](content-type-routing.md) · [`design-points/overview.md`](design-points/overview.md) | 10 套参考整页原型 / 222 卡检索路由 / 卡库维度说明 | **按需参考时**（陌生局部、特殊装置、用户点名、反默认） |
| 诊断与终审 | [`anti-cheapness-critique.md`](anti-cheapness-critique.md) · [`optimization-playbook.md`](optimization-playbook.md) · [`before-after-patterns.md`](before-after-patterns.md) | **双镜头原则审查与定级处方** / 八维审计与 L1–L4 干预 / 前后对照与多断点 | 泳道 C 必读、Optimize/Audit |
| 工具 | [`../scripts/query-cards.mjs`](../scripts/query-cards.mjs) · [`../scripts/build-index.mjs`](../scripts/build-index.mjs) · [`../scripts/validate-skill.mjs`](../scripts/validate-skill.mjs) · [`../scripts/audit-ui.mjs`](../scripts/audit-ui.mjs) | 按需检索卡与原型 / 由正文重建 `cards-index.json` / 0 断链·版本·原则层·体积校验 / 静态卫生扫雷 | 检索时 / 改卡后 / 改 skill 后必跑 / 终审前 |

## 4. 关键术语

- **Core Design Principles（核心设计原则，10 条）**：跨场景底层因果律（P1 焦点重心、P2 图底明度、P3 接近律、P4 尺度排印、P5 色彩面积、P6 状态双编码、P7 材质 Z 轴、P8 减法真实、P9 反馈连续、P10 可用性与情境适配），不可豁免。
- **冲突仲裁（S0–S4）**：`S0 真实/WCAG/Token 契约/状态闭环 > S1 主任务与效率 > S2 可读性（接近律/字阶/双编码） > S3 图底秩序与材质 > S4 风格花样与样例参考`。
- **Spatial Contract（原则空间契约）**：Stage 2 写出的 6 行骨架决策（重心/图底/接近律/字阶色彩账本/状态材质/减法清单），先于任何参考卡检索。
- **Data Topology（数据拓扑）**：内容的结构关系（并列指标、键值属性、明细记录、主从集合、时间事件、多案对照、流程步骤、层级树），用于决定自然几何骨架。
- **Region Profile / Form Grammar**：区域画像（Surface × 主任务 × 数据拓扑 × 体量状态 × 约束）与四槽位（Structure × Interaction × Evidence × Craft）。
- **Form Cards / Page Archetypes（222 张参考卡 / 10 套原型）**：去品牌化的局部与整页**参考样例**；卡正文只存于 `design-points/01..07-*.md`，`cards-index.json` 由 `build-index.mjs` 派生，**严禁手改 JSON**。
- **Dual-Lens Critique（双镜头终审）**：Lens 0 通用 UX 启发式 6 问 + Lens 1–7 核心原则视觉镜头，输出 `FATAL / MAJOR / MINOR` 处方；代码 bug 单列缺陷清单，项目特定位置偏好不充当审美一票否决。
- **Gate S / A / B1 / M / B2（B2-P）**：Token 地基 / UX Focus / 原则与视觉方向 / 动效连续 / 视觉工艺与实机渲染（或 Prompt-only 规格评审）门卫。

## 5. 维护约定（防止再次退化成卡片驱动或禁令驱动）

1. **原则与样例严格分家**：新的底层因果律沉淀进 `principles/core-design-principles.md`；某个特定项目/特定区域的构图巧思只进 `design-points/` 参考卡或案例反模式，**不得直接升级为全局硬禁令**。
2. **禁止用事故补丁替代原则**：线上出了视觉或交互事故，先抽象出它违背的是哪条 P1–P10 原则或 S0 底线；若只是代码边界 bug（如数值合并 `undefined`），写进工程自检与测试，不写进审美 Lens。
3. **改文档不硬编码互殴数字**：写比例时标明“宿主契约优先 / 起始参考区间”，避免再出现画布亮度上限与侧栏压暗幅度数学上不可同时满足的条款。
4. **单源真相与校验门禁**：卡片正文只改 `design-points/01..07-*.md`，改完运行：
   `node .agents/skills/ux-ui-craft/scripts/build-index.mjs && node .agents/skills/ux-ui-craft/scripts/validate-skill.mjs`
   校验覆盖：0 断链、`SKILL.md` ≤18 KB、frontmatter 描述 ≤200 字符、版本一致、**核心原则手册存在且 P1–P10 完整并被 `SKILL.md` 引用**、222/222 卡索引与原型引用闭环合法。
