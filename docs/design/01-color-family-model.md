# 01 · 颜色家族模型：四家族是否够用，业界怎么拆

> 状态：六家族模型。**词表统一、Portal 角色补齐、Admin 三主题重置（三种纸面温度 × 三种主色）均已落地**（2026-12-30，详见 §6 与 [decisions/0005](../decisions/0005-admin-paper-themes-reset.md)）；仅 Admin 独立容器 / Tertiary 与 Data Viz 待真实消费者。§4 角色名与代码词表同源。
> 日期：2026-12-30

## 1 · 核心判断

颜色系统不是按“几个颜色 / 几个色相”设计，而是按**角色家族**设计：

- **家族内部**：同一色相的不同明度 / 饱和度（ramp），用来做 hover、浅底、边框、文字层级。
- **家族之间**：必须不同色相（或至少明显色相差 + 不同使用面积），否则语义会混（主按钮与危险操作同红、主色与成功色同绿）。
- 变量数量多 ≠ 色相多；色相多 ≠ 层次好。关键是每个语义都有唯一角色，且角色之间的色相 / 明度关系可辨。

一个常见的四家族骨架（中性 / 主色 / 强调 / 状态）方向正确，但**把两个不同角色合在了一行**，并漏掉了几类成熟体系普遍存在的角色：

| 四家族骨架 | 评估 |
| --- | --- |
| 中性色 Neutral | 对，但内部还要分多级表面（画布 / 表面 / 浅底容器 / 凹槽 / 反相）与 Neutral Variant |
| 主色 Brand / Primary | 对，必须是真正独立的品牌色相，不能与墨色或状态色同值 / 近色 |
| 强调色 Secondary / Highlight | **混了两个角色**：Secondary 是主色的低强调版本（同色相），Tertiary / Accent 是**换色相**的第三强调；应拆开 |
| 状态色 Status | 对，但每个状态应有 base / soft / on 三个配对角色 |

## 2 · 业界怎么拆

| 体系 | 家族拆分 | 关键做法 / 值得借鉴 |
| --- | --- | --- |
| **Material Design 3** | primary / secondary / **tertiary** / error + neutral + **neutral-variant** | 最完整。每个家族都有 `base`、`on-base`、`container`、`on-container` 四个角色，底层是 0–100 的 tonal palette。**Secondary 与 Tertiary 明确分开**：Secondary 是主色的低强调支撑，Tertiary 是对比色相的第三强调；`*-container` 就是大面积浅底（品牌浅底、次级浅底） |
| **Radix Themes** | accent 12 步 + gray 12 步 + 语义色（success / warning / danger） | 12 步阶梯有固定用法：1–2 页面底、3–5 组件底、6–8 边框、9–10 实底、11–12 文字。每个家族是完整阶梯，再映射语义角色，而不是只定义 base / hover / soft 几个点 |
| **Apple HIG** | systemBackground / secondarySystemBackground / tertiarySystemBackground + label 四级 + tint + 系统语义色（红绿蓝橙等）+ fill 系列 | 表面必须分多级；文字分四级；层级靠“背景层级”而不是靠边框 |
| **IBM Carbon** | background、**layer-01 / 02 / 03**、field、border、text、link、support（error / warning / success / info）、**interactive**、**highlight**、inverse、focus、overlay | 把“层级表面”“交互色”“高亮色”“反相表面”“遮罩”都列为独立角色 |
| **Atlassian** | `elevation.surface`：**sunken / default / raised / overlay** + accent / border / text / danger / warning / success / info | 用 elevation 命名表面层级，比 canvas / surface / well 更直白 |
| **GitHub Primer** | canvas / border / fg + accent + **success / warning / danger / attention / done** + overlay | 语义色不止四个，且与 accent 明确分开；attention / done 是额外的业务语义 |
| **shadcn/ui** | 中性角色（background / foreground / card / popover / secondary / muted / accent / border / input / ring）+ primary + destructive + chart-1..5 + sidebar-* | 极简派：中性角色很多，真正带色相的只有 primary / destructive / chart；它的 `primary` 是悬停浅底，不是品牌色相。数量约 25–30 个，和本项目同量级 |
| **Ant Design** | colorPrimary + success / warning / error / info + 中性角色按用途分组（text 四级、bg 三级、border 两级、fill 四级） | 中性角色按“文字 / 背景 / 边框 / 填充”分组，而不是一堆孤立名字 |
| **Stripe / Linear** | 中性 + 品牌主色 + 语义色 + 1–2 个装饰 / 数据强调色 | 高级感常来自“主色 + 一个辅助色相”的克制搭配，而不是单色到底 |

## 3 · 四家族之外缺什么

