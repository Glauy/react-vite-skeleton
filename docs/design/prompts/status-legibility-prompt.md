【状态可读性：圆点双编码与去胶囊平衡】
列表常规状态严禁两个极端：一是整列铺彩色软底胶囊（胶囊汤，满眼碎色块），二是只画 6px 彩色圆点配统一墨色文字（颜色全压在微小圆点上，相近色的小点根本分不清，扫读时状态不可辨）。
常规列表统一用 plain 双编码：6px 语义色圆点 + 同语义色 12px medium 文字，不加胶囊底色。文字与圆点共用一套语义映射：主推进 = accent-text、成功 = success、预警 = warning、危险 = danger、归档或次要 = ink-muted，禁止文字一律写 text-ink 只靠圆点猜含义。带软底的胶囊徽标只留给例外、警示或需强调的标签，且文字与宿主表面叠加后的对比度必须 ≥ 4.5:1。若行内已放软底徽标，行悬停与选中底色只能用允许叠软底的浅表面（如 subtle），不能叠 selected，否则徽标对比度会跌破可读线。
专业术语：Redundant Coding、Pre-attentive Processing、Badge Soup、Semantic Token、Contrast Floor。
