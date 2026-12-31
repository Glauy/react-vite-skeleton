# 02 · 当前颜色令牌审查：数量、撞色与差距

> 状态：审查记录（2026-12-30 浅色主题明度台阶加深后的快照）。**§1–§4 为快照当时的取值结论**，文中角色名已按同日统一后的词表回填（`accent` / `brand` → `primary`、`highlight` → `tertiary`、`paper` / `card` / `inset` / `wash` → `canvas` / `surface` / `well` / `selected`、`ink-soft` → `ink-muted`、`rule` → `line`）；`chart-1..5` 是当时存在、词表统一时因无消费者而移除的令牌。此后 Portal 落地六家族角色（新增 `primary-container` / `on-primary-container` / `tertiary-container` / `on-tertiary-container` / `ink-subtle` 共 5 个颜色令牌，颜色令牌变为 29 个、含 6 个派生软底共 35 个，`check:ui` 对比度扩至 740 组，`selected` 明确为 Secondary 浅底、`tertiary` 收敛为纯编辑高亮）；**Admin 取值部分（主色与状态撞色、色相疲劳、缺 Secondary / Tertiary / container）在当时全部未解决**；同日词表统一与 Admin 色板替换后，撞色与色相疲劳已消除，下文对 Admin 取值的结论仅作历史快照，当前权威词表见 [design-system.md](../reference/design-system.md) §3，落地记录见 [03-token-naming.md](03-token-naming.md) 与 [01-color-family-model.md](01-color-family-model.md) §6。
> 对照模型见 [01-color-family-model.md](01-color-family-model.md)。

## 1 · 数量清点

| 表面 | 已定义颜色令牌 | 派生 soft | 合计 |
| --- | --- | --- | --- |
| Admin | 28 个：表面 8（canvas / surface / raised / field / well / subtle / selected / sidebar）+ 前景 4（ink / ink-muted / on-primary / on-danger）+ 边线 3（line / line-strong / focus）+ 主色 3（accent / accent-hover / accent-text）+ 状态 5（success / warning / danger / danger-hover / info）+ 图表 5（chart-1..5） | 5 个（accent / success / warning / danger / info-soft，`color-mix` + `--admin-soft-mix`） | **33** |
| Portal | 24 个（paper / card / inset / wash / inverse；ink / ink-soft / on-brand / on-inverse / on-inverse-soft；rule / rule-strong / inverse-rule / focus；brand / brand-hover / brand-ink / highlight；success / warning / danger / danger-hover / info / on-danger） | 6 个（brand / highlight / success / warning / danger / info-soft） | **30** |

结论：**数量与 shadcn/ui 的 25–30 个同量级，不是“定义少了”**。问题在角色塌缩、色相碰撞与缺角色。

## 2 · 角色塌缩与色相碰撞（浅色）

| 主题 | 现状（浅色） | 问题 |
| --- | --- | --- |
| 晨曦石板 `studio-slate` | `accent = ink = focus = accent-text = chart-1 = #0d1117`；`chart-2 = info`、`chart-3 = warning`、`chart-4 = success` | **没有独立品牌色相**：4 个语义角色别名同一值；整页只剩中性灰 + 状态小圆点 |
| 暖绒典藏 `warm-editorial` | `accent #a83219`（色相 ≈ 10.5°）与 `danger #a2221c`（≈ 2.7°）相差约 8°；`chart-1 = accent`、`chart-2 = info`、`chart-3 = warning`、`chart-4 = success`、`chart-5 = ink-muted` | **主操作与危险操作几乎同一种红**；图表色全是别名 |
| 北欧松墨 `nordic-emerald` | `accent #1b5c42`（≈ 156°）与 `success #2d5b24`（≈ 110°）同属绿色家族；`chart-1 = accent`、`chart-2 = info`、`chart-3 = warning`、`chart-4 = chart-5 为独立灰紫 / ink-muted` | **主色与成功色争同一个绿色语义**；图表色多为别名 |
| 三套共同 | 8 个表面角色里 canvas（≈ 98% 亮度）、surface（≈ 100%）、sidebar / subtle（≈ 94–95%）、well（≈ 92–93%）、selected（≈ 89%）挤在高亮区；`raised = field = surface` | 名义 8 档、实际 3–4 档；页面主区域只用到 canvas / surface / sidebar / selected，明度差 2–5%，人眼几乎读不出层级 |
| 三套共同 | Admin 无 secondary / tertiary / highlight 角色（Portal 有 `tertiary`，Admin 没有）；无大面积品牌浅底 / 容器角色（`primary-soft` 是 8% 透明混色，只适合小徽标，且对比度规则禁止叠在 selected / sidebar 上）；无 inverse surface | 颜色只能出现在 < 2% 面积的小元素上，无法形成大块层次或反相锚点 |

暗色主题存在同样的别名结构（如 `studio-slate` 暗色 `accent = ink = focus = accent-text = chart-1 = #eef2f6`）。

## 3 · 与六组模型的差距

