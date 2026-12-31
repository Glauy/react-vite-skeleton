# 主题与表面令牌

主题不是色板堆砌，是从产品场景推导出来的。规范契约见 [design-system.md](./design-system.md)。
本骨架把语义令牌拆成两个**表面层**：Portal 门户（编辑式、说服）与 Admin 管理端（工作台、操作），两者共用同一套角色名（`canvas` `surface` `well` `ink` `line` `primary` …）与六家族分组，各自拥有独立取值、标题字体、圆角、阴影与动效预算；只共享 [foundation.css](../../src/styles/foundation.css) 的字体栈、缓动、时长与共享契约。落地新项目时：保留方法，替换实例。

## 1 · 推导方法（与项目无关）

一套主题 =「中性材质 + 主色色相 + 状态色」三个决定；每个表面各自推导一遍，不互相抄值：

1. **先定表面与场景**：Portal 是编辑式说服页（纸面、品牌、阅读节奏），Admin 是高频工作台（纸面材质台阶、紧凑、信息密度）
2. **定中性材质**：Admin 三套主题各选一种纸面温度（暖纸 / 象牙中性纸 / 冷纸），`well` 两两 OKLab 色差 ≥ 1.2 且三套 `well` 色相最大跨度 ≥ 120°（必须覆盖暖冷两端）；Portal 固定冷纸。中性面 OKLCH 色度 C ≤ 0.015（`canvas` ≤ 0.008、`surface` ≤ 0.004、`well` ≥ 0.004）——大面积表面读作中性纸白，不变成彩色面板；主题辨识由主色承担（三套主色色相两两相距 ≥ 45°）
3. **定主色 / 品牌色**：主色只点睛（主操作、聚焦、选中）；主色 C ≥ 0.09 且比 `ink` 彩度高 ≥ 0.07；Portal 另有 `tertiary` 做编辑式强调，Admin 另有 `info / warning / success / danger`
4. **派生状态色**：状态色与主色色相差 ≥ 30°；`success` / `warning` / `danger` / `info` 彼此色相差 ≥ 40°（或 OKLCH 明度差 ≥ 15），避免把「绿」与「琥珀」压成同一个土色；冲突时改状态色不改主色
5. **定表面专属尺度**：标题字体（Portal 编辑体 / Admin 无衬线）、圆角档位、阴影、软底混合比例、动效预算
6. **出浅色 + 暗色两组**：暗色不是第二套主题，是同一材质的亮度翻转；主色色相偏差 ≤ 10°
7. **逐项验收**：Portal 固定品牌（浅 / 暗 2 组）与 Admin 3 套主题（浅 / 暗 6 组）共 8 组分别过对比度矩阵（design-system.md §10），过了才写代码

## 2 · 表面分工

| 表面 | 作用域 | 令牌文件 | 颜色词表 | 标题字体 | 圆角 sm / md / lg / xl | 阴影 / 软底 | 动效 | 典型页面 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Portal | `[data-surface='portal']` | `portal.css` | 共享角色：`canvas` `surface` `raised` `field` `well` `subtle` `selected` · `ink` `ink-muted` `ink-subtle` · `line` `line-strong` · `primary` `primary-hover` `primary-text` `on-primary` · 状态 + 软底 · `focus`；扩展：`primary-container` `on-primary-container` · `tertiary` `tertiary-container` `on-tertiary-container` · `inverse-surface` `inverse-line` `on-inverse` `on-inverse-soft` | Fraunces（`font-editorial`；契约 `font-display` 同源） | 6 / 10 / 16 / 24px | 纸面柔影；`soft-mix` 10% / 16% | 140 / 220 / 420ms + 640ms 揭示（`animate-reveal`） | `/` 门户 |
| Admin | `:root`（默认表面）与 `[data-surface='admin']` | `admin.css` | 共享角色：`canvas` `surface` `raised` `field` `well` `subtle` `selected` · `ink` `ink-muted` `ink-subtle` · `line` `line-strong` · `primary` `primary-hover` `primary-text` `on-primary` · 状态 + 软底 · `focus`；扩展：`sidebar` | Space Grotesk（`font-display`） | 4 / 6 / 8 / 10px | 功能阴影；`soft-mix` 9% / 15% | 120 / 180 / 240ms + 320ms | `/admin` 管理端 |

