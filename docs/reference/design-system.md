# 设计系统

通用的视觉与交互规范，与业务无关，也不绑定任何 UI 组件库。本项目把语义令牌拆成 **Portal** 与 **Admin** 两个表面层：共享地基原语与组件行为，颜色词表、标题字体、圆角、阴影与动效预算各自独立；其中 Portal 门户锁定唯一品牌体系色（浅/暗两态），Admin 工作台支持三套主题切换。主题实例见 [themes.md](./themes.md)；实时预览可在 Admin 管理端通过顶栏「外观」入口打开外观与夜间模式面板，并查看 Portal 首页「品牌」区与表面对比器。

## 1 · 原则

1. **区域各司其职**：页面底色、侧栏、卡片、凹槽、浮层各有独立色值，靠亮度台阶 + 1px 边框区分，不靠彩色
2. **主色只做点睛**：主色只给主操作、聚焦 / 选中指示与链接；业务状态用状态色家族，进度条等数值填充用中性色；背景、表面、边框、文字都用中性色
3. **禁止单色混染**：不得把一个色相的深浅、透明度、发光铺满整页来充当层次
4. **背景安静**：页面底色是纯色 `canvas` / `portal-canvas`，不加全屏光斑、暗角、噪点、网格
5. **颜色来自内容**：图片、图标、数据可视化可以是彩色，界面框架本身保持中性
6. **不继承组件库外观**：所有基础组件从本文的令牌与规格出发自建，`components/ui/` 不引入第三方 UI 库
7. **表面各有语言**：Portal 与 Admin 不共用一套语义令牌；共享原语保留同一套交互与无障碍行为，外观由所在表面的契约绑定决定

## 2 · 主题、明暗与表面

三个独立维度：

| 维度 | 决定什么 | 取值 |
| --- | --- | --- |
| 主题 `data-theme` | Admin 工作台的纸面材质、主色色相与状态色（Portal 锁定品牌体系色，不响应 `data-theme`） | `sandstone`（默认）/ `ivory` / `nordic-mist` |
| 明暗 `.dark` | 只决定亮度方向 | `light` / `dark` / `system`（默认 `system`） |
| 表面 `data-surface` | 使用哪套语义令牌层与视觉语言（颜色词表、标题字体、圆角、阴影、动效预算） | `portal`（门户）/ `admin`（工作台，未声明时的默认表面） |
| 动效 `data-motion` | 是否减弱动效（去掉位移、滚动揭示与长过渡） | 未声明（跟随系统 `prefers-reduced-motion`）/ `reduced`（显式减弱） |

```html
<html data-theme="sandstone" class="dark">
  <div data-surface="portal">…</div>
</html>
```

规则：

1. Portal 品牌体系与 Admin 每套主题都必须同时给出浅色和暗色两组完整色值；没有「只有暗色」或「只有浅色」的配色
2. 切换明暗时气质不变：主色色相偏差 ≤ 10°，中性色色温不变，只调亮度和饱和度满足对比度
3. 切换主题时明暗与表面不变；主题与明暗分开存储（`ui-theme`、`ui-mode`）；动效偏好独立存储（`ui-motion`：`system` / `reduced`）；Portal 始终保持固定品牌色，不被 Admin 主题切换污染
4. 暗色不是一套主题：禁止定义 `dark` 主题，禁止用 CSS `filter: invert()` 生成暗色
5. 组件不写 `dark:` 颜色变体，颜色全部来自已切换的变量；只有非颜色差异才用 `dark:`（如卡片阴影 `shadow-admin-card dark:shadow-admin-top`）
6. 需要知道当前实际明暗（如主题缩略预览）时读 `useTheme().resolvedMode`；Portal 预览色板读 `PORTAL_BRAND_PREVIEW[resolvedMode]`，Admin 主题缩略图读 `THEMES[].preview[resolvedMode]`
7. **表面不可混用**：Portal 页面只用 `portal-*`，Admin 页面只用 `admin-*`；共享原语只消费契约角色，由表面绑定决定外观

样式文件职责（全部在 `src/styles/`）：

| 文件 | 职责 |
| --- | --- |
| `index.css` | 唯一入口：`@import 'tailwindcss'` 引入其余 6 个文件，声明 `@custom-variant dark` |
| `foundation.css` | 共享地基：字体栈、缓动原语、圆角档位收敛，以及**仅契约角色**的 `@theme inline` 映射（`bg-surface` `text-ink` `font-display`…）；不含语义颜色值、时长，也不注册 `admin-*` / `portal-*` |
| `admin.css` | Admin 令牌的完整生命周期：`:root` 契约绑定（含动效契约，Admin 是默认表面）→ 3 主题 × 浅/暗 `--admin-*` 值 → `@theme inline` 注册 `--color-admin-*` / `--shadow-admin-*` |
| `portal.css` | Portal 令牌的完整生命周期：`[data-surface='portal']` 契约改绑（契约角色 / 动效契约 / 品牌浅色三块拆分）→ 固定品牌暗色值 → Portal `::selection` 选区色 → `@theme inline` 注册 `--color-portal-*` / `--shadow-portal-*` / `--text-portal-*` / `--font-editorial` |
| `base.css` | Preflight 之上的全局默认值：`color-scheme`、body 排版与 `caret-color`、默认选区（Portal 覆盖见 portal.css）、全局 `:focus-visible` 焦点环、占位符、原生 `option/optgroup` 配色、全局细滚动条、暗色 `0.006em` 字距微调、非减弱动效下的平滑滚动 |
| `effect.css` | 特殊视觉效果工具类，按「跨表面通用（`tactile-*`）→ 毛玻璃（`glass-bar` / `portal-glass-bar`）→ Portal 专属（`portal-halo` / `editorial-*`）」分组 |
| `animations.css` | **`@theme inline`** 动画注册（`animate-reveal` / `animate-reveal-clip` / `animate-panel-enter` / `animate-check-pop`，时长一律 `var(--duration-*)`）+ 顶层 `@keyframes`（位移取 `var(--motion-distance)`）、`duration-fast/base/slow` / `ease-enter` / `stagger-1..6` / `transition-width` 工具、滚动揭示 `reveal-view*`、`scroll-progress`、disclosure 行高、浮层进出场（`overlay-*` / `sheet-panel` / `palette-panel` / `menu-surface` / `toast-surface`）、`::view-transition-*` 与减弱动效规则 |

**为什么 `--animate-*` 必须用 `@theme inline`**：普通 `@theme` 会把 `--animate-reveal: reveal-up var(--duration-reveal) …` 写成 `:root` 上的自定义属性，其中 `var(--duration-reveal)` 在 `:root` 就被求值成 Admin 的 320ms，Portal 在 `[data-surface='portal']` 改绑 `--duration-reveal: 640ms` 不会传导到继承来的 `--animate-reveal`。`@theme inline` 把整条 `animation` 声明直接内嵌进 `.animate-reveal`，在元素所在表面求值，两个表面才各自拿到自己的时长与缓动。

```css
/* foundation.css：只放原语 + 契约映射 */
@theme { --color-*: initial; --font-sans: var(--stack-sans); --ease-out-expo: …; … }
@theme inline {
  --color-canvas: var(--canvas); …   /* 契约角色：值由表面绑定 */
  --font-display: var(--surface-display-font);
  --radius-md: var(--surface-radius-md);
  …
}
/* admin.css：契约绑定（:root）→ 3 主题 × 浅/暗（--admin-*）→ @theme inline { --color-admin-* … } */
/* portal.css：契约改绑 / 动效契约 / 品牌浅/暗 → Portal ::selection → @theme inline { --color-portal-* / --text-portal-* / --font-editorial } */
```

## 3 · 令牌体系

**三层架构**：

1. **地基原语**（`foundation.css`）：字体栈 `--stack-*`、缓动曲线、Tailwind 默认间距 / 断点；清空默认调色板。不含任何语义颜色值与时长。
2. **表面语义令牌**（`admin.css` / `portal.css`）：**一套角色名、两套取值**。角色名来自六家族模型（见 [01-color-family-model.md](../design/01-color-family-model.md) §4），两个表面都按同一组角色名给出各自的值；各自按 `html[data-theme]` × `html.dark`（Portal 为固定品牌 × 浅/暗）给出完整值。新增颜色先判断属于哪个表面、哪个家族，再改对应文件。
3. **契约角色**（绑定在 `admin.css` 的 `:root` 与 `portal.css` 的 `[data-surface='portal']`）：`--canvas` `--surface` `--ink` `--primary` `--line` `--focus` `--soft-mix` `--elevation-*` `--surface-display-font` `--surface-radius-*` 以及动效契约 `--duration-fast/base/slow/reveal` `--stagger` `--motion-distance` `--ease-enter` `--ease-exit`。契约角色与表面令牌**同名，只差前缀**：`--primary: var(--admin-primary)` / `var(--portal-primary)`，不做同义词翻译（`check:ui` 强制）。`components/ui` 与 `components/common` 只消费契约角色，因此同一个 Button / Dialog 在 Portal 与 Admin 下保留同一套键盘与焦点行为、自动换成所在表面的皮肤（主色、圆角、标题字体、阴影、动效节奏）。

`@theme inline` 把契约角色映射为共享工具类（`bg-surface` `text-ink` `rounded-md` `font-display` `shadow-card`），把表面令牌映射为带前缀的工具类（`bg-admin-surface` `bg-portal-canvas` `text-portal-display` `shadow-portal-card`…）。组件与页面禁止写局部 `--token`，也不允许按主题 id 写分支。词表唯一来源是 `scripts/token-registry.mjs`，`check:ui` 与 `check:themes` 都从它读取。

