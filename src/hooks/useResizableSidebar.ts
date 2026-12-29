import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { readStorage, writeStorage } from '@/lib/storage'
import {
  clampSidebarWidth,
  normalizeSidebarBounds,
  parseSidebarSnapshot,
  resolveSidebarDrag,
  serializeSidebarSnapshot,
  stepSidebarWidth,
  type SidebarResizeBounds,
  type SidebarSnapshot,
} from '@/utils/sidebar'

export interface UseResizableSidebarOptions extends Partial<SidebarResizeBounds> {
  /** 可选 localStorage 键；提供后自动持久化展开宽度与折叠态，多侧栏传不同键即可隔离 */
  storageKey?: string
  /** 侧栏位于容器哪一侧，决定拖拽与方向键的正负方向，默认 'left' */
  side?: 'left' | 'right'
  /** 初始是否折叠，默认 false */
  defaultCollapsed?: boolean
  /** 是否允许折叠，默认 true */
  collapsible?: boolean
  /** 是否允许拖拽缩放，默认 true */
  resizable?: boolean
  /** 分隔条无障碍标签 */
  handleLabel?: string
}

export interface SidebarHandleProps {
  role: 'separator'
  'aria-orientation': 'vertical'
  'aria-label': string
  'aria-valuemin': number
  'aria-valuemax': number
  'aria-valuenow': number
  tabIndex: number
  onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void
  onDoubleClick: () => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

export interface ResizableSidebarState {
  /** 展开态宽度（px）；折叠后仍保留最近一次有效展开宽度 */
  width: number
  /** 当前实际渲染宽度（px）：折叠时为 collapsedWidth，否则为 width */
  renderedWidth: number
  /** 是否处于折叠态 */
  collapsed: boolean
  /** 是否正在拖拽分隔条（拖拽中应暂停宽度过渡动画） */
  isResizing: boolean
  /** 展开态拖过最小宽度、即将触发自动折叠时的预览标记 */
  willCollapse: boolean
  /** 归一化后的约束边界 */
  bounds: SidebarResizeBounds
  /** 切换折叠 / 展开 */
  toggle: () => void
  /** 显式设置折叠态 */
  setCollapsed: (next: boolean) => void
  /** 显式设置展开宽度 */
  setWidth: (next: number) => void
  /** 恢复默认宽度并展开 */
  resetWidth: () => void
  /** 绑定到侧栏边缘分隔条的属性集合 */
  handleProps: SidebarHandleProps
}

/**
 * 通用可折叠、可拖拽缩放侧栏 Hook：
 * 结合 utils/sidebar 纯计算与 localStorage 持久化，可在任意侧栏布局中复用。
 */
export function useResizableSidebar(
  options: UseResizableSidebarOptions = {},
): ResizableSidebarState {
  const {
    storageKey,
    side = 'left',
    defaultCollapsed = false,
    collapsible = true,
    resizable = true,
    handleLabel = '调整侧栏宽度',
    defaultWidth,
    minWidth,
    maxWidth,
    collapsedWidth,
    collapseThreshold,
    expandThreshold,
    step,
  } = options

  const bounds = useMemo(
    () =>
      normalizeSidebarBounds({
        defaultWidth,
        minWidth,
        maxWidth,
        collapsedWidth,
        collapseThreshold,
        expandThreshold,
        step,
      }),
    [
      defaultWidth,
      minWidth,
      maxWidth,
      collapsedWidth,
      collapseThreshold,
      expandThreshold,
      step,
    ],
  )

  const [snapshot, setSnapshot] = useState<SidebarSnapshot>(() =>
    parseSidebarSnapshot(
      storageKey ? readStorage(storageKey) : null,
      bounds,
      defaultCollapsed,
      collapsible,
    ),
  )
  const [isResizing, setIsResizing] = useState(false)
  const [willCollapse, setWillCollapse] = useState(false)

  const snapshotRef = useRef(snapshot)
  snapshotRef.current = snapshot
  const dragCleanupRef = useRef<(() => void) | null>(null)

  const persist = useCallback(
    (next: SidebarSnapshot) => {
      if (storageKey) {
        writeStorage(storageKey, serializeSidebarSnapshot(next))
      }
    },
    [storageKey],
  )

  const commitSnapshot = useCallback(
    (next: SidebarSnapshot, shouldPersist = true) => {
      snapshotRef.current = next
      setSnapshot(next)
      if (shouldPersist) persist(next)
    },
    [persist],
  )

  useEffect(() => {
    return () => {
      dragCleanupRef.current?.()
    }
  }, [])

  const setCollapsed = useCallback(
    (next: boolean) => {
      if (!collapsible && next) return
      const updated: SidebarSnapshot = {
        width: snapshotRef.current.width,
        collapsed: next,
      }
      setWillCollapse(false)
      commitSnapshot(updated)
    },
    [collapsible, commitSnapshot],
  )

  const toggle = useCallback(() => {
    setCollapsed(!snapshotRef.current.collapsed)
  }, [setCollapsed])

  const setWidth = useCallback(
    (nextWidth: number) => {
      const updated: SidebarSnapshot = {
        width: clampSidebarWidth(nextWidth, bounds),
        collapsed: false,
      }
      setWillCollapse(false)
      commitSnapshot(updated)
    },
    [bounds, commitSnapshot],
  )

  const resetWidth = useCallback(() => {
    const updated: SidebarSnapshot = {
      width: bounds.defaultWidth,
      collapsed: false,
    }
    setWillCollapse(false)
    commitSnapshot(updated)
  }, [bounds.defaultWidth, commitSnapshot])

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!resizable || event.button !== 0) return
      event.preventDefault()
      event.stopPropagation()

