export type LaneId = 'lane-a' | 'lane-b' | 'lane-c'

export interface FlowNode {
  id: string
  index: string
  shortTitle: string
  gate: string
  pillar: string
  kind: 'active' | 'bypassed'
  bypassNote?: string
  question: string
  deliverable: string
  redline: string
  command?: string
  checks: readonly {
    id: string
    label: string
  }[]
}

export interface LaneDefinition {
  id: LaneId
  shortLabel: string
  title: string
  triggerScenario: string
  ruleSummary: string
  loopNote?: string
  nodes: readonly FlowNode[]
}

export interface AutomatedGateItem {
  id: string
  label: string
  command: string
  badge: string
}

export interface CritiqueVerbItem {
  verb: string
  label: string
}

export const LANE_DEFINITIONS: readonly LaneDefinition[] = [
  {
    id: 'lane-a',
    shortLabel: '新建改版',
    title: '泳道 A · 新建整页 / 新增独立视图',
    triggerScenario: '新页面、整页改版或后台新增独立视图',
    ruleSummary: '7 步闭环：定调 → 地基 → 焦点 → 方向 → 动效 → 配方 → 终审',
    nodes: [
      {
        id: 'a-s0',
        index: '01',
        shortTitle: '场景定调与边界表',
        gate: 'Stage 0',
        pillar: '支柱 ① 规则与地基',
        kind: 'active',
        question: '页面属于哪种 Surface？核心任务与真实素材槽位分别是什么？',
        deliverable: '6 行 Design Read + 多表面边界表',
        redline: '严禁未定调先写样式，或将工作台壳层与品牌门户混装。',
        checks: [
          { id: 'a-s0-1', label: '已明确 Surface（persuade / operate / read）与单一核心任务' },
          { id: 'a-s0-2', label: '已规划真实数据体量与素材槽位，禁止占位凑列数' },
        ],
      },
      {
        id: 'a-s05',
        index: '02',
        shortTitle: '地基审计与壳层统一',
        gate: 'Gate S',
        pillar: '支柱 ① 规则与地基',
        kind: 'active',
        question: '现有令牌、共享原语与同壳层结构语法该沿用（Inherit）、修补还是重建？',
        deliverable: 'Inherit / Repair / Rebuild 结论 + 同壳层结构对齐',
        redline: '不在脏底座上打补丁；新视图必须继承宿主壳层的列表与发丝语法。',
        command: 'npm run check:themes && npm run check:ui',
        checks: [
          { id: 'a-s05-1', label: 'foundation / admin / portal 三层职责与契约绑定清晰' },
          { id: 'a-s05-2', label: 'components/ui 只消费抽象契约，零表面前缀泄漏' },
        ],
      },
      {
        id: 'a-s1',
        index: '03',
        shortTitle: '主焦点、文案与 8 状态',
        gate: 'Gate A',
        pillar: '支柱 ① 规则与地基',
        kind: 'active',
        question: '唯一主焦点、动词主 CTA 以及空 / 载 / 错 / 极值全态准备就绪了吗？',
        deliverable: 'Focus Contract（1 主焦点 + 1 主 CTA）+ 8 状态清单',
        redline: '同屏禁止出现两个竞争实心主按钮，或缺少空态 / 错误恢复路径。',
        checks: [
          { id: 'a-s1-1', label: '3 秒内主次焦点明确，按钮统一采用「动词 + 对象」' },
          { id: 'a-s1-2', label: '空、载、错、禁用、长文案截断与 320px 窄屏均已覆盖' },
        ],
      },
      {
        id: 'a-s2',
        index: '04',
        shortTitle: '方向锁定与色彩克制',
        gate: 'Gate B1',
        pillar: '支柱 ② 方向与隔离',
        kind: 'active',
        question: '画布通透度、同温墨阶、Portal 品牌锁定与强调色碰撞检查都过了吗？',
        deliverable: '视觉方向定调 + 两遍式反 AI 模板核查结论',
        redline: 'Portal 严禁响应后台主题切换；暖红主色工作台禁止多重红色撞车。',
        checks: [
          { id: 'a-s2-1', label: '高明度微染画布 + 同温墨阶 + 单强调色克制出现' },
          { id: 'a-s2-2', label: 'Portal 锁定单一品牌色，Admin 独立切换三套工作台主题' },
        ],
      },
      {
        id: 'a-s25',
        index: '05',
        shortTitle: '动效连续性预算',
        gate: 'Gate M',
        pillar: '支柱 ③ 形态与手感',
        kind: 'active',
        question: '视图切换与浮层退场是否可打断，且减弱动效直接落回终态？',
        deliverable: 'View Transition / @starting-style / reduced-motion 映射表',
        redline: '工作台禁用常驻循环动画；退场时长必须短于入场。',
        checks: [
          { id: 'a-s25-1', label: '仅动画 transform / opacity / color / 行高，禁用全属性过渡' },
          { id: 'a-s25-2', label: '开启 data-motion="reduced" 后首帧完整可见且无跳动' },
        ],
      },
      {
        id: 'a-s3',
        index: '06',
        shortTitle: '222 卡召回与清洗',
        gate: 'Stage 3',
        pillar: '支柱 ③ 形态与手感',
        kind: 'active',
        question: '是否实拉 --slug 配方并完成表面清洗，而非照搬展示页网格底纹？',
        deliverable: 'Region Inventory + 四项召回清洗结论',
        redline: '严禁把 Operate 后台退化成多盒文档墙，或照搬营销页装饰格纹底纸。',
        command:
          'node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --surface operate --content spec --no-loop --no-collage',
        checks: [
          { id: 'a-s3-1', label: '已实拉 --slug 完整配方并兑现交互联动而非静态文字框' },
          { id: 'a-s3-2', label: '已完成 TOKEN_REMAP / LOOP_GUARD / SURFACE_GUARD / VOLUME 清洗' },
        ],
      },
      {
        id: 'a-s45',
        index: '07',
        shortTitle: '多断点实机与终审',
        gate: 'Gate B2',
        pillar: '支柱 ④ 独立终审',
        kind: 'active',
        question: '静态扫描、双镜头终审与 320–1440 多主题实机看图全部通过了吗？',
        deliverable: '0 Error 审计 + 多主题 / 多断点实机截图验收',
        redline: '未实际在浏览器渲染、交互并逐张看图前，严禁冒充 PASS。',
        command: 'node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src && npm run build',
        checks: [
          { id: 'a-s45-1', label: 'audit-ui.mjs src 与 npm run build 全部 0 Error 通过' },
          { id: 'a-s45-2', label: '320 / 390 / 768 / 1440 与三套工作台主题浅/暗已逐张看图验收' },
        ],
      },
    ],
  },
  {
    id: 'lane-b',
    shortLabel: '局部迭代',
    title: '泳道 B · 局部功能 / 单组件微调（Fast-Track）',
    triggerScenario: '已有视图下新增或精修单个控件（侧栏 / 弹窗 / 浮层 / 表单）',
    ruleSummary: '旁路整页原型与 222 卡检索，聚焦隔离、惯例与直接操纵手感',
    nodes: [
      {
        id: 'b-skip-0',
        index: '01',
        shortTitle: '整页定调与原型',
        gate: '已旁路',
        pillar: 'Fast-Track 旁路',
        kind: 'bypassed',
        bypassNote: '局部微调复用所在页面的既定 Surface 与壳层发丝语法，直接旁路整页重新定调。',
        question: '为什么在局部微调时旁路本步？',
        deliverable: '沿用所在视图既定 Surface、发丝台账与设计语言',
        redline: '若属于“在后台新增整张独立视图”，禁止走旁路，必须切回泳道 A。',
        checks: [],
      },
      {
        id: 'b-s1',
        index: '02',
        shortTitle: '受影响范围快审',
        gate: '3 分钟快审',
        pillar: '支柱 ① 规则与地基',
        kind: 'active',
        question: '是否复用现有 UI 原语，并严格守住 admin-* / portal-* 与宿主语法一致？',
        deliverable: '受影响文件范围与表面语义前缀确认',
        redline: '禁止复制平行组件，禁止跨层直引 stores，禁止在开放台账视图里突兀套外框盒子。',
        checks: [
          { id: 'b-s1-1', label: '优先复用 Button / Dialog / SegmentedControl / Accordion 共享原语' },
          { id: 'b-s1-2', label: '严格遵守 types → stores → hooks → components → pages 单向依赖' },
        ],
      },
      {
        id: 'b-s2',
        index: '03',
        shortTitle: '工作台惯例与锚点',
        gate: 'Jakob 法则',
        pillar: '支柱 ② 方向与隔离',
        kind: 'active',
        question: '设置归底弹窗、外观归右上浮层、折叠锚点与品牌锁定都对吗？',
        deliverable: '入口归属清晰，零污染品牌门户，零高饱和撞色',
        redline: '严禁把版本号挤在折叠按钮旁，严禁让工作台主色与危险色同屏连片撞红。',
        checks: [
          { id: 'b-s2-1', label: '门户页锁定唯一品牌色，未暴露工作台主题偏好控件' },
          { id: 'b-s2-2', label: '窄轨侧栏静止保留图标锚点，hover/focus 才显出展开按钮' },
        ],
      },
      {
        id: 'b-s3',
        index: '04',
        shortTitle: '直接操纵与 8 状态',
        gate: '手感基准',
        pillar: '支柱 ③ 形态与手感',
        kind: 'active',
        question: '拖拽热区、指针捕获、NaN 防御、阈值记忆与 ≥16px 输入框完备吗？',
        deliverable: '8 状态覆盖 + 键盘等价操作（role="separator" / 方向键）',
        redline: '严禁 undefined 覆盖默认值引发 NaN 拖不动；拖拽期禁用过渡动画。',
        checks: [
          { id: 'b-s3-1', label: '分隔线含 ≥12px 热区、setPointerCapture、touch-none 与数值守卫' },
          { id: 'b-s3-2', label: '表单字号 ≥16px，浮层退场保活且关闭后焦点准确归还' },
        ],
      },
      {
        id: 'b-skip-3',
        index: '05',
        shortTitle: '222 卡全库检索',
        gate: '已旁路',
        pillar: 'Fast-Track 旁路',
        kind: 'bypassed',
        bypassNote: '单控件微调无需运行 222 卡整页布局检索，省去无效流程阻力。',
        question: '什么时候需要临时打破旁路调卡片？',
        deliverable: '仅在明确重做某个大区块构图时临时召回 1–2 张参考卡',
        redline: '不能把新增整页视图伪装成微调来逃避架构与构图检索。',
        checks: [],
      },
      {
        id: 'b-s4',
        index: '06',
        shortTitle: '实机手感与终审',
        gate: '泳道 C 门禁',
        pillar: '支柱 ④ 独立终审',
        kind: 'active',
        question: '是否在真实浏览器亲手拖拽、悬浮、切主题看图并跑通 0 Error？',
        deliverable: '真实浏览器交互实测 + audit-ui + check:ui 全绿',
        redline: '严禁只看静态代码臆测手感可用或视觉高级。',
        command: 'node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src && npm run check:ui',
        checks: [
          { id: 'b-s4-1', label: '浏览器实测拖拽缩放、阈值折叠、主题切换与零横向溢出' },
          { id: 'b-s4-2', label: 'audit-ui.mjs src 与 npm run build 0 Error 通过' },
        ],
      },
    ],
  },
  {
    id: 'lane-c',
    shortLabel: '红队终审',
    title: '泳道 C · 独立双镜头终审（只读红队闭环）',
    triggerScenario: '专项评审现有界面廉价感与 UX 缺陷，或交付前强制终审',
    ruleSummary: '只读红队：扫雷 → UX 6 问 → 7 维看图 → 返修（≤3 轮）',
    nodes: [
      {
        id: 'c-s1',
        index: '01',
        shortTitle: '静态扫雷与护栏',
        gate: '机器扫描',
        pillar: '支柱 ④ 独立终审',
        kind: 'active',
        question: '裸 hex、跨表面串台、伪斜体、CAD 网格底纸与小字号输入框全清零了吗？',
        deliverable: '三项静态护栏全部 0 Error 输出',
        redline: '机器发现任何 ERROR 立即阻断，不可人工口头放过。',
        command: 'node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src && npm run build',
        checks: [
          { id: 'c-s1-1', label: 'audit-ui.mjs src 输出 0 ERROR 且清除不合理 WARN' },
          { id: 'c-s1-2', label: '8 组主题一致性与 788 组对比度矩阵全部通过' },
        ],
      },
      {
        id: 'c-s2',
        index: '02',
        shortTitle: 'Lens 0 · UX 常识 6 问',
        gate: '一票否决',
        pillar: '支柱 ④ 独立终审',
        kind: 'active',
        question: '陌生用户上手顺不顺？有无品牌污染、入口错位或误删无撤销？',
        deliverable: '6 项常识逐条核验（隔离 / 归属 / 锚点 / 手感 / 可逆 / 实测）',
        redline: '存在跨表面污染、控件失灵或不可逆误删直接判 FATAL / MAJOR。',
        checks: [
          { id: 'c-s2-1', label: '低频设置归底弹窗、外观归右上浮层、删除可撤销并回焦' },
          { id: 'c-s2-2', label: '同屏元说明 ≤1 处，只保留唯一实心主行动按钮' },
        ],
      },
      {
        id: 'c-s3',
        index: '03',
        shortTitle: 'Lens 1–7 · 视觉七维与看图',
        gate: '画家挑刺',
        pillar: '支柱 ④ 独立终审',
        kind: 'active',
        question: '有无边框套娃、装饰格纹底纸、多重红红撞车、断截小连线或首屏半截裁切？',
        deliverable: '7 维视觉检视 + 三套工作台主题浅/暗与 320–1440 截图核查',
        redline: '未切到三套主题的浅色 / 深色实看首屏与底边裁切前，严禁放行。',
        checks: [
          { id: 'c-s3-1', label: '与同壳层其它视图语法一致、无框套框、无同色系语义撞车' },
          { id: 'c-s3-2', label: '320 / 390 / 768 / 1440 首屏完整呼吸，无底边半截文字栏' },
        ],
      },
      {
        id: 'c-s4',
        index: '04',
        shortTitle: '手术处方与闭环裁决',
        gate: 'PASS / BLOCK',
        pillar: '支柱 ④ 独立终审',
        kind: 'active',
        question: '问题已归零，还是达到 3 轮上限需 BLOCK？是否诚实标注实测范围？',
        deliverable: '[定位 · 证据(实测/静态) · 定级 · 8 动词手术处方] 裁决书',
        redline: '连续 3 轮仍未收敛必须停手并 BLOCK 上报，严禁强行标 PASS。',
        checks: [
          { id: 'c-s4-1', label: '所有 FATAL / MAJOR 均已修复并经对应镜头复审归零' },
          { id: 'c-s4-2', label: '最终交付明确区分实机截图验证与静态代码推断范围' },
        ],
      },
    ],
  },
]