**共享契约**：`components/ui` 与 `components/common` 只消费契约角色（`--canvas` `--surface` `--ink` `--primary` `--line` `--focus` `--soft-mix` `--elevation-*` `--surface-display-font` `--surface-radius-*` 等），角色名与表面令牌同名，只差前缀。`admin.css` 在 `:root` 写 `--primary: var(--admin-primary)`，`portal.css` 在 `[data-surface='portal']` 写 `--primary: var(--portal-primary)`——**同名绑定，不做同义词翻译**（`check:ui` 强制校验）。同一个 `Button` 在两边保留同一套键盘与焦点行为，主色、圆角、标题字体、阴影随表面切换。词表唯一来源是 `scripts/token-registry.mjs`，两个校验脚本都从它读取。

## 3 · 品牌与主题定位（Portal 锁品牌 · Admin 换主题）

Portal 是对外门户与品牌阵地，**只守住唯一品牌体系色**（高明度冷纸 + 深靛墨 + 墨钴蓝品牌 + 赭石高亮，配浅色与暗色两组完整校色，不响应 `data-theme` 切换，也不在页面提供主题切换器）。Admin 是日常工作台，支持三套工作台主题——**同一明度骨架，三种纸面温度 × 三种主色**：

| 主题 ID | 名称 | 气质 | Portal 表现 | Admin 解读 |
| --- | --- | --- | --- | --- |
| `sandstone`（默认） | 砂岩晨曦 | 暖纸 / 靛蓝主色 | 固定品牌体系（冷纸 + 墨钴蓝 + 赭石高亮，不受主题切换影响） | 暖纸（h77，well C 0.011）+ 暖炭墨 + 靛蓝主色（h264），与 Portal 冷纸形成 ~170° 冷暖对照 |
| `ivory` | 象牙典藏 | 象牙中性纸 / 朱红主色 | 同上（始终锁定 Portal 品牌体系） | 象牙中性纸（h95，well C 0.005）+ 暖墨 + 朱红主色（h47）/ 绯红危险色（h358） |
| `nordic-mist` | 北欧雾灰 | 冷纸 / 翡翠主色 | 同上（始终锁定 Portal 品牌体系） | 冷纸（h253，well C 0.010）+ 冷墨 + 翡翠主色（h156；`success` 草绿 h123：与主色 33°、与琥珀 `warning` h83 41°） |

三套主题共用同一套明度骨架（浅色 8 档表面 / 暗色 8 档表面、三级文字、两级边线），**主题辨识由主色承担，中性面只保留低彩温度**：砂岩偏暖、象牙近中性、雾灰偏冷；材质只落在 `canvas` / `sidebar` / `subtle` / `well` / `field` / `line`，彩度压在 C ≤ 0.012（`well` / `line` ≤ 0.015），`surface` 与 `raised` 保持近白 / 纯白，大面积表面读作中性纸白而不是彩色面板。`well` 两两 ΔE ≥ 1.2、三套 `well` 色相跨度 ≥ 120°、三套主色色相两两相距 ≥ 45°（`check:ui` 守护），切换主题时强调色明显变化、纸面温度随之微调。

## 4 · Portal 浅色值

| 令牌 | 品牌值 |
| --- | --- |
| `portal-canvas` | `#F7F8FA` |
| `portal-surface` | `#FFFEFE` |
| `portal-raised` | `#FFFEFE` |
| `portal-field` | `#FFFEFE` |
| `portal-well` | `#EDF0F4` |
| `portal-subtle` | `#EDF0F4` |
| `portal-selected` | `#E2E7EE` |
| `portal-ink` | `#161B24` |
| `portal-ink-muted` | `#4C5462` |
| `portal-ink-subtle` | `#5E6572` |
| `portal-line` | `#DDE2E9` |
| `portal-line-strong` | `#6F7785` |
| `portal-primary` | `#1D3D7A` |
| `portal-primary-hover` | `#162F60` |
| `portal-primary-text` | `#1A376F` |
| `portal-on-primary` | `#F7F8FA` |
| `portal-primary-container` | `#E3ECF9` |
| `portal-on-primary-container` | `#162F60` |
| `portal-tertiary` | `#963A18` |
| `portal-tertiary-container` | `#F7EBE2` |
| `portal-on-tertiary-container` | `#6D2610` |
| `portal-inverse-surface` | `#131720` |
| `portal-inverse-line` | `#323947` |
| `portal-on-inverse` | `#F6F7F9` |
| `portal-on-inverse-soft` | `#B8C0CC` |
| `portal-success` | `#1B5C33` |
| `portal-warning` | `#7D4409` |
| `portal-danger` | `#A3201A` |
| `portal-danger-hover` | `#871813` |
| `portal-on-danger` | `#FFFEFE` |
| `portal-info` | `#1A506E` |
| `portal-focus` | `#1D3D7A` |

