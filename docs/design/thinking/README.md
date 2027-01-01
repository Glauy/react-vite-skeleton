# 设计师思维与审查提示词（thinking）

与 `prompts/` 的「规则答案」互补：这里沉淀的是**设计师怎么思考**和**拿到一个站点怎么审查**。规则管「这次做对」，思维提示词让 AI 在遇到没写过的新页面时也能按同样的路径推理和自查。

| 提示词 | 对应角度 | 用在什么时候 |
| --- | --- | --- |
| [designer-reasoning-prompt.md](designer-reasoning-prompt.md) | 设计师真实设计时的思考顺序（找主角 → 分配明度面积 → 分配色彩语义 → 分组节奏 → 反模板减法） | 从 0 写一个新页面 / 大改版式前，整段贴给 AI 要求先输出推演结论再写代码 |
| [site-critique-prompt.md](site-critique-prompt.md) | 专业设计师审查一个站点的六个切入视角（眯眼灰度、面积明度、色彩账本、字号阶梯、线条密度、模板指纹） | 页面已经做出来但看着「还行却廉价 / 累」时，连同截图一起发给 AI 做审查与优先级排序 |
| [professional-interface-design-prompt.md](professional-interface-design-prompt.md) | 资深设计师通用框架：八维评估框架（层级 / 版面 / 字体 / 色彩 / 组件 / 交互 / 一致性 / 认知与无障碍）+ Review / Design 双模式工作流与输出结构 | 设计或审查任何界面时整段贴给 AI；是上面两条的具体化总纲（外文全文沉淀，不受本目录 300–500 字约定） |

- 单文件即一条完整提示词，正文 300–500 字，`<主题>-prompt.md` 命名（`professional-interface-design-prompt.md` 为外部全文沉淀，属例外，见其表内标注）。
- 用法建议：先用 `designer-reasoning-prompt.md` 约束生成过程，做完再用 `site-critique-prompt.md` 做二次审查，形成「思考 → 产出 → 自审」闭环。