**共享角色（六家族，两个表面都必须定义并同名绑定）**

| 家族 | 角色 |
| --- | --- |
| Neutral · 位置 | `canvas` `surface` `raised` `field` `well` `subtle` `selected` |
| Neutral · 文字 | `ink` `ink-muted` `ink-subtle` |
| Neutral · 边线 | `line` `line-strong` |
| Primary | `primary` `primary-hover` `primary-text` `on-primary` |
| Secondary | `selected`（低强调选中浅底，与位置角色共用） |
| Status | `success` `warning` `danger` `danger-hover` `on-danger` `info` + `*-soft`（`primary` 软底取 `primary-text`） |
| 工具 | `focus` `scrim` |
| 结构 | `soft-mix` `elevation-card` `elevation-float` `elevation-top` |

用途：`canvas` 页面底；`surface` 卡片面板；`raised` 浮层；`field` 输入与描边按钮；`well` 凹槽；`subtle` 次按钮静止底与轻悬停；`selected` 中性悬停、选中底与低强调浅底；`ink` / `ink-muted` / `ink-subtle` 三级文字；`line` 发丝线；`line-strong` 控件与强描边；`primary` 主操作实底，`primary-hover` 悬停实底，`primary-text` 链接与主色文字，`on-primary` 实底上的文字；`focus` 焦点环；`scrim` 遮罩。Tertiary 与 Data Viz（`chart-*`）家族当前没有消费者，不预建令牌——出现真实消费者时按同一词表补 `tertiary*` / `chart-1…N`，并同步 `scripts/token-registry.mjs`。

**表面扩展角色（只加不改名，不构成另一表面的同义词）**

| 表面 | 扩展角色 | 用途 |
| --- | --- | --- |
| Admin | `sidebar` | 侧栏底（文字 / 边框复用 `ink` `line`） |
| Portal | `primary-container` `on-primary-container` | 大面积品牌浅底容器（TokenSpecimen 标本卡、当前页标签等） |
| Portal | `tertiary` `tertiary-container` `on-tertiary-container` | 三级强调：眉题 / 序号 / 编辑高亮（mark 笔迹、波浪线、句号与强调词）及其浅底提示条 |
| Portal | `inverse-surface` `inverse-line` `on-inverse` `on-inverse-soft` | 收尾反白带 |

**Admin 取值（`admin-*`，工作台）**：24 个颜色令牌 + 5 个结构令牌；`raised` / `field` 比 `surface` 更亮或同值，`well` / `subtle` / `selected` / `sidebar` 逐级下沉，承担浅色层次。

**Portal 取值（`portal-*`，门户）**：32 个颜色令牌 + 5 个结构令牌；门户只有三档底（`canvas` 纸 / `surface` 卡 / `well` 凹槽），不设独立抬升档——`raised` `field` 与 `surface` 同值、`subtle` 与 `well` 同值，这是**声明的取值相等**，不是别名映射。

**尺度与动效（按表面）**