## 5 · Portal 暗色值

| 令牌 | 品牌值 |
| --- | --- |
| `portal-canvas` | `#0D1016` |
| `portal-surface` | `#141922` |
| `portal-raised` | `#141922` |
| `portal-field` | `#141922` |
| `portal-well` | `#1B212C` |
| `portal-subtle` | `#1B212C` |
| `portal-selected` | `#232B38` |
| `portal-ink` | `#EAEDF2` |
| `portal-ink-muted` | `#A5AEC0` |
| `portal-ink-subtle` | `#8B96A8` |
| `portal-line` | `#252D3B` |
| `portal-line-strong` | `#6E788A` |
| `portal-primary` | `#7EA4E8` |
| `portal-primary-hover` | `#96B6EE` |
| `portal-primary-text` | `#9BB8ED` |
| `portal-on-primary` | `#090E1A` |
| `portal-primary-container` | `#1B2B47` |
| `portal-on-primary-container` | `#DCE7FA` |
| `portal-tertiary` | `#EBA374` |
| `portal-tertiary-container` | `#3A2519` |
| `portal-on-tertiary-container` | `#F4C9AD` |
| `portal-inverse-surface` | `#EEF0F4` |
| `portal-inverse-line` | `#CFD5DF` |
| `portal-on-inverse` | `#151922` |
| `portal-on-inverse-soft` | `#49505F` |
| `portal-success` | `#6ED08D` |
| `portal-warning` | `#EEB65D` |
| `portal-danger` | `#F78D84` |
| `portal-danger-hover` | `#FAA8A1` |
| `portal-on-danger` | `#190A09` |
| `portal-info` | `#7EC5E6` |
| `portal-focus` | `#90B2EE` |

## 6 · Admin 浅色值

| 令牌 | sandstone | ivory | nordic-mist |
| --- | --- | --- | --- |
| `admin-canvas` | `#FDFAF6` | `#FCFBF9` | `#F8FBFE` |
| `admin-surface` | `#FEFDFC` | `#FEFEFD` | `#FDFEFF` |
| `admin-raised` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `admin-field` | `#FAF8F4` | `#FAF9F7` | `#F6F9FC` |
| `admin-well` | `#EBE6DF` | `#ECEBE7` | `#E3E8EE` |
| `admin-subtle` | `#F3EFEA` | `#F1F0ED` | `#ECF0F4` |
| `admin-selected` | `#DCE3F2` | `#F6E2D8` | `#D8E6DF` |
| `admin-sidebar` | `#F9F5F0` | `#F7F6F3` | `#F2F6FA` |
| `admin-ink` | `#18130D` | `#18140F` | `#101419` |
| `admin-ink-muted` | `#4D453C` | `#4C473E` | `#40474F` |
| `admin-ink-subtle` | `#665E55` | `#666157` | `#596169` |
| `admin-line` | `#D6D1CB` | `#D5D4D1` | `#CDD3D9` |
| `admin-line-strong` | `#7B736A` | `#7A7770` | `#6F757B` |
| `admin-primary` | `#1D3B82` | `#A64701` | `#025631` |
| `admin-primary-hover` | `#132D6C` | `#8A3900` | `#004425` |
| `admin-primary-text` | `#17357E` | `#913900` | `#00502D` |
| `admin-on-primary` | `#FAFBFE` | `#FCFBF8` | `#FAFCFA` |
| `admin-success` | `#255D34` | `#255D38` | `#4A5F00` |
| `admin-warning` | `#785000` | `#6E580F` | `#72540E` |
| `admin-danger` | `#A12623` | `#8C2452` | `#9E2D26` |
| `admin-danger-hover` | `#8A1616` | `#741942` | `#861E19` |
| `admin-on-danger` | `#FEFAFA` | `#FEFAFB` | `#FDFAFA` |
| `admin-info` | `#045B5F` | `#22536A` | `#19546B` |
| `admin-focus` | `#1D3B82` | `#A64701` | `#025631` |

