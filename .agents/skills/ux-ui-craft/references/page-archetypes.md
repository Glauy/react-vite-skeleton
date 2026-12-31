# 整页组合原型参考与组装原则（Page Archetypes） · v4.6.0

> **定位（v4.6.0 更新）**：本文件与 [`page-archetypes.json`](page-archetypes.json) 的 10 套原型是 **S4 级参考样例（Reference Blueprints）**，不是强制模板。  
> **正确顺序**：先按 [`principles/core-design-principles.md`](principles/core-design-principles.md) 的 P1–P10 和真实任务/数据拓扑推导本页的「原则空间契约」；**只有当你想参考某种整页节奏关系时**，才用 CLI 拉取对应原型，借用它的节奏与槽位关系，并允许增删、调序、替换槽位或用原则改写局部细节。  
> 单独的参考卡只解决局部构图；而页面显廉价或显拼贴的真正根因，往往是**主焦点不明（P1）、图底明度混乱（P2）、接近律被破坏（P3）或风格信号互殴**——这些问题必须先在原则层解决，靠换卡片拼不出好页面。

---

## 一、五条参考组装原则（须服从核心原则）

1. **图底与极性节奏（Polarity & Ground）**：整页要有清晰的前景主工作面与后退的陪衬地面；Persuade / Experience 长页可用深浅极性切换制造段落停顿（最多 1 段主深调带），但 Operate / Read 不必为“呼吸”硬塞深色横带。
2. **情境化节奏（Rhythm by Content）**：营销叙事页避免无目的地连排同款 3 列卡片网格或连续居中堆叠；但**并列同质内容（连续两组规格表、同类目录）保持一致的版式语法反而更清晰**，不机械追求“相邻两章必须换布局”。
3. **单一声音（Single Accent & Voice）**：跨所有槽位保持 1 个主强调色（P5）、统一墨温与一套字体/圆角家族；借入的任何卡片一律重映射为宿主语义 Token。
4. **动效预算（Motion Budget）**：整页最多 1 处主签名交互 + 最多 1 个常驻循环（**Operate 为 0 循环、0 炫技编排，只做反馈与连续性**）；动态段落之间安排安静静态段落作停顿。
5. **诚实降级（Volume Honesty）**：每个槽位都有内容量门槛（`volumeGate`）与稀疏替代（`fallback`）。真实数据不够或某槽位对当前主任务无价值时，**直接降级或删掉该槽位**，绝不拿假数据或伪功能填满原型。

---

## 二、十套整页原型速查（仅作参考起点）

> 拉取某套原型的完整简报：  
> `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetypes`  
> `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetype <id>`  
> CLI 输出已内置「Reference Only」声明与参考槽位序列，提示词种子需经核心原则与宿主 Token 校准后使用。

| 原型 ID | 名称 | 适用 Surface | 视觉配方参考 | 参考极性节奏 | 动效参考（≤1 循环） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `swiss-archive-showcase` | 冷峻瑞士展陈与作品档案 | Experience / Persuade / Read | `swiss-architectural` | 浅冷微偏 → 发丝索引 → 展陈云 → 细读 → 暗景建筑页脚 | 首屏对向巡展（loop ≤ 1） |
| `editorial-paper-journal` | 温润纸本刊物与品牌叙事 | Persuade / Experience / Read | `warm-paper-editorial` | 暖纸底 → 双色宣言 → 显微预览 → 横线纸阵列 → 订阅收束 | 顺序绘线入屏（loop = 0） |
| `mineral-calm-diagnostic` | 矿物中性低焦虑与专业说明 | Persuade / Operate / Read | `mineral-calm-neutral` | 矿物浅底 → 开放分栏 →（可选）深调步骤带 → 核对演示 → 答疑 | 手动拨盘/核对（loop = 0） |
| `midnight-contrast-launch` | 深浅强反差剧场发布页 | Persuade / Experience | `midnight-theatre-contrast` | **深 → 浅 → 深 → 浅** 整段极性交替 | 画框多态切换（loop = 0） |
| `interactive-tool-landing` | 可操作产品窗与工具落地页 | Persuade / Operate | `swiss-architectural` | 浅底产品窗 → 无框价值 → 样张证明 → 核对台 → 账本定价 | 产品窗视图切换（loop = 0） |
| `tactile-bento-directory` | 手作纸面 Bento 与工具目录库 | Persuade / Experience / Read / Utility | `tactile-cardstock-craft` | 卡纸底 → 精选 Bento → 可筛目录 → 即输即校订阅 | 微倾按压反馈（loop = 0） |
| `asymmetric-space-retreat` | 非对称粘性分栏与空间体验 | Persuade / Experience | `airy-linen-spatial` | 粘性首屏 → 逐词短叙 → 深色画廊 → 算价时间轴 → 羽化收尾 | 逐词淡入叙事（loop = 0） |
| `precision-hardware-optics` | 静奢精密硬件与细节检视 | Experience / Persuade | `precision-dark-instrument` | 深调舞台 → 显微浅面 → 结构叠栈 → 工况拨盘 → 翻牌收束 | 显微检视联动（loop = 0） |
| `calm-operate-workbench` | 安静工作台（参考槽位：指标带/筛选/主从等） | Operate / Utility | `calm-operational-workbench` | 安静画布 → 页头主操作 →（按需）开放摘要 → 主任务工作区 | 仅反馈与过渡（loop = 0） |
| `conversion-service-ladder` | 服务阶梯、流程保障与透明报价 | Persuade / Operate | `warm-paper-editorial` | 定位首屏 → 服务分类 → 步骤保障 → 透明报价 → 行动收束 | 步骤展开（loop = 0） |

> **关于 `calm-operate-workbench` 的特别说明**：它的槽位列表（`op-kpi-benchmark-strip`、`op-filter-saved-view-toolbar`、`op-master-detail-inspector` 等）是该原型的**典型参考序列**，**不是每个后台概览/详情页的强制结构**。例如：概览指标少或不需要筛选条时可以省略；以顺序浏览为主的页面不必强上主从分栏；主工作面提亮与柔影策略优先于“全站扁平发丝线”。

---

## 三、组合与替换守则

- **原则否决权（`[PRINCIPLE_OVERRIDE]`）**：原型或其引用卡片的局部规则（如某卡用竖向发丝线切 KPI、某原型建议侧栏压暗 3%）与本页原则空间契约冲突时，**直接按原则改写局部，只保留有用的槽位关系或交互机制**。
- **跨原型混搭**：允许跨原型借 1–2 个局部槽位，但先核对主材质（饰面/边界/圆角/阴影色温）是否属于同一体系，避免“手作虚线贴纸”混进“冷峻仪器台”。
- **联动手册**：色彩比例见 [`color-direction-playbook.md`](color-direction-playbook.md)；真实配图见 [`image-art-direction.md`](image-art-direction.md)；实机审查用 [`anti-cheapness-critique.md`](anti-cheapness-critique.md)（审查时按核心原则判分，**不按“与原型槽位一致度”判分**）。
- **禁止搬运源码与硬编码**：原型只表达节奏关系，不绑定框架类名、十六进制色值或来源业务文案。
