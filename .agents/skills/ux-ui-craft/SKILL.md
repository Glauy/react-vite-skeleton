---
name: ux-ui-craft
description: "UX 优先、原则驱动的 UX/UI 设计与审查引擎：用 10 条不可豁免核心原则推导空间骨架，设计点卡库仅作按需检索参考，经 UX 与视觉双镜头实机终审。"
metadata:
  version: "4.6.0"
---

# UX/UI Craft · 原则驱动的 UX/UI 设计、手感与终审引擎

> **为什么规则不少、参考卡也很多，AI 还是做出模板代码？** 因为“见过某块区域长什么样”（设计点）不等于“知道为什么这样排”（设计原则）。只沉淀局部样例，AI 就会把别人的局部特征（侧栏灰底、发丝线指标带、圆点样式）硬套成全局教条；把事故补丁堆成一票否决，又会把界面逼成扁平灰白表格。
>
> **第一性原理**：**原则先行推导 → 按需借参考样例 → 同套原则终审**。即使没有一张参考卡，靠核心原则也必须能推导出主次清晰、图底有序的设计。

## 0. 三层知识边界与冲突优先级

| 层级 | 知识形态 | 地位 | 维护位置 |
| --- | --- | --- | --- |
| **① 核心设计原则** | 10 条跨场景定律：重心、图底明度、接近律、尺度、色彩面积、状态双编码、材质 Z 轴、减法、反馈连续、可用性 | **不可豁免、不可只挑几条**；负责定方向、分主次、裁决冲突 | [`references/principles/core-design-principles.md`](references/principles/core-design-principles.md) |
| **② 场景技法与工程底线** | 字阶/材质/Token/拖拽热区/8 状态/动效曲线/30 条工艺细化项 | 实现工具与质量镜头，服从原则与项目 Token 契约 | `modern-craft-floor.md`、`core-design-points.md` 等 |
| **③ 设计点与原型样例** | 222 张局部形态/元素卡 + 10 套整页原型 | **按需检索的参考样例**：可借槽位、可改造、可不命中；冲突时原则否决样例 | `design-points/`、`page-archetypes.json` |

- **冲突裁决顺序（S0 → S4，低不压高）**：`S0 真实/WCAG/Token 契约/状态闭环` ＞ `S1 用户主任务与效率` ＞ `S2 可读性与状态清晰（接近律/字阶/双编码）` ＞ `S3 图底明度秩序与材质一致` ＞ `S4 风格花样、签名装置与参考卡`（详见原则手册 §12）。
- **项目硬约束适配**：项目脚本规定的画布亮度（如浅色 `L ≥ 97.5%`）、语义令牌命名、禁裸色值属于 **S0 工程契约**；在契约内用原则选手段——例：画布必须近纯白时，用「侧栏近色后退 + 主卡纯白提亮与双层柔影」做层次，**而不是硬把侧栏压暗 3%–4%**。

---

## 1. 三条任务泳道（唯一主路由）

先判定任务属于哪条泳道，**严格走对应步骤，不混跑、不空转**：

### 泳道 A · 新建 / 整页改版 / 新增独立视图（Create / Redesign / New View）
> 适用：从零搭建新页面、在既有壳层内新增完整独立视图、重构整页布局或视觉方向。完整 View 不可偷懒走泳道 B。

1. **Stage 0 · Design Read + Surface Map（6 行）**：写清 `Surface`（`persuade`/`experience`/`operate`/`read`/`utility`）、用户与核心场景、保留项、成功信号、真实素材与数据量、表面边界（Portal 品牌锁定 vs Operate 效率与多主题）。
2. **Stage 0.5 · Foundation Contract（Gate S）**：审 Token 源、生成物、共享原语与跨表面边界，拍板 `Inherit / Repair / Rebuild / Isolate & Migrate`（`design-system-and-tokens.md`）。不另起平行令牌或写裸色值。
3. **Stage 1 · UX & Focus Contract（Gate A）**：定主任务 Job（每区域 1 个主任务）、Focus Contract（主锚点唯一、主 CTA ≤1）、IA 与交互形式、全状态（空/载/错/成/无权/离线/极值/i18n）。见 `ux-architecture-playbook.md`。
4. **Stage 2 · 原则推导空间骨架 + Direction Plan（Gate B1，核心步骤）**：**先读核心原则手册，在检索任何卡片/原型之前**，写出 6 行「原则空间契约」：
   - **P1 重心**：首屏唯一视觉主角是谁？哪些元素主动退让？
   - **P2 图底明度**：谁是主工作面（前景）、谁是大面积陪衬面（侧栏/背景）？在 S0 亮度约束下选「近色后退+主面提亮/柔影」还是「同温色带对比」？暗色如何逐层抬升？
   - **P3 接近律**：组内/组间间距比（默认 ≥2:1）？哪些提示文字必须紧贴所属数值？哪里**不画线**？
   - **P4/P5 字阶与色彩账本**：主数字/标题与标签的字阶反差？中性色面积占比（85%–95%）与唯一主强调色落点？语义色如何出场？
   - **P6/P7 状态与材质**：常规态与异常态各用什么轻/重容器、如何双编码同轨？主面、平级区、浮层各自的边界与柔影策略？
   - **P8 减法清单**：明确删掉的元说明、眉标、假编号、凑数指标或多余容器。
   随后用 7 大方向因素 + 5 线索材质（`visual-direction-and-materiality.md`）和色彩手册把骨架翻译成具体风格（字体、圆角、色温），确保不违背上述原则。
