# 整页组合蓝图与组装法则（Page Archetypes） · v4.2.0

> **为什么“好设计点拼起来依然显廉价”？**
> 单独的卡片只解决**局部构图**；真正拉开“专业设计师作品”和“AI 拼接模板”差距的，是**整页组装层**：明暗极性怎么交替、相邻章节如何拉开节奏、动效预算怎么克制、内容不足时怎么优雅降级、哪些机制绝不能同时同屏。
>
> 本文档与 [`page-archetypes.json`](page-archetypes.json) 将 **10 套非业务相关、零源码、零色值** 的整页组装蓝图固化为可检索提示词。**先定页面骨架与 Surface，再按需挑 1 套原型作为起手组装逻辑，最后把每张卡映射到目标项目的真实 tokens 与文案。**

---

## 一、五条整页组装铁律（Assembly Laws）

1. **极性呼吸（Polarity Breathing）**：整页纵向滚动必须在「高明度主画布 / 轻微表面阶差 / 最多 1 段反色深调带」之间制造干脆的明暗切换，拒绝从头到尾同一片灰白或一片死黑。
2. **节奏反差（Rhythm Contrast）**：相邻两个章节**绝不使用相同的构图语法**（例如禁止连续两个 3 列等高卡片网格、禁止连续两段居中文字堆叠）。
3. **单一声音（Single Accent & Voice）**：跨所有组装槽位，只允许 **1 个主强调色、1 套字体气质、1 套圆角家族**；把卡片借进来时一律换算成宿主项目 token。
4. **动效预算（Motion Budget）**：整页最多 **1 处主签名交互/动效 + 最多 1 个常驻循环**；动态章节前后至少留 1–2 个安静静态段落作为眼睛的停顿点。
5. **诚实降级（Volume Honesty）**：每个槽位都有明确的内容量门槛（`volumeGate`）与稀疏兜底（`fallback`）；宁可退化为 2 栏或静态清单，也绝不拿假数据硬凑 4 列网格。

---

## 二、十套整页组装原型速查

> 用 CLI 一次拉取完整「视觉配方 + 色彩方向 + 摄影光影 + 有序槽位 + 防冲突 + Gate B2 验收清单」闭环简报：
> `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetypes`
> `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetype <id>`

| 原型 ID | 名称 | 适用 Surface | 视觉配方（Recipe） | 极性节奏 | 签名动效（≤1 循环） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `swiss-archive-showcase` | 冷峻瑞士展陈与作品档案 | Experience / Persuade / Read | `swiss-architectural` | 浅冷微偏 → 发丝索引 → 展陈云 → 细读 → 暗景建筑页脚 | 首屏 4 列对向巡展（loop ≤ 1） |
| `editorial-paper-journal` | 温润纸本刊物与品牌叙事 | Persuade / Experience / Read | `warm-paper-editorial` | 暖纸微偏 → 双色宣言 → 显微预览 → 横线纸阵列 → 订阅收束 | 顺序绘线入屏阵列（loop = 0） |
| `mineral-calm-diagnostic` | 矿物中性低焦虑与专业说明 | Persuade / Operate / Read | `mineral-calm-neutral` | 中性浅底 → 无框三栏 → 单段深色步骤带 → 轨道演示 → 答疑收束 | 双箭胶囊 / 手动拨盘（loop = 0） |
| `midnight-contrast-launch` | 深浅强反差剧场发布页 | Persuade / Experience | `midnight-theatre-contrast` | **深 → 浅 → 深 → 浅** 整段极性交替 | 画框多态切换（loop = 0） |
| `interactive-tool-landing` | 可操作产品窗与工具落地页 | Persuade / Operate | `swiss-architectural` | 极净浅底产品窗 → 无框价值 → 层叠样张 → 核对台 → 账本定价 | 产品窗视图切换（loop = 0） |
| `tactile-bento-directory` | 手作纸面 Bento 与工具目录库 | Persuade / Experience / Read / Utility | `tactile-cardstock-craft` | 暖卡纸底 → 虚线不规则 Bento → 可筛目录 → 即输即校订阅 | 微倾 1°–2° 按压反馈（loop = 0） |
| `asymmetric-space-retreat` | 非对称粘性分栏与空间体验 | Persuade / Experience | `airy-linen-spatial` | 暖亚麻粘性首屏 → 逐词短叙 → 唯一深色画廊 → 算价时间轴 → 羽化收尾 | 逐词淡入叙事（loop = 0） |
| `precision-hardware-optics` | 静奢精密硬件与细节检视 | Experience / Persuade | `precision-dark-instrument` | 石墨深调舞台 → 显微检视浅面 → 等轴测叠栈 → 手动拨盘 → 翻牌收束 | 正文显微预览（loop = 0） |
| `calm-operate-workbench` | 安静工作台（列表/概览/检视） | Operate / Utility | `calm-operational-workbench` | 高明度灰白画布 → 基准指标带 → 筛选条 → 主从分栏 | 零签名炫技，仅响应反馈（loop = 0） |
| `conversion-service-ladder` | 服务阶梯、流程保障与透明报价 | Persuade / Operate | `warm-paper-editorial` | 渐融首屏 → 柔和分类矩阵 → 交错步骤 → 透明报价 → 唯一行动收束 | 渐融视差 / 步骤展开（loop = 0） |

---

## 三、组合与替换守则

- **不是锁死模板**：原型规定的是**节奏、对比、槽位关系与冲突边界**。完全可以在同气质范围内按 `query-cards.mjs --surface ... --content ...` 替换某一槽位的卡片。
- **跨原型混搭红线**：最多跨 1 个邻近原型借用 **1 张破局卡**（例如在 `swiss-archive-showcase` 里借用 `cabino-moshang-word-opacity-scrub`），且必须先核对 `antiClash` 与圆角/极性是否打架。
- **与颜色及摄影指南联动**：颜色体系必须遵循 [`color-direction-playbook.md`](color-direction-playbook.md)；若原型含实景摄影位，配图提示词必须遵循 [`image-art-direction.md`](image-art-direction.md)。
- **禁止搬运源码**：原型仅表达组装结构与提示词关系，绝不绑定任何具体框架类名、十六进制色值或来源站点业务文案。
