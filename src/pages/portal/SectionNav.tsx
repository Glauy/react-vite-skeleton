import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import type { PortalSection } from './portalContent'

interface SectionNavProps {
  sections: readonly PortalSection[]
  activeId: string | null
  /** inline：桌面端嵌在顶栏主行右侧；bar：窄屏顶栏第二行的分区索引行 */
  layout?: 'inline' | 'bar'
}

/**
 * 顶栏分区导航：滚动侦测当前分区（useScrollSpy），当前项下方有一块随选中项平移的指示条。
 * 指示条只过渡 transform，首帧贴合位置后下一帧才启用过渡。
 * 同一份实现服务两种位置：桌面端在主行右侧，窄屏（<md）落在顶栏第二行，长页仍能一键跳区。
 */
export function SectionNav({ sections, activeId, layout = 'inline' }: SectionNavProps) {
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement | null>())
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(null)
  const [ready, setReady] = useState(false)

  const measure = useCallback(() => {
    const nav = navRef.current
    const active = activeId ? linkRefs.current.get(activeId) : null
    if (!nav || !active) {
      setIndicator(null)
      return
    }
    const navRect = nav.getBoundingClientRect()
    const rect = active.getBoundingClientRect()
    const next = { x: rect.left - navRect.left, width: rect.width }
    setIndicator((previous) =>
      previous && previous.x === next.x && previous.width === next.width ? previous : next,
    )
  }, [activeId])

  useLayoutEffect(() => {
    measure()
    const nav = navRef.current
    if (!nav || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [measure])

  useLayoutEffect(() => {
    if (!indicator || ready) return
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [indicator, ready])

  const isBar = layout === 'bar'

  return (
    <nav
      ref={navRef}
      aria-label="页面分区"
      className={cn('relative items-center gap-6', isBar ? 'flex' : 'hidden md:flex')}
    >
      {indicator ? (
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-portal-primary-text',
            ready && 'transition-transform duration-base ease-enter',
          )}
          style={{ width: indicator.width, transform: `translate3d(${indicator.x}px, 0, 0)` }}
        />
      ) : null}
      {sections.map((section) => {
        const active = section.id === activeId
        return (
          <a
            key={section.id}
            ref={(node) => {
              linkRefs.current.set(section.id, node)
            }}
            href={`#${section.id}`}
            aria-current={active ? 'location' : undefined}
            className={cn(
              'rounded-sm text-sm transition-colors duration-fast',
              isBar ? 'py-2' : 'pb-1',
              active
                ? 'font-medium text-portal-ink'
                : 'text-portal-ink-muted hover:text-portal-ink',
            )}
          >
            {section.label}
          </a>
        )
      })}
    </nav>
  )
}
