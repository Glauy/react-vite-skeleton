---
name: ux-ui-craft
description: "UX 优先的统一 UX/UI 设计与审查引擎：按新建改版 / 局部迭代 / 纯审查三条泳道，贯彻规则底线、方向与品牌隔离、布局组装与手感、UX 启发式+7 维双镜头终审。"
metadata:
  version: "4.5.0"
---

# UX/UI Craft · 统一 UX/UI 设计、手感与终审引擎

> **为什么只靠“规则+禁令”还是做出模板代码？** 静态检查（对比度/命名空间/零报错）只证明“没坏”，堆砌负面禁令反而会把界面逼成扁平灰白表格。本引擎用**四支柱流水线 + 三条任务泳道**强制产出具象的**正向设计契约**：先定方向与视觉锚点，再落同壳一致的微交互手感，最后用独立“去文案模板感测试”终审。

## 0. 四个互不重叠的专业支柱（优先级从高到低）

| 支柱 | 解决什么问题 | 核心不变量（正向交付标准） |
| --- | --- | --- |
| **① 规则底线与地基**<br>Foundation & A11y | 防技术债、防不可访问、防假内容 | WCAG 2.2 AA、真实素材（`real / pictures / absent`）、三层 Token 与共享原语；同视口元说明 `≤ 1` 处，不在脏底座打补丁。 |
| **② 方向、质感与品牌隔离**<br>Direction, Depth & Brand Lock | 防千篇一律模板与扁平线框感 | 按 `Surface × Job` 定角色：**Portal 锁定单一品牌色系**，**Operate 承载效率与多主题**；必须宣言**正向空间特征**（色面明度台阶、呼吸比例、材质触感、唯一签名焦点）+ **防模板自检**（禁止退化成纯 `border-y` 白盒表格）。 |
| **③ 形态组装、微交互与手感**<br>Form, Micro-Interactions & Motion | 防硬切、平铺与同壳手感分裂 | 整页新建先走 Region Inventory + `query-cards.mjs`；全站强制**微交互一致性**（共享滑块/光标指示、面板切换连续淡入、勾选绘制/反馈弹性、复制图标形变、数字补间、按钮压感与顶边光学层次、黏性磨砂顶栏、拖拽 `0ms` 跟手、退场短于入场）。 |
| **④ 独立双镜头终审**<br>Dual-Lens Critique | 防脚本全绿即“好看”的幻觉 | `audit-ui.mjs` 与 `check:ui` **只是卫生检查**；必须叠加 **Lens 0（UX 常识 6 问）** + **Lens 1–7（含模糊去文案「模板感测试」与同壳微交互一致性审查）** + 实机交互截图核验。 |

---

## 1. 三条任务泳道（唯一主路由）

先判定当前任务属于哪一条泳道，**严格按对应步骤执行，不要混跑或空转**：

### 泳道 A · 新建 / 整页改版 / 新增工作台独立视图（Create / Redesign / New View）
> 适用：从零搭建新页面、在已有壳层（如 Admin）内新增独立视图/子页、重构整页布局或重建视觉方向。**只要是完整视图（View），绝不可偷懒走泳道 B 跳过布局与视觉设计。**

1. **Stage 0 · Design Read + Surface Map（6 行）**：写清 `Surface`（`persuade` / `experience` / `operate` / `read` / `utility`）、用户与场景、现状/保留项、成功信号、密度与素材槽位；多表面产品先定边界表。
2. **Stage 0.5 · Foundation Contract（Gate S）**：审 Token 源、生成物、共享原语、同壳层语法与跨表面边界，拍板 `Inherit / Repair / Rebuild / Isolate & Migrate`。
3. **Stage 1 · UX & Focus Contract（Gate A）**：先定用户 Job、**Focus Contract（唯一主焦点 / 唯一主 CTA / 支持 ≤2–3）**、IA、交互形式与全状态（空/载/错/成/禁用/无权/离线/极值/i18n）。
4. **Stage 2 · Direction Plan + 质感与品牌隔离（Gate B1）**：7 决定因素 + 5 轴材质 + **正向空间特征**（明确用**明度台阶 + 局部留白/光学层次**建立主次，而非满屏 `1px border-y` 切格子）+ 色彩克制（暖红主色避开与危险色连片撞红）+ 确认 Portal 品牌锁定与 Operate 边界不混用。
5. **Stage 2.5 · Tactile & Motion Plan（Gate M）**：写出本页**具体微交互清单**——反馈（≤100ms 压感/光标/图标形变）、连续性（共享指示块滑动 / Tab 切换轻微位移淡入 / 勾选动效 / 数字补间 / 浮层可打断退场）、编排（每视口 ≤1 个），映射到动效令牌并覆盖 `prefers-reduced-motion`。
6. **Stage 3 · 原型与形态检索（必执行）**：先查整页原型 `query-cards.mjs --archetype <id>`，逐区填 Region Inventory；非 `plain-by-intent` 区域执行 `query-cards.mjs` 并**实拉 `--slug <slug>` 配方**（**严禁输出文字文档墙或纯线框表单，也严禁在 Operate 照搬营销页 CAD 格纸底纹、套娃白盒或逐行断截微 SVG 连线**）。
7. **Stage 4–5 · 实现与双镜头终审（Gate B2 / B2-P）**：按“地基 → UX 状态 → 视觉层次 → 微交互手感”落地；完稿后执行**泳道 C** 的静态检测 + **模板感测试** + 多主题/多断点实机交互看图（Prompt-only 走 **Gate B2-P** 并声明未渲染）。

