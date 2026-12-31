import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, PanelLeftClose, PanelLeftOpen, Settings2 } from 'lucide-react'
import { BrandMark } from '@/components/common/BrandMark'
import { cn } from '@/lib/cn'
import { NAV_ITEMS, type ViewId } from './adminData'
import { DESIGN_POINTS_TOTAL } from './designPointsCatalog'

interface WorkspaceSidebarProps {
  view: ViewId
  projectCount: number
  collapsed?: boolean
  onToggleCollapse?: () => void
  onNavigate: (view: ViewId) => void
  onOpenSettings: () => void
}

/**
 * 桌面端侧栏内容：品牌与折叠开关、工作台主导航、门户入口，以及贴底放置的「设置」弹窗入口。
 * 版本号统一收敛在「设置」弹窗中；当前项的底色由共享指示块随 view 平移（transform 过渡）。
 */
export function WorkspaceSidebar({
  view,
  projectCount,
  collapsed = false,
  onToggleCollapse,
  onNavigate,
  onOpenSettings,
}: WorkspaceSidebarProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef(new Map<ViewId, HTMLButtonElement | null>())
  const [indicator, setIndicator] = useState<{ y: number; height: number } | null>(null)
  const [ready, setReady] = useState(false)

  const measure = useCallback(() => {
    const list = listRef.current
    const active = itemRefs.current.get(view)
    if (!list || !active) {
      setIndicator(null)
      return
    }
    const listRect = list.getBoundingClientRect()
    const rect = active.getBoundingClientRect()
    const next = { y: rect.top - listRect.top, height: rect.height }
    setIndicator((previous) =>
      previous && previous.y === next.y && previous.height === next.height ? previous : next,
    )
  }, [view, collapsed])

  useLayoutEffect(() => {
    measure()
    const list = listRef.current
    if (!list || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [measure])

  // 首帧只贴合位置，下一帧才启用过渡，避免指示块从顶部滑入
  useLayoutEffect(() => {
    if (!indicator || ready) return
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [indicator, ready])

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          'flex h-14 shrink-0 items-center border-b border-admin-line',
          collapsed ? 'justify-center px-2' : 'justify-between gap-2 px-4',
        )}
      >
        {collapsed ? (
          onToggleCollapse ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="展开侧栏"
              aria-expanded={false}
              title="展开侧栏"
              className="group relative grid size-10 shrink-0 place-items-center rounded-md text-admin-ink transition-colors duration-fast hover:bg-admin-subtle"
            >
              <span className="transition-opacity duration-fast group-hover:opacity-0 group-focus-visible:opacity-0">
                <BrandMark iconOnly />
              </span>
              <span
                aria-hidden
                className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <PanelLeftOpen className="size-4" />
              </span>
            </button>
          ) : (
            <BrandMark iconOnly />
          )
        ) : (
          <>
            <BrandMark className="min-w-0" />
            {onToggleCollapse ? (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="折叠侧栏"
                aria-expanded
                title="折叠侧栏"
                className="grid size-8 shrink-0 place-items-center rounded-md text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink"
              >
                <PanelLeftClose aria-hidden className="size-4" />
              </button>
            ) : null}
          </>
        )}
      </div>

      <nav aria-label="主导航" className={cn('flex-1 overflow-y-auto py-4', collapsed ? 'px-2' : 'px-3')}>
        <p
          className={cn(
            'px-2.5 pb-2 text-xs font-medium tracking-wide text-admin-ink-muted',
            collapsed && 'sr-only',
          )}
        >
          工作台
        </p>
        <ul ref={listRef} className="relative space-y-1">
          {indicator ? (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 z-0 rounded-md bg-admin-selected',
                ready && 'transition-transform duration-base ease-enter',
              )}
              style={{
                height: indicator.height,
                transform: `translate3d(0, ${indicator.y}px, 0)`,
              }}
            >
              {/* 2px 主色指示条：选中态由「色块」收敛为「低彩底 + 精确光标」，不再是最抢眼的色面 */}
              <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-admin-primary-text" />
            </span>
          ) : null}
          {NAV_ITEMS.map((item) => {
            const active = item.id === view
            const Icon = item.icon
            const collapsedLabel =
              item.id === 'projects'
                ? `${item.label}（${projectCount}）`
                : item.id === 'design-points'
                  ? `${item.label}（${DESIGN_POINTS_TOTAL}）`
                  : item.label
            return (
              <li key={item.id}>
                <button
                  ref={(node) => {
                    itemRefs.current.set(item.id, node)
                  }}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  aria-label={collapsed ? collapsedLabel : undefined}
                  title={collapsed ? collapsedLabel : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'relative z-10 flex h-9 w-full items-center rounded-md text-sm transition-colors duration-fast',
                    collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5',
                    active
                      ? 'font-medium text-admin-ink'
                      : 'text-admin-ink-muted hover:bg-admin-subtle hover:text-admin-ink',
                  )}
                >
                  <Icon aria-hidden className="size-4 shrink-0" />
                  {!collapsed ? (
                    <>
                      <span className="truncate">{item.label}</span>
                      {item.id === 'projects' ? (
                        <span className="ml-auto shrink-0 text-xs font-medium tabular-nums text-admin-ink-subtle">
                          {projectCount}
                        </span>
                      ) : item.id === 'design-points' ? (
                        <span className="ml-auto shrink-0 text-xs font-medium tabular-nums text-admin-ink-subtle">
                          {DESIGN_POINTS_TOTAL}
                        </span>
                      ) : null}
                    </>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="mt-5 border-t border-admin-line pt-4">
          <p
            className={cn(
              'px-2.5 pb-2 text-xs font-medium tracking-wide text-admin-ink-muted',
              collapsed && 'sr-only',
            )}
          >
            页面
          </p>
          <Link
            to="/"
            viewTransition
            aria-label={collapsed ? '查看门户页' : undefined}
            title={collapsed ? '查看门户页' : undefined}
            className={cn(
              'flex h-9 items-center rounded-md text-sm text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink',
              collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5',
            )}
          >
            <ArrowUpRight aria-hidden className="size-4 shrink-0" />
            {!collapsed ? <span className="truncate">查看门户页</span> : null}
          </Link>
        </div>
      </nav>

      <div className={cn('shrink-0 border-t border-admin-line', collapsed ? 'p-2' : 'p-3')}>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={collapsed ? '设置' : undefined}
          title={collapsed ? '设置' : undefined}
          onClick={onOpenSettings}
          className={cn(
            'flex h-9 w-full items-center rounded-md text-sm text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink',
            collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5',
          )}
        >
          <Settings2 aria-hidden className="size-4 shrink-0" />
          {!collapsed ? <span className="truncate">设置</span> : null}
        </button>
      </div>
    </div>
  )
}