1. **Secondary 与 Tertiary 没分开**：Secondary 沿用主色相、低强调（次级按钮、选中浅底、标签）；Tertiary 是**另一个色相**（洞察高亮、第二数据系列、编辑式点缀）。
2. **缺 Container / 浅底表面层**：M3 的 `primary-container`、Carbon 的 `layer-01/02/03`、Apple 的三级背景、Atlassian 的 elevation surfaces，都是“大面积带色 / 带明度的表面角色”。只有 8% 透明的 `*-soft` 小徽标，没有能铺一大块的品牌浅底或次级浅底，页面就很难出现“大块层次”。
3. **缺 Neutral Variant / 多级表面**：中性家族内部需要“画布 / 表面 / 浅底容器 / 凹槽 / 反相表面”等明确档位，且相邻档位要可感知（一般 ≥ 8–12% 明度差，或直接反相）。
4. **数据色不是独立家族**：分类色（chart-1..N）需要独立色相、感知均匀、色盲友好，不能是 accent / 状态色的别名。
5. **对比 / 工具层没被当成角色**：`on-*`、inverse surface、scrim / overlay、focus、disabled 需要显式配对定义，不能靠透明度临时凑，否则深浅主题容易翻车。

## 4 · 六组 + 工具层模型（与实现词表同源）

角色名统一以 `scripts/token-registry.mjs` 为准：共享契约角色两端同名、只换取值；表面扩展角色带 `admin-` / `portal-` 前缀。

| 组 | 角色（统一词表） | 落地 | 说明 |
| --- | --- | --- | --- |
| Neutral · 位置 | `canvas` / `surface` / `raised` / `field` / `well` / `subtle` / `selected`；Admin 另有 `sidebar` | 已落地 | 低彩度中性台阶，不继承主色相；表面至少 4 档可感知 |
| Neutral · 文字与边线 | `ink` / `ink-muted` / `ink-subtle`；`line` / `line-strong` | 已落地 | 三级文字 + 两级边线；Neutral Variant 不单立词表，由 `line-strong` / `well` 承担 |
| Primary | `primary` / `primary-hover` / `primary-text` / `on-primary`；Portal 另有 `primary-container` / `on-primary-container` | 已落地 | 真正独立的品牌色相，与 `ink`、`focus`、状态色分离 |
| Secondary | `selected`（当前承载低强调选中浅底，取值取自候选 `secondary-container`） | 部分落地 | 同主色相、低强调；独立 `secondary-container` / `secondary-text` 待真实消费者 |
| Tertiary | `tertiary` / `tertiary-container` / `on-tertiary-container`（Portal 扩展） | Portal 已落地 | **独立色相**，只给编辑高亮；Admin 暂无消费者 |
| Status | `success` / `warning` / `danger` / `danger-hover` / `on-danger` / `info` + `*-soft` 派生软底 | 已落地 | 与 Primary、Tertiary 色相差 ≥ 30°，各带 hover / on / soft 配对 |
| Data Viz | `chart-1..6` | 未落地 | 无消费者的 `chart-1..5` 已移除；待可视化视图出现时按独立色相重定义 |
| 工具层与结构 | `focus` / `scrim` / `soft-mix` / `elevation-*`；Portal 另有 `inverse-surface` / `inverse-line` / `on-inverse` / `on-inverse-soft` | 已落地 | 不算色相，但显式定义配对，不靠透明度临时凑 |

配比建议（60-30-10 的面积版）：中性 70–90%，品牌 / 次级浅底 5–15%，主色与状态 ≤ 10%；每一屏最多一个实心主按钮，颜色只给主操作、选中、进度与状态。

## 5 · 判断页面“有没有层次”的检查法

1. **灰度截图**：遮掉所有色相后，主次仍能一眼分开，说明明度台阶成立；分不开就是只靠线条和文字。
2. **眯眼 / 模糊测试**：眯眼后先看到的是不是你想让人先看到的那块（锚点）；如果先看到的是四条进度条或一堆等重标题，层级失败。
3. **令牌别名扫描**：同一主题里多个语义令牌指向同一值（如 `primary = ink = focus`）或色相差 < 30°（如主色与危险色），语义必然塌缩。
4. **面积统计**：估算画面上中性 / 品牌 / 状态的实际面积；彩色面积 < 2% 且无大块浅底时，页面必然“白而平”。

## 6 · 下一步（落地状态）