### 泳道 B · 局部功能 / 单组件 / 交互微调（Fast-Track Iterate · 高频常用）
> 适用：已有视图下新增/优化单个控件（Dialog/Sidebar/ThemeSwitcher/Popover/Form 等）、修复 UX 问题、打磨微交互手感或 L1 视觉精修。**跳过整页原型与 222 卡全库检索；若需新增整张独立 View 请改走泳道 A。**

1. **受触及范围快审（3 分钟）**：先查共享原语（`components/ui`、`components/common`）与对应表面令牌，禁止私造平行组件、写裸 hex 或跨表面串台。
2. **产品常识与同壳手感对齐**：
   - **表面角色不越界**：改工作台主题/设置绝不污染品牌门户；门户页不暴露工作台偏好控件。
   - **位置与容器合理**：低频设置放侧栏底部→**弹窗承载**（版本号与示例数据提示不重复堆砌）；主题/明暗外观放右上角紧凑图标→**小浮层面板**。
   - **同壳微交互一致**：新控件的切换指示器、面板过渡、按压阻尼、反馈动效必须与同壳既有组件（如 `SegmentedControl` / `WorkspaceSidebar`）保持同一物理语言，**严禁一处顺滑滑动、另一处生硬闪烁**。
   - **折叠态锚点完整**：侧栏折叠成窄轨后，顶部**静止态必须保留 BrandMark 图标**，仅 `hover / focus-visible` 淡切显出展开按钮。
3. **直接操纵物理手感与 8 状态（见 `surface-component-playbook.md` §1、§2.8）**：
   - **拖拽缩放标准**：视觉 1px 分隔线叠加 **≥12px 居中抓取热区**；`setPointerCapture` + `touch-none` + 全局 `col-resize` 锁；合法正有限值守卫（禁 `undefined` 覆盖默认值引发 `NaN`）；越阈值折叠且记忆折叠前有效宽度；配 `role="separator"` 键盘替代。
   - **完整状态**：`default / hover / focus-visible / active / disabled / loading / error / success` 齐备；输入框字号 ≥16px；浮层带 `enter/exit` 与焦点陷阱/归还；禁用拖拽期 `transition`。
4. **局部 L2 例外**：仅当用户要求重做某个平铺大区块构图时，临时调用 `query-cards.mjs` 召回 1–2 张结构槽位。
5. **切换视角终审**：完稿后执行 **泳道 C**（含真实浏览器拖拽/悬浮/切换过渡/键盘实测）。

### 泳道 C · 纯审查 / 完稿自检（Audit / Red-Team Critique · 只读）
> 适用：用户要求“看看有什么问题 / 怎么还像模板”，或泳道 A/B 完稿交付前的独立门禁。

1. **强制切换红队心态**：**禁止拿“脚本全绿”当借口**。先跑静态扫雷 `node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src`。
2. **第一镜头：UX 启发式与产品常识 6 问（`anti-cheapness-critique.md` §二）**：角色隔离、入口归属（Jakob's Law）、静止态品牌锚点、直接操纵防呆、信息去重与可逆路径、实机交互证据。
3. **第二镜头：7 维画家视觉终审 + 模板感测试（`anti-cheapness-critique.md` §三）**：黑白素描 / 色温纯度 / 构图疏密与去线框表格感 / 排印微距与规则自洽 / 材质真伪与深度台阶 / 微交互连续性与同壳一致 / 信息降噪 + **25% 模糊去文案测试**。
4. **裁决闭环**：每条发现写明 `[定位 · 证据(实测 vs 静态推断) · FATAL/MAJOR/MINOR · 手术处方]`。存在任何 `FATAL / MAJOR`（含“像模板代码/无质感/微交互生硬断裂”）→ 必须先返工修复再复审（最多 3 轮，仍不过则 `BLOCK`）；未真实在浏览器交互并逐张看图，**严禁标 `PASS`**。

