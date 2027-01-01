# 0004 浮层原语族与扁平化设置窗口

日期：2026-12-30

> **部分被 0006 取代**：项目表单的承载形态（Sheet → Dialog）已由 0006 重新拍板；浮层原语族、模态内核与设置窗口部分继续生效。

## 背景

管理端只有一种 `Dialog`，所有弹窗都被塞进同一个单列模板：图标块 + 分隔线 + 正文 + 底栏。随着工作台长出「设置」「新建 / 编辑项目」「重置示例数据」「设计点详情」「⌘K 跳转」等不同性质的浮层，问题集中暴露：

- **职责混在一起**：模态行为（portal、焦点圈定 / 归还、滚动锁、Esc、叠层）全部写在 `Dialog.tsx` 里；再加抽屉、命令面板、分区设置窗口时只能复制或把 Dialog 撑成一个 props 爆炸的万能组件。
- **设置窗口廉价**：主题、明暗、动效、数据重置、版本信息按顺序堆在一列里滚动，破坏性操作和普通偏好混在一起；头部是模板化的「图标块 + 标题 + 分隔线」，看起来像代码生成的默认弹窗，而不是经过设计的工作台窗口。
- **场景错配**：新建 / 编辑项目是较长的表单，弹居中框会遮住列表上下文；不可逆的「重置示例数据」直接执行，没有二次确认；全局跳转只能靠侧栏逐项点击。
- **一个隐蔽的内核缺陷**：`usePresence` 在打开时等 effect 才把 `mounted` 置为 true，面板比 `open` 晚一次渲染出现；依赖面板 ref 的模态 effect 在 `ref.current === null` 时提前返回且依赖未变不再执行，导致焦点圈定、Esc 与滚动锁全部静默失效。

约束不变：不引入第三方 UI 库，共享原语只消费契约角色，浮层外观由所在表面令牌决定；`check:ui` 的任意值白名单与 `PRIMITIVE_FILES` 防 fork 守卫继续生效。

## 决定

1. **抽出模态内核 `hooks/useModalOverlay.ts`**：接收 `open / panelRef / onDismiss / closeOnEscape / initialFocusSelector / returnFocusRef`，统一负责叠层栈、多层滚动锁（按滚动条缺口补 `padding-right`）、初始焦点（`autoFocus` → `[data-autofocus]` → 首个可聚焦元素 → 面板）、Tab / Shift+Tab 圈定、Esc 仅最顶层响应、关闭后焦点归还（嵌套场景下仅当原焦点仍落在某个打开中的对话框内才归还）。所有模态浮层只声明几何与内容，不再各写一份键盘逻辑。
2. **抽出浮层外观 `components/ui/overlayShared.ts`**：扁平头部（`px-5 pt-5 sm:px-6 sm:pt-6`，无图标块、无分隔线）、标题 / 说明 / 主体 / 底栏类名、ghost 关闭键与遮罩按下处理（仅按下目标为遮罩时关闭）。
3. **`Dialog` 扁平化并扩档**：删除 `icon` prop；标题与说明和关闭键同一行；尺寸 `sm` `max-w-md` / `md` `max-w-lg` / `lg` `max-w-2xl` / 新增 `xl` `max-w-3xl`；新增 `returnFocusRef`。
4. **补齐四类 UI 浮层原语**（均只消费契约角色，登记进 `PRIMITIVE_FILES`）：
   - `ConfirmDialog`：基于 `Dialog size="sm"`，`details` 渲染为 `bg-well` 圆点清单，初始焦点固定落在「取消」（`data-autofocus`），确认键按 `tone` 取 `danger` / `primary`；只给不可逆或影响面大的操作用，可撤销的删除仍走撤销条。
   - `Sheet`：桌面贴右全高滑入、`< 40rem` 改为自底部升起的全屏面板（`animations.css` 新增 `@utility sheet-panel`，用 `translateX / translateY` 双方向）；头部 / 主体 / 底栏沿用扁平语言；承载表单编辑与详情补充。
   - `SectionedDialog`：扁平顶栏 + 左侧分区导航（桌面 `sm:w-52` 竖排于 `bg-well`，窄屏横向滚动）+ 右侧独立滚动内容 + 底栏；选中项 `aria-current="page"` + `data-autofocus`，指示块只过渡 `transform`（`ResizeObserver` 测量、首帧贴合后下一帧启用过渡）；尺寸 `md` `max-w-3xl` / `lg` `max-w-4xl` / `xl` `max-w-5xl`，高度 `max-h-[min(88dvh,40rem)]`。
   - `CommandPalette`：顶部限宽面板（`@utility palette-panel`，自上方落入微缩）；组合框语义（焦点留在输入框、`aria-activedescendant`、列表 `role="listbox"`、选项 `role="option"` 且 `onMouseDown` 不抢焦点）；↑ ↓ 循环 / Home / End / Enter / Esc；选中后先关闭并归还焦点，再在 effect 里执行命令，保证后续打开抽屉时焦点归还链完整。
