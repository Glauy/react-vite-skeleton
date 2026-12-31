# 设计原则提示词（prompts）

可直接复制给 AI 的执行级设计原则：专治 AI 界面常见的模板感通病，把设计师已经验证过的「禁止项 + 正确骨架 + 数值尺度」一次性写进 prompt，减少多轮返工。

- 单文件即单条完整提示词，正文控制在 **300–500 字**（含专业术语行），文件按 `<主题>-prompt.md` 命名。
- 结构对齐四段式：`【规范标题】` → 场景与 AI 模板通病（严禁什么）→ 正确做法（结构、尺度、令牌角色）→ `专业术语：…`。
- 用法：写新页面前把相关条目原样贴进提示词，或与需求一起发；术语行帮模型对齐行业概念，不要删。
- 这些原则提炼自本项目真实迭代，落地到本项目代码时仍须遵守 [AGENTS.md](../../../AGENTS.md) 的令牌与表面边界。

| 提示词 | 治什么模板病 |
| --- | --- |
| [ground-recede-hierarchy-prompt.md](ground-recede-hierarchy-prompt.md) | 侧栏比主工作区更重、白卡像线框浮不起来、主次两栏被横贯发丝线焊平 |
| [open-kpi-strip-prompt.md](open-kpi-strip-prompt.md) | KPI 做成白底四格加竖线、底部通栏彩条重复编码、提示文字离错栏（违反接近律） |
| [status-legibility-prompt.md](status-legibility-prompt.md) | 列表全是软底胶囊（胶囊汤），或只给 6px 圆点上色导致状态文字全灰黑不可扫读 |
| [color-role-isolation-prompt.md](color-role-isolation-prompt.md) | 主色与状态色同色相家族打架、彩色无分工、相邻表面明度台阶挤在一起靠浅线硬撑 |
| [product-not-manual-prompt.md](product-not-manual-prompt.md) | 业务首屏默认展开脚手架代码说明，把产品界面做成模板使用说明书 |