export const TRIAGE_MATRIX: readonly { lane: LaneId; scenario: string; action: string }[] = [
  { lane: 'lane-a', scenario: '整页新建 / 新增后台视图', action: '泳道 A' },
  { lane: 'lane-b', scenario: '单控件、弹窗或微交互迭代', action: '泳道 B' },
  { lane: 'lane-c', scenario: '找毛病 / 交付前红队走查', action: '泳道 C' },
]

export const CRITIQUE_VERBS: readonly CritiqueVerbItem[] = [
  { verb: '/distill', label: '去盒减噪' },
  { verb: '/quieter', label: '收色降温' },
  { verb: '/bolder', label: '破除平庸' },
  { verb: '/typeset', label: '排印微距' },
  { verb: '/harden', label: '极值兜底' },
  { verb: '/clarify', label: '动词文案' },
  { verb: '/choreograph', label: '连续动效' },
  { verb: '/polish', label: '光学精修' },
]

export const VERIFICATION_MATRIX: readonly { axis: string; targets: string }[] = [
  { axis: '断点视口', targets: '320 · 390 · 768 · 1440（零横向溢出）' },
  { axis: '双表面极性', targets: 'Portal 单一品牌 + Admin 3 主题（浅/暗）' },
  { axis: '无障碍兜底', targets: '≥16px 输入 · 键盘可达 · reduced-motion' },
]

export const AUTOMATED_GATE_ITEMS: readonly AutomatedGateItem[] = [
  {
    id: 'themes',
    label: '主题同步',
    command: 'npm run check:themes',
    badge: '8 组',
  },
  {
    id: 'ui',
    label: '护栏与对比度',
    command: 'npm run check:ui',
    badge: '788 组',
  },
  {
    id: 'audit',
    label: '静态扫雷',
    command: 'node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src',
    badge: '0 Error',
  },
  {
    id: 'build',
    label: '全量构建 + 索引',
    command: 'npm run build && node .agents/skills/ux-ui-craft/scripts/validate-skill.mjs',
    badge: '222 卡',
  },
]