---

## 2. 精准检索工具 & 召回清洗协议（222 张卡 + 10 套整页原型）

> 222 张卡（202 区域 + 20 工作台/元素）已由 [`references/cards-index.json`](references/cards-index.json) 结构化索引；10 套整页原型位于 [`references/page-archetypes.json`](references/page-archetypes.json)。**绝不手动全量读取 `design-points/0*.md`：**

```bash
# 0) 整页闭环原型（8 套配方 / 色彩方向 / 摄影指导 / 有序槽位 / Gate B2 清单）
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetypes [--surface <S>]
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetype <id>

# 1) 按区域画像或元素精准检索（返回 3-5 条命中 + 清洗警示）
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs \
  [--scope region|element] --surface persuade|experience|operate|read|utility \
  --content spec|table|form|status|docs|filter|account|activity|analytics|steps|pricing|gallery|timeline|hero|footer|manifesto|testimonial|header|before-after|accordion|inspector|empty|error|skeleton|confirm|toast|undo|badge|segmented|command|batch|permission|kpi|toolbar|offline|savebar \
  [--no-loop] [--no-collage] [--keyword 关键词] [--limit 5]

# 2) 拉取选中 1-2 张卡的完整配方 | 3) 静态审计 | 4) 改卡库后重建与校验
node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --slug <slug>
node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src
node .agents/skills/ux-ui-craft/scripts/build-index.mjs && node .agents/skills/ux-ui-craft/scripts/validate-skill.mjs
```

### 召回清洗 5 条红线（命中卡片必须处理）
- **`[TOKEN_REMAP]`**：字面色相词重映射为目标语义 Token，禁止写死原卡颜色。
- **`[LOOP_GUARD]`**：循环/跑马灯全页最多 **1 处**（工作台为 0），可暂停，`prefers-reduced-motion` 下静格。
- **`[SURFACE_GUARD]`**：`craft-collage`（贴纸/火漆/倾斜）仅限 `Persuade / Experience`；`Operate / Read` 借结构槽位，**剥离拟物表皮、CAD `<pattern>` 格纸底纹与独立白卡盒堆叠**。
- **`[PROP_ABSTRACT]`**：具象道具隐喻只留结构与交互不变量，按当前品牌替换或剔除。
- **`[VOLUME]`**：真实数据不足时主动降级为 2 列/单列，**严禁编造假数据凑列数**。
- **无精确命中**：走 [`references/design-model.md`](references/design-model.md) §8 四槽位正交兜底，不退回无声明默认 HTML。

---

## 3. 按需加载地图（按四大支柱分组）

