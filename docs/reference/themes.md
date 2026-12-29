# 主题与表面令牌

主题不是色板堆砌，是从产品场景推导出来的。规范契约见 [design-system.md](./design-system.md)。
本骨架把语义令牌拆成两个**表面层**：Portal 门户（编辑式、说服）与 Admin 管理端（工作台、操作），各自拥有独立词表、取值、标题字体、圆角、阴影与动效预算；只共享 [foundation.css](../../src/styles/foundation.css) 的字体栈、缓动、时长与共享原语契约。落地新项目时：保留方法，替换实例。

## 1 · 推导方法（与项目无关）

一套主题 =「中性色温 + 主色色相 + 状态色」三个决定；每个表面各自推导一遍，不互相抄值：

1. **先定表面与场景**：Portal 是编辑式说服页（纸面、品牌、阅读节奏），Admin 是高频工作台（中性台阶、紧凑、信息密度）
2. **定中性色温**：工作台用冷灰（清晰、理性）；门户用纸面色（低刺激、有编辑感）。所有中性色 OKLCH 色度 C ≤ 0.03
3. **定主色 / 品牌色**：主色只点睛（主操作、聚焦、选中）；Portal 另有 `highlight` 做编辑式强调，Admin 另有 `info / warning / success / danger` 与图表色
4. **派生状态色**：状态色与主色色相差 ≥ 20°，冲突时改状态色不改主色
5. **定表面专属尺度**：标题字体（Portal 编辑体 / Admin 无衬线）、圆角档位、阴影、软底混合比例、动效预算
6. **出浅色 + 暗色两组**：暗色不是第二套主题，是同一气质的亮度翻转；主色色相偏差 ≤ 10°
7. **逐项验收**：Portal 固定品牌（浅 / 暗 2 组）与 Admin 3 套主题（浅 / 暗 6 组）共 8 组分别过对比度矩阵（design-system.md §10），过了才写代码

## 2 · 表面分工

| 表面 | 作用域 | 令牌文件 | 颜色词表 | 标题字体 | 圆角 sm / md / lg / xl | 阴影 / 软底 | 动效 | 典型页面 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Portal | `[data-surface='portal']` | `portal.css` | `paper` `card` `inset` `wash` `inverse` · `ink` `ink-soft` `on-brand` `on-inverse` `on-inverse-soft` · `rule` `rule-strong` `inverse-rule` `focus` · `brand` `brand-hover` `brand-ink` `highlight` · 状态 + 软底 | Fraunces（`font-editorial`；契约 `font-display` 同源） | 6 / 10 / 16 / 24px | 纸面柔影；`soft-mix` 10% / 16% | 140 / 220 / 420ms + 640ms 揭示（`animate-reveal`） | `/` 门户 |
| Admin | `:root`（默认表面）与 `[data-surface='admin']` | `admin.css` | `canvas` `surface` `raised` `field` `well` `subtle` `selected` `sidebar` · `ink` `ink-muted` `on-accent` `on-danger` · `line` `line-strong` `focus` · `accent` `accent-hover` `accent-text` · 状态 + 软底 · `chart-1…5` · `scrim` | Space Grotesk（`font-display`） | 4 / 6 / 8 / 10px | 功能阴影；`soft-mix` 8% / 13% | 120 / 180 / 240ms + 320ms | `/admin` 管理端 |

**共享原语契约**：`components/ui` 与 `components/common` 只消费契约角色（`--canvas` `--surface` `--ink` `--accent` `--line` `--focus` `--soft-mix` `--elevation-*` `--surface-display-font` `--surface-radius-*` 等）。`admin.css` 在 `:root` 把契约绑定到 Admin 令牌；`portal.css` 在 `[data-surface='portal']` 改绑到 Portal 令牌。同一个 `Button` 在两边保留同一套键盘与焦点行为，品牌色、圆角、标题字体、阴影随表面切换。

## 3 · 品牌与主题定位（Portal 锁品牌 · Admin 换主题）

Portal 是对外门户与品牌阵地，**只守住唯一品牌体系色**（高明度冷纸 + 深靛墨 + 墨钴蓝品牌 + 赭石高亮，配浅色与暗色两组完整校色，不响应 `data-theme` 切换，也不在页面提供主题切换器）。Admin 是日常工作台，支持三套工作台主题：