| 六组模型 | 现状 | 差距 |
| --- | --- | --- |
| Neutral（多级表面） | 有 8 个表面令牌，但明度档位太密、`raised = field = surface` | 缺可感知的中间档（容器 / 浅底）、缺 `ink-subtle` 第三级文字 |
| Neutral Variant | 无独立角色 | 可并入 Neutral，但 outline / muted-surface 需要更明显明度差 |
| Primary | 有 accent / hover / text / on-primary，但 studio 与 ink 同值 | 缺真正独立的品牌色相；缺 `primary-container`（品牌浅底） |
| Secondary | 无 | 缺主色相的低强调角色（选中浅底、次级按钮、标签） |
| Tertiary / Accent | 无（Portal 的 `tertiary` 是独立赭石，Admin 没有） | 缺第二强调色相；高亮、第二数据系列无角色可用 |
| Status | 有 4 色 + soft，但 warm 的 danger 撞 accent、nordic 的 success 撞 accent | 色相差需要 ≥ 30–40°；缺每色的 on 配对 |
| Data Viz | chart-1..5 存在，但多为 accent / 状态色别名 | 需要独立分类色板（色盲友好、感知均匀） |
| 工具层 | 有 on-primary / on-danger / focus / scrim | 缺 inverse surface、on-inverse、disabled 角色 |

## 4 · 页面层“累 / 廉价”的 token 外成因

对照 `src/pages/AdminPage.tsx`、`src/pages/admin/StatusOverview.tsx`、`src/pages/admin/ProjectList.tsx`：

1. **字号撞车**：H1 为 `text-3xl`（30px），KPI 数字同为 `text-3xl`，页面有两个同权重焦点；区块标题 14px semibold 与行标题 14px medium 几乎同级，缺 16–20px 中间层。
2. **明度台阶不足**：近白之间只差 2–5%，层级仍主要靠 1px 发丝线；需要 ≥ 8–12% 明度差或反相。
3. **彩色面积过小且分散**：主色只出现在主按钮、2px 进度条、小圆点、导航选中浅底，合计 < 2%；没有一块视觉锚点（深色带、品牌浅底大块或大数字摘要）。
4. **容器语法单一**：KPI 条、主列表、次列表、说明区都是近白底 + 细线 + 同密度，缺少主次容器对比。
5. **次要文字灰度单一**：大量 12px 同一种 muted 灰，没有“正文 / 次要 / 元信息”三级灰度。

已做的缓解（2026-12-30 前序改动）：浅色画布压深并加深 sidebar / well / selected / line、KPI 去双线去重复提示、概览改 2/3 + 1/3 栏、活动流去头像、进度条改 2px 主色、顶栏去面包屑、内容区留白加大。**仍未解决的根因是家族级缺角色**：没有 container 浅底、没有 Secondary / Tertiary、主色与状态色撞色、H1 与 KPI 数字同号。

## 5 · 改造时必须同步的守卫与文档（审查当时的清单）

> 下表为审查时的同步约束快照；词表统一后已收敛为 `scripts/token-registry.mjs` 单一来源、`check:themes` 与同名契约绑定守卫，对比度 788 组。当前权威说明见 [design-system.md](../reference/design-system.md) §12。

| 位置 | 约束 |
| --- | --- |
| `src/styles/admin.css` / `portal.css` | 令牌源；Portal 禁止 `[data-theme=]` 分支；三层结构（地基 / 表面语义 / 契约绑定）不变 |
| `src/styles/foundation.css` | `@theme inline` 语义映射与 `*-soft` 派生（Admin 5 个、Portal 6 个）；新增角色需同步注册 |
| `docs/reference/themes.md` | §6–§9 表格与 `admin.css`、`THEMES[].preview` 逐值一致，否则 `check:themes` 失败 |
| `src/constants/theme.ts` | `THEMES[].preview`（canvas / surface / inset / accent / line）与 `PORTAL_BRAND_PREVIEW` |
| `scripts/check-ui.mjs` | 692 组对比度（`ink` / `ink-muted` / 状态色在 8 个表面 ≥ 4.5:1；soft 只允许叠在 6 个表面）；浅色画布 HSL 亮度 ≥ 97.5%；`soft-mix` 浅色 ≤ 10% / 暗色 ≤ 15%；禁止裸色值与未登记任意值 |
| `docs/reference/design-system.md` | §6 约定、§12 例外登记与任意值白名单同步 |

## 6 · 拍板结论（2026-12-30 已执行）

- **词表与分层**：不按「表皮层分叉」重构，改为一套角色名、两套取值、同名契约绑定；清除同义词翻译与无消费者的 `chart-1..5`。见 [03-token-naming.md](03-token-naming.md)。
- **色板取值**：Admin 三主题浅/暗取值已替换，消除中性色带主色相与主色 / 状态撞色；不新增 `*-container` / `tertiary` / `chart-*` 令牌，待真实消费者出现再扩展。见 [01-color-family-model.md](01-color-family-model.md) §6。