| 支柱 | 参考手册 | 何时按需打开 |
| --- | --- | --- |
| **总览与入门** | [`references/overview.md`](references/overview.md) | 首次了解架构、术语与维护规范 |
| **① 规则与地基** | [`references/design-system-and-tokens.md`](references/design-system-and-tokens.md) | 审计 Token 三层健康 / 决定 `Inherit / Repair / Rebuild / Isolate` / Gate S |
| **① 规则与地基** | [`references/ux-architecture-playbook.md`](references/ux-architecture-playbook.md) | Stage 1 UX/IA、§6.5 交互形式、§6.6 Focus、§6.9–6.10 透明与 WCAG、§9 门卫规范 |
| **② 方向与隔离** | [`references/visual-direction-and-materiality.md`](references/visual-direction-and-materiality.md) | 7 大方向决定因素 + 5 套数字材质体系 + **明度台阶 vs 线框疲劳** |
| **② 方向与隔离** | [`references/color-direction-playbook.md`](references/color-direction-playbook.md) | 高明度微染画布 / 墨色透明阶梯 / 单强调色统治 / 去胶囊状态 / 5 轴主题人格 |
| **② 方向与隔离** | [`references/modern-craft-floor.md`](references/modern-craft-floor.md) | Direction Plan / 反默认 / 2026 AI 套路 / Hard Floor / §5 视觉验收 Rubric |
| **② 方向与隔离** | [`references/image-art-direction.md`](references/image-art-direction.md) | 去 AI 感编辑摄影五红线（物理光学 / 负空间 / 单向光 / 三不拍 / 极性锁） |
| **② 方向与隔离** | [`references/design-recipes.json`](references/design-recipes.json) | 新建无品牌项目起步配方（8 套字体 / `clamp()` 字阶 / 色彩契约） |
| **③ 形态与手感** | [`references/design-model.md`](references/design-model.md) | **Stage 3 唯一权威**：Region Profile / Form Grammar / Region Inventory / 无卡兜底 |
| **③ 形态与手感** | [`references/page-archetypes.md`](references/page-archetypes.md) | 10 套非业务相关整页组装原型（极性呼吸 / 槽位顺序 / 防冲突红线） |
| **③ 形态与手感** | [`references/content-type-routing.md`](references/content-type-routing.md) | 14 类内容类型 × Surface 速查与可直接复制的 `query-cards.mjs` 命令 |
| **③ 形态与手感** | [`references/surface-component-playbook.md`](references/surface-component-playbook.md) | **Portal vs Operate 隔离 / 工作台 UX 惯例 / 拖拽手感标准** / 单组件 8 状态 / 移动底线 |
| **③ 形态与手感** | [`references/motion-and-choreography.md`](references/motion-and-choreography.md) | 反馈/连续性/编排三类职责 / 退场与可打断 / 减弱动效 / Gate M 实测 |
| **③ 形态与手感** | [`references/core-design-points.md`](references/core-design-points.md) | 30 条工艺准则（质量镜头）+ 反默认公理（选完形态后细化与校验） |
| **③ 形态与手感** | [`references/design-points/overview.md`](references/design-points/overview.md) | 222 张形态与元素卡索引总览（单卡正文由 `query-cards.mjs --slug` 按需拉取） |
| **④ 诊断与终审** | [`references/anti-cheapness-critique.md`](references/anti-cheapness-critique.md) | **Stage 5 必读**：红队模式 + UX 启发式 6 问 + **7 维视觉 + 模板感测试** + 手术处方 |
| **④ 诊断与终审** | [`references/optimization-playbook.md`](references/optimization-playbook.md) | 八维审计、L1–L4 干预分级、L1 天花板升级（§4.3）、Audit/Optimize 报告模板 |
| **④ 诊断与终审** | [`references/before-after-patterns.md`](references/before-after-patterns.md) | 7 类高频反模式前后对照 + `320 / 390 / 768 / 1440` 多断点双明暗自检清单 |

---

## 4. 八个症状直击处方 & 交付前五问

### 症状直击动词
- `/polish` 终局精修（光学对齐/按钮压感与顶边光影/`tabular-nums`/微状态）· `/distill` 减噪（去多余 `border-y`/重复元文案/眉标）
- `/bolder` 破平庸（拉开字号尺度/用色面明度台阶代替扁平框/唯一签名锚点）· `/quieter` 降温（收多余强调色/阴影/常驻循环）
- `/typeset` 排印升级（角色配对/`clamp()`/防中英文孤字与斜杠换行/无中文伪斜体）· `/harden` 兜底（空/载/错/边界防呆/320px/≥16px 输入）
- `/clarify` 文案重构（去重复标题/动词+对象 CTA/删自嗨英文眉标）· `/choreograph` 动效连续性（滑动指示器/面板淡入/勾选绘制/复制形变/减弱动效）

### 交付前硬核自查（5 问，任一未过不交付）
1. **角色与隔离**：门户页是否锁定唯一品牌色？共享原语是否零表面前缀泄漏？同视口元说明是否 `≤ 1` 处？
2. **习惯与手感**：设置是否在底部弹窗、外观在右上浮层？折叠侧栏静止态保留 BrandMark？**同壳所有 tab/切换器是否都具备一致的滑动指示器、连续过渡与 tactile 反馈？**
3. **模板感与去重复**：遮住文案退后看，页面是“有节奏和明度台阶的专业作品”还是“套满 `1px border-y` 的默认表格”？有没有重复 Hero 标题、大写英文眉标、`→` 粘连或孤字断行？
4. **清洗、排印与质感**：零格纸底纹/套娃盒/断截微 SVG 连线/暖红撞车/假线框条；中文字体无点阵、无伪斜体；主按钮有克制的光学层次而非死板色块。
5. **双镜头与多主题实测**：`audit-ui.mjs src` 0 Error + `check:themes` + `check:ui` 全绿，且在**全主题（含暖色/深色）× 320–1440** 实机看图与亲自操作微交互验证通过？（未实测必须显式声明）