## 7 · Admin 暗色值

| 令牌 | sandstone | ivory | nordic-mist |
| --- | --- | --- | --- |
| `admin-canvas` | `#0D0905` | `#0D0C0A` | `#080B0F` |
| `admin-surface` | `#14100B` | `#141411` | `#0F1216` |
| `admin-raised` | `#1E1914` | `#1D1C19` | `#181C20` |
| `admin-field` | `#191510` | `#191916` | `#13171B` |
| `admin-well` | `#060402` | `#080705` | `#030508` |
| `admin-subtle` | `#26211D` | `#242422` | `#202428` |
| `admin-selected` | `#1C2942` | `#3C2419` | `#153124` |
| `admin-sidebar` | `#080503` | `#080806` | `#040709` |
| `admin-ink` | `#F6EFE8` | `#F2F0EC` | `#ECF1F5` |
| `admin-ink-muted` | `#C4BAB2` | `#BEBCB6` | `#B6BDC3` |
| `admin-ink-subtle` | `#9F958C` | `#999792` | `#90989F` |
| `admin-line` | `#36312C` | `#343331` | `#2F3337` |
| `admin-line-strong` | `#90867B` | `#8A8985` | `#828A91` |
| `admin-primary` | `#80A3ED` | `#DF7240` | `#51B68B` |
| `admin-primary-hover` | `#98B9FA` | `#ED8A5E` | `#74C8A2` |
| `admin-primary-text` | `#95B7FB` | `#F18D61` | `#6DC69E` |
| `admin-on-primary` | `#06080E` | `#100A07` | `#050C08` |
| `admin-success` | `#6CC180` | `#6FC488` | `#A6C750` |
| `admin-warning` | `#E8B45E` | `#DFBD69` | `#E4B65C` |
| `admin-danger` | `#EF7F74` | `#E885A1` | `#F18479` |
| `admin-danger-hover` | `#FA9185` | `#F194AE` | `#FA9489` |
| `admin-on-danger` | `#0D0606` | `#10090B` | `#0F0807` |
| `admin-info` | `#5DBCC1` | `#75B4D5` | `#73B5D3` |
| `admin-focus` | `#80A3ED` | `#DF7240` | `#51B68B` |

## 8 · 结构令牌