      dragCleanupRef.current?.()

      const target = event.currentTarget
      const pointerId = event.pointerId
      try {
        target.setPointerCapture(pointerId)
      } catch {
        /* 合成事件或不支持 pointer capture 时依赖 window 监听继续工作 */
      }

      const startX = event.clientX
      const initial = snapshotRef.current
      const startRenderedWidth = initial.collapsed ? bounds.collapsedWidth : initial.width
      // 保留拖拽启动或跨越 minWidth 之前的展开宽度，触发阈值折叠后下次展开可恢复该宽度
      let preservedExpandedWidth = initial.width

      const previousUserSelect = document.body.style.userSelect
      const previousBodyCursor = document.body.style.cursor
      const previousRootCursor = document.documentElement.style.cursor
      document.body.style.userSelect = 'none'
      document.body.style.cursor = 'col-resize'
      document.documentElement.style.cursor = 'col-resize'
      setIsResizing(true)

      const handlePointerMove = (moveEvent: PointerEvent) => {
        const delta = side === 'left' ? moveEvent.clientX - startX : startX - moveEvent.clientX
        const rawWidth = startRenderedWidth + delta
        const resolved = resolveSidebarDrag(
          rawWidth,
          snapshotRef.current.collapsed,
          preservedExpandedWidth,
          bounds,
          collapsible,
        )
        if (!resolved.collapsed && !resolved.willCollapse) {
          preservedExpandedWidth = resolved.width
        }
        setWillCollapse(resolved.willCollapse)
        commitSnapshot({ width: resolved.width, collapsed: resolved.collapsed }, false)
      }

      const teardown = () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', finishDrag)
        window.removeEventListener('pointercancel', finishDrag)
        try {
          if (target.hasPointerCapture(pointerId)) {
            target.releasePointerCapture(pointerId)
          }
        } catch {
          /* 元素卸载或浏览器已释放捕获时忽略 */
        }
        document.body.style.userSelect = previousUserSelect
        document.body.style.cursor = previousBodyCursor
        document.documentElement.style.cursor = previousRootCursor
        dragCleanupRef.current = null
      }

      const finishDrag = () => {
        teardown()
        setIsResizing(false)
        setWillCollapse(false)
        persist(snapshotRef.current)
      }

      dragCleanupRef.current = teardown

      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', finishDrag)
      window.addEventListener('pointercancel', finishDrag)
    },
    [bounds, collapsible, commitSnapshot, persist, resizable, side],
  )

  const onDoubleClick = useCallback(() => {
    if (!resizable) return
    if (snapshotRef.current.collapsed) {
      setCollapsed(false)
      return
    }
    resetWidth()
  }, [resetWidth, resizable, setCollapsed])

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (!resizable && !collapsible) return

      const growKey = side === 'left' ? 'ArrowRight' : 'ArrowLeft'
      const shrinkKey = side === 'left' ? 'ArrowLeft' : 'ArrowRight'

      if (event.key === 'Enter' || event.key === ' ') {
        if (!collapsible) return
        event.preventDefault()
        toggle()
        return
      }

      if (!resizable) return

      if (event.key === growKey) {
        event.preventDefault()
        if (snapshotRef.current.collapsed) {
          setCollapsed(false)
        } else {
          setWidth(stepSidebarWidth(snapshotRef.current.width, bounds.step, bounds))
        }
        return
      }

      if (event.key === shrinkKey) {
        event.preventDefault()
        if (snapshotRef.current.collapsed) return
        const nextWidth = snapshotRef.current.width - bounds.step
        if (collapsible && nextWidth < bounds.minWidth) {
          setCollapsed(true)
        } else {
          setWidth(nextWidth)
        }
        return
      }

      if (event.key === 'Home') {
        event.preventDefault()
        if (collapsible) setCollapsed(true)
        else setWidth(bounds.minWidth)
        return
      }

      if (event.key === 'End') {
        event.preventDefault()
        setWidth(bounds.maxWidth)
      }
    },
    [bounds, collapsible, resizable, setCollapsed, setWidth, side, toggle],
  )

  const renderedWidth = snapshot.collapsed ? bounds.collapsedWidth : snapshot.width

  const handleProps: SidebarHandleProps = useMemo(
    () => ({
      role: 'separator',
      'aria-orientation': 'vertical',
      'aria-label': handleLabel,
      'aria-valuemin': bounds.minWidth,
      'aria-valuemax': bounds.maxWidth,
      'aria-valuenow': renderedWidth,
      tabIndex: 0,
      onPointerDown,
      onDoubleClick,
      onKeyDown,
    }),
    [bounds.maxWidth, bounds.minWidth, handleLabel, onDoubleClick, onKeyDown, onPointerDown, renderedWidth],
  )

  return {
    width: snapshot.width,
    renderedWidth,
    collapsed: snapshot.collapsed,
    isResizing,
    willCollapse,
    bounds,
    toggle,
    setCollapsed,
    setWidth,
    resetWidth,
    handleProps,
  }
}
