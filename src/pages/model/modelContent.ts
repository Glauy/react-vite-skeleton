import { THEMES } from '@/constants/theme'

/* 设计模型页的全部文案与数据：页面与子组件只负责呈现，不在这里之外散落常量 */

export type ChainScope = 'global' | 'page'

export interface ChainLayer {
  id: string
  index: string
  name: string
  scope: ChainScope
  /** 这一层只回答的一个设计师问题 */
  question: string
  decidedBy: string
  decides: string
  example: string
  /** 下层能否改写这一层的决定 */
  override: string
}

export const SCOPE_LABEL: Record<ChainScope, string> = {
  global: '全局绑定',
  page: '页面内决策',
}

export const CHAIN_LAYERS: readonly ChainLayer[] = [
  {
    id: 'voice',
    index: '01',
    name: '气质',
    scope: 'global',
    question: '这个表面什么性格？',
    decidedBy: '项目按区域定',
    decides: '字体、圆角、阴影、动效节奏、软底比例',
    example: 'portal（门户）/ admin（工作台）',
    override: '只能换表面，不能局部改值',
  },
  {
    id: 'hue',
    index: '02',
    name: '色相',
    scope: 'global',
    question: '什么色相与色温？',
    decidedBy: '用户或产品定',
    decides: '中性色温、主色色相、状态色相',
    example: '三套主题（见下一节）；Portal 固定品牌',
    override: '切换主题，不改表面与明暗',
  },
  {
    id: 'mode',
    index: '03',
    name: '明暗',
    scope: 'global',
    question: '亮还是暗？',
    decidedBy: '用户或系统定',
    decides: '只决定亮度方向',
    example: 'light / dark / system',
    override: '独立存储，不随主题切换',
  },
  {
    id: 'area',
    index: '04',
    name: '区域',
    scope: 'global',
    question: '这是哪个区域？',
    decidedBy: '应用层区域表',
    decides: '选哪个表面（data-surface）、用什么外壳、页面元信息',
    example: 'site（/）→ portal；console（/admin）→ admin',
    override: '页面不能自己换表面',
  },
  {
    id: 'place',
    index: '05',
    name: '位置',
    scope: 'page',
    question: '这块是面板、凹槽还是浮层？',
    decidedBy: '页面或组件作者',
    decides: '选一个位置角色',
    example: 'canvas / surface / raised / field / well / subtle / selected',
    override: '只选角色，不改值',
  },
  {
    id: 'element',
    index: '06',
    name: '元素',
    scope: 'page',
    question: '它是正文、主操作还是边框？',
    decidedBy: '组件作者',
    decides: '选文字、主色、状态或边界角色',
    example: 'ink / primary / line / focus',
    override: '只选角色，不改值',
  },
  {
    id: 'state',
    index: '07',
    name: '状态',
    scope: 'page',
    question: '悬停、选中、聚焦、危险？',
    decidedBy: '组件作者',
    decides: '切显式状态令牌（不靠透明度凑）',
    example: 'subtle / selected / primary-hover / danger-hover',
    override: '相对宿主，不占位置',
  },
  {
    id: 'content',
    index: '08',
    name: '内容',
    scope: 'page',
    question: '遮罩与内容强调用什么色？',
    decidedBy: '内容本身',
    decides: '遮罩与内容强调色',
    example: 'scrim / primary / 状态色',
    override: '不锁死在一个表面里',
  },
]

export interface AxisSpec {
  id: string
  name: string
  attribute: string
  values: readonly { id: string; label: string }[]
  decidedBy: string
  controls: string
  note: string
}

export const AXES: readonly AxisSpec[] = [
  {
    id: 'surface',
    name: '表面',
    attribute: 'data-surface',
    values: [
      { id: 'admin', label: 'admin 工作台' },
      { id: 'portal', label: 'portal 门户' },
    ],
    decidedBy: '项目按区域定',
    controls: '字体、圆角、阴影、动效节奏、软底比例',
    note: '一个项目可以只用一种表面；同一表面下所有页面共享同一套结构决策。',
  },
  {
    id: 'theme',
    name: '配色',
    attribute: 'data-theme',
    values: THEMES.map((theme) => ({ id: theme.id, label: `${theme.label} · ${theme.hint}` })),
    decidedBy: '用户或产品定',
    controls: '中性色温、主色色相、状态色相',
    note: '同一主题在两个表面各有一套完整取值，不是同一张色卡；Portal 固定品牌，不响应主题切换。',
  },
  {
    id: 'mode',
    name: '明暗',
    attribute: '.dark',
    values: [
      { id: 'light', label: 'light 浅色' },
      { id: 'dark', label: 'dark 深色' },
      { id: 'system', label: 'system 跟随系统' },
    ],
    decidedBy: '用户或系统定',
    controls: '只决定亮度方向',
    note: '与主题分开存储；切换主题不改变明暗，切换明暗不改变主题。',
  },
  {
    id: 'motion',
    name: '动效偏好',
    attribute: 'data-motion',
    values: [
      { id: 'system', label: 'system 跟随系统' },
      { id: 'reduced', label: 'reduced 减弱' },
    ],
    decidedBy: '用户或系统定',
    controls: '去位移、滚动揭示与长过渡',
    note: '横切全部八层：减弱时内容落到终态，不改变任何角色与值。',
  },
]