| 表面 | 明暗 | 主题 | scrim | soft-mix | elevation-card | elevation-float | elevation-top |
| --- | --- | --- | --- | --- | --- | --- | --- |
| portal | 浅色 | brand | `rgb(22 27 36 / 0.44)` | `10%` | `0 1px 2px rgb(22 27 36 / 0.05), 0 12px 32px -16px rgb(22 27 36 / 0.11)` | `0 24px 64px -24px rgb(22 27 36 / 0.26), 0 4px 12px rgb(22 27 36 / 0.07)` | `none` |
| portal | 暗色 | brand | `rgb(0 0 0 / 0.65)` | `16%` | `0 1px 0 rgb(255 255 255 / 0.04), 0 16px 40px -24px rgb(0 0 0 / 0.6)` | `0 24px 64px -16px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(255 255 255 / 0.08)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| admin | 浅色 | sandstone | `rgb(20 13 3 / 0.42)` | `9%` | `0 1px 2px rgb(20 13 3 / 0.05), 0 4px 10px -6px rgb(20 13 3 / 0.08), 0 14px 30px -18px rgb(20 13 3 / 0.12)` | `0 12px 32px -8px rgb(20 13 3 / 0.16), 0 2px 6px rgb(20 13 3 / 0.06)` | `none` |
| admin | 浅色 | ivory | `rgb(24 18 6 / 0.42)` | `9%` | `0 1px 2px rgb(24 18 6 / 0.05), 0 4px 10px -6px rgb(24 18 6 / 0.08), 0 14px 30px -18px rgb(24 18 6 / 0.12)` | `0 12px 32px -8px rgb(24 18 6 / 0.16), 0 2px 6px rgb(24 18 6 / 0.06)` | `none` |
| admin | 浅色 | nordic-mist | `rgb(10 22 32 / 0.42)` | `9%` | `0 1px 2px rgb(10 22 32 / 0.05), 0 4px 10px -6px rgb(10 22 32 / 0.08), 0 14px 30px -18px rgb(10 22 32 / 0.12)` | `0 12px 32px -8px rgb(10 22 32 / 0.16), 0 2px 6px rgb(10 22 32 / 0.06)` | `none` |
| admin | 暗色 | sandstone | `rgb(0 0 0 / 0.64)` | `15%` | `0 1px 0 rgb(255 255 255 / 0.05), 0 12px 28px -18px rgb(0 0 0 / 0.6)` | `0 16px 40px -8px rgb(0 0 0 / 0.65), 0 0 0 1px rgb(255 255 255 / 0.07)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| admin | 暗色 | ivory | `rgb(0 0 0 / 0.64)` | `15%` | `0 1px 0 rgb(255 255 255 / 0.05), 0 12px 28px -18px rgb(0 0 0 / 0.6)` | `0 16px 40px -8px rgb(0 0 0 / 0.65), 0 0 0 1px rgb(255 255 255 / 0.07)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| admin | 暗色 | nordic-mist | `rgb(0 0 0 / 0.64)` | `15%` | `0 1px 0 rgb(255 255 255 / 0.05), 0 12px 28px -18px rgb(0 0 0 / 0.6)` | `0 16px 40px -8px rgb(0 0 0 / 0.65), 0 0 0 1px rgb(255 255 255 / 0.07)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |

## 9 · 切换器预览色板

缩略图按当前**表面 × 实际明暗**取对应表面令牌值（`useTheme().resolvedMode`）：Portal 固定品牌预览写在 `PORTAL_BRAND_PREVIEW[mode]`（供 `SurfaceComparator` 展示品牌固定态），Admin 三套主题预览写在 `THEMES[].preview[mode]`（供 `ThemePicker` 渲染主题卡，被 `AppearancePopover` / `SettingsDialog` / `ThemeSwitcher` 共用），改令牌时必须同步：

| 预览字段 | Portal 取值 | Admin 取值 |
| --- | --- | --- |
| `canvas` | `--portal-canvas` | `--admin-canvas` |
| `surface` | `--portal-surface` | `--admin-surface` |
| `well` | `--portal-well` | `--admin-well` |
| `primary` | `--portal-primary-text` | `--admin-primary-text` |
| `line` | `--portal-line` | `--admin-line` |

| 表面 | 明暗 | 主题 | canvas | surface | well | primary | line |
| --- | --- | --- | --- | --- | --- | --- | --- |
| portal | 浅色 | brand | `#F7F8FA` | `#FFFEFE` | `#EDF0F4` | `#1A376F` | `#DDE2E9` |
| portal | 暗色 | brand | `#0D1016` | `#141922` | `#1B212C` | `#9BB8ED` | `#252D3B` |
| admin | 浅色 | sandstone | `#FDFAF6` | `#FEFDFC` | `#EBE6DF` | `#17357E` | `#D6D1CB` |
| admin | 浅色 | ivory | `#FCFBF9` | `#FEFEFD` | `#ECEBE7` | `#913900` | `#D5D4D1` |
| admin | 浅色 | nordic-mist | `#F8FBFE` | `#FDFEFF` | `#E3E8EE` | `#00502D` | `#CDD3D9` |
| admin | 暗色 | sandstone | `#0D0905` | `#14100B` | `#060402` | `#95B7FB` | `#36312C` |
| admin | 暗色 | ivory | `#0D0C0A` | `#141411` | `#080705` | `#F18D61` | `#343331` |
| admin | 暗色 | nordic-mist | `#080B0F` | `#0F1216` | `#030508` | `#6DC69E` | `#2F3337` |

`preview` 只服务主题选择器和表面对比器的示意缩略图，不注册为 Tailwind 令牌；组件内联色值仅限此处，并注释来源。Portal 品牌色板与 Admin 各主题预览色板不得相同（由 `check:themes` 与 `check:ui` 逐项核对）。

## 10 · 派生规则与核对