5. **Stage 2.5 · Tactile & Motion Plan（Gate M）**：按 P9 写微交互清单：反馈（≤100ms）、连续性（共享指示器/面板过渡/浮层可中断进退场，退场短于入场）、编排（每视口 ≤1 个），映射动效令牌并保证 `prefers-reduced-motion` 下首帧完整可见。
6. **Stage 3 · 区域形态推导与按需参考（参考非必检）**：逐区按「主任务 + 数据拓扑」推导骨架并填 Region Inventory（`design-model.md`）。**默认由原则直接生成形态**；仅在以下情况运行 `query-cards.mjs`：① 陌生局部想拓宽构图；② 特殊交互装置需实现灵感；③ 用户点名某卡；④ 反默认头脑风暴。原型 `--archetype` 也只是**参考节奏与槽位顺序**，可按数据量增删替换，严禁锁死「结构严格为…」。选用参考卡须注明「借哪个槽位 + 用哪条原则改造哪处局部」，并消化清洗警告。
7. **Stage 4–5 · 实现与双镜头终审（Gate B2 / B2-P）**：按「Token 地基 → UX 状态 → 原则空间骨架 → 材质与手感」落地；完稿强制执行**泳道 C**。Prompt-only 未渲染走 `Gate B2-P` 并声明未实测。

### 泳道 B · 局部功能 / 单组件 / 交互微调（Fast-Track Iterate）
> 适用：已有视图下新增/优化单个控件（Dialog/Sidebar/Popover/Form/Badge 等）、修 UX、打磨手感。**跳过整页原型与全库检索**；新增整张独立 View 走泳道 A。

1. **范围与契约快审**：先查共享原语与表面令牌，禁私造平行组件、裸 hex 或跨表面串台；改工作台不污染门户品牌。
2. **原则快判 4 问（只改受影响的原则，不借小改动推翻整页）**：
   - **重心（P1/P5）**：新元素是否抢主焦点？实心按钮或强调色面积是否超预算？
   - **归属与接近律（P3）**：说明、错误提示、单位是否紧贴所属对象？组内组间距离是否拉开？
   - **可读与双编码（P4/P6）**：字阶是否拉开？状态是否颜色与文字/图标同语义、对比达标？
   - **同壳连续性（P7/P9）**：按压、选中指示器、面板过渡是否与同壳既有组件同一物理语言（禁一处滑动一处硬闪）？
3. **情境 UX 与直接操纵（默认建议服从产品既有 IA）**：
   - **入口与锚点**：低频设置放侧栏底部弹窗、外观切换放右上紧凑浮层是常见默认，**但产品已有成熟入口或用户另有要求时从既有约定**。版本号/元说明不堆在折叠钮旁，同屏解释性提示 ≤1 处。窄轨折叠侧栏优先保留品牌或导航身份标识（如静止品牌图标、悬浮显出展开钮），按既有壳层实现。
   - **直接操纵工程自检**（属代码质量项，不充当视觉罪名）：拖拽抓取热区 ≥12px、`setPointerCapture` + `touch-none` + 拖拽期禁 `transition`；数值配置合并过滤非有限值防 `NaN`；记忆折叠前有效宽度；配 `role="separator"` 键盘替代。
   - **8 状态与浮层**：适用状态 `default/hover/focus-visible/active/disabled/loading/error/success` 齐备；移动输入 ≥16px；浮层进退场与焦点陷阱/归还完整（`surface-component-playbook.md`）。**新增创建 / 编辑 / 确认类浮层入口时，先按 `surface-component-playbook.md` 的「浮层选型决策表」定形态（Popover / ConfirmDialog / Dialog / Sheet / SectionedDialog / 独立页面），再实现**——形态由字段量、上下文依赖、时长与「做完回哪里」决定，不凭习惯。