| 主题 ID | 名称 | 气质 | Portal 表现 | Admin 解读 |
| --- | --- | --- | --- | --- |
| `studio-slate`（默认） | 晨曦石板 | 建筑冷白 / 炭黑单色 | 固定品牌体系（冷纸 + 墨钴蓝 + 赭石高亮，不受主题切换影响） | 高明度冷白工作台 + 炭黑单色主操作 |
| `warm-editorial` | 暖绒典藏 | 象牙画廊白，朱砂 | 同上（始终锁定 Portal 品牌体系） | 象牙画廊白工作台 + 印泥朱砂主色 |
| `nordic-emerald` | 北欧松墨 | 晨露纸白，森林翡翠 | 同上（始终锁定 Portal 品牌体系） | 晨露纸白工作台 + 森林翡翠主色 |

## 4 · Portal 浅色值

| 令牌 | 品牌值 |
| --- | --- |
| `portal-paper` | `#F7F8FA` |
| `portal-card` | `#FFFEFE` |
| `portal-inset` | `#EDF0F4` |
| `portal-wash` | `#E2E7EE` |
| `portal-inverse` | `#131720` |
| `portal-ink` | `#161B24` |
| `portal-ink-soft` | `#4C5462` |
| `portal-on-brand` | `#F7F8FA` |
| `portal-on-inverse` | `#F6F7F9` |
| `portal-on-inverse-soft` | `#B8C0CC` |
| `portal-rule` | `#DDE2E9` |
| `portal-rule-strong` | `#6F7785` |
| `portal-inverse-rule` | `#323947` |
| `portal-focus` | `#1D3D7A` |
| `portal-brand` | `#1D3D7A` |
| `portal-brand-hover` | `#162F60` |
| `portal-brand-ink` | `#1A376F` |
| `portal-highlight` | `#963A18` |
| `portal-success` | `#1B5C33` |
| `portal-warning` | `#7D4409` |
| `portal-danger` | `#A3201A` |
| `portal-danger-hover` | `#871813` |
| `portal-info` | `#1A506E` |
| `portal-on-danger` | `#FFFEFE` |

## 5 · Portal 暗色值

| 令牌 | 品牌值 |
| --- | --- |
| `portal-paper` | `#0D1016` |
| `portal-card` | `#141922` |
| `portal-inset` | `#1B212C` |
| `portal-wash` | `#232B38` |
| `portal-inverse` | `#EEF0F4` |
| `portal-ink` | `#EAEDF2` |
| `portal-ink-soft` | `#A5AEC0` |
| `portal-on-brand` | `#090E1A` |
| `portal-on-inverse` | `#151922` |
| `portal-on-inverse-soft` | `#49505F` |
| `portal-rule` | `#252D3B` |
| `portal-rule-strong` | `#6E788A` |
| `portal-inverse-rule` | `#CFD5DF` |
| `portal-focus` | `#90B2EE` |
| `portal-brand` | `#7EA4E8` |
| `portal-brand-hover` | `#96B6EE` |
| `portal-brand-ink` | `#9BB8ED` |
| `portal-highlight` | `#EBA374` |
| `portal-success` | `#6ED08D` |
| `portal-warning` | `#EEB65D` |
| `portal-danger` | `#F78D84` |
| `portal-danger-hover` | `#FAA8A1` |
| `portal-info` | `#7EC5E6` |
| `portal-on-danger` | `#190A09` |

## 6 · Admin 浅色值

