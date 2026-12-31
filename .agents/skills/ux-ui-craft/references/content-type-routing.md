# 内容类型 × Surface 路由速查表（含检索命令）

> 版本 **4.6.0** · 配套形态模型权威 [`design-model.md`](design-model.md) 与核心原则 [`principles/core-design-principles.md`](principles/core-design-principles.md)。  
> **用法（按需参考，非必跑）**：先按核心原则与数据拓扑推导区域骨架；仅当你想拓宽局部构图或需要元素状态参考时，复制右侧 `query-cards.mjs` 命令召回候选样例。卡片为参考底料，可按原则改造或否决，不必硬套。

## 1. 14 类内容类型路由与检索命令

> 提示：在 `Operate / Read / Utility` 表面，务必加上 `--no-loop --no-collage`。

| 内容类型 | `--content` | 常见失败信号（非标签罪名） | 合理形态起点（按 Surface） | 参考检索命令示例（按需执行） | 典型参考卡 / 深化镜头 |
| --- | --- | --- | --- | --- | --- |
| 规范 / 规则 / 参数 / 清单 | `spec` | 无分组左标题右长句、只有形容词无取值状态 | Persuade：叠层/步骤+联动或精良分组；Operate：分组 `dl`/编号筛选表+状态（平铺合法）；Read：编号列表+锚点 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s persuade -c spec --no-loop` | `teepin-portapu-stack-promises`、`heron-banchi-pattern-audit`、`longeva-clinical-step-compare`、`crevo-qiongtong-cobalt-wireframe-ledger` |
| 数据表 / 台账 / 明细 | `table` | 无对齐层级、无筛选反馈的裸 `<table>` | Operate：列对齐、tabular 数字、筛选、行内操作、全状态；Persuade：摘要+对照 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c table --no-loop --no-collage` | `goodgarms-borderless-value-matrix`、`heron-gongdu-budget-ledger`；准则 15 / 19 / 22 |
| 表单 / 设置 / 配置 | `form` | 无分组字段堆叠、无反馈 | 分组+label 上置+即时预览或保存/撤销状态；危险操作单独分区 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c form --no-loop --no-collage` | `surface-component-playbook.md`；准则 17 / 19 |
| 状态（空/错/载/成/无权/离线） | `status` | 空白、转圈、「出错了」 | 原因+下一步+主行动；布局匹配骨架；无权限给申请路径 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c status --no-loop --no-collage` | 准则 19；`surface-component-playbook.md` |
| 文档 / 帮助 / FAQ / 更新日志 | `docs` | 大段文字+随意折叠 | Read：目录/锚点+短段落+编号（`plain-by-intent`）；FAQ 保留状态 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s read -c docs --no-loop --no-collage` | `northeasttomato-cannery-faq-modal`；准则 07 / 11 / 20 |
| 搜索 / 筛选 / 目录 | `filter` | 一排下拉+无反馈列表 | 筛选 chips/分段+结果数+清除+空态+状态同步 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c filter --no-loop --no-collage` | `northeasttomato-sku-catalog-grid`、`ui8-dark-asset-filter-grid`、`goodgarms-typographic-cloud` |
| 账户 / 权限 / 计费 / 安全 | `account` | 零散字段、隐藏取消 | 分组分区+当前状态+变更后果+可逆；计费明细透明 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c account --no-loop --no-collage` | `freshfold-pricing-ledger`；准则 21 / 24 / 26 |
| 活动 / 通知 / 评论 / 协作 | `activity` | 无时间线纯列表 | 时间分组+对象+操作者+可撤销；未读/已读区分 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c activity --no-loop --no-collage` | `crevo-jizhen-chat-bubbles-quotes`；准则 17 / 19 |
| 分析 / 仪表盘 / 图表 / 指标 | `analytics` | 大数字卡阵+装饰图表 | 指标（值+变化+口径）+轴/单位/图例+时间范围+表格替代 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s operate -c analytics --no-loop --no-collage` | `longeva-biomarker-sample-card`；准则 12 / 15 / 24 |
| 引导 / 步骤 / 进度 / 向导 | `steps` | 静态 01/02/03 卡片 | 步骤条+当前/已完成/未开始+可返回+保存草稿 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s persuade -c steps --no-loop` | `brightpath-shiyue-staggered-steps-guarantees`、`markfolio-yanzhi-process-deck` |
| 定价 / 套餐 / 对比 / 价值证明 | `pricing` | 三张等大卖点卡、假评价 | 对照矩阵或账本+推荐档+透明明细+真实证据 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s persuade -c pricing --no-loop --no-collage` | `freshfold-pricing-ledger`、`goodgarms-borderless-value-matrix` |
| 媒体 / 画廊 / 素材 / 案例 | `gallery` | 等大圆角卡片网格 | 主推+次要、统一比例、聚焦查看器；Operate 用缩略尺/列表 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s experience -c gallery --no-loop` | `filip-yinjian-proof-sheet-matrix`、`filip-qixu-sheet-strip-morph`、`filip-yinjian-filmstrip-inspector` |
| 时间线 / 版本 / 里程碑 | `timeline` | 竖线+圆点列表 | 时间轴/分组+当前节点+按类型筛选；Read 用版本锚点 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s persuade -c timeline --no-loop` | `oven-zhuoyi-split-timeline`；准则 20 |
| 首屏 / 宣言 / 收尾 / 页脚 | `hero` / `footer` | 居中大标题+双按钮+链接列 | 单一强焦点+签名装置；收尾单一行动 | `node .agents/skills/ux-ui-craft/scripts/query-cards.mjs -s persuade -c hero --no-collage` | `provence-serif-editorial-hero`、`daylight-interrupted-manifesto`；`design-points/01-hero-stage.md`、`06-narrative-footer.md` |

## 2. 按“病灶状态”快速反查

| 病灶表现 | 立刻执行的命令 |
| --- | --- |
| “这个区域就是个普通左右分栏/文字列表” | `query-cards.mjs --surface persuade --content spec --structure stack --no-loop` |
| “需要一个可交互的诊断/对比/配置证明区” | `query-cards.mjs --interaction adopt --no-loop` 或 `--interaction drag --no-loop` |
| “不要贴纸/倾斜/回形针，要现代建筑/编辑感” | `query-cards.mjs --surface persuade --content hero --style architectural --no-loop`（或 `--style editorial`） |
| “后台工作台需要高密度但清爽克制的模块” | `query-cards.mjs --surface operate --style system-clean --no-loop --no-collage` |
| “内容只有 2 项或 3 项，不敢上 4 列大网格” | 查看输出 `volume: any` 或 `2-set` / `3+` 的命中，绝不凑假数据 |

## 3. 没有精确命中或样例不合适时

这是正常情况：走 [`design-model.md`](design-model.md) §8 与 [`principles/core-design-principles.md`](principles/core-design-principles.md) §11 的**原则 + 数据拓扑推导协议**直接生成形态。若召回了卡但局部违背当前原则契约（如发丝竖线、灰底侧栏、状态颜色断裂），执行 `[PRINCIPLE_OVERRIDE]` 只借结构槽位、其余按原则改写。
