# 03 · 令牌命名与分层统一：从三套词表到一套角色词

> 状态：**已落地（2026-12-30）**——词表、分层注释、契约绑定与校验脚本已统一；同日稍后完成 Admin 三套主题色值替换，消除色相疲劳与撞色，详见 [01-color-family-model.md](01-color-family-model.md) §6。
> 日期：2026-12-30
> 对照：[01-color-family-model.md](01-color-family-model.md)（六家族角色模型）、[02-current-token-audit.md](02-current-token-audit.md)（取值与撞色审查）、[0002-split-portal-admin-token-layers.md](../decisions/0002-split-portal-admin-token-layers.md)（双表面拆层决定）、[design-system.md](../reference/design-system.md) §3（当前权威词表）。

## 1 · 问题：同一批角色，系统里曾有四套说法

| 出处 | 词表 | 例子 |
| --- | --- | --- |
| 模型词（01 §4） | 六家族角色模型 | `primary` `primary-container` `secondary-container` `tertiary` `on-primary` `chart-1..6` |
| Admin 词（`admin.css`） | 位置比喻 + 材质 + 状态混排 | `canvas` `surface` `well` `subtle` `selected` `sidebar` · `ink` `ink-muted` · `line` `line-strong` · `accent` `accent-text` `on-accent` · `chart-1…5` |
| Portal 词（`portal.css`） | 纸面比喻 + 半模型词 | `paper` `card` `inset` `wash` `inverse` · `ink` `ink-soft` `ink-subtle` · `rule` `rule-strong` `inverse-rule` · `brand` `brand-ink` `brand-container` `on-brand` · `highlight` |
| 契约层（共享原语消费） | 借用 Admin 词，Portal 逐项翻译 | `--canvas: var(--portal-paper)`、`--accent: var(--portal-brand)`、`--ink-muted: var(--portal-ink-soft)`、`--line: var(--portal-rule)` |

另有 `/model` 页面描述第三套规划词（`panel` / `inset` / `state-hover` / `data-language` / 44 槽位），与实现不一致。

翻译块里还有退化映射：`raised` / `field` → `card`，`well` / `subtle` / `sidebar` → `inset`。同一个角色最多三个名字，改一处要同步多处，而且**契约层把 Portal 的名字翻成 Admin 的名字**，共享原语凭空多了一层语义转换。

## 2 · 命名原则（执行依据）

1. **一名一义、一义一名**：同一角色在两个表面同名，表面只换取值；契约层与表面令牌同名，只差前缀。
2. **命名轴单一**：按六家族 + 角色命名（`primary-text` / `on-primary-container` / `line-strong`），不再混用位置、材质、状态、家族四条轴。
3. **词义不与业界冲突**：主色用 `primary`，不再使用与 shadcn / Tailwind 语境冲突的 `accent`。
4. **契约同名绑定、禁止翻译**：`--primary: var(--admin-primary)` / `var(--portal-primary)` 由 `check:ui` 强制；无消费者不预建令牌。

## 3 · 执行结果

### 3.1 三层结构（CSS 按此顺序分块并加注释）

| 层 | 文件 | 内容 |
| --- | --- | --- |
| 第 1 层 · 地基原语 | `foundation.css` | 调色板清空、字体栈、缓动原语、圆角档位收敛、契约角色 → 共享工具类的 `@theme inline` 映射；不含语义色值与时长 |
| 第 2 层 · 表面语义令牌 | `admin.css` / `portal.css` | 同名契约绑定 → 动效契约 → 3 套主题 × 浅/暗（或固定品牌 × 浅/暗）色值（按六家族分组）→ 表面专属 `@theme inline` 工具类注册 |
| 第 3 层 · 共享契约 | 两个表面绑定同一组角色 | 共享原语（`components/ui` / `components/common`）只消费契约角色，随所在表面自动换肤 |

### 3.2 全量改名映射

| 旧名 | 新名 | 范围 |
| --- | --- | --- |
| `accent` / `accent-hover` / `accent-text` / `on-accent` / `accent-soft` | `primary` / `primary-hover` / `primary-text` / `on-primary` / `primary-soft` | Admin + 契约 + Badge `tone` |
| `portal-paper` / `portal-card` / `portal-inset` / `portal-wash` | `portal-canvas` / `portal-surface` / `portal-well` / `portal-selected` | Portal |
| `portal-inverse` / `portal-inverse-rule` | `portal-inverse-surface` / `portal-inverse-line` | Portal |
| `portal-ink-soft` / `portal-rule` / `portal-rule-strong` | `portal-ink-muted` / `portal-line` / `portal-line-strong` | Portal |
| `portal-brand*` / `portal-on-brand*` | `portal-primary*` / `portal-on-primary*` | Portal |
| `portal-highlight*` / `portal-on-highlight-container` | `portal-tertiary*` / `portal-on-tertiary-container` | Portal |
| `THEMES[].preview` 的 `inset` / `accent` 字段 | `well` / `primary` | 主题元数据 + 预览组件 |

### 3.3 收编与删除

- **Admin 补 `ink-subtle`**：与 Portal 对齐三级文字阶梯，6 组值全部 ≥ 4.8:1。
- **移除 `chart-1…5`**：Admin 独有、无消费者、Portal 无对应角色；Data Viz 家族等真实图表消费者出现时按同一词表补入。
- **`sidebar` 降为 Admin 扩展角色**：共享原语没有 `bg-sidebar`，契约不再包含它，Portal 不再有 `sidebar → inset` 的退化映射。
- **Portal 的三档底声明**：`raised` / `field` 与 `surface` 同值、`subtle` 与 `well` 同值——这是门户设计语言的**取值相等**，不是别名翻译，已在 `portal.css` 注释中声明。
- **表面扩展角色只加不改名**：Admin `sidebar`；Portal `primary-container` / `on-primary-container` / `tertiary*` / `inverse*`。

### 3.4 唯一来源与守卫

- `scripts/token-registry.mjs` 定义 `CONTRACT_ROLES`、`CONTRACT_TOKENS`、`SURFACE_EXTRAS`、`PREVIEW_TOKENS`、`THEME_IDS`；`check-ui.mjs` 与 `check-themes.mjs` 都从它读取，不再各抄一份词表。
- `check-ui.mjs` 新增**同名绑定守卫**：契约 `--role` 必须严格等于 `var(--admin-role)` / `var(--portal-role)`，出现同义词翻译即失败；对比度矩阵由 740 组扩至 788 组。
- `/model` 页面（决策链、槽位词表、区域清单、设计点索引、旧名→现状对照）同步到同一套词表。

## 4 · 验证

`npm run build`（`check:themes` + `check:ui` + `tsc --noEmit` + `vite build`）全部通过：8 组主题 × 明暗、788 组对比度、同名契约绑定、表面分叉与源码守卫均达标。

## 5 · 仍未解决（独立待办）

本次统一的是**结构与命名**；色值已按验证过的候选色板另行替换，剩下的是角色扩展问题：

- **Admin 的 Secondary / Tertiary / container 落地**：当前 Admin 只有 `primary` 与 `selected`（`selected` 已采用候选的 `secondary-container` 取值），没有独立的第三色相令牌与大面积浅底容器（见 [02](02-current-token-audit.md)），待真实消费者出现后再扩展。
- **Data Viz 家族**：`chart-1..5` 因无消费者移除，待数据可视化视图落地时重新定义。