**Portal（编辑式）**

- 文字三级 `ink` / `ink-muted` / `ink-subtle`，主色文字 `primary-text`，编辑强调 `tertiary`；全部与状态色纯文字一起在 `canvas` `surface` `well` `selected` `primary-container` `tertiary-container` 六个表面上 ≥ 4.5:1
- 浅底容器家族：Primary 浅底 `primary-container`（文字 `on-primary-container`）与 Tertiary 浅底 `tertiary-container`（文字 `on-tertiary-container`）为**实色实体底**（不靠 `*-soft` 透明叠加），可铺大面积；`selected` 承担 Secondary 低强调选中浅底；软底徽标 `*-soft` 只允许叠在 `canvas` / `surface` 上（`selected` / 浅底容器上会跌破 4.5:1，改用纯文字或 `well` 中性底）
- `on-primary` 在 `primary` / `primary-hover` 上 ≥ 4.5:1；`on-danger` 在 `danger` / `danger-hover` 上 ≥ 4.5:1
- `on-inverse` / `on-inverse-soft` 在 `inverse-surface` 上 ≥ 4.5:1；暗色下 `inverse-surface` 翻成浅纸色、文字取深墨，形成反白带
- `line-strong` 作为控件 / 描边边界在 `canvas` `surface` `well` 上 ≥ 3:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1
- 门户只有三档底（`canvas` 纸 / `surface` 卡 / `well` 凹槽），不设独立抬升档：`raised` `field` 与 `surface` 同值，`subtle` 与 `well` 同值——是**声明的取值相等**，不是别名映射

**Admin（工作台）**

- `ink` / `ink-muted` / `ink-subtle` 与 `primary-text` / 状态色纯文字在 8 个表面（含 `selected` / `sidebar`）上 ≥ 4.5:1；`ink-muted` 与 `ink-subtle` 的 OKLCH 明度差 ≥ 6（浅色把 `muted` 压深到 L39–40、`subtle` 留 L49；暗色把 `muted` 提到 L79.5、`subtle` 压到 L67.5），三级文字不得塌成两级，且 `ink-subtle` 必须承担时间 / 计数 / 序号等真实第三级信息（`check:ui` 要求 Admin 源码里存在 `text-admin-ink-subtle`，不允许注册后闲置）
- 浅色 `canvas` 保持 HSL ≥ 97.5%（画布即纸，不靠压暗画布做层次）：层次由 `surface` 近白 → `raised` 纯白（`#FFFFFF`，浮层最亮）→ `field` 微沉（输入框内凹）→ `subtle` 悬停档（比 `surface` 深 4–6 L）→ `sidebar`（深 1–2.5 L）→ `well`（深 5.5–7 L）承担；`line` 对 `surface` ≥ 1.4:1、对 `well` ≥ 1.2:1
- 暗色台阶反向：`well`（10.9–12.9）→ `sidebar`（11.9–13.3）→ `canvas`（14.3–15.5）→ `surface`（17.6–18.9）→ `field`（19.8–21.1）→ `raised`（21.8–22.6）→ `subtle`（25.2–25.9，浮层内悬停仍可辨）→ `selected`（28–29）；`line` 对 `surface` ≥ 1.35:1、对 `raised` ≥ 1.3:1、对 `well` ≥ 1.2:1，`elevation-card` 给顶部 1px 内高光 + 环境影（不再 `none`）
- `*-soft` 徽标只允许叠在 `surface` `canvas` `raised` `field` `well` `subtle`，禁止 `selected` / `sidebar`；`soft-mix` 浅色 9% / 暗色 15%
- 主色：C ≥ 0.09 且比 `ink` 彩度高 ≥ 0.07（深绿受 sRGB 上限约 0.10）；状态色与主色色相差 ≥ 30°，且 `success` / `warning` / `danger` / `info` 两两色相差 ≥ 40°（或 OKLCH 明度差 ≥ 15，`check:ui` 守卫）。**角色分工**：业务状态只映射状态色家族或中性色（`STATUS_META` 禁用 `primary` tone，`check:ui` 守卫），进度条与数值填充用中性色（`ink` 填充 + `well` 轨道），主色只给主操作、选中指示、链接与聚焦；`on-primary` 在 `primary` / `primary-hover` 上 ≥ 4.5:1；`primary-text` 在 8 个表面上 ≥ 4.5:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1
- 主题温度低彩可分：材质只落在 `canvas` / `sidebar` / `subtle` / `well` / `field` / `line`（`surface` 与 `raised` 保持近白 / 纯白）；中性面彩度上限为 `canvas` ≤ 0.008、`surface` ≤ 0.004、其余 ≤ 0.012、`well` / `line` ≤ 0.015（暗色统一 ≤ 0.016），`well` 彩度 ≥ 0.004（保留温度，不是纯灰）；大面积表面读作中性纸白，不得变成彩色面板。`well` 两两 ΔE ≥ 1.2、三套 `well` 色相跨度 ≥ 120°（覆盖暖冷两端）、三套主色色相两两 ≥ 45°；暗色沿用各自材质色相，`ink` 跟随材质色温（暖纸配暖白字、冷纸配冷白字）
- 暗色主色策略：三套主题的暗色主按钮统一用亮色主色 + 深字 `on-primary`
- `line-strong` 在 `canvas` `surface` `raised` `field` `well` 上 ≥ 3:1

