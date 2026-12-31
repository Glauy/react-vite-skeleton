import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModalOverlay } from '@/hooks/useModalOverlay'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'
import { Button } from './Button'
import {
  handleBackdropMouseDown,
  overlayCloseButtonClass,
  overlayCloseKeyClass,
  overlayDescriptionClass,
  overlayTitleClass,
} from './overlayShared'

export interface SectionedDialogSection {
  id: string
  /** 左侧分区导航上的短标签 */
  label: string
  /** 导航项左侧 16px 图标（由调用方设置尺寸，如 <Icon className="size-4" />） */
  icon?: ReactNode
  /** 右侧内容区标题，默认用 label */
  title?: ReactNode
  /** 右侧内容区的一句话说明 */
  description?: ReactNode
  content: ReactNode
}

export type SectionedDialogSize = 'md' | 'lg' | 'xl'

export interface SectionedDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  /** 标题旁的一句话说明（窄屏隐藏） */
  description?: ReactNode
  sections: readonly SectionedDialogSection[]
  activeSection?: string
  defaultSection?: string
  onSectionChange?: (id: string) => void
  footer?: ReactNode
  /** md 768 / lg 896 / xl 1024（px 宽度上限） */
  size?: SectionedDialogSize
  returnFocusRef?: RefObject<HTMLElement | null>
  className?: string
}

const SIZES: Record<SectionedDialogSize, string> = {
  md: 'max-w-3xl',
  lg: 'max-w-4xl',
  xl: 'max-w-5xl',
}

interface IndicatorRect {
  x: number
  y: number
  width: number
  height: number
}

/**
 * 分区对话框（SectionedDialog）：扁平顶栏 + 左侧分区导航（桌面竖排 / 窄屏横向滑动）+ 右侧独立滚动内容。
 * 用于设置这类有多个心智分组的窗口——比单列滚动堆叠的「传统对话框」更容易扫视与切换。
 * 顶栏与正文用一条发丝线分开，导航与正文同底色、只以 1px 竖线分隔（不用整列色块切分窗口）；
 * 导航沿用侧栏的滑动指示块（bg-selected，只过渡 transform），与同壳微交互语言一致。
 */