| 维度 | Admin | Portal |
| --- | --- | --- |
| 界面 / 正文 | Inter（`font-sans`） | Inter（`font-sans`） |
| 标题 | Space Grotesk（契约 `font-display`） | Fraunces（`font-editorial`；契约 `font-display` 同源） |
| 数字 / 代码 | JetBrains Mono `tabular-nums` | 同左 |
| 字号 | Tailwind `text-xs`…`text-3xl`（`text-4xl` 仅用于概览「状态概览」的两个数字，作为页面唯一最大锚点） | 另有 `text-portal-display` `text-portal-title` `text-portal-lead` `text-portal-eyebrow` |
| 圆角 | 4 / 6 / 8 / 10px（`rounded-sm/md/lg/xl`） | 6 / 10 / 16 / 24px（同名 `rounded-*` 在 Portal 作用域解析为这四档） |
| 阴影 | `shadow-admin-card` / `shadow-admin-float` / `shadow-admin-top` | `shadow-portal-card` / `shadow-portal-float` / `shadow-portal-top` |
| 动效 | `duration-fast/base/slow/reveal` 120 / 180 / 240 / 320ms、`stagger` 40ms、`motion-distance` 6px；`animate-reveal` 等 Portal 专属揭示不在 Admin 使用 | `duration-fast/base/slow/reveal` 140 / 220 / 420 / 640ms、`stagger` 70ms、`motion-distance` 10px；`animate-reveal` / `animate-reveal-clip`（640ms，`ease-editorial`） |
| 间距与容器 | Tailwind 默认 4px 尺度；内容容器 `max-w-6xl` + `px-4 sm:px-6 lg:px-8`；侧栏默认 `240px`（可拖拽 `192–360px`、折叠态 `64px`） | Tailwind 默认 4px 尺度；内容容器 `max-w-6xl`；编辑式大留白（`py-16`…`py-28`）；正文行长 `max-w-xl` |
| 控件高度 | Button `sm` 32 / `md` 36 / `lg` 40 / `icon` 32；Input / Select 36；Textarea 80；Segmented 选项 32 | 共享原语同内核；Portal CTA 用 `size="lg"` 并可在页面加 `h-12 rounded-xl` |
| 层级 | 固定阶梯：`z-0` 分段指示块 → `z-10` 分段选项 → `z-20` 吸顶顶栏 → `z-30` 侧栏与拖拽分隔条 → `z-40` 撤销提示条 → `z-50` 模态浮层（Dialog / SectionedDialog / Sheet / ConfirmDialog / CommandPalette）与 DropdownMenu、skip-link | 同左（不写任意 `z-[…]`） |
| 断点 | Tailwind 默认 `sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280 | 同左 |

**静态层（`@theme`，与主题无关）**：字体栈（Inter / Space Grotesk / JetBrains Mono / Fraunces）、圆角档位清空、缓动原语（`ease-out-expo` / `ease-spring` / `ease-editorial`）。时长、stagger、距离与 `ease-enter` / `ease-exit` 不在静态层，而是按表面绑定在契约里。

**动效契约（按表面绑定）**

| 契约令牌 | Admin | Portal | 用途 |
| --- | --- | --- | --- |
| `--duration-fast` | 120ms | 140ms | 悬停 / 颜色过渡、菜单进出场 |
| `--duration-base` | 180ms | 220ms | 浮层、Accordion、FLIP、数字补间 |
| `--duration-slow` | 240ms | 420ms | View Transition 交叉淡化 |
| `--duration-reveal` | 320ms | 640ms | `animate-reveal` / `animate-reveal-clip` |
| `--stagger` | 40ms | 70ms | `stagger-1..6` 分段揭示延迟 |
| `--motion-distance` | 6px | 10px | 浮层位移与列表新项上移距离 |
| `--ease-enter` | `ease-out-expo` | `ease-editorial` | 入场与状态切换 |
| `--ease-exit` | `ease-out-expo` | `ease-out-expo` | 退场 |

**调色板清空**：`@theme { --color-*: initial; }` 移除了 Tailwind 默认色板（`bg-gray-900`、`text-white` 之类不会生成）；缺颜色先在对应表面加令牌，不要在组件里写 `bg-[#xxxxxx]`。

## 4 · 主题配色约束

**Admin（工作台）**

- **工作台也是纸面，三套主题 = 三种纸面温度 × 三种主色**：`sandstone` 暖纸（h77，well C 0.011）+ 靛蓝主色（h264）；`ivory` 象牙中性纸（h95，well C 0.005）+ 朱红主色（h47）；`nordic-mist` 冷纸（h253，well C 0.010）+ 翡翠主色（h156；`success` 草绿 h123，避免与琥珀 `warning` 同色深）。主题辨识由主色承担（三套主色色相两两 ≥ 45°），中性面只保留低彩温度：材质只落在 `canvas` / `sidebar` / `subtle` / `well` / `field` / `line`（`surface` 与 `raised` 保持近白 / 纯白），中性面彩度上限 `canvas` ≤ 0.008、`surface` ≤ 0.004、其余 ≤ 0.012、`well` / `line` ≤ 0.015（暗色 ≤ 0.016），`well` ≥ 0.004——大面积表面读作中性纸白，不得变成彩色面板；`ink` 跟随材质色温（暖纸配暖白字、冷纸配冷白字）；`well` 两两 ΔE ≥ 1.2 且三套 `well` 色相跨度 ≥ 120°（`check:ui` 守护），切换主题时强调色明显变化、纸面温度随之微调
- **明度骨架六组共用**：浅色 `canvas` 98.6–98.8%（受 HSL ≥ 97.5% 守卫约束，画布即纸，不靠压暗画布做层次）→ `surface` 99.5–99.6% → `raised` 纯白 `#FFFFFF`（浮层最亮）→ `field` 97.9–98.2%（输入框内凹）→ `sidebar` 97.1–97.4% → `subtle` 95.4–95.5%（比 `surface` 深 4–6 L）→ `well` 92.7–94.0%（深 5.5–7 L）；暗色反向：`well` 10.9–12.9 → `sidebar` 11.9–13.3 → `canvas` 14.3–15.5 → `surface` 17.6–18.9 → `field` 19.8–21.1 → `raised` 21.8–22.6 → `subtle` 25.2–25.9（浮层内悬停仍可辨）→ `selected` 28–29；浅色 `canvas` ≠ 纯白、暗色 `canvas` ≠ 纯黑
- **边线与悬停可读**：`line` 对 `surface` 浅色 ≥ 1.4:1、暗色 ≥ 1.35:1，对 `raised` ≥ 1.3:1，对 `well` ≥ 1.2:1（凹槽内边线不得消失）；`subtle` 与 `surface` 明度差 ≥ 4、与 `raised` ≥ 2.5；暗色卡片用 `elevation-card` 顶部 1px 内高光 + 环境影（不设 `none`，组件不再写 `dark:shadow-admin-top`）；`soft-mix` 浅色 9% / 暗色 15%
- **三级文字不塌**：`ink-muted` 与 `ink-subtle` 的 OKLCH 明度差 ≥ 6（浅色 muted 压深、暗色 muted 提亮）；两者与 `ink` / `primary-text` / 状态色在 8 个表面上 ≥ 4.5:1；`ink-subtle` 必须承担时间 / 计数 / 序号等真实第三级信息（`check:ui` 要求 Admin 源码里存在 `text-admin-ink-subtle`，不允许注册后闲置）
- **主色成形且与状态分离**：主色 C ≥ 0.09 且比 `ink` 彩度高 ≥ 0.07（深绿受 sRGB 上限约 0.10）；状态色与主色色相差 ≥ 30°，冲突时改状态色；**状态色彼此可分**：`success` / `warning` / `danger` / `info` 两两色相差 ≥ 40°（或 OKLCH 明度差 ≥ 15，`check:ui` 守卫）；**角色分工**：业务状态只映射状态色家族或中性色（`STATUS_META` 禁用 `primary` tone，`check:ui` 守卫），进度条与数值填充用中性 `ink`（`well` 轨道，归档 / 中性图例点用 `line-strong`），不借主色填充；`on-primary` 在 `primary` / `primary-hover` 上 ≥ 4.5:1；`primary-text` 在 8 个表面上 ≥ 4.5:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1；暗色主按钮用亮主色 + 深字 `on-primary`；`on-danger` 浅色白字、暗色画布深字

**Portal（门户）**

- 中性色是纸面色系（`canvas` 纸 / `surface` 卡 / `well` 凹槽 / `selected` 选中），OKLCH 色度 C ≤ 0.03；浅色 `canvas` ≠ 纯白、暗色 `canvas` ≠ 纯黑；暗色下 `inverse-surface` 翻成浅纸色 + 深字
- 品牌色 `primary` 只给主操作与品牌标记；`primary-text` 用于链接与品牌文字，`tertiary` 用于眉题 / 序号 / 强调；`on-primary` 在 `primary` / `primary-hover` 上 ≥ 4.5:1
- 文字 `ink` / `ink-muted` / `ink-subtle`、`primary-text`、`tertiary` 与状态色在 `canvas` `surface` `well` `selected` `primary-container` `tertiary-container` 上全部 ≥ 4.5:1
- 软底徽标只允许叠在 `canvas` / `surface` 上（`selected` 上会跌破 4.5:1）
- `on-inverse` / `on-inverse-soft` 在 `inverse-surface` 上 ≥ 4.5:1；`line-strong` 在 `canvas` `surface` `well` 上 ≥ 3:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1

**允许配对矩阵**（`npm run check:ui` 逐组校验；`*-soft` 为各表面 `soft-mix` 混合后的等效色）

| 前景 / 边界 | 表面 | 允许叠加的表面 | 最低对比 |
| --- | --- | --- | --- |
| `ink` / `ink-muted` / `ink-subtle` 纯文字 | Admin | 全部 8 个表面（含 `selected` / `sidebar`） | 4.5:1 |
| `primary-text` / 状态色纯文字 | Admin | 全部 8 个表面 | 4.5:1 |
| `text-*-soft` 对应状态色（Badge） | Admin | 仅 `surface` `canvas` `raised` `field` `well` `subtle`；禁止 `selected` / `sidebar` | 4.5:1 |
| `line-strong` 控件 / 描边按钮边界 | Admin | `canvas` `surface` `raised` `field` `well` | 3:1 |
| `ink` / `ink-muted` / `ink-subtle` / `primary-text` / `tertiary` / 状态色纯文字 | Portal | `canvas` `surface` `well` `selected` `primary-container` `tertiary-container` | 4.5:1 |
| `text-*-soft` 对应状态色 / 主色 / 三级强调 | Portal | 仅 `canvas` `surface` | 4.5:1 |
| `line-strong` 控件 / 描边边界 | Portal | `canvas` `surface` `well` | 3:1 |
| `on-inverse` / `on-inverse-soft` | Portal | 仅 `inverse-surface` | 4.5:1 |
| `focus` 焦点环 | Admin / Portal | Admin `canvas` `surface`；Portal `canvas` `surface` | 3:1 |
| `on-primary` / `on-danger` | Admin / Portal | 仅对应实底与悬停实底 | 4.5:1 |
| `on-primary-container` / `on-tertiary-container` | Portal | 仅对应浅底容器 | 4.5:1 |

## 5 · 层次

- 层次 = 亮度台阶 + 1px 边框；Admin 卡片 `shadow-admin-card dark:shadow-admin-top`；Portal 卡片 `shadow-portal-card dark:shadow-portal-top`
- 明显阴影只给浮层：Admin `shadow-admin-float`；Portal `shadow-portal-float`；共享原语用契约 `shadow-float`（随表面绑定）
- Portal 首屏可加 `portal-halo`（`effect.css`）：品牌色 10% 与高亮色 9% 的径向渐变，高度 ≤ 480px，底部渐隐到纸面。只允许出现在 Portal 首屏，Admin 与 Portal 内容区不加
- 毛玻璃 `glass-bar` 只用于 Admin 粘性顶栏（契约 `--canvas` 84% + 12px 模糊）；Portal 页头磨砂用 `portal-glass-bar`（`--portal-canvas` 82% + 14px 模糊）

## 6 · 组件

`components/ui/` 的基础组件按本表实现与校正；只消费契约角色（`surface` `ink` `primary` `line` `focus` `rounded-*` `font-display` `shadow-*`），因此同一组件在 Portal 与 Admin 下自动换肤：圆角由契约 `rounded-md` 解析（Admin 6px / Portal 10px），主色由 `primary` 解析（Admin 主色 / Portal 品牌色），标题字体由 `font-display` 解析（Space Grotesk / Fraunces）。Button、表单控件、SearchField、Badge、Dialog、ConfirmDialog、Sheet、SectionedDialog、CommandPalette、DropdownMenu、SegmentedControl、Accordion 为已落地参照实现；Underline Tabs 保留为规格，出现真实需求再补组件。Portal 页面可在共享原语上追加标准类覆盖几何（如 CTA 加 `h-12 rounded-xl`）。

**浮层族与共享内核**：五个模态浮层原语（Dialog / SectionedDialog / Sheet / ConfirmDialog / CommandPalette）共用 `hooks/useModalOverlay.ts`（portal 宿主之外的全部模态行为：焦点圈定 / 初始焦点 / 归还、多层滚动锁、Esc、叠层裁决、Tab 循环）与 `components/ui/overlayShared.ts`（扁平头部 / 主体 / 底栏的类名与遮罩按下处理），各自只负责几何与内容结构。选用规则：轻量信息与表单用 `Dialog`；不可逆或影响面大的操作用 `ConfirmDialog`（可撤销的小删除仍走撤销条）；需要保留列表上下文的长表单用 `Sheet`；多个心智分组的设置类窗口用 `SectionedDialog`；跨页面 / 操作的检索跳转用 `CommandPalette`。判定维度是字段量、是否需要参照底层上下文、任务时长与「做完回哪里」；多分区长配置超出浮层承载时改独立页面，不在浮层形态间换着凑合。

| 组件 | 规格 |
| --- | --- |
| Button | `components/ui/Button.tsx`。高 32 / 36 / 40px（`sm` / `md` / `lg`）与 32×32 图标按钮（`icon`：`size-8 p-0`），圆角由契约 `rounded-md` 决定（Admin 6px / Portal 10px），`font-medium`，图标 16px，`active:scale-[0.98]`。变体：`primary` = `bg-primary text-on-primary hover:bg-primary-hover`；`secondary` = `bg-subtle text-ink hover:bg-selected`；`outline` = `border-line-strong bg-field text-ink hover:bg-selected`；`ghost` = `text-ink hover:bg-selected`；`danger` = `bg-danger text-on-danger hover:bg-danger-hover`。`loading` 时在内容前渲染 `LoaderCircle` + `animate-spin` 并禁用。外观由导出的 `buttonClassName({ variant, size, className })` 统一生成，`DropdownMenuTrigger` 等触发器直接复用 |
| Input / Textarea / Select | `components/ui/` 下三个文件共用 `fieldStyles.ts` 的 `fieldClassName({ invalid, className })`。Input / Select 高 36px，Textarea `min-h-20`（80px）可纵向拉伸，圆角由契约 `rounded-md` 决定，`bg-field border-line-strong text-base text-ink`（**16px，防止 iOS / iPadOS Safari 聚焦时自动放大页面；不要降回 `text-sm`**），占位符 `text-ink-muted`；悬停（未聚焦、未禁用）`border-ink-muted`；聚焦 `border-focus` + 3px `color-mix(in oklch, var(--focus) 20%, transparent)` 光圈并去掉 outline；`invalid`（或透传的 `aria-invalid`）切到 `border-danger` + 3px `danger-soft`（按 `--soft-mix`）光圈，保留 `grammar` / `spelling` 语义；禁用 `opacity-50` 且不响应悬停。Select 外层 `relative` 容器由 `className` 控宽，原生 `select` 加 `appearance-none pr-9`，右侧 `ChevronDown` 不接收指针、随禁用变淡 |
| SearchField | `components/ui/SearchField.tsx`，基于 Input 的受控搜索框：左侧 `Search` 图标，`type="search"` 并隐藏 WebKit 自带清除叉；有值时右侧出现清除按钮（`hover:bg-selected`），点击清空并触发 `onClear`、把焦点还给输入框；`aria-label` 必填，`className` 控外层宽度 |
| Badge | 高 20px，圆角 4px，12px 字，`inline-flex`；`soft`（默认）：`tone` `neutral` = `bg-well text-ink-muted`，`primary` / `success` / `warning` / `danger` / `info` = `bg-X-soft text-X`；`plain`（去胶囊，项目列表 / 详情用）：6px 语义色圆点 + **同语义色文字**（`primary-text` / `success` / `warning` / `danger` / `info` / `ink-muted`）——颜色只留在 6px 圆点上会导致状态不可扫读，文字同步着色但不加胶囊底 |
| Dialog | `components/ui/Dialog.tsx`。受控 `open` / `onOpenChange`，portal 到 `body`。遮罩 `fixed inset-0 z-50 bg-scrim backdrop-blur-sm overlay-backdrop`；面板 `w-full rounded-xl border border-line bg-raised shadow-float overlay-panel`、`max-h-[min(86dvh,52rem)]`，宽度 `sm` `max-w-md` / `md` `max-w-lg` / `lg` `max-w-2xl` / `xl` `max-w-3xl`。**头部扁平化**：标题与可选说明上下堆叠、左对齐（无图标块、无分隔线、无独立色带）；右上角是发丝描边的药丸关闭键（X + `Esc` 键帽，窄屏只留 X；`closeOnEscape` 为 false 时不显示键帽），替代裸露的角落 X 图标；主体 `overlayBodyClass` 独立滚动（`overscroll-contain`），`footer` 以 1px 发丝线与主体分隔。模态行为全部来自 `useModalOverlay`（见上）。进出场用 `data-state="open \| closed"`：入场由 `@starting-style` 过渡，关闭后保持挂载到退场结束（`usePresence` 读 `--duration-base`），期间 `inert` 并忽略遮罩点击；减弱动效时立即卸载。初始焦点依次取子元素 `autoFocus` → `[data-autofocus]` → 首个可聚焦元素 → 面板自身；`returnFocusRef` 可显式指定归还目标。支持 `closeOnEscape` / `closeOnBackdrop` / `showClose` / `className` / `bodyClassName` |
| ConfirmDialog | `components/ui/ConfirmDialog.tsx`，基于 `Dialog size="sm"` 的组合原语：`title`（动作 + 对象）、`description`（直述后果）、`details?: readonly ReactNode[]`（影响范围清单，渲染为 `bg-well` 圆点列表）、`confirmLabel` / `cancelLabel` / `tone: 'danger' \| 'default'` / `onConfirm`。初始焦点固定落在「取消」（`data-autofocus`），确认键按 `tone` 取 `danger` 或 `primary` 实底；`onConfirm` 后由调用方决定关闭时机。只用于不可逆或影响面大的操作，可撤销的删除继续用撤销条 |
| Sheet | `components/ui/Sheet.tsx`。侧边抽屉：遮罩 `fixed inset-0 z-50 flex justify-end bg-scrim backdrop-blur-sm`；面板 `sheet-panel flex h-dvh w-full flex-col border-l border-line bg-raised shadow-float`，宽度 `sm` `max-w-md` / `md` `max-w-lg` / `lg` `max-w-xl`；`sheet-panel` 在桌面端为 `translateX(0 ↔ 100%)`，`< 40rem` 窄屏改为自底部升起的 `translateY(0 ↔ 100%)` 全屏面板。头部 / 主体 / 底栏沿用 `overlayShared` 扁平语言与药丸关闭键（`aria-label="关闭抽屉"`）；模态行为同 `useModalOverlay`。适合筛选、详情补充与真正需要参照底层内容的编辑——注意它是带遮罩的模态：底下列表不可操作，「保留上下文」收益有限，短表单创建 / 编辑优先 Dialog（见决策 0006），长表单或非模态面板才是 Sheet 的本命场景 |
| SectionedDialog | `components/ui/SectionedDialog.tsx`。分区设置窗口：顶栏（`font-display` 标题 `text-lg sm:text-xl` 与可选说明上下堆叠、左对齐，右上药丸关闭键 X + `Esc`，底部 1px 发丝线与正文分隔）+ 左侧分区导航 + 右侧独立滚动内容 + 可选 `footer`。`sections`（`id` / `label` / `icon?` / `title?` / `description?` / `content`）、受控或非受控 `activeSection` / `defaultSection` / `onSectionChange`、`footer`、`size`（`md` `max-w-3xl` / `lg` `max-w-4xl` / `xl` `max-w-5xl`，高度 `max-h-[min(88dvh,40rem)]`）。导航与正文同底色，只以 1px 发丝线分隔（桌面 `sm:w-52` 竖排，窄屏转为顶部横向滚动条；**不用整列 `bg-well` 色块切分窗口**，避免与标题栏、底栏叠出说不清上下还是左右的色块）；选中项 `aria-current="page"` + `data-autofocus`，指示块 `bg-selected` 只过渡 `transform`（`ResizeObserver` 测量、首帧贴合后下一帧才启用过渡，与侧栏同语言），未选中项仅 `hover:text-ink`。右栏 `h3` 用 `font-display text-lg`，切分区时内容区 `scrollTo({ top: 0 })` 并把当前导航项滚入视野；分区选择在组件存活期间保留。即时生效的设置窗口可不传 `footer`，关闭走头部药丸键、Esc 或遮罩 |
| CommandPalette | `components/ui/CommandPalette.tsx`。键盘命令面板：`items`（`id` / `group` / `label` / `icon?` / `keywords?` / `hint?` / `onSelect`）+ `open` / `onOpenChange` + `label`（无障碍名称，视觉隐藏的 `h2`）+ `placeholder` / `emptyTitle` / `emptyDescription`。顶部限宽面板 `palette-panel max-w-xl max-h-[min(68dvh,30rem)]`，自上方位移 + 微缩落入。组合框语义：焦点始终留在搜索框（`role="combobox"`、`data-autofocus`、`aria-activedescendant`、`aria-controls`），列表 `role="listbox"` 按 `group` 分组，选项 `role="option"` / `aria-selected` / `tabIndex=-1`、`onMouseDown` 阻止抢焦点，高亮自动落到首项并随键盘 / 过滤滚入视野；↑ ↓ 循环、Home / End、Enter 执行、Esc 关闭；底栏显示 `↑ ↓ / ↵ / Esc` 键帽与结果计数（`sm+`）。选中后先关闭面板、归还焦点，再在 effect 里执行命令，保证后续弹出的抽屉 / 对话框归还链完整。检索对 `label`、`group` 与 `keywords` 做大小写无关的包含匹配 |
| DropdownMenu | `components/ui/DropdownMenu.tsx`，组合式：`DropdownMenu`（`open` / `defaultOpen` / `onOpenChange`）+ `Trigger`（复用 `buttonClassName`，默认 `outline` + `sm`，`aria-haspopup="menu"` / `aria-expanded` / `aria-controls`，支持自定义 `id`）+ `Content` + `Item` + `Label` + `Separator`。面板绝对定位在根容器内：`z-50 min-w-48 rounded-lg border border-line bg-raised p-1 shadow-float menu-surface`，按 `side` / `align` 选 `origin-*` 让缩放从触发器一侧展开；进出场用 `data-state` + `@starting-style`（关闭后保持挂载到退场结束，期间 `inert`）；`align` = `start` / `end`，`side` = `bottom` / `top`（间距 6px），不做自动翻转。点击或 ↓ / ↑ 打开并聚焦首项 / 末项；↑ ↓ 循环、Home / End 跳转、Esc 关闭并归还焦点、Tab 关闭后按默认顺序移到触发器前 / 后；外部 `pointerdown` 关闭。菜单项 `role="menuitem"`、`tabIndex=-1`、高 ≥ 32px、圆角 4px、`hover` / `focus` 用 `bg-selected`，`danger` 文字 `text-danger`、悬停 `bg-danger-soft`，鼠标移入即接管焦点；支持 `icon` / `description` / `disabled` / `closeOnSelect`（默认 `true`）。在 Dialog 内打开时 Esc 先关菜单，不连带关对话框 |
| ErrorBoundary / ErrorFallback | `components/common/ErrorBoundary.tsx`。整页居中（`min-h-dvh bg-canvas`）卡片 `max-w-md rounded-xl border-line bg-surface p-6 shadow-card dark:shadow-top`；`bg-danger-soft text-danger` 图标块、错误摘要 `bg-well` 等宽块、重试（唯一实心主按钮）与复制诊断（描边按钮，2s 反馈）共用 `Button`；堆栈折叠在 `<details>`。根级捕获渲染异常，根路由 `errorElement` 捕获路由 / 懒加载异常，均输出同款诊断文本。位于表面作用域之外时按默认 Admin 表面渲染 |
| BrandMark | `components/common/BrandMark.tsx`。品牌锁定组合：`bg-primary text-on-primary rounded-md size-7` 图标块（`Layers` 16px）+ `font-display text-sm font-semibold tracking-tight` 的 `SITE.name`，支持 `iconOnly`（Admin 侧栏折叠态顶栏默认只展示品牌徽标，悬停/键盘聚焦淡入展开图标）与可选 `version` 等宽小标。只消费契约角色与 `SITE`，不新建 token：在 Portal 下自动变成品牌色 10px 圆角块 + Fraunces 字标，在 Admin 下是主色 6px 圆角块 + Space Grotesk 字标 |
| ThemePicker | `components/common/ThemePicker.tsx`。主题选择网格的唯一实现，`AppearancePopover`（`density="compact"`）、`SettingsDialog` 与 `ThemeSwitcher`（默认 `full`）共用：`role="group"` + `aria-label="选择主题"`，三列 `grid-cols-3 gap-2`，卡片 `aria-pressed` 单选；缩略图取自 `THEMES[].preview[resolvedMode]`（画布底 + 侧栏凹槽 + 卡片 + 主色条 + 两行线，随实际明暗切换）。**选中态 = 描边加深 `border-line-strong` + 预览右上角主色对勾（`bg-primary text-on-primary`，主色只做选中指示），不铺整卡底色**；未选中 `border-line hover:border-line-strong`，名称 `text-ink-muted`，选中加粗为 `text-ink`。`compact`：预览 `h-11`、只留名称，`hint` 不常驻——悬浮 / 键盘聚焦卡片时在网格下方预留的一行（`mt-1.5 h-4`，左对齐卡片文字）淡入显示当前卡片说明，静止为空行不跳动布局、不覆盖分区发丝线；`full`：预览 `h-16`、名称前加主色点、下方常驻 `hint` 说明（设置窗口空间充足，承担解释职责）。只消费契约角色，Portal / Admin 下自动换肤 |
| ThemeSwitcher | `components/common/ThemeSwitcher.tsx`。服务于 Admin 工作台外观配置：主题网格复用 `ThemePicker`（不再单独实现卡片）+ 明暗 `SegmentedControl`（浅色 / 深色 / 跟随系统）+ 动效 `SegmentedControl`（跟随系统 / 减弱，写入 `ui-motion`，由 `MotionProvider` 同步到 `html[data-motion]`）；`sm` 以下隐藏明暗图标、选项 `flex-1 basis-0 px-2`，`sm` 起 `flex-none px-3`，保证 320px 不溢出。Admin 顶栏的 `AppearancePopover` 以 `ThemePicker density="compact"` + `SegmentedControl` + 单行「打开设置」入口提供快捷换肤与明暗切换（「跟随系统」时仅在分段标签行右侧显示解析出的「当前浅色 / 深色」，不再常驻副文案）；Portal 门户不放主题切换器，始终守住固定品牌体系色 |
| Card | 圆角 10px，`bg-surface border border-line shadow-card dark:shadow-top`，内边距 16 / 20px，标题用 `font-display font-semibold` |
| Well 凹槽 | 圆角 8px，`bg-well border border-line`；代码、参数、数字用 `font-mono tabular-nums` |
| SegmentedControl | `components/ui/SegmentedControl.tsx`，泛型字符串联合：`options`（`id` / `label` / `icon?` / `title?` / `disabled?`）+ `value` + `onChange` + `ariaLabel`，可选 `className` 控容器、`optionClassName` 分给选项（如 `flex-1 basis-0 px-2 sm:flex-none sm:px-3`）。底轨 `relative inline-flex rounded-lg border border-line bg-well p-1`；指示块 `absolute top-0 left-0 z-0 rounded-md bg-surface shadow-card dark:shadow-top`，用 `getBoundingClientRect` + `ResizeObserver` 跟随选中项，下一帧才加 `transition-transform duration-base ease-enter`（只过渡 `transform`，宽高瞬时贴合）。`role="radiogroup"` + `role="radio"` + roving tabindex：Tab 只停在当前项，← → ↑ ↓ 循环切换并选中，Home / End 到首尾；`ThemeSwitcher` 的明暗切换直接使用它 |
| Accordion | `components/ui/Accordion.tsx`，`items`（`id` / `title` / `meta?` / `content`）+ `ariaLabel` + `defaultOpenId` + `allowMultiple` + `headingAs`（默认 `h3`）。容器 `overflow-hidden rounded-lg border border-line bg-surface`，项间 1px `border-line`；触发器是标题内的 button，带 `aria-expanded` / `aria-controls`，`hover:bg-subtle`、`focus-visible:bg-selected focus-visible:outline-none`（底色代替被圆角裁掉的外轮廓），右侧 `ChevronDown` 展开时旋转 180°（`transition-transform duration-fast`）；面板始终挂载，外层 `grid transition-rows` 在 `rows-collapsed`（`0fr`）与 `rows-expanded`（`1fr`）之间过渡行高，内层 `min-h-0 overflow-hidden` 并随开合切换透明度；面板 `role="region"` + `aria-labelledby`，收起时加 `inert` 移出 Tab 顺序与可访问树，展开不丢内部状态 |
| Underline Tabs | 底边 1px `line`；选中项 `text-ink` + 2px `ink` 指示条；未选中 `text-ink-muted hover:text-ink` |

约定：

- 每屏最多一个 `primary` 实心按钮，其余用 `secondary` / `outline` / `ghost`
- 图标统一 `lucide-react`（16px 默认），不用 emoji
- 焦点环由 `base.css` 的全局 `:focus-visible` 提供（2px `focus` + 2px 偏移）；组件不要整体 `outline: none` 而不给替代。表单控件统一走 `fieldStyles` 的边框 + 光圈；菜单项与自管焦点的浮层用底色或初始焦点体现当前焦点
- 被 `overflow-hidden` 圆角容器裁切的整行触发器（菜单项、Accordion）用 `focus-visible` 底色 + 去掉外轮廓，其余元素保留全局焦点环
- 原生 `option` / `optgroup` 与全局细滚动条已在 `base.css` 按令牌着色，组件不再单独写滚动条或下拉底色样式
- 中性悬停 / 聚焦底色用 `selected`（Admin 页面写 `bg-admin-selected`，Portal 用 `bg-portal-selected`，共享原语用契约 `bg-selected`），尤其在浮层上不要用 `subtle`：三套暗色主题里 Admin 的 `--admin-subtle` 与 `--admin-raised` 亮度接近、`bg-admin-subtle` 几乎不可见。Button 的描边 / 幽灵悬停、菜单项与 Dialog 关闭键已统一；只有 `canvas` / `surface` 上的轻悬停（如主题卡）才用 `subtle`（Portal 用 `portal-well`）
- **列表行悬停例外**（Admin）：行内可能包含 `*-soft` 状态徽标（进行中 / 待确认等），行悬停只能用 `hover:bg-admin-subtle`（`subtle` 在允许叠加的 6 个表面内），**禁止** `hover:bg-admin-selected` 或把行放进 `selected` 背景；`selected` 仅用于不含软底徽标的导航、筛选与选中态。否则徽标文字对比度会跌到 4.1–4.4:1
- 浮层分工：所有模态浮层的 portal、焦点圈定 / 初始焦点 / 归还、多层滚动锁、Esc 与叠层裁决统一走 `useModalOverlay`（Dialog / SectionedDialog / Sheet / ConfirmDialog / CommandPalette 共用），外观共用 `overlayShared.ts`；DropdownMenu 负责触发器 / 菜单的键盘导航与外部点击关闭，不自动翻转定位；表单里的选项优先用原生 `Select`，不要用下拉菜单代替
- 浮层选型：轻量信息 / 短表单 → `Dialog`；不可逆操作 → `ConfirmDialog`（初始焦点落「取消」，可撤销的删除仍走撤销条）；保留列表上下文的长表单 → `Sheet`；多分组设置 → `SectionedDialog`；全局检索跳转 → `CommandPalette`。新浮层一律复用模态内核，不复制焦点 / 滚动锁逻辑；只在 `components/ui/` 增补原语，不在页面目录 fork
- 浮层关闭控件统一用 `overlayShared` 的药丸键（发丝描边、左侧 X、右侧 `Esc` 键帽，窄屏隐藏键帽；`closeOnEscape` 关闭时不显示键帽），不各画裸露的角落 X；即时生效的设置类窗口不设底部「完成」按钮，避免把无提交动作的窗口做成传统表单弹窗
- 基础原子组件放 `components/ui/`、跨模块组合件放 `components/common/`、外壳布局放 `components/layouts/`，都不含业务词汇；`components/ui/` 与 `components/common/` 只消费契约角色
- 页面范式：Portal（`pages/PortalPage.tsx` + `pages/portal/`，`data-surface="portal"`）与 Admin（`pages/AdminPage.tsx` + `pages/admin/`，`AppShell` 带 `data-surface="admin"`）各自拥有独立的语义令牌层、标题字体、圆角、阴影、动效预算与壳层；共享的只有地基原语、`components/ui` 的交互与无障碍内核、`BrandMark` / `ThemeSwitcher`（按表面自动换肤）。页面专属组合件留在各自页面目录，不提升为 `components/ui` 共享原语：Portal 有 `TokenSpecimen`（令牌标本）、`SectionNav`（分区导航与滑动指示条，同一实现服务桌面顶栏主行与窄屏 `<md` 顶栏第二行）、`SurfaceComparator`（同一主题两种表面）、`MotionLab`（FLIP 重排演示）、`SystemInspector`（三层令牌叠栈与守护规则检视台）、`portalContent`（分区与 FAQ 数据）；Admin 有 `WorkspaceSidebar` / `WorkspaceTopbar` / `AppearancePopover`、`WorkspaceCommandPalette`（⌘K / Ctrl+K 命令面板，把导航 / 操作 / 外观映射到真实动作）、`StatusOverview`、`UndoNotice`、`ProjectList`、`ProjectDetail`、`ActivityView`、`SettingsDialog`（`SectionedDialog` 双栏设置窗口）、`ProjectFormSheet`（新建 / 编辑抽屉）、`DesignPointDialog`、`DesignPointsView`、`WorkflowsView` 与示例数据
- 应用结构：两页都通过根布局拿到首个可聚焦的 skip-link（指向 `#main-content`）；`RootLayout` 按路由把 skip-link 与页面包在对应 `data-surface` 作用域内；`AppShell` 的 `<main>` 与 Portal 的 `<main>` 都带 `id="main-content" tabIndex={-1}`、`scroll-mt-16 outline-none`，Portal 的锚点分区带 `scroll-mt-20`，保证键盘焦点与锚点滚动不被吸顶栏遮挡
- Admin 概览的呼吸与层级（`op-kpi-open-row` 开放指标带）：概览带不套白底外框、不画竖分隔线、不画底部全宽彩线，以 12px `tracking-wide` 的「状态概览」小标题起头，下面分左右两区（`sm:grid-cols-2`、`sm:gap-x-14`），只保留两个 36px 半粗数字锚点：左区是项目总数 + 一条 `h-2` 分段分布条（段宽 = 各状态数量占比，`flexGrow` 编码；进行中 = `success`、待确认 = `warning`、已归档 = `line-strong`，与状态列徽标同色），条下图例即下钻入口（圆点 + 状态名 + 数量，点击预置筛选）；右区是平均进度百分比 + 独立进度条（中性 `ink` 填充）+ 口径说明「按各项目当前进度取平均」。**不再写「占比 xx%」**——5 个项目的百分比是假精度，条本身已经编码比例；数量构成与百分比进度是两个量纲，不共用同一编码。主列表（最近项目）与次列表（最近活动）同为白卡（`border-line bg-admin-surface shadow-admin-card`，头部内置标题 + 计数块 + 「全部」、行间 1px 发丝线）占 2/3 与 1/3 栏，主次靠栏宽与行信息密度拉开；**不把整块面板压成灰色凹槽**——无边框的 `well` 大面板在浅色下读成脏灰块、暗色下接近纯黑，显廉价，`well` 只留给计数徽标、进度轨等小面积凹槽。最近项目桌面端带一行 12px `ink-subtle` 列标签（项目 / 负责人 · 更新 / 状态 / 进度，仅非多选列表启用），项目摘要 14px `text-sm`（与标题同字阶、靠 `ink-muted` 退后），行进度条 4px（`h-1`，中性 `ink` 填充——进度已由百分比数字精确表达，不再用主色与状态争色）、行操作仅悬停 / 聚焦出现；最近活动改用与「活动」视图同款人物首字头像（`ActivityAvatar`，24px 圆形 `well` 底），不再用「首条绿点」这种只编码顺序的假状态色，正文句 14px `text-sm`、与「活动」视图同字阶，主语 / 宾语加粗、动词弱化，时间另起一行退为 12px `text-admin-ink-subtle`，目标项目名若匹配现有项目则为可点击进详情的按钮（与「活动」视图一致，不再一个可点一个不可点）。两栏等高拉伸，顶部对齐。页面标题 `H1` 固定 30px（`text-3xl`），低于概览数字的 36px——标题只是视图名，第一落点留给数据。说明区用 `Accordion variant="flush"` 且**默认全部收起**，不做默认展开的代码说明书；说明区右侧（`lg` 起）放签名元素——`op-master-detail-inspector` 实机标本 1:1 可交互预览（`DesignCardPreview`）+ 图注与「更多」入口进设计点页，这是 Admin 表面唯一的「活组件」签名时刻。
- **边线预算（chrome 减线，防传统平铺感）**：分组靠间距与面阶，不靠通线。1px 边线只保留四处语义：①卡片轮廓（`border-line`）；②输入控件与描边按钮；③表格 / 列表行扫读线（`divide-y`，列标签行与多选操作条的 `border-b` 属此）；④吸顶 / 面板结构分界（活动分组吸顶头、流程检视台左右轨 `border-l`）。**侧栏右边线、顶栏下边线、卡内标题下线、区块衔接上下通线一律不画**——侧栏靠 `sidebar` 明度台阶分界，卡片靠 `elevation-card` 浮出；一屏同级 1px 通线 > 6 条即回到「线框感」（skill 反廉价手册的边线预算镜头守此线）。侧栏当前项在 `selected` 低彩底上叠 2px `primary-text` 指示条，选中态不再是一整块高彩底色；顶栏桌面搜索触发器做成输入框外观（`border-line bg-field`），外观入口带 `ChevronDown` 表明可展开；顶栏不重复面包屑，桌面搜索触发器在左侧。浅色层次原则：**大面积背景后退**（`sidebar` 调到接近纸白，让 `selected` 承担选中态对比，不让侧栏比主工作区更重），卡片靠 `elevation-card`（1px 接触影 + 10px 中层影 + 30px 环境影）浮出，`line` 略调实；画布亮度保持 ≥ 97.5%（`check:ui` 守卫，不能靠压暗画布做层次）
- 流程视图的检视台（`WorkflowsView`）：主检视台是一张白卡（`border-line bg-admin-surface shadow-admin-card`），左阶段轨（5/12）与右检视面（7/12）之间只留 1px 发丝竖线——不再用整块 `bg-admin-well` 灰底托白卡（无边框灰面板浅色下发脏、暗色下近黑，阴影只属于抬升面）；选中节点用与侧栏导航一致的 `admin-selected` 滑动指示块（不再在灰底上浮白胶囊），未选中行 `ink-muted` / 旁路行 `ink-subtle`；关键产出与一票否决红线是开放 `dl`（左侧 2px 竖条，红线用 `admin-danger` 小面积标记，不用灰盒）；核验清单 14px；门禁命令条是卡片内唯一保留的 `well`（`bg-admin-well border-line`，命令 `wrap-anywhere` 不截断）；顶部门禁进度按生效节点分段刻度（每段对应一个节点，通过是离散状态，已通过填 `admin-success`——与节点轨「已通过」文字同色，不用主色）；下方参考区是开放台账（`border-y divide-y` 单容器，命令两行式：标签 + 计数在上、命令在下不截断；动词与验收基准用开放 `dl` 网格），不出现一行一卡或整块灰底
- 设计点页的仪表与筛选分离（`DesignPointsView`）：「库体检」条（卡片构成 / 提示词体检 / 实测审校）是**只读仪表**——数字、分段条与图例不承担筛选、无 `aria-pressed` 与悬停反馈；筛选唯一入口是「维度页签 + 一行胶囊 + 搜索」，同一筛选语义不出现两套外观；计数为 0 的胶囊组整组不渲染（已激活时保留，避免筛选态凭空消失）。页头主按钮随视图意图：概览 / 项目放「新建项目」实心主按钮，活动是纯记录视图不放主 CTA——「每屏一个实心主按钮」的前提是它确实是该屏的主操作。侧栏导航不放实体计数徽标（徽标位语义是「待办」），实体总数留在各页头部
- 表单标签用 `htmlFor` + `id` 关联，避免 `<label>` 包住 `<select>` 时把选项文字并入可访问名称

## 7 · 交互状态

| 状态 | 规则 |
| --- | --- |
| 悬停 | 主按钮 → `bg-primary-hover`；次按钮 → `bg-selected`；危险按钮 → `bg-danger-hover`；描边 / 幽灵 / 菜单项 → `bg-selected`（菜单危险项 → `bg-danger-soft`）；`canvas` / `surface` 上的轻悬停与含 `*-soft` 徽标的列表行（主题卡、项目行）→ `bg-subtle`（Portal 对应 `portal-well` / `portal-selected`）；输入控件（未聚焦）→ 边框 `border-ink-muted`；可点击卡片 → 边框变 `border-line-strong`，不上浮、不发光 |
| 按下 | 按钮 `active:scale-[0.98]`，`duration-fast` |
| 焦点 | 全局 `:focus-visible`：2px `focus` 轮廓 + 2px 偏移；输入控件为 `border-focus` + 3px 20% 透明 `focus` 光圈（覆盖 outline）；菜单项为 `bg-selected` / `bg-danger-soft` 底色，不画外轮廓 |
| 菜单键盘 | 触发器点击或 ↓ / ↑ 打开并聚焦首项 / 末项；↑ ↓ 循环、Home / End 跳转、Enter / Space 触发、Esc 关闭并归还焦点、Tab 关闭后顺移到触发器前 / 后；外部点击关闭 |
| 对话框焦点 | 初始焦点按子元素 `autoFocus` → `[data-autofocus]` → 首个可聚焦元素 → 面板；Tab / Shift+Tab 圈定在面板内；Esc 或关闭后焦点归还打开前元素；多个对话框叠放时只有最顶层响应 Esc / Tab，关闭顶层后焦点回到下层对话框内的触发元素；菜单打开时 Esc 先关菜单。命令面板焦点始终留在搜索框，用 `aria-activedescendant` 暴露高亮项；选中后先关闭面板、归还焦点，再执行命令 |
| 选中 | 不含 `*-soft` 徽标的导航 / 筛选 / 选中项：`bg-selected text-ink font-medium`（Admin 页面用 `admin-*`，Portal 用 `bg-portal-selected text-portal-ink`；含状态徽标的列表行悬停与选中不用 `selected`，见 §6 行悬停例外）；卡片选中可加 `border-line-strong`；导航可加 2px `primary-text` / `portal-primary-text` 指示条；不用主色填满整项 |
| 标签页 | 分段式：`SegmentedControl`，底轨 `bg-well`，指示块 `bg-surface shadow-card dark:shadow-top` 以 `transform` 滑动（`duration-base`、`ease-out-expo`），← → ↑ ↓ 循环、Home / End 切换并聚焦；下划线式：2px `ink` |
| 禁用 | `opacity-50`，`pointer-events-none`，`cursor-not-allowed`（不做第三档文字色） |
| 校验失败 | `border-danger` + 3px `danger-soft` 光圈，下方 12px `text-danger` 提示 |
| 加载 | 按钮内容前渲染 `LoaderCircle` 并 `animate-spin`，同时禁用点击；内容区用 `bg-well` 骨架块 |

## 8 · 动效

动效是 UX（结构）→ UI（视觉）之后的第三层责任，分三件事：**反馈**（100ms 内回应操作）、**连续**（状态 / 页面 / 区域切换不硬切）、**编排**（每屏最多一个编排时刻，其余克制）。所有时长、缓动、距离、stagger 来自按表面绑定的动效契约（§3）。

| 场景 | 规则 |
| --- | --- |
| 悬停 / 选中 / 按下 | 颜色过渡 `duration-fast`；按钮 `active:scale-[0.98]`；焦点环立即可见，不等动画 |
| 分段指示块 / 侧栏指示条 / 分区导航指示条 | 只过渡 `transform`，`duration-base`、`ease-enter`；首帧贴合位置，下一帧才启用过渡 |
| 浮层（Dialog / SectionedDialog / Sheet / ConfirmDialog / CommandPalette / DropdownMenu / UndoNotice） | `data-state="open \| closed"` + `@starting-style`：入场 opacity + 位移（Sheet 桌面自右侧 `translateX`、窄屏自底部 `translateY`；命令面板自上方落入并微缩；菜单按触发器原点缩放），退场同向收回，`duration-base`（菜单 `duration-fast`）、`ease-exit`；关闭后由 `usePresence` 保活到退场结束再卸载，期间 `inert`。`usePresence` 在打开时于渲染阶段同步派生为已挂载，保证面板与 `open` 同一次提交出现（模态内核 effect 才能拿到面板 ref） |
| Accordion 展开 / 收起 | grid 行高 `0fr ↔ 1fr` + opacity，`duration-base`、`ease-enter`；收起后 `inert`，不丢内容状态 |
| 列表增删 / 重排 | FLIP（`useFlip`）：带 `data-flip-id` 的行从旧位置 `translate3d` 平移回新位置，新行淡入上移；时长读当前表面 `--duration-base`，减弱动效时直接落位 |
| 数字变化 | `useAnimatedNumber`：320ms `easeOutExpo` 补间；首次渲染直接取终值，减弱动效立即切换 |
| 路由切换（Portal ↔ Admin） | `Link viewTransition` + `::view-transition-old/new(root)`：整页交叉淡化（`duration-slow`、`ease-enter`），不做整页位移；`RootLayout` 用 layout effect 在捕获新快照前复位滚动与焦点 |
| Admin 视图 / 详情切换 | `withViewTransition` 包裹状态更新，整页交叉淡化；项目详情标题与列表行标题共享 `view-transition-name`（`project-title-<id>`），共享元素做形变过渡 |
| 主题 / 明暗切换 | `ThemeProvider` 用 `startViewTransition` 整页交叉淡化，替代「瞬间禁用全部 transition」；不再出现半帧旧色 |
| Portal 首屏 | `animate-reveal` / `animate-reveal-clip` + `stagger-1..6`：眉题 → 标题 → 导语 → 事实 → CTA → 令牌标本依次入场（`duration-reveal`、`ease-editorial`） |
| Portal 分区滚动揭示 | `reveal-view`（`entry 0% → cover 28%`）与 `reveal-view-late`（`entry 12% → cover 44%`）配合 `animation-timeline: view()`；内容默认可见，不支持滚动时间线时直接落到终态 |
| Portal 阅读进度 | `scroll-progress`：`animation-timeline: scroll(root block)` 驱动 `scaleX`，不监听 scroll 事件；减弱动效时隐藏 |
| 减弱动效 | `prefers-reduced-motion` 或 `html[data-motion='reduced']`：`animation: none`（内容落到终态可见）、过渡只保留 `opacity` ≤ 120ms、View Transition 0.01ms、滚动进度条隐藏、JS 驱动的 FLIP / 数字补间 / 侧栏与导航指示条 / 主题 View Transition 全部跳过，滚动改为 `auto` |

只动画 `opacity` 与 `transform`（另有颜色过渡、`clip-path` 与 disclosure 行高）；不做循环装饰动画（加载旋转是唯一的功能性循环）。`animations.css` 只注册被源码使用的 `--animate-*`，死令牌由 `check:ui` 拦截。

## 9 · 禁止

- 硬编码颜色和调色板类：`bg-[#1a1a1a]` `bg-gray-900` `text-white`（调色板已被构建移除；仅主题预览色板等数据驱动色值可内联并注释）
- 跨表面误用令牌：Portal 页面写 `bg-admin-*` / 契约颜色类，Admin 页面写 `bg-portal-*` / 契约颜色类，共享原语写任一表面专属类（由 `check:ui` 拦截）
- 把 Portal 与 Admin 的令牌改成同一套取值：`check:ui` 的表面分叉校验会直接失败
- 未登记的任意 Tailwind 值（`text-[11px]`、`grid-cols-[…]` 等）：由 `npm run check:ui` 拦截，例外见 §12
- 在 `selected` / `sidebar` 上放 `*-soft` 浅底徽标（对比度不达标）；Portal 在 `selected` / `well` 上放 `portal-*-soft` 徽标；在这些表面用 `tone="neutral"` 或纯文字
- 单色混染：背景、侧栏、卡片、边框、文字用同一色相的深浅铺满
- 非主操作的发光边框、霓虹阴影、彩色边框卡片、渐变文字
- 全屏光斑、暗角、大面积彩色背景；`portal-halo` 用在非首屏区域或 Admin 页面
- 用透明度凑悬停态（`hover:bg-primary/90`）：状态一律走显式令牌
- 在组件里直接 `import` `stores/` 或 `data/`；在 `features/` 之间互相 import
- 引入第三方 UI 组件库或复制其默认视觉

## 10 · 验收

Portal 固定品牌（浅 / 暗 2 组）与 Admin 3 套主题（浅 / 暗 6 组），共 8 组组合，逐一检查：

1. 灰度截图：区域和主次仍可分辨
2. 遮住主色：界面仍完整可用，主色面积目测 ≤ 5%
3. 对比度：`npm run check:ui` 的 788 组配对全部达标（Admin 与 Portal 各自的允许配对矩阵；`*-soft` 只在各自允许表面 ≥ 4.5:1；实底按钮文字 ≥ 4.5:1；`line-strong` / `focus` ≥ 3:1；已核对值见 themes.md §10）；Gate B2 另在浏览器里抽查真实计算色
4. 在 Admin 切换主题时，Portal 表面配色始终保持锁定、不被污染；切换明暗时主题与表面不变
5. 所有组合下组件代码零改动；同一共享 Button 在 Portal 与 Admin 下分别呈现品牌圆角 CTA 与紧凑工作台按钮
6. Portal 与 Admin 并排截图能一眼看出两种设计语言（字体、纸面 / 工作台色阶、圆角、阴影、动效节奏）；`check:ui` 的「表面分叉」校验通过
7. 键盘 Tab 能看到焦点环；开启减弱动效后无位移动画、无滚动揭示与数字补间，浮层立即卸载，View Transition 瞬间完成
8. 浮层可全键盘操作：菜单方向键 / Home / End / Esc / Tab 与外部点击正常；对话框（Dialog / SectionedDialog / Sheet / ConfirmDialog）焦点圈定、Esc 逐层关闭、关闭后回到触发元素（嵌套确认框关闭后回到下层对话框内的触发按钮）；命令面板 ↑ ↓ / Home / End / Enter / Esc 与中文同义词检索正常，选中后抽屉打开且焦点落在首个字段，关闭抽屉回到面板触发按钮；关闭退场期间 `inert` 且不可点击
9. 分段控件指示块对齐当前项、方向键可切换并选中；Accordion 收起项不出现在 Tab 顺序中，展开不丢内容状态
10. 320 / 375 / 390 / 768 / 1024 / 1440 无横向溢出；Portal 首屏揭示与滚动揭示不影响可读性（不支持滚动时间线或减弱动效时内容直接可见）
11. 路由、Admin 视图 / 详情、主题切换走 View Transition 交叉淡化；项目详情标题与列表行共享元素；浏览器不支持 View Transition 时直接切换且不报错
12. 列表增删 / 筛选 / 归档用 FLIP 平移，Accordion 行高过渡正常，主题切换不再出现半帧旧色或整页闪烁

## 11 · 修改品牌色或新增 Admin 主题

1. 按 [themes.md](./themes.md) §1 的方法为 Portal 固定品牌或 Admin 新主题推导浅色 / 暗色值；不要互相复制
2. 修改 Portal 品牌色时直接编辑 `src/styles/portal.css` 的 `[data-surface='portal']` 与 `html.dark [data-surface='portal']`（完整 24 个颜色令牌 + 5 个结构令牌，禁止声明 `[data-theme=]` 分支），并同步 `src/constants/theme.ts` 的 `PORTAL_BRAND_PREVIEW`
3. 新增或修改 Admin 主题时在 `src/styles/admin.css` 加 `html[data-theme='名字']` 与 `html.dark[data-theme='名字']`（完整 28 个颜色令牌 + 5 个结构令牌），核对 §4 Admin 约束，并同步 `src/constants/theme.ts` 的 `THEMES[].preview`、`types/theme.ts` 的 `ThemeId` 与 `index.html` 的 `validThemes`
4. 同步 `docs/reference/themes.md`（§4–§9 色值表、结构表与预览色板）
5. 运行 `npm run check:themes` 与 `npm run check:ui`（`npm run build` 会先执行两者）确认同步、品牌锁定、表面分叉与 788 组对比度全部达标
6. 走完 §10 的 8 组验收

## 12 · 样式护栏与例外

`scripts/check-ui.mjs`（`npm run check:ui`，`build` 前置）分三部分：

1. **对比度矩阵**：分别解析 `admin.css`（3 套主题 × 浅/暗）与 `portal.css`（固定品牌 × 浅/暗）的允许配对矩阵（§4）共 788 组。`*-soft` 用 sRGB 合成近似并留缓冲；它**不能替代**真实浏览器计算色，Gate B2 仍须实测。
2. **表面隔离与品牌锁定**：两个表面的契约绑定完整且**同名**（`--primary: var(--admin-primary)` / `var(--portal-primary)`，出现同义词翻译即失败）且只引用各自令牌或地基原语（字体 / 缓动 / 像素）；`portal.css` 禁止声明 `[data-theme=...]`；词表不混用（唯一来源 `scripts/token-registry.mjs`，多出或少一个令牌都会失败）；每个 Admin 主题 × 明暗下 `admin-primary` ≠ `portal-primary`、`admin-primary-text` ≠ `portal-primary-text`、`admin-canvas` ≠ `portal-canvas`、`admin-surface` ≠ `portal-surface`、软底比例不同；`rounded-md`、`font-display`、`--duration-base`、`--ease-enter` 在两个表面解析为不同值；**工作台配色结构护栏**（§4）：主色 C ≥ 0.09 且比 `ink` 高 ≥ 0.07、三套主色色相两两 ≥ 45°、状态色与主色色相差 ≥ 30°、状态色两两色相差 ≥ 40°（或明度差 ≥ 15）、业务状态 `STATUS_META` tone 限定为状态色或中性色（不得用 `primary`）、`ink-muted` / `ink-subtle` 明度差 ≥ 6 且 Admin 源码确实消费 `text-admin-ink-subtle`、`line` 对 `surface` / `raised` / `well` 对比下限（`well` ≥ 1.2:1）、中性面彩度上下限（`canvas` ≤ 0.008、`surface` ≤ 0.004、其余 ≤ 0.012、`well` / `line` ≤ 0.015、暗色 ≤ 0.016，`well` ≥ 0.004）、`subtle` 悬停档可辨（对 `surface` ≥ 4 L、对 `raised` ≥ 2.5 L）、三套主题 `well` 两两 ΔE ≥ 1.2 且 `well` 色相跨度 ≥ 120°；`foundation.css` 不得出现语义颜色值且不得注册表面专属工具类（`--color-admin-*` / `--color-portal-*` / `--text-portal-*` / `--font-editorial` 必须在各自表面文件注册，且两个表面文件确实注册了它们）；`animations.css` 的 `--animate-*` 必须声明在 `@theme inline` 中、时长必须引用 `var(--duration-*)`（禁止写死毫秒），注册的 `--animate-*` 必须被源码使用（无死令牌），且必须存在 `html[data-motion='reduced']` 规则与运行时写入者（`dataset.motion`）。
3. **源码守卫**：扫描 `src/**/*.{ts,tsx,css}`——
   - 除 `src/styles/` 与 `src/constants/theme.ts` 外禁止裸 hex / `rgb()` / `hsl()`；
   - 除 `src/styles/animations.css` 外禁止 `!important`（只留给减弱动效覆盖）；
   - 非样式源码禁止 `<style>` 与局部 `--css-var:` 声明；除主题元数据/类型外禁止主题 id 字面量或按主题 id 写分支；
   - **表面命名空间**：Portal 文件（`pages/PortalPage.tsx`、`pages/portal/`）不得出现 `admin-` 令牌类或契约颜色 / 阴影类；Admin 文件（`pages/AdminPage.tsx`、`pages/admin/`、`components/layouts/`）不得出现 `portal-` 令牌类或契约颜色 / 阴影类；共享原语（`components/ui/`、`components/common/`）不得出现 `portal-` / `admin-` 工具类，也不得使用 `font-editorial` / `text-portal-*` / `duration-reveal` / `portal-halo`；
   - `data-surface` 只允许在 `app/router.tsx`、`pages/PortalPage.tsx`、`components/layouts/AppShell.tsx` 声明；
   - 禁止未登记的任意 Tailwind 值（含负前缀与 `[padding:…]` 形式）；禁止在 `components/ui` 之外出现同名原语文件（防 fork）；
   - 表单字号守卫：`fieldStyles.ts` 必须保留 `text-base`（16px）且不得回退到 `text-sm`（防 iOS Safari 聚焦自动放大）。

**例外登记（Exception Log）**

| 规则 | 例外位置 | 原因 / 代价 | 验证 |
| --- | --- | --- | --- |
| 裸色值仅允许在令牌源与主题元数据 | `src/styles/*.css`、`src/constants/theme.ts`（色值只在 `PORTAL_BRAND_PREVIEW` 与 `THEMES[].preview`） | 预览色板是数据驱动的主题示意色，不是组件样式；与 `admin.css` / `portal.css` 同源，由 `check:themes` 强制一致 | `check:themes` + `check:ui` |
| 数据驱动的内联样式（非裸色字符串） | `ThemePicker` 的主题卡缩略图（`THEMES[].preview[resolvedMode]`，被 `AppearancePopover` / `SettingsDialog` / `ThemeSwitcher` 共用）；`SurfaceComparator` 两块缩略界面（`PORTAL_BRAND_PREVIEW[resolvedMode]` 与 `THEMES[].preview[resolvedMode]`）；`AppShell` 桌面端侧栏动态像素宽度（`useResizableSidebar`）；`ProjectList` / `ProjectDetail` 进度条与 `SettingsDialog` 实时预览进度条的 `scaleX`；`StatusOverview` 分段分布条的 `flexGrow`、平均进度条与 `ProjectList` 进度条的 `scaleX`；`SegmentedControl`、`WorkspaceSidebar`、`SectionNav`、`SectionedDialog` 分区导航指示块几何（`getBoundingClientRect`，浮层内需按布局宽度还原祖先 `scale`）；`ProjectList` / `ProjectDetail` 的 `viewTransitionName`（`project-title-<id>`） | 值来自主题元数据、运行时测量、用户拖拽宽度或元素 id，无法用静态类表达；不引入局部令牌命名空间 | 8 组主题 × 表面浏览器验收 |
| `!important` | `src/styles/animations.css`（减弱动效覆盖） | 可访问性的运行时不变量，只此一处 | 源码守卫 + 减弱动效验证 |
| 任意 Tailwind 值 | 白名单（`scripts/check-ui.mjs` 的 `ARBITRARY_ALLOWLIST` 路径与之对应）：`Button` `active:scale-[0.98]`；`Dialog` `max-h-[min(86dvh,52rem)]`；`CommandPalette` `max-h-[min(68dvh,30rem)]`；`SectionedDialog` `max-h-[min(88dvh,40rem)]`；`DropdownMenu` `[&_svg]:size-4`；`fieldStyles` 两个 `color-mix` 焦点光圈；`SearchField` `[&::-webkit-search-cancel-button]:appearance-none` | 浮层高度上限 / 现有组件几何 / 原生控件 / 焦点圈的精确值，Tailwind 标准尺度无法等价表达；新增任意值必须先评估标准尺度，再登记到 `check-ui` 白名单与本节。长文本换行用标准 `wrap-anywhere` / `break-words` | `check:ui` |
| `rounded-full` | 状态圆点、头像圆块、进度条与分布条轨道 / 填充 | 4 / 6 / 8 / 10px（Portal 6 / 10 / 16 / 24px）不适用于圆点与细长条；不新增胶囊按钮 | 视觉验收 |
| 无独立 z-index token | 固定阶梯 `z-0` 分段 / 侧栏 / 导航指示块 → `z-10` 分段选项与导航项 → `z-20` 吸顶顶栏 → `z-30` 侧栏与拖拽分隔条 → `z-40` 撤销提示条 → `z-50` 模态浮层（Dialog / SectionedDialog / Sheet / ConfirmDialog / CommandPalette）、DropdownMenu、skip-link（见 §3 尺度表） | 层级数量少且稳定；任意 `z-[…]` 被守卫拦截；新增层级先更新 §3 表与例外表 | 源码守卫 + 浮层/键盘验收 |
| 无独立 spacing / measure token | Tailwind 默认 4px 尺度 + `max-w-6xl` 容器与 `max-w-xl`–`max-w-2xl` 行长约定 | 避免为一次性页面造平行尺度层；若出现第二个消费者再提升为 `@theme` 静态令牌 | `check:ui` 任意值拦截 |

**真实浏览器验证（不可由脚本替代）**：`check:ui` 与 `check:themes` 只代表源码与令牌矩阵通过。交付前必须在浏览器实测 320 / 375 / 390 / 768 / 1440 渲染与无横向溢出、8 组（Portal 2 + Admin 6）实际计算色（重点是 `*-soft` 徽标在允许表面上、`line-strong` 边界、Portal 品牌实底与反白带、焦点环）、键盘全流程 / 焦点可见、reduced-motion、200% 缩放与内容极值；最近一次实测记录见 [current-state.md](./current-state.md)。