| 令牌 | studio-slate | warm-editorial | nordic-emerald |
| --- | --- | --- | --- |
| `admin-canvas` | `#FAFBFC` | `#FCFBF8` | `#FAFBF9` |
| `admin-surface` | `#FFFFFF` | `#FEFDFA` | `#FDFEFD` |
| `admin-raised` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `admin-field` | `#FFFFFF` | `#FEFDFA` | `#FDFEFD` |
| `admin-well` | `#F1F4F8` | `#F3EFE7` | `#EFF3EE` |
| `admin-subtle` | `#F3F5F8` | `#F5F2EB` | `#F2F5F1` |
| `admin-selected` | `#E7ECF2` | `#E9E3D8` | `#E4EAE3` |
| `admin-sidebar` | `#F4F6F9` | `#F6F3ED` | `#F3F6F2` |
| `admin-ink` | `#0D1117` | `#21150F` | `#122119` |
| `admin-ink-muted` | `#4D5664` | `#5B4E46` | `#4B5A52` |
| `admin-line` | `#E5E9EF` | `#E6E0D6` | `#E2E7E1` |
| `admin-line-strong` | `#707884` | `#776A60` | `#6D7A73` |
| `admin-focus` | `#0D1117` | `#A83219` | `#1B5C42` |
| `admin-accent` | `#0D1117` | `#A83219` | `#1B5C42` |
| `admin-accent-hover` | `#232A36` | `#892713` | `#144632` |
| `admin-accent-text` | `#0D1117` | `#9D2D16` | `#18543C` |
| `admin-on-accent` | `#FAFBFC` | `#FCFBF8` | `#FAFBF9` |
| `admin-success` | `#1E5E38` | `#275C34` | `#2D5B24` |
| `admin-warning` | `#8A4B12` | `#804F13` | `#7F5217` |
| `admin-danger` | `#A6261F` | `#A2221C` | `#A12B22` |
| `admin-danger-hover` | `#8A1D17` | `#851A15` | `#852119` |
| `admin-on-danger` | `#FAFBFC` | `#FCFBF8` | `#FAFBF9` |
| `admin-info` | `#1D4E73` | `#294E63` | `#235266` |
| `admin-chart-1` | `#0D1117` | `#A83219` | `#1B5C42` |
| `admin-chart-2` | `#1D4E73` | `#294E63` | `#235266` |
| `admin-chart-3` | `#8A4B12` | `#804F13` | `#7F5217` |
| `admin-chart-4` | `#1E5E38` | `#275C34` | `#5F5A75` |
| `admin-chart-5` | `#5E5A75` | `#5B4E46` | `#4B5A52` |

## 7 · Admin 暗色值

| 令牌 | studio-slate | warm-editorial | nordic-emerald |
| --- | --- | --- | --- |
| `admin-canvas` | `#080A0E` | `#0D0A08` | `#080F0C` |
| `admin-surface` | `#0F1319` | `#16120F` | `#101A15` |
| `admin-raised` | `#161C25` | `#201A15` | `#17241D` |
| `admin-field` | `#12171F` | `#1B1612` | `#131E18` |
| `admin-well` | `#0C1015` | `#110D0B` | `#0B1410` |
| `admin-subtle` | `#151B23` | `#1E1814` | `#16221B` |
| `admin-selected` | `#1D2530` | `#28211B` | `#1E2D25` |
| `admin-sidebar` | `#0B0E13` | `#100D0B` | `#0B1410` |
| `admin-ink` | `#EEF2F6` | `#F3EDE4` | `#EAF1EC` |
| `admin-ink-muted` | `#95A0B0` | `#A99F94` | `#92A299` |
| `admin-line` | `#1E2530` | `#26201B` | `#1D2C24` |
| `admin-line-strong` | `#667182` | `#75695E` | `#63746B` |
| `admin-focus` | `#E6EDF5` | `#EE7A55` | `#60BF92` |
| `admin-accent` | `#EEF2F6` | `#E36441` | `#52B788` |
| `admin-accent-hover` | `#D5DDE7` | `#F07F5E` | `#70C99F` |
| `admin-accent-text` | `#EEF2F6` | `#F08261` | `#6BC69B` |
| `admin-on-accent` | `#080A0E` | `#120A07` | `#07110C` |
| `admin-success` | `#5CC485` | `#67C782` | `#8FD175` |
| `admin-warning` | `#E4AD55` | `#EAB559` | `#E6B65A` |
| `admin-danger` | `#F07E75` | `#F58980` | `#F3867E` |
| `admin-danger-hover` | `#F59E97` | `#F8A7A0` | `#F7A49E` |
| `admin-on-danger` | `#080A0E` | `#120A07` | `#07110C` |
| `admin-info` | `#6EA9D6` | `#70B4D1` | `#6CB5D1` |
| `admin-chart-1` | `#EEF2F6` | `#E36441` | `#52B788` |
| `admin-chart-2` | `#6EA9D6` | `#70B4D1` | `#6CB5D1` |
| `admin-chart-3` | `#E4AD55` | `#EAB559` | `#E6B65A` |
| `admin-chart-4` | `#5CC485` | `#67C782` | `#8FD175` |
| `admin-chart-5` | `#A89BD1` | `#A99F94` | `#92A299` |

## 8 · 结构令牌