- **方向 A（单色高级感）**：保留单色主题，用「深色反相锚点（如深色 KPI 带）+ 字号层级 + 中性多级表面」做层次，不新增色相。——未采用于 Portal（保留品牌浅底路线）；Admin 暗色可参照。
- **方向 B（补全色彩家族）**：
  - **Portal（已落地，2026-12-30）**：按六家族补齐角色 —— Primary 增加 `primary-container` / `on-primary-container`（实体品牌浅底，可铺大面积），Tertiary 拆出 `tertiary`（只给编辑高亮）+ `tertiary-container` / `on-tertiary-container`（高亮提示浅底），Neutral 增加 `ink-subtle` 第三级文字；Secondary 收敛到既有 `selected`（低强调选中浅底），不另造同名令牌；Status 与 inverse / focus / scrim 保持原契约配对。同时收敛「序号占用高亮色」的混用：Portal 分区 01/02、`MOTION_GRAMMAR` 与 `SystemInspector` 序号改为 `ink-subtle`，SystemInspector 当前层标签改 `primary-text` 与选中描边呼应。对比度守卫由 692 组扩到 740 组（新增两个容器进文字允许配对矩阵 + 容器文字配对）。令牌源见 `src/styles/portal.css`、§10 见 [themes.md](../reference/themes.md)。
  - **词表统一（已落地，2026-12-30，见 [03-token-naming.md](03-token-naming.md)）**：Admin 与 Portal 统一到同一套角色名与同名契约绑定；Admin 补 `ink-subtle`，移除无消费者的 `chart-1…5`；Portal 的 `brand*` / `highlight*` / `ink-soft` / `rule*` 全部并入 `primary*` / `tertiary*` / `ink-muted` / `line*`。对比度守卫扩至 **788 组**。Data Viz 家族当前未落地，Secondary 仍只落到 `selected`，`secondary-container` 与 Admin 的 `tertiary` 待真实消费者。
  - **Admin 色板取值（已落地，2026-12-30）**：在保持统一词表与 788 组对比度守卫的前提下替换三套主题浅 / 暗取值，消除中性色带主色相与主色 / 状态撞色 —— `studio-slate` 主色由墨色 `#0d1117` 改为靛蓝 `#2b3f6b`（与 `info` 色相差 14° → 47°），`warm-editorial` 主色改朱红 `#b24618`、危险色改绯红 `#9a1b45`（5° → 33°），`nordic-emerald` 的 `success` 改橄榄黄绿 `#4a621c`（22° → 36°）。`selected` 取已验证候选的 `secondary-container` 值。历史取值结论见 [02-current-token-audit.md](02-current-token-audit.md)。
  - **材质中性修正（已落地，2026-12-30）**：上一轮把「去色相」做成「去色度」（`nordic-emerald` canvas C0.002 / well C0.009），大面积读成廉价灰；现按「中性 ≠ 灰」重做三套材质的浅 / 暗表面台阶 —— `studio-slate` 暖砂岩 h80°、`warm-editorial` 加浓象牙亚麻 h85°、`nordic-emerald` 燕麦暖纸 h85°，与各自主色色相差 ≥ 45°，浅色 `sidebar` / `subtle` / `well` 彩度 C 0.020–0.036，`surface` 近白浮出卡片；`canvas` 受浅色 HSL ≥ 97.5% 守卫约束只保留轻暖（C ≈ 0.011），暗色沿用同材质色相并抬高明度台阶避免压黑。同步 `docs/reference/themes.md` §1/§6–§9、`THEMES[].preview`、[design-system.md](../reference/design-system.md) §4 与无头浏览器三主题浅 / 暗截图验收。Admin 独立 `secondary-container` / `tertiary` 令牌仍待真实消费者。
  - **工作台配色重置（已落地，2026-12-30，见 [decisions/0005](../decisions/0005-admin-paper-themes-reset.md)）**：复审发现三套主题的中性色互差 ΔE 0.2–0.9（实际只是同一张米色纸换主色）、命名与取值冷温相反（`studio-slate` 实为暖砂岩）、浅色 `surface = raised = field` 同值且暗色 `line` 仅 1.20:1、`ink-subtle` 无消费者且与 `ink-muted` 暗色不可辨、主色 C 0.075–0.080 低于文档约束。重置为 **三种低彩纸面温度 × 三种主色**：`sandstone`（暖纸 h77，well C 0.011 + 靛蓝 h264，默认）/ `ivory`（象牙中性纸 h95，well C 0.005 + 朱红 h47）/ `nordic-mist`（冷纸 h253，well C 0.010 + 翡翠 h156）。第一版曾用 C 0.02–0.04 的材质色区分主题，结果侧栏发橙、凹槽发蓝像彩色面板，遂收口为低彩温度：主题辨识由主色承担（三套主色色相两两 ≥ 45°），中性面彩度 `canvas` ≤ 0.008、`surface` ≤ 0.004、其余 ≤ 0.012、`well`/`line` ≤ 0.015 且 `well` ≥ 0.004，`well` 两两 ΔE ≥ 1.2、色相跨度 ≥ 120°。共用同一明度骨架（浅色 `raised` 纯白、`field` 微沉、`subtle` 悬停档；暗色 `well → sidebar → canvas → surface → field → raised → subtle` 阶梯、`line` 对 surface ≥ 1.35:1、卡片内高光）；三级文字明度差 ≥ 6 且 `ink-subtle` 真实承担时间 / 计数 / 序号（Admin 源码存在 `text-admin-ink-subtle`）；主色 C ≥ 0.09 且比 ink 高 ≥ 0.07、状态色色相差 ≥ 30°。`check:ui` 护栏覆盖上述全部下限与上限，对比度组数维持 788；组件侧移除多余的 `dark:shadow-admin-top` 覆盖，阴影随令牌自动换肤。