4. **局部 L2 参考**：仅当用户要求重做某平铺大区块构图时，按需查 1–2 张卡借槽位并用原则改造。
5. **完稿终审**：执行**泳道 C**（含真实浏览器点击/拖拽/键盘实测）。

### 泳道 C · 纯审查 / 完稿自检（Audit / Red-Team Critique · 只读）
> 适用：用户问“有什么问题 / 为什么还像模板”，或泳道 A/B 交付前独立门禁。

1. **红队视角 + 静态卫生**：丢掉构建者自我合理化；运行 `node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src`。全绿只证明“无技术硬伤”，**不证明设计好**。
2. **镜头 0：通用 UX 启发式 6 问（`anti-cheapness-critique.md` §二）**：角色与品牌隔离、信息 scent 与入口心智（尊重既有 IA）、空间身份锚点、直接操纵可用与边界反馈、认知降噪与错误可逆、实机交互证据。**入口位置偏好与 `undefined` 代码 bug 不占 Lens 0 一票否决名额。**
3. **镜头 1–7：按核心原则实机审视（`anti-cheapness-critique.md` §三）**：灰度/眯眼测图底与重心（P1/P2）→ 色彩面积账本与状态同轨（P5/P6）→ 接近律、线条密度与空间节奏（P3/P8）→ 字阶尺度与数字对齐（P4）→ 材质 Z 轴与素材真实（P7/P8）→ 动效节制与同壳连续（P9）→ 产品化去说明书（P8）。配合 25% 模糊去文案测试，但**不以“用了 border-y”本身定罪**。
4. **裁决闭环**：每条发现写 `[定位 · 证据(实测 vs 推断) · FATAL/MAJOR/MINOR · 手术处方]`。
   - `FATAL`：主任务断链、控件实际不可用、违反 WCAG/造假数据/跨表面泄漏与令牌污染。
   - `MAJOR`：违背核心原则（双焦点抢戏、陪衬地面压过前景、接近律归属混乱、字阶扁平、多色相抢焦、状态误读、盒套盒或黑边脏影、首屏说明书墙、同壳动效断裂）。
   - 存在 `FATAL/MAJOR` → 按处方返工并复审（最多 3 轮，仍不过 `BLOCK`）；代码 bug（如 `NaN`）另列缺陷修复清单。Implement 未实机交互看图，**严禁标 `PASS`**。

---

## 2. 按需参考检索 CLI 与召回清洗（222 卡 + 10 原型）

> 结构化索引 `cards-index.json`（脚本派生，**严禁手改**），原型在 `page-archetypes.json`。**不要全量读取 222 张卡**，需要局部参考时检索：

```bash
# 0) 整页原型（仅作参考节奏与槽位关系，非强制模板）
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetypes [--surface <S>]
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetype <id>

# 1) 按需按区域画像或元素检索候选参考（返回 3-5 条 + 清洗警示）
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs \
  [--scope region|element] --surface persuade|experience|operate|read|utility \
  --content spec|table|form|status|docs|filter|account|activity|analytics|steps|pricing|gallery|timeline|hero|footer|manifesto|testimonial|header|before-after|accordion|inspector|empty|error|skeleton|confirm|toast|undo|badge|segmented|command|batch|permission|kpi|toolbar|offline|savebar \
  [--task orient|locate|compare|verify|operate|read|decide|browse] [--structure split|matrix|index|grid] \
  [--no-loop] [--no-collage] [--keyword 关键词] [--limit 5]

# 2) 拉取 1-2 张选中卡完整配方 | 3) 静态审计 | 4) 改卡库后重建与校验
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --slug <slug>
node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src
node .agents/skills/ux-ui-craft/scripts/build-index.mjs && node .agents/skills/ux-ui-craft/scripts/validate-skill.mjs
```

### 召回清洗与原则否决（命中卡片后执行）
- **`[TOKEN_REMAP]`**：字面色相词重映射为目标语义 Token，禁写死原卡颜色。
- **`[LOOP_GUARD]`**：常驻循环全页 ≤1（工作台为 0），可暂停，`prefers-reduced-motion` 下静格。
- **`[SURFACE_GUARD]`**：`craft-collage` 仅限 `Persuade / Experience`；`Operate / Read` 借结构须剥离拟物表皮、格纸底纹与盒套盒。
- **`[PROP_ABSTRACT]`**：具象道具隐喻只留结构与交互不变量，按当前品牌替换或剔除。
- **`[VOLUME]`**：数据量不满足门槛时降级列数或换形态，**严禁编造假数据凑列**。
- **`[PRINCIPLE_OVERRIDE]`（最高优先）**：卡片的明度、发丝竖线、边框/阴影或状态点文字样式若违背原则契约（如 P2 陪衬后退、P3 接近律、P6 双编码同轨），**按原则改写该局部，只借有效的结构/交互槽位**。无命中时回原则手册 §11 正常推导。