| 表面 | 明暗 | 主题 | scrim | soft-mix | elevation-card | elevation-float | elevation-top |
| --- | --- | --- | --- | --- | --- | --- | --- |
| portal | 浅色 | brand | `rgb(22 27 36 / 0.44)` | `10%` | `0 1px 2px rgb(22 27 36 / 0.05), 0 12px 32px -16px rgb(22 27 36 / 0.11)` | `0 24px 64px -24px rgb(22 27 36 / 0.26), 0 4px 12px rgb(22 27 36 / 0.07)` | `none` |
| portal | 暗色 | brand | `rgb(0 0 0 / 0.65)` | `16%` | `0 1px 0 rgb(255 255 255 / 0.04), 0 16px 40px -24px rgb(0 0 0 / 0.6)` | `0 24px 64px -16px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(255 255 255 / 0.08)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| admin | 浅色 | studio-slate | `rgb(13 17 23 / 0.42)` | `8%` | `0 1px 2px rgb(13 17 23 / 0.04)` | `0 12px 32px -8px rgb(13 17 23 / 0.14), 0 2px 6px rgb(13 17 23 / 0.05)` | `none` |
| admin | 浅色 | warm-editorial | `rgb(33 21 15 / 0.42)` | `8%` | `0 1px 2px rgb(33 21 15 / 0.04)` | `0 12px 32px -8px rgb(33 21 15 / 0.14), 0 2px 6px rgb(33 21 15 / 0.05)` | `none` |
| admin | 浅色 | nordic-emerald | `rgb(18 33 25 / 0.42)` | `8%` | `0 1px 2px rgb(18 33 25 / 0.04)` | `0 12px 32px -8px rgb(18 33 25 / 0.14), 0 2px 6px rgb(18 33 25 / 0.05)` | `none` |
| admin | 暗色 | studio-slate | `rgb(0 0 0 / 0.62)` | `13%` | `none` | `0 16px 40px -8px rgb(0 0 0 / 0.62), 0 0 0 1px rgb(255 255 255 / 0.06)` | `inset 0 1px 0 rgb(255 255 255 / 0.04)` |
| admin | 暗色 | warm-editorial | `rgb(0 0 0 / 0.62)` | `13%` | `none` | `0 16px 40px -8px rgb(0 0 0 / 0.62), 0 0 0 1px rgb(255 255 255 / 0.06)` | `inset 0 1px 0 rgb(255 255 255 / 0.04)` |
| admin | 暗色 | nordic-emerald | `rgb(0 0 0 / 0.62)` | `13%` | `none` | `0 16px 40px -8px rgb(0 0 0 / 0.62), 0 0 0 1px rgb(255 255 255 / 0.06)` | `inset 0 1px 0 rgb(255 255 255 / 0.04)` |

## 9 · 切换器预览色板

缩略图按当前**表面 × 实际明暗**取对应表面令牌值（`useTheme().resolvedMode`）：Portal 固定品牌预览写在 `PORTAL_BRAND_PREVIEW[mode]`（供 `SurfaceComparator` 展示品牌固定态），Admin 三套主题预览写在 `THEMES[].preview[mode]`（供 `ThemeSwitcher` / `AppearancePopover` 使用），改令牌时必须同步：

| 预览字段 | Portal 取值 | Admin 取值 |
| --- | --- | --- |
| `canvas` | `--portal-paper` | `--admin-canvas` |
| `surface` | `--portal-card` | `--admin-surface` |
| `inset` | `--portal-inset` | `--admin-well` |
| `accent` | `--portal-brand-ink` | `--admin-accent-text` |
| `line` | `--portal-rule` | `--admin-line` |

| 表面 | 明暗 | 主题 | canvas | surface | inset | accent | line |
| --- | --- | --- | --- | --- | --- | --- | --- |
| portal | 浅色 | brand | `#F7F8FA` | `#FFFEFE` | `#EDF0F4` | `#1A376F` | `#DDE2E9` |
| portal | 暗色 | brand | `#0D1016` | `#141922` | `#1B212C` | `#9BB8ED` | `#252D3B` |
| admin | 浅色 | studio-slate | `#FAFBFC` | `#FFFFFF` | `#F1F4F8` | `#0D1117` | `#E5E9EF` |
| admin | 浅色 | warm-editorial | `#FCFBF8` | `#FEFDFA` | `#F3EFE7` | `#9D2D16` | `#E6E0D6` |
| admin | 浅色 | nordic-emerald | `#FAFBF9` | `#FDFEFD` | `#EFF3EE` | `#18543C` | `#E2E7E1` |
| admin | 暗色 | studio-slate | `#080A0E` | `#0F1319` | `#0C1015` | `#EEF2F6` | `#1E2530` |
| admin | 暗色 | warm-editorial | `#0D0A08` | `#16120F` | `#110D0B` | `#F08261` | `#26201B` |
| admin | 暗色 | nordic-emerald | `#080F0C` | `#101A15` | `#0B1410` | `#6BC69B` | `#1D2C24` |

