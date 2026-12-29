/**
 * 侧栏缩放与折叠阈值纯计算工具（不依赖 React 与 DOM）。
 * 供 hooks/useResizableSidebar 与多侧栏场景复用。
 */

export interface SidebarResizeBounds {
  /** 展开态默认宽度（px） */
  defaultWidth: number
  /** 展开态最小宽度（px） */
  minWidth: number
  /** 展开态最大宽度（px） */
  maxWidth: number
  /** 折叠态收起宽度（px） */
  collapsedWidth: number
  /** 向内拖拽低于该阈值时触发折叠（px） */
  collapseThreshold: number
  /** 从折叠态向外拖拽超过该阈值时恢复展开（px） */
  expandThreshold: number
  /** 键盘微调步进（px） */
  step: number
}

export interface SidebarSnapshot {
  width: number
  collapsed: boolean
}

export interface SidebarDragResolution {
  /** 应当记录的展开宽度（px，始终位于 [minWidth, maxWidth]） */
  width: number
  /** 拖拽后是否处于折叠态 */
  collapsed: boolean
  /** 展开态向内拖过 minWidth、尚未达到 collapseThreshold 时的临界提示 */
  willCollapse: boolean
}

export const DEFAULT_SIDEBAR_BOUNDS: SidebarResizeBounds = {
  defaultWidth: 240,
  minWidth: 192,
  maxWidth: 360,
  collapsedWidth: 64,
  collapseThreshold: 128,
  expandThreshold: 156,
  step: 16,
}

function pickFinite(value: number | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

export function normalizeSidebarBounds(
  overrides?: Partial<SidebarResizeBounds>,
): SidebarResizeBounds {
  const minWidth = Math.max(96, Math.round(pickFinite(overrides?.minWidth, DEFAULT_SIDEBAR_BOUNDS.minWidth)))
  const maxWidth = Math.max(
    minWidth,
    Math.round(pickFinite(overrides?.maxWidth, DEFAULT_SIDEBAR_BOUNDS.maxWidth)),
  )
  const defaultWidth = clampNumber(
    Math.round(pickFinite(overrides?.defaultWidth, DEFAULT_SIDEBAR_BOUNDS.defaultWidth)),
    minWidth,
    maxWidth,
  )
  const collapsedWidth = clampNumber(
    Math.round(pickFinite(overrides?.collapsedWidth, DEFAULT_SIDEBAR_BOUNDS.collapsedWidth)),
    40,
    minWidth - 8,
  )
  const collapseThreshold = clampNumber(
    Math.round(
      pickFinite(overrides?.collapseThreshold, DEFAULT_SIDEBAR_BOUNDS.collapseThreshold),
    ),
    collapsedWidth,
    minWidth,
  )
  const expandThreshold = clampNumber(
    Math.round(pickFinite(overrides?.expandThreshold, DEFAULT_SIDEBAR_BOUNDS.expandThreshold)),
    collapseThreshold,
    minWidth,
  )
  const step = Math.max(4, Math.round(pickFinite(overrides?.step, DEFAULT_SIDEBAR_BOUNDS.step)))

  return {
    defaultWidth,
    minWidth,
    maxWidth,
    collapsedWidth,
    collapseThreshold,
    expandThreshold,
    step,
  }
}

export function clampSidebarWidth(width: number, bounds: SidebarResizeBounds): number {
  if (!Number.isFinite(width)) return bounds.defaultWidth
  return clampNumber(Math.round(width), bounds.minWidth, bounds.maxWidth)
}

/**
 * 根据指针当前推算宽度，解算侧栏的宽度、折叠状态与临界提示。
 * - 展开态向内拖到 [collapseThreshold, minWidth) 区间时维持 minWidth 并标记 willCollapse；
 * - 继续向内穿过 collapseThreshold（且允许折叠）时切换为折叠态，并保留进入临界区前的展开宽度；
 * - 折叠态向外拖过 expandThreshold 时恢复展开，并夹紧到 [minWidth, maxWidth]。
 */
export function resolveSidebarDrag(
  rawWidth: number,
  currentlyCollapsed: boolean,
  preservedExpandedWidth: number,
  bounds: SidebarResizeBounds,
  collapsible: boolean,
): SidebarDragResolution {
  const safePreserved = clampSidebarWidth(preservedExpandedWidth, bounds)

  if (!collapsible) {
    return {
      width: clampSidebarWidth(rawWidth, bounds),
      collapsed: false,
      willCollapse: false,
    }
  }

  if (currentlyCollapsed) {
    if (rawWidth >= bounds.expandThreshold) {
      return {
        width: clampSidebarWidth(rawWidth, bounds),
        collapsed: false,
        willCollapse: false,
      }
    }
    return {
      width: safePreserved,
      collapsed: true,
      willCollapse: false,
    }
  }

  if (rawWidth <= bounds.collapseThreshold) {
    return {
      width: safePreserved,
      collapsed: true,
      willCollapse: false,
    }
  }

  if (rawWidth < bounds.minWidth) {
    return {
      width: bounds.minWidth,
      collapsed: false,
      willCollapse: true,
    }
  }

  return {
    width: clampSidebarWidth(rawWidth, bounds),
    collapsed: false,
    willCollapse: false,
  }
}

export function stepSidebarWidth(
  width: number,
  delta: number,
  bounds: SidebarResizeBounds,
): number {
  return clampSidebarWidth(width + delta, bounds)
}

export function parseSidebarSnapshot(
  raw: string | null,
  bounds: SidebarResizeBounds,
  fallbackCollapsed = false,
  collapsible = true,
): SidebarSnapshot {
  const fallback: SidebarSnapshot = {
    width: bounds.defaultWidth,
    collapsed: collapsible ? fallbackCollapsed : false,
  }
  if (!raw) return fallback

  try {
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return fallback
    const record = parsed as Record<string, unknown>
    const width =
      typeof record.width === 'number'
        ? clampSidebarWidth(record.width, bounds)
        : bounds.defaultWidth
    const collapsed =
      collapsible && typeof record.collapsed === 'boolean' ? record.collapsed : fallback.collapsed
    return { width, collapsed }
  } catch {
    return fallback
  }
}

export function serializeSidebarSnapshot(snapshot: SidebarSnapshot): string {
  return JSON.stringify({
    width: Math.round(snapshot.width),
    collapsed: snapshot.collapsed,
  })
}

function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}