export type SurfaceScope = 'admin' | 'portal'

export interface RoleSlot {
  name: string
  note: string
  surface?: SurfaceScope
}

export interface RoleGroup {
  id: string
  layer: string
  name: string
  slots: readonly RoleSlot[]
}

/**
 * 词表 = 共享角色（六家族，两个表面同名绑定）+ 表面扩展（只加不改名）。
 * 与 scripts/token-registry.mjs 和 src/styles/*.css 保持一致。
 */
export const ROLE_GROUPS: readonly RoleGroup[] = [
  {
    id: 'place',
    layer: '第 5 层 · 位置',
    name: '位置（Neutral）',
    slots: [
      { name: 'canvas', note: '页面底' },
      { name: 'surface', note: '卡片 / 面板' },
      { name: 'raised', note: '浮层' },
      { name: 'field', note: '输入底' },
      { name: 'well', note: '凹槽 / 底轨' },
      { name: 'subtle', note: '轻悬停底' },
      { name: 'selected', note: '选中 / 当前底' },
    ],
  },
  {
    id: 'ink',
    layer: '第 6 层 · 元素',
    name: '文字（Neutral）',
    slots: [
      { name: 'ink', note: '正文' },
      { name: 'ink-muted', note: '次要文字' },
      { name: 'ink-subtle', note: '第三级文字' },
    ],
  },
  {
    id: 'line',
    layer: '第 6 层 · 元素',
    name: '边线与焦点',
    slots: [
      { name: 'line', note: '发丝线' },
      { name: 'line-strong', note: '控件 / 强描边' },
      { name: 'focus', note: '焦点环' },
    ],
  },
  {
    id: 'primary',
    layer: '第 6 层 · 元素',
    name: '主色（Primary）',
    slots: [
      { name: 'primary', note: '主操作实底' },
      { name: 'primary-hover', note: '主操作悬停' },
      { name: 'primary-text', note: '主色文字与链接' },
      { name: 'on-primary', note: '主操作上的文字' },
    ],
  },
  {
    id: 'status',
    layer: '第 6 层 · 元素',
    name: '状态（Status）',
    slots: [
      { name: 'success', note: '成功' },
      { name: 'warning', note: '警告' },
      { name: 'danger', note: '危险 / 错误' },
      { name: 'danger-hover', note: '危险悬停' },
      { name: 'on-danger', note: '危险实底上的文字' },
      { name: 'info', note: '信息' },
    ],
  },
  {
    id: 'tool',
    layer: '第 6 层 · 元素',
    name: '工具（Tools）',
    slots: [
      { name: 'focus', note: '焦点环' },
      { name: 'scrim', note: '遮罩' },
    ],
  },
  {
    id: 'derived',
    layer: '第 7 层 · 状态',
    name: '软底（派生）',
    slots: [
      { name: 'primary-soft', note: '主色软底' },
      { name: 'success-soft', note: '成功软底' },
      { name: 'warning-soft', note: '警告软底' },
      { name: 'danger-soft', note: '危险软底' },
      { name: 'info-soft', note: '信息软底' },
    ],
  },
  {
    id: 'structure',
    layer: '第 1 层 · 气质',
    name: '结构参数',
    slots: [
      { name: 'display-font', note: '标题字体' },
      { name: 'radius-sm', note: '圆角 1 档' },
      { name: 'radius-md', note: '圆角 2 档' },
      { name: 'radius-lg', note: '圆角 3 档' },
      { name: 'radius-xl', note: '圆角 4 档' },
      { name: 'elevation-card', note: '卡片阴影' },
      { name: 'elevation-float', note: '浮层阴影' },
      { name: 'elevation-top', note: '暗色顶边' },
      { name: 'duration-fast', note: '反馈时长' },
      { name: 'duration-base', note: '连续时长' },
      { name: 'duration-slow', note: '切换时长' },
      { name: 'duration-reveal', note: '揭示时长' },
      { name: 'stagger', note: '分段延迟' },
      { name: 'distance', note: '位移距离' },
      { name: 'ease-enter', note: '入场曲线' },
      { name: 'ease-exit', note: '退场曲线' },
    ],
  },
  {
    id: 'surface',
    layer: '表面扩展 · 只加不改名',
    name: '表面扩展角色',
    slots: [
      { name: 'sidebar', note: '侧栏底', surface: 'admin' },
      { name: 'primary-container', note: '品牌浅底容器', surface: 'portal' },
      { name: 'on-primary-container', note: '品牌容器上的文字', surface: 'portal' },
      { name: 'tertiary', note: '三级强调 / 眉题', surface: 'portal' },
      { name: 'tertiary-container', note: '三级强调浅底', surface: 'portal' },
      { name: 'on-tertiary-container', note: '三级强调容器上的文字', surface: 'portal' },
      { name: 'inverse-surface', note: '反白带底', surface: 'portal' },
      { name: 'inverse-line', note: '反白带上的线', surface: 'portal' },
      { name: 'on-inverse', note: '反白带上的文字', surface: 'portal' },
      { name: 'on-inverse-soft', note: '反白带上的次要文字', surface: 'portal' },
    ],
  },
]