`preview` 只服务主题选择器和表面对比器的示意缩略图，不注册为 Tailwind 令牌；组件内联色值仅限此处，并注释来源。Portal 品牌色板与 Admin 各主题预览色板不得相同（由 `check:themes` 与 `check:ui` 逐项核对）。

## 10 · 派生规则与核对

**Portal（编辑式）**

- 文字两级 `ink` / `ink-soft`，品牌文字 `brand-ink`，编辑强调 `highlight`；全部在 `paper` `card` `inset` `wash` 上 ≥ 4.5:1
- 软底徽标只允许叠在 `paper` / `card` 上（`wash` 上会跌破 4.5:1，改用纯文字或 `portal-inset` 中性底）
- `on-brand` 在 `brand` / `brand-hover` 上 ≥ 4.5:1；`on-danger` 在 `danger` / `danger-hover` 上 ≥ 4.5:1
- `on-inverse` / `on-inverse-soft` 在 `inverse` 上 ≥ 4.5:1；暗色下 `inverse` 翻成浅纸色、文字取深墨，形成反白带
- `rule-strong` 作为控件 / 描边边界在 `paper` `card` `inset` 上 ≥ 3:1；`focus` 在 `paper` `card` 上 ≥ 3:1

**Admin（工作台）**

- `ink` / `ink-muted` 与 `accent-text` / 状态色纯文字在 8 个表面（含 `selected` / `sidebar`）上 ≥ 4.5:1
- `*-soft` 徽标只允许叠在 `surface` `canvas` `raised` `field` `well` `subtle`，禁止 `selected` / `sidebar`
- `line-strong` 在 `canvas` `surface` `raised` `field` `well` 上 ≥ 3:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1
- 暗色主色策略：三套主题的暗色主按钮统一用亮色主色 + 深字 `on-accent`（`studio-slate` 为 `#EEF2F6` / `#080A0E`）

**分叉与锁定护栏**：`npm run check:ui` 除对比度外还校验：两个表面的契约绑定完整、`portal.css` 禁止声明 `[data-theme=...]`（品牌锁定）、词表不混用（Portal 不得出现 `sidebar` / `chart-*`，Admin 不得出现 `brand` / `highlight`）、每个 Admin 主题 × 明暗下 `admin-accent` ≠ `portal-brand`、`admin-canvas` ≠ `portal-paper`、`admin-accent-text` ≠ `portal-brand-ink`、软底比例不同、`rounded-md` 与 `font-display` 解析为不同值。当前共 692 组对比度（Portal 固定品牌 2 组 + Admin 3 主题 6 组 = 8 组）全部通过（以 `npm run check:ui` 输出为准）；Portal 首页「品牌」区展示固定品牌标本，Admin 侧栏与顶栏「外观」入口可切换工作台主题。

## 11 · 修改品牌色或新增 Admin 主题

1. **调整 Portal 品牌色**：按 §1 方法修改 `src/styles/portal.css` 中 `[data-surface='portal']`（浅色）与 `html.dark [data-surface='portal']`（暗色）的 24 个颜色令牌 + 5 个结构令牌，禁止添加 `[data-theme=]` 分支；同步本文 §4–§5、§8–§9 与 `src/constants/theme.ts` 的 `PORTAL_BRAND_PREVIEW`
2. **新增或修改 Admin 主题**：在 `src/styles/admin.css` 加 `html[data-theme='名字']` 与 `html.dark[data-theme='名字']`（完整 28 个颜色令牌 + 5 个结构令牌），核对 §10 Admin 约束；同步本文 §6–§9、`src/constants/theme.ts` 的 `THEMES[].preview`、`types/theme.ts` 的 `ThemeId` 与 `index.html` 的 `validThemes`
3. 运行 `npm run check:themes` 与 `npm run check:ui`（`npm run build` 已前置）确认同步、品牌锁定、表面分叉与对比度全部达标
4. 走完 design-system.md §10 的 8 组（Portal 2 + Admin 6）验收
