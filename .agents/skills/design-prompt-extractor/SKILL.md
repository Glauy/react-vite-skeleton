---
name: design-prompt-extractor
description: "通用设计参考逆向提炼器：将参考站点 URL、截图/图片、页面区块、单个元素或碎片想法，按 UIReverse 站点解剖方法提炼为去品牌、语义化、可直接交给 AI 复刻与入库的 UX/UI 提示词卡。"
metadata:
  version: "1.0.0"
---

# Design Prompt Extractor · 通用设计参考 → UX/UI 提示词提炼器

> **定位**：只做一件事——把任何设计参考（整站 URL、截图、设计稿、单个区块、组件元素、零碎口语想法）解剖成**去品牌、语义化、可执行、可入库**的纯 UX/UI 提示词。**不负责**发散新产品、写 HTML/React 页面或克隆参考站。

## 0. 与仓库现有 Skill 的分工边界

| Skill | 输入 | 产出 | 什么时候用 |
| --- | --- | --- | --- |
| **`design-prompt-extractor`**（本 Skill） | 任意参考源：URL / 图片 / 区块 / 元素 / 口语想法 | **纯 UX/UI 提示词卡**（直粘贴 / 完整版 / `ux-ui-craft` 入库卡） | 看到好设计想沉淀成可复用资产、扩展设计点库、把参考转成 AI 能懂的提示词 |
| `ux-ui-craft` | 目标产品需求 + 222 张设计点库 | 目标产品 UX/UI 设计、实现与双镜头审查 | 真正动手设计、搭建或重构产品界面 |
| `UIReverse`（外部参考仓库 `Glauy/UIReverse`） | 参考站点 URL | 整站逆向报告 + 发散新品牌 + 独立 HTML 复刻站 | 需要“吃透一个站并临摹出完整新站点” |

> **关系说明**：本 Skill 直接复用 `Glauy/UIReverse` 经多轮打磨的**整站解剖维度、五维呼吸感诊断、主动动效生命周期观测与反廉价缺陷过滤方法**，但剥离了“发散新产品 / 生成摄影图 / 搭建独立站点代码”流程，聚焦于**高质量纯提示词输出**。

---

## 1. 四条输入泳道（先判来源，按需加载）

根据用户输入选择对应泳道，**不要混跑无关步骤**：

| 泳道 | 输入形态 | 必读参考 | 产出颗粒度 |
| --- | --- | --- | --- |
| **Lane U · 整站 URL** | 线上参考站点链接（含可滚动/可交互页面） | [`references/01-site-anatomy.md`](references/01-site-anatomy.md) | 拆出 `3–6` 张不重叠区域提示词卡 + 1 份可选「整页节奏骨架清单」 |
| **Lane I · 图片 / 截图** | 整页长图、局部截图、设计稿切片、视觉参考图 | [`references/02-image-region-element.md`](references/02-image-region-element.md) §1 | `1–4` 张区域/元素卡（强制区分 **`[实证可见]`** 与 **`[合理推断]`**，不编造动效） |
| **Lane R · 单区块 / 单元素** | 单个 Header、Hero、卡片、筛选条、表格、弹窗、微交互 | [`references/02-image-region-element.md`](references/02-image-region-element.md) §2–3 | `1` 张高密度精准提示词卡（含 8 状态与键盘/减弱动效边界） |
| **Lane N · 零碎想法** | 口语感受或模糊描述（如“滚一下切一屏，但长内容别卡住”） | [`references/02-image-region-element.md`](references/02-image-region-element.md) §4 | `1` 张结构化 `standalone-*` 通用提示词卡 |

> **多参考源纪律**：同时提供多个参考站点或截图时，**逐一独立解剖**，不要在未要求融合前搅成模糊混合体。

---

## 2. 统一五步提炼流水线

1. **判定泳道与提取边界**
   - 明确来源类型（`U / I / R / N`）、目标层级（整页节奏 / 区域 `region` / 元素 `element`）与目标输出格式（**A 紧凑直粘贴 / B 完整结构化 / C `ux-ui-craft` 入库卡**，默认输出 **A + C** 或按用户指定）。
   - 如果信息不足且会影响判断（例如静态截图看不出交互），**直接标注 `[合理推断]` 或 `[待确认]`**，不要反复追问卡住交付。

2. **多维解剖（为什么有效，而不是抄像素）**
   - **Lane U**：执行 `0% → 100%` 全滚动分段台账 `S1..Sn` + **5 大逆向解剖镜头**（脱敏视觉承载研判 / 构图与空间工程 / 视觉设计语言 / 交互与主动物理生命周期 / 缺陷与 AI 套路过滤）。
   - **Lane I / R**：先扫视觉锚点与阅读动线，拆解分栏比例、字阶比、容器边界纪律、留白率、状态与交互触发。
   - **呼吸感五因子根因诊断**（沿用 `UIReverse`）：区分真正的「减容器 / 拉变尺码 / 锐化字阶 / 明确主锚 / 锁紧轴线」，绝不把间距写成死板的 `padding: 160px`。