/** 实现参数：留在表面内部，不对设计师暴露成设计点 */
export const EXCLUDED_SLOTS: readonly { name: string; note: string }[] = [
  { name: 'soft-mix', note: '软底混合比例' },
]

const surfaceGroup = ROLE_GROUPS.find((group) => group.id === 'surface')

export const CANONICAL_COUNT = ROLE_GROUPS.filter((group) => group.id !== 'surface').reduce(
  (total, group) => total + group.slots.length,
  0,
)

export const DIALECT_COUNT = surfaceGroup?.slots.length ?? 0

/** Portal 固定品牌（浅/暗 2 组） + Admin 主题数 × 2 明暗 */
export const VALUE_GROUP_COUNT = 2 + THEMES.length * 2

export interface AreaSpec {
  id: string
  prefix: string
  surface: SurfaceScope
  surfaceLabel: string
  layout: string
  robots: string
  example: string
}

export const AREAS: readonly AreaSpec[] = [
  {
    id: 'site',
    prefix: '/',
    surface: 'portal',
    surfaceLabel: '门户',
    layout: '编辑式壳层：页头 / 分区导航 / 收尾带 / 页脚',
    robots: 'index, follow',
    example: '当前示例：Portal 门户页',
  },
  {
    id: 'console',
    prefix: '/admin',
    surface: 'admin',
    surfaceLabel: '工作台',
    layout: 'AppShell：侧栏 / 吸顶顶栏 / 主区',
    robots: 'noindex, nofollow',
    example: '当前示例：Admin 管理端',
  },
]

export interface MigrationRow {
  from: string
  issue: string
  to: string
}

/** 已执行的统一：每行对应一次改名或一次收编（2026-12-30 落地） */
export const MIGRATION: readonly MigrationRow[] = [
  {
    from: 'paper / card / inset / wash',
    issue: '门户自造一套中性词表，与 Admin 的 canvas / surface / well / selected 同义不同名',
    to: '统一为 canvas / surface / well / selected，只换取值',
  },
  {
    from: 'brand / brand-ink / highlight',
    issue: '主色与三级强调在两个表面叫不同名字，共享原语需要一层翻译',
    to: 'primary / primary-text / tertiary；契约同名绑定 var(--admin-*) / var(--portal-*)',
  },
  {
    from: 'ink-soft / rule / rule-strong / inverse-rule',
    issue: '文字与边线各有别名',
    to: 'ink-muted / line / line-strong / inverse-line',
  },
  {
    from: 'accent / accent-hover / accent-text / on-accent',
    issue: '主色叫 accent，与组件库语义撞名',
    to: 'primary / primary-hover / primary-text / on-primary',
  },
  {
    from: 'Portal 契约翻译块（raised→card、well→inset…）',
    issue: '同义词翻译 + 退化映射，改一处要同步两套名字',
    to: '同名绑定；门户没有的档位声明为取值相等（raised = surface、subtle = well）',
  },
  {
    from: 'chart-1…5',
    issue: 'Admin 独有且无消费者，Portal 没有对应角色',
    to: '移出词表；出现真实图表消费者时按同一词表补入',
  },
  {
    from: '模型页的 panel / inset / state-hover',
    issue: '文档里还有第三套词表，与实现不一致',
    to: '与本页词表一致：surface / well / selected / subtle',
  },
  {
    from: 'check-ui 与 check-themes 各抄一份词表',
    issue: '两份令牌清单会悄悄漂移',
    to: '唯一来源 scripts/token-registry.mjs',
  },
]