---

## 3. 按需加载地图

| 层级 / 用途 | 参考手册 | 何时打开 |
| --- | --- | --- |
| **核心原则（最高优先）** | [`references/principles/core-design-principles.md`](references/principles/core-design-principles.md) | **泳道 A Stage 2 与泳道 C 必读**；泳道 B 按需读对应条；无卡推导与冲突仲裁依据 |
| 总览与形态模型 | [`references/overview.md`](references/overview.md) · [`references/design-model.md`](references/design-model.md) | 了解架构术语 / 填 Region Inventory、数据拓扑与形态语法 |
| 地基与 UX 硬底线 | [`references/design-system-and-tokens.md`](references/design-system-and-tokens.md) · [`references/ux-architecture-playbook.md`](references/ux-architecture-playbook.md) | Gate S Token 健康 / Gate A IA、Focus、交互形式与 WCAG |
| 工艺底线与方向 | [`references/modern-craft-floor.md`](references/modern-craft-floor.md) · [`references/visual-direction-and-materiality.md`](references/visual-direction-and-materiality.md) | Direction Plan、Hard Floor / 7 因素与 5 线索材质（翻译空间骨架） |
| 色彩与图像技法 | [`references/color-direction-playbook.md`](references/color-direction-playbook.md) · [`references/image-art-direction.md`](references/image-art-direction.md) · [`references/design-recipes.json`](references/design-recipes.json) | 同温墨阶与色彩面积 / 摄影美术指导 / 起步配方 |
| 组件与动效手感 | [`references/surface-component-playbook.md`](references/surface-component-playbook.md) · [`references/motion-and-choreography.md`](references/motion-and-choreography.md) | 表面隔离、8 状态与拖拽手感 / 反馈、连续性与减弱动效 |
| 工艺细化镜头 | [`references/core-design-points.md`](references/core-design-points.md) | 30+1 条细化镜头（按需深化间距/衔接/转化等，不豁免核心原则） |
| 参考样例（按需） | [`references/page-archetypes.md`](references/page-archetypes.md) · [`references/content-type-routing.md`](references/content-type-routing.md) · [`references/design-points/overview.md`](references/design-points/overview.md) | 原型节奏关系 / 检索命令速查 / 222 卡索引 |
| 诊断与终审 | [`references/anti-cheapness-critique.md`](references/anti-cheapness-critique.md) · [`references/optimization-playbook.md`](references/optimization-playbook.md) · [`references/before-after-patterns.md`](references/before-after-patterns.md) | **泳道 C 必读**双镜头审查 / L1–L4 干预分级 / 前后对照 |

---

## 4. 八个症状直击动词 & 交付前 5 问

- `/polish` 光学对齐与按压细节 · `/distill` 去多余线条、元说明与眉标（回到留白分组） · `/bolder` 拉重心与字阶反差 · `/quieter` 收强调色面积与循环动效
- `/typeset` 排印角色与字阶升级 · `/harden` 全状态与 320px 防呆 · `/clarify` 动词+对象文案去重 · `/choreograph` 同壳过渡连续与减弱动效

**交付前自查（5 问，任一未过不交付）**
1. **重心与图底**：灰度/眯眼 3 秒能说出唯一主焦点（P1）吗？侧栏等大面积陪衬地面后退、没有压过主工作面（P2）吗？
2. **接近律与字阶**：说明/单位/状态紧贴所属对象、组间留白充分（P3）吗？层级由字号/字重/明度联动拉开（P4）吗？
3. **色彩与状态**：中性色占主导、主色只给主行动与焦点（P5）吗？状态双编码同轨、无胶囊汤也无“彩点黑字”断层（P6）吗？
4. **材质与减法**：边界与柔影按 Z 轴协同、无黑边脏影与盒套盒（P7）吗？首屏产品优先、零说明书自述与凑数假数据（P8）吗？同壳动效连续、reduced-motion 完整可见（P9）吗？
5. **底线与实测**：WCAG/键盘/全状态达标（P10）、Token 表面隔离无泄漏？`audit-ui.mjs` 与项目 `check:themes`/`check:ui` 全绿，并在**相关主题 × 320–1440** 实机交互看图通过？（未实测须显式声明）
