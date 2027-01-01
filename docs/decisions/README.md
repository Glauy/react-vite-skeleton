# Decisions 索引

只记录**有取舍的拍板结论**（技术、产品范围、业务规则均可），不记开发流水账。

- 文件名 `NNNN-kebab-case.md`，编号从 `0001` 递增、永不复用。
- 固定四段：**背景**（问题与约束）/ **决定**（选了什么与执行策略）/ **后果**（正面与负面）/ **备选方案**（为什么没选）。
- 模板见 [NNNN-template.md](NNNN-template.md)；被推翻的决策不删除，新建文件并把旧文件标注「已被 NNNN 取代」。

| 编号 | 日期 | 决定 | 状态 |
| --- | --- | --- | --- |
| [0001](0001-foundation-repair-and-dual-surface.md) | 2026-12-29 | 地基限定修复（对比度令牌 + `check:ui` 护栏）与 Portal / Admin 双页面范式 | 部分被 0002 取代（共用令牌部分） |
| [0002](0002-split-portal-admin-token-layers.md) | 2026-12-29 | Portal 与 Admin 拆分独立表面令牌层（地基 / 表面语义 / 契约三层 + 命名空间守卫 + 表面分叉校验） | 生效中 |
| [0003](0003-motion-and-choreography.md) | 2026-12-29 | 动效作为独立第三层（UX → UI → Motion）：按表面绑定的动效契约、View Transition / 保活退场 / FLIP / 滚动揭示、减弱动效维度与骨架区域扩充 | 生效中 |
| [0004](0004-overlay-primitives-and-flat-settings.md) | 2026-12-30 | 浮层原语族与扁平化设置窗口：`useModalOverlay` 模态内核、Dialog / ConfirmDialog / Sheet / SectionedDialog / CommandPalette 分工、`usePresence` 打开时序修复与 Admin 落地 | 生效中 |
| [0005](0005-admin-paper-themes-reset.md) | 2026-12-30 | Admin 配色重置：三种纸面温度 × 三种主色（`sandstone` / `ivory` / `nordic-mist`）、共用明度骨架、主色与三级文字下限，并在 `check:ui` 落成结构护栏 | 生效中 |
| [0006](0006-project-form-sheet-to-dialog.md) | 2027-01-01 | 项目表单从右侧抽屉改回居中 Dialog：带遮罩的模态 Sheet「保留上下文」收益为零且与属性面板心智冲突；`Sheet` 保留待非模态 / 长表单场景；浮层选型决策表补「模态 Sheet 退化」判定 | 生效中（0004 中项目表单部分被取代） |