**分叉与锁定护栏**：`npm run check:ui` 除对比度外还校验：两个表面的契约绑定完整且**同名**（`--primary: var(--admin-primary)` / `var(--portal-primary)`，禁止同义词翻译）、`portal.css` 禁止声明 `[data-theme=...]`（品牌锁定）、词表不混用（Portal 不得出现 `sidebar`，Admin 不得出现 `tertiary` / `inverse-*` / `*-container`）、每个 Admin 主题 × 明暗下 `admin-primary` ≠ `portal-primary`、`admin-canvas` ≠ `portal-canvas`、`admin-primary-text` ≠ `portal-primary-text`、软底比例不同、`rounded-md` 与 `font-display` 解析为不同值，以及工作台配色结构护栏（主色 C ≥ 0.09 且比 ink 高 ≥ 0.07、三套主色色相两两 ≥ 45°、状态色色相差 ≥ 30°、状态色两两 ≥ 40°（或明度差 ≥ 15）、业务状态 tone 不借用 `primary`、三级文字明度差 ≥ 6 且 `ink-subtle` 被真实消费、`line` 对 `surface` / `raised` / `well` 的对比下限、中性面彩度上下限（`well` 0.004–0.015、`canvas` ≤ 0.008、`surface` ≤ 0.004）、`subtle` 悬停档可辨、三套主题 `well` 两两 ΔE ≥ 1.2 且色相跨度 ≥ 120°）。当前共 788 组对比度（Portal 固定品牌 2 组 + Admin 3 主题 6 组 = 8 组）全部通过（以 `npm run check:ui` 输出为准）；Portal 首页「品牌」区展示固定品牌标本，Admin 侧栏与顶栏「外观」入口可切换工作台主题。

## 11 · 修改品牌色或新增 Admin 主题

1. **调整 Portal 品牌色**：按 §1 方法修改 `src/styles/portal.css` 中 `[data-surface='portal']`（浅色）与 `html.dark [data-surface='portal']`（暗色）的 32 个颜色令牌 + 5 个结构令牌，禁止添加 `[data-theme=]` 分支；同步本文 §4–§5、§8–§9 与 `src/constants/theme.ts` 的 `PORTAL_BRAND_PREVIEW`
2. **新增或修改 Admin 主题**：在 `src/styles/admin.css` 加 `html[data-theme='名字']` 与 `html.dark[data-theme='名字']`（完整 28 个颜色令牌 + 5 个结构令牌），核对 §10 Admin 约束（含与现有主题的材质色差 ≥ 2）；同步本文 §6–§9、`src/constants/theme.ts` 的 `THEMES[].preview`、`types/theme.ts` 的 `ThemeId` 与 `index.html` 的 `validThemes`；新主题同时要进 `scripts/token-registry.mjs` 的 `THEME_IDS`（`check:ui` / `check:themes` 共用）
3. 运行 `npm run check:themes` 与 `npm run check:ui`（`npm run build` 已前置）确认同步、品牌锁定、表面分叉、材质可分与对比度全部达标
4. 走完 design-system.md §10 的 8 组（Portal 2 + Admin 6）验收