5. **Admin 侧落地**：
   - `SettingsDialog` 改用 `SectionedDialog size="lg"`，分「外观 / 动效 / 数据 / 关于」四区：外观区含主题卡（三层色板缩略 + `aria-pressed`）、明暗 `SegmentedControl` 与真实组件渲染的「实时预览」；数据区显示当前会话计数，把「重置示例数据」隔离在底部的危险区并经 `ConfirmDialog` 二次确认；底栏为说明 +「完成」。
   - 新建 / 编辑项目从 `ProjectFormDialog` 改为 `ProjectFormSheet`（`Sheet size="md"`），不打断列表上下文；`DesignPointDialog` 改用 `Dialog size="xl"`。
   - 设计点视图「重置全部审校标记」也改走 `ConfirmDialog`。
   - 新增 `WorkspaceCommandPalette`（导航 / 操作 / 外观三组命令，含主题与明暗的中文同义词），顶栏桌面端加搜索触发按钮（带 `⌘K` / `Ctrl K` 键帽），窄屏菜单加「搜索或跳转」入口，`AdminPage` 监听 `⌘K` / `Ctrl+K` 切换面板。
6. **修复 `usePresence` 打开时序**：`open` 为真时在渲染阶段同步派生 `mounted`，保证面板与 `open` 同一次提交出现，模态内核 effect 能拿到面板 ref；关闭仍由 effect 定时保活到退场结束。
7. **护栏与文档同步**：`check:ui` 的 `ARBITRARY_ALLOWLIST` 只登记浮层高度上限（`Dialog` / `CommandPalette` / `SectionedDialog`），`PRIMITIVE_FILES` 加入四个新原语；`design-system.md` §6 补浮层族规格与选型、§12 更新例外登记；新增本决策记录。

## 后果

正面：

- 模态行为只有一份实现：新浮层接 `useModalOverlay` + `overlayShared` 即可获得一致的焦点圈定 / 归还、滚动锁、Esc 叠层与退场保活；嵌套确认框（设置 → 重置）关闭后焦点回到下层触发按钮，再由下层归还到侧栏入口，实测通过。
- 场景各归其位：设置从单列堆叠变成双栏分区 + 实时预览 + 危险区隔离；长表单在抽屉里保留列表上下文；不可逆操作先确认且默认焦点在「取消」；全局动作可经 ⌘K 直达。
- 头部去掉图标块与分隔线后，浮层和所在表面同一平面，主次靠标题字体、间距与 1px 发丝线建立，不再像模板弹窗。
- `usePresence` 的时序修复同时消除了「面板晚一帧挂载」这一整类隐患（任何依赖面板 ref 的 effect 都不会再静默失效）。

负面：

- 浮层原语从 2 个增至 6 个（Dialog / ConfirmDialog / Sheet / SectionedDialog / CommandPalette / DropdownMenu），`check:ui` 白名单与文档要随新增原语维护；选型需要在 §6 的规则里判断。
- `SectionedDialog` 与 `CommandPalette` 引入了测量 / 滚动 / 组合框键盘状态，复杂度高于纯展示原语；分区选择在组件存活期间保留，跨页面不复位。
- `⌘K` / `Ctrl+K` 会 `preventDefault` 拦截浏览器默认快捷键，需要保证输入框内同样可用且不吞普通输入。
- 窄屏分区导航是横向滚动条，320px 下末尾分区需要滑动才能看到，没有额外滚动提示。

## 备选方案

- **继续给 `Dialog` 加 variant / props（icon、sections、search…）**：会得到 props 爆炸的万能组件，每个调用方都要理解全部开关，模态行为仍与外观耦合；拆成共享内核 + 多个薄原语更易读也更好测。
- **引入 Radix / Headless UI 等无障碍浮层库**：焦点管理、组合框等确实成熟，但骨架明确「不引入第三方 UI 组件库」，且现有令牌体系与扁平外观需要完全自控；自建 `useModalOverlay` 体量可控。
- **设置窗口保持单列长滚动，只换样式**：改动最小，但主题、动效、数据、关于仍挤在一条滚动线里，破坏性操作与日常偏好混排，扫视成本高；分区导航 + 独立滚动才是设置窗口应有的信息架构。
- **为命令面板引入第三方搜索库（如 cmdk）**：当前命令量级（十余条、按组包含匹配）用 `useMemo` 过滤足够，无需额外依赖。
- **`Sheet` 只做右侧滑入、窄屏也贴右**：在 390 / 320 下会挤压成窄条表单；窄屏改为自底部升起的全屏面板更符合触屏与阅读习惯，因此 `sheet-panel` 按断点切方向。