3. **缺陷过滤（`Adopt / Abstract / Reject`）**
   - 参考本身也会有臃肿、移动端折损、伪斜体、过度装饰或廉价套路。
   - 只有 **`Adopt`（直接提炼机制）** 和 **`Abstract`（抽离结构、剥离道具表皮）** 进入正向提示词；**`Reject`（明确不学的问题）** 必须沉淀为该卡的**「必须避免（红线）」**。

4. **净化与脱敏（对齐 222 卡入库标准）**
   - 按 [`references/03-purification-and-schema.md`](references/03-purification-and-schema.md) 彻底剥离：来源品牌/人名/站点名、具体行业名词、示例文案/虚构数字、硬编码色值与品牌色词（如 `电钴`/`暖红`/`#4F7CFF`）、CSS/JS/框架/类名。
   - 把**比例、字阶倍数、视觉张力、动效节奏与物理手感**保留下来（避免退化成泛泛的「精美卡片」「现代网格」）。
   - 涉及**循环动效**（跑马灯/轮播/自转）或**强道具隐喻**（火漆/拍立得/晒衣绳/回形针）时，必须显式写入降级边界与抽象提醒。

5. **按格式输出 + 自动体检**
   - 套用 [`templates/prompt-card.md`](templates/prompt-card.md) 生成提示词。
   - 若写入文件，运行自带体检脚本校验零裸色值、零代码泄漏、零缺失红线：
     ```bash
     node .agents/skills/design-prompt-extractor/scripts/check-prompt.mjs <输出文件.md>
     ```

---

## 3. 提示词质量硬底线（6 条不变量）

1. **纯 UX/UI 体验语言**：只写构图比例、信息层级、视觉角色、交互触发/反馈、动效预算、响应式降级与避坑红线；**禁写** CSS 属性名、Tailwind 类名、HTML 标签细节、框架名或 JS API。
2. **语义化、零串色**：颜色只描述角色与明暗关系（如「低饱和冷调底面 + 高对比主墨 + 单一高饱和强调色」），**禁写** `#hex`、`rgb()` 或品牌化色名；用 `{{target}}` 表示目标产品占位。
3. **保留标志性体验（Signature Moment）**：绝不用“高级 / 现代 / 呼吸感”等空洞形容词抹平参考中最打动人的机制（如「4.6× 字体尺度比」「16° 对角传送带」「悬停驻留光斑 + 3–4 秒缓慢衰减」「整台 `2×2` 无缝拖拽」）。
4. **明确证据边界**：静态图片无法证实的悬停、滚动、拖拽、时长与移动端折叠规则，必须标明 `[合理推断]`，严禁冒充实测事实。
5. **反千篇一律与防撞脸**：每张卡必须具备**独有构图特征或交互机制**，禁止把不同设计点都概括成“三列圆角卡片 / 左侧文字右侧图片 / 参数表格”。
6. **尊重审美类型（Genre-Fair）**：不要把所有参考都改造成极简冷灰风；保留其原本的 `styleRegister`（`system-clean` / `editorial` / `atmospheric` / `craft-collage` / `interactive-tool`），并写清适用的 `Surface` 与不适用场景。

---

## 4. 按需加载地图

| 文档 / 工具 | 作用 | 何时打开 |
| --- | --- | --- |
| [`references/01-site-anatomy.md`](references/01-site-anatomy.md) | 复用 `UIReverse` 的整站 `0%→100%` 解剖方法、5 大镜头、主动动效观测、5 因子呼吸感诊断与拆卡规则 | 输入是 **参考站点 URL**（Lane U） |
| [`references/02-image-region-element.md`](references/02-image-region-element.md) | 截图/图片 `[实证可见]` vs `[合理推断]` 规范、摄影描述去 AI 味、单区块与元素 8 状态、口语 6 步法 | 输入是 **图片 / 区块 / 元素 / 想法**（Lane I / R / N） |
| [`references/03-purification-and-schema.md`](references/03-purification-and-schema.md) | 脱敏净化词表、7 维角色映射、`styleRegister`/`motionBudget`/`surfaces` 枚举、防撞脸规则与完整转换样例 | **所有泳道定稿前必读**（尤其入库 `ux-ui-craft` 时） |
| [`templates/prompt-card.md`](templates/prompt-card.md) | 可直接复制的 Format A / B / C 提示词模板与整页节奏骨架清单模板 | 生成最终提示词时 |
| [`scripts/check-prompt.mjs`](scripts/check-prompt.mjs) | 零依赖体检脚本：查裸色、代码泄漏、色相词、循环/道具警示、必填结构；支持 `--validate-skill` 自检 | 定稿后静态校验 |