export function SectionedDialog({
  open,
  onOpenChange,
  title,
  description,
  sections,
  activeSection,
  defaultSection,
  onSectionChange,
  footer,
  size = 'lg',
  returnFocusRef,
  className,
}: SectionedDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef(new Map<string, HTMLButtonElement | null>())
  const baseId = useId()
  const titleId = `${baseId}-title`

  const { reduced } = useMotion()
  const mounted = usePresence(open, panelRef, reduced)
  const state = open ? 'open' : 'closed'

  const [uncontrolledSection, setUncontrolledSection] = useState(
    () => defaultSection ?? sections[0]?.id ?? '',
  )
  const requestedId = activeSection ?? uncontrolledSection
  const active = sections.find((section) => section.id === requestedId) ?? sections[0]

  useModalOverlay({
    open,
    panelRef,
    onDismiss: () => onOpenChange(false),
    returnFocusRef,
  })

  const [indicator, setIndicator] = useState<IndicatorRect | null>(null)
  const [indicatorReady, setIndicatorReady] = useState(false)

  const measureIndicator = useCallback(() => {
    const list = listRef.current
    const target = active ? itemRefs.current.get(active.id) : null
    if (!list || !target) {
      setIndicator(null)
      return
    }
    const listRect = list.getBoundingClientRect()
    const rect = target.getBoundingClientRect()
    // 窗口入场时面板带 scale（overlay-panel 0.98），按布局宽度还原缩放比，避免指示块首帧测偏
    const scale = list.offsetWidth > 0 ? listRect.width / list.offsetWidth : 1
    const next: IndicatorRect = {
      x: (rect.left - listRect.left) / scale,
      y: (rect.top - listRect.top) / scale,
      width: rect.width / scale,
      height: rect.height / scale,
    }
    setIndicator((previous) =>
      previous &&
      previous.x === next.x &&
      previous.y === next.y &&
      previous.width === next.width &&
      previous.height === next.height
        ? previous
        : next,
    )
  }, [active])

  useLayoutEffect(() => {
    measureIndicator()
    const list = listRef.current
    if (!list || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measureIndicator)
    observer.observe(list)
    itemRefs.current.forEach((item) => {
      if (item) observer.observe(item)
    })
    return () => observer.disconnect()
  }, [measureIndicator, sections])

  // 首帧只贴合位置，下一帧才启用过渡，避免指示块从原点滑入
  useLayoutEffect(() => {
    if (!indicator || indicatorReady) return
    const frame = requestAnimationFrame(() => setIndicatorReady(true))
    return () => cancelAnimationFrame(frame)
  }, [indicator, indicatorReady])

  // 切换分区时内容区回到顶部；窄屏横向导航把当前项滚入视野
  const activeId = active?.id
  useEffect(() => {
    if (!open || !activeId) return
    contentRef.current?.scrollTo({ top: 0 })
    itemRefs.current.get(activeId)?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [open, activeId])

  const handleSelect = (id: string) => {
    if (id === activeId) return
    if (activeSection === undefined) setUncontrolledSection(id)
    onSectionChange?.(id)
  }

  if (!mounted || typeof document === 'undefined') return null

  const indicatorStyle = indicator
    ? {
        width: indicator.width,
        height: indicator.height,
        transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
      }
    : undefined

  return createPortal(
    <div
      data-state={state}
      inert={!open}
      className="overlay-backdrop fixed inset-0 z-50 flex items-center justify-center bg-scrim p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (!open) return
        handleBackdropMouseDown(event, true, () => onOpenChange(false))
      }}
    >
      <div
        ref={panelRef}
        data-state={state}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'overlay-panel flex h-full max-h-[min(88dvh,40rem)] w-full flex-col overflow-hidden rounded-xl border border-line bg-raised text-ink shadow-float outline-none',
          SIZES[size],
          className,
        )}
      >
        {/* 头部与正文同一平面，用一条发丝线明确「顶栏 / 双栏正文」的上下关系；标题与说明上下堆叠，不并排 */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5">
          <div className="min-w-0">
            <h2 id={titleId} className={cn(overlayTitleClass, 'text-lg leading-7 sm:text-xl')}>
              {title}
            </h2>
            {description ? <p className={overlayDescriptionClass}>{description}</p> : null}
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="关闭对话框"
            className={overlayCloseButtonClass}
            onClick={() => onOpenChange(false)}
          >
            <X aria-hidden className="size-3.5" />
            <kbd aria-hidden className={overlayCloseKeyClass}>
              Esc
            </kbd>
          </Button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
          {/* 分区导航与正文同底色，只用 1px 发丝线分隔，不用整列色块切分窗口 */}
          <nav
            aria-label={`${typeof title === 'string' ? title : '对话框'}分区`}
            className="shrink-0 border-b border-line p-1.5 sm:w-52 sm:border-r sm:border-b-0 sm:p-2"
          >
            <div className="overflow-x-auto sm:overflow-visible">
              <div
                ref={listRef}
                className="relative flex w-max items-center gap-1 sm:w-auto sm:flex-col sm:items-stretch sm:gap-0.5"
              >
                {indicator ? (
                  <span
                    aria-hidden
                    className={cn(
                      'pointer-events-none absolute top-0 left-0 z-0 rounded-md bg-selected',
                      indicatorReady && 'transition-transform duration-base ease-enter',
                    )}
                    style={indicatorStyle}
                  />
                ) : null}
                {sections.map((section) => {
                  const isActive = section.id === activeId
                  return (
                    <button
                      key={section.id}
                      ref={(node) => {
                        itemRefs.current.set(section.id, node)
                      }}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      data-autofocus={isActive ? '' : undefined}
                      onClick={() => handleSelect(section.id)}
                      className={cn(
                        'relative z-10 flex h-9 shrink-0 items-center gap-2 rounded-md px-2.5 text-sm whitespace-nowrap transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-inset focus-visible:outline-none sm:w-full',
                        isActive ? 'font-medium text-ink' : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      {section.icon ? (
                        <span aria-hidden className="grid size-4 shrink-0 place-items-center">
                          {section.icon}
                        </span>
                      ) : null}
                      {section.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </nav>

          <section className="flex min-h-0 min-w-0 flex-1 flex-col">
            {active ? (
              <>
                <div className="shrink-0 px-5 pt-5 sm:px-6">
                  <h3 className="font-display text-lg leading-7 font-semibold tracking-tight text-ink">
                    {active.title ?? active.label}
                  </h3>
                  {active.description ? (
                    <p className="mt-1 max-w-prose text-sm leading-6 text-ink-muted">
                      {active.description}
                    </p>
                  ) : null}
                </div>
                <div
                  ref={contentRef}
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6"
                >
                  {active.content}
                </div>
              </>
            ) : null}
          </section>
        </div>

        {footer ? (
          <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-5 py-3.5 sm:px-6">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
