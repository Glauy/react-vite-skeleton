import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface AccordionItem {
  id: string
  title: ReactNode
  meta?: ReactNode
  content: ReactNode
}

export interface AccordionProps {
  items: readonly AccordionItem[]
  /** 无障碍名称，写到 role="group" 上 */
  ariaLabel: string
  defaultOpenId?: string | null
  allowMultiple?: boolean
  /** 视觉形态：boxed 为标准带框卡片，flush 为无外框纯发丝分割 */
  variant?: 'boxed' | 'flush'
  /** 标题包裹层，按所在页面层级选择，默认 h3 */
  headingAs?: 'h2' | 'h3' | 'h4'
  className?: string
}

/**
 * 折叠说明列表：默认同时只展开一项，allowMultiple 可多项展开。
 * 面板始终挂载，用 grid 行高 0fr↔1fr 过渡代替 hidden 硬切；收起时内容由 inert 移出交互与可访问树，
 * 展开过程不丢内部状态。
 */
export function Accordion({
  items,
  ariaLabel,
  defaultOpenId = null,
  allowMultiple = false,
  variant = 'boxed',
  headingAs: Heading = 'h3',
  className,
}: AccordionProps) {
  const baseId = useId()
  const [openIds, setOpenIds] = useState<string[]>(() => (defaultOpenId ? [defaultOpenId] : []))
  const isFlush = variant === 'flush'

  const toggle = (id: string) => {
    setOpenIds((previous) => {
      if (previous.includes(id)) return previous.filter((entry) => entry !== id)
      return allowMultiple ? [...previous, id] : [id]
    })
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        isFlush
          ? 'border-y border-line bg-transparent'
          : 'overflow-hidden rounded-lg border border-line bg-surface',
        className,
      )}
    >
      {items.map((item, index) => {
        const open = openIds.includes(item.id)
        const triggerId = `${baseId}-${item.id}-trigger`
        const panelId = `${baseId}-${item.id}-panel`
        return (
          <div key={item.id} className={cn(index > 0 && 'border-t border-line')}>
            <Heading className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  'flex w-full items-center justify-between gap-4 text-left font-medium text-ink transition-colors duration-fast',
                  isFlush
                    ? 'rounded-sm px-1 py-4 text-base hover:bg-subtle focus-visible:bg-selected focus-visible:outline-none sm:py-5'
                    : 'px-4 py-3 text-sm hover:bg-subtle focus-visible:bg-selected focus-visible:outline-none',
                )}
              >
                <span className="min-w-0 flex-1">{item.title}</span>
                <span className="flex shrink-0 items-center gap-3">
                  {item.meta ? (
                    <span className="font-mono text-xs font-normal tabular-nums text-ink-muted">
                      {item.meta}
                    </span>
                  ) : null}
                  <ChevronDown
                    aria-hidden
                    className={cn(
                      'size-4 shrink-0 text-ink-muted transition-transform duration-fast',
                      open && 'rotate-180',
                    )}
                  />
                </span>
              </button>
            </Heading>
            <div
              className={cn(
                'grid transition-rows',
                open ? 'rows-expanded' : 'rows-collapsed',
              )}
            >
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                inert={!open}
                className={cn(
                  'min-h-0 overflow-hidden transition-opacity duration-base ease-enter',
                  open ? 'opacity-100' : 'opacity-0',
                )}
              >
                <div
                  className={cn(
                    'text-sm text-ink-muted',
                    isFlush ? 'px-1 pb-5 leading-7 sm:pr-8' : 'px-4 pb-4 leading-6',
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
