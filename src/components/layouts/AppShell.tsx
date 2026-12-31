import type { ReactNode } from 'react'
import {
  useResizableSidebar,
  type ResizableSidebarState,
  type UseResizableSidebarOptions,
} from '@/hooks/useResizableSidebar'
import { cn } from '@/lib/cn'

export type { ResizableSidebarState }

export interface AppShellProps {
  /** 桌面端（lg 及以上）侧栏内容或渲染函数（接收折叠 / 宽度控制态）；窄屏隐藏，由页面顶栏提供移动导航 */
  sidebar: ReactNode | ((controls: ResizableSidebarState) => ReactNode)
  /** 侧栏的无障碍名称 */
  sidebarLabel?: string
  /** 是否允许侧栏折叠，默认 true */
  collapsible?: boolean
  /** 是否允许拖拽调整侧栏宽度（小于阈值自动折叠），默认 true */
  resizable?: boolean
  /** 持久化侧栏宽度与折叠态的存储键；传 false 可禁用持久化，默认 'ui-admin-sidebar' */
  sidebarStorageKey?: string | false
  /** 透传给 useResizableSidebar 的边界与阈值配置 */
  sidebarOptions?: Omit<UseResizableSidebarOptions, 'storageKey' | 'collapsible' | 'resizable'>
  /** 顶栏内容；外壳负责吸顶、边框与毛玻璃底 */
  header?: ReactNode
  /** 是否让顶栏吸顶，默认 true */
  stickyHeader?: boolean
  children: ReactNode
  className?: string
}

/**
 * 应用外壳：可折叠、可拖拽缩放的桌面端侧栏 + 右侧主列（顶栏 + 内容）。
 * 侧栏状态与拖拽阈值计算复用 hooks/useResizableSidebar 与 utils/sidebar；窄屏隐藏侧栏，由页面顶栏承接移动导航。
 */
export function AppShell({
  sidebar,
  sidebarLabel,
  collapsible = true,
  resizable = true,
  sidebarStorageKey = 'ui-admin-sidebar',
  sidebarOptions,
  header,
  stickyHeader = true,
  children,
  className,
}: AppShellProps) {
  const sidebarState = useResizableSidebar({
    ...sidebarOptions,
    collapsible,
    resizable,
    storageKey: sidebarStorageKey === false ? undefined : sidebarStorageKey,
  })

  const sidebarContent = typeof sidebar === 'function' ? sidebar(sidebarState) : sidebar

  return (
    <div
      data-surface="admin"
      className={cn('flex min-h-dvh bg-admin-canvas text-admin-ink', className)}
    >
      <aside
        aria-label={sidebarLabel}
        data-collapsed={sidebarState.collapsed ? 'true' : 'false'}
        data-resizing={sidebarState.isResizing ? 'true' : 'false'}
        style={{ width: `${sidebarState.renderedWidth}px` }}
        className={cn(
          'sticky top-0 z-30 hidden h-dvh shrink-0 border-r border-admin-line bg-admin-sidebar lg:block',
          !sidebarState.isResizing && 'transition-width',
        )}
      >
        <div className="h-full overflow-hidden">{sidebarContent}</div>

        {resizable ? (
          <div
            {...sidebarState.handleProps}
            title={
              sidebarState.collapsed
                ? '向右拖拽或双击展开侧栏'
                : '拖拽调整宽度，拖至最窄处继续向内可折叠，双击恢复默认宽度'
            }
            className="group absolute inset-y-0 -right-1.5 z-30 flex w-3 cursor-col-resize touch-none select-none items-center justify-center"
          >
            <span
              aria-hidden
              className={cn(
                'pointer-events-none h-full w-0.5 transition-colors duration-fast',
                sidebarState.willCollapse
                  ? 'bg-admin-warning'
                  : sidebarState.isResizing
                    ? 'bg-admin-primary'
                    : 'bg-transparent group-hover:bg-admin-line-strong group-focus-visible:bg-admin-focus',
              )}
            />
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute top-1/2 h-8 w-1 -translate-y-1/2 rounded-full transition-colors duration-fast',
                sidebarState.willCollapse
                  ? 'bg-admin-warning'
                  : sidebarState.isResizing
                    ? 'bg-admin-primary'
                    : 'bg-transparent group-hover:bg-admin-line-strong group-focus-visible:bg-admin-focus',
              )}
            />
          </div>
        ) : null}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {header ? (
          <header
            className={cn('z-20 border-b border-admin-line', stickyHeader && 'glass-bar sticky top-0')}
          >
            {header}
          </header>
        ) : null}
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 scroll-mt-16 outline-none"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
