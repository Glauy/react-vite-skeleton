/**
 * 令牌词表唯一来源：check-ui.mjs 与 check-themes.mjs 都从这里读取，
 * 避免两个脚本各抄一份词表而悄悄漂移。
 *
 * 词表结构（与 docs/reference/design-system.md §3 一致）：
 *   - 契约角色：两个表面都必须定义、且同名绑定（--primary: var(--admin-primary) / var(--portal-primary)）
 *   - 表面扩展：某个表面独有的角色，只加不改名（Admin 的 sidebar；Portal 的 tertiary / container / inverse 系列）
 *   - 结构令牌：scrim / soft-mix / elevation-*（不进入 themes.md §4–§7 的色值表，单独在 §8 核对）
 */

export const THEME_IDS = ['sandstone', 'ivory', 'nordic-mist']

/** 契约颜色与结构角色（六家族），顺序即 CSS 声明顺序 */
export const CONTRACT_ROLES = [
  // Neutral · 位置
  'canvas', 'surface', 'raised', 'field', 'well', 'subtle', 'selected',
  // Neutral · 文字
  'ink', 'ink-muted', 'ink-subtle',
  // Neutral · 边线
  'line', 'line-strong',
  // Primary
  'primary', 'primary-hover', 'primary-text', 'on-primary',
  // Status
  'success', 'warning', 'danger', 'danger-hover', 'on-danger', 'info',
  // 工具
  'focus',
  // 结构
  'scrim', 'soft-mix', 'elevation-card', 'elevation-float', 'elevation-top',
]

/** 契约结构参数：标题字体与圆角档位 */
export const CONTRACT_STRUCTURE_ROLES = [
  'surface-display-font',
  'surface-radius-sm',
  'surface-radius-md',
  'surface-radius-lg',
  'surface-radius-xl',
]

/** 契约动效角色 */
export const CONTRACT_MOTION_ROLES = [
  'duration-fast', 'duration-base', 'duration-slow', 'duration-reveal',
  'stagger', 'motion-distance', 'ease-enter', 'ease-exit',
]

export const CONTRACT_TOKENS = [
  ...CONTRACT_ROLES,
  ...CONTRACT_STRUCTURE_ROLES,
  ...CONTRACT_MOTION_ROLES,
]

/** 表面扩展角色：只加不改名，不与另一表面构成同义词 */
export const SURFACE_EXTRAS = {
  admin: ['sidebar'],
  portal: [
    'primary-container', 'on-primary-container',
    'tertiary', 'tertiary-container', 'on-tertiary-container',
    'inverse-surface', 'inverse-line', 'on-inverse', 'on-inverse-soft',
  ],
}

/** 表面动效中间令牌（--admin-motion-* / --portal-motion-*） */
export const SURFACE_MOTION_ROLES = [
  'motion-fast', 'motion-base', 'motion-slow', 'motion-reveal', 'motion-stagger', 'motion-distance',
]

/** §8 结构令牌：不进入色值表，单独核对 */
export const STRUCT_TOKENS = ['scrim', 'soft-mix', 'elevation-card', 'elevation-float', 'elevation-top']

/** 表面令牌全集（带前缀），顺序：契约角色 → 表面扩展 */
export function surfaceTokens(surface) {
  return [...CONTRACT_ROLES, ...SURFACE_EXTRAS[surface]].map((role) => `${surface}-${role}`)
}

/** 表面色值令牌：去掉 scrim / soft-mix / elevation-* */
export function colorTokens(surface) {
  return surfaceTokens(surface).filter((token) => !STRUCT_TOKENS.includes(token.slice(surface.length + 1)))
}

/** 切换器预览色板：预览键 → 表面令牌 */
export const PREVIEW_KEYS = ['canvas', 'surface', 'well', 'primary', 'line']
export const PREVIEW_TOKENS = {
  portal: {
    canvas: 'portal-canvas',
    surface: 'portal-surface',
    well: 'portal-well',
    primary: 'portal-primary-text',
    line: 'portal-line',
  },
  admin: {
    canvas: 'admin-canvas',
    surface: 'admin-surface',
    well: 'admin-well',
    primary: 'admin-primary-text',
    line: 'admin-line',
  },
}
