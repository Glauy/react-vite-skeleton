import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Search } from 'lucide-react'
import { useModalOverlay } from '@/hooks/useModalOverlay'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'
import { handleBackdropMouseDown } from './overlayShared'

export interface CommandPaletteItem {
  id: string
  /** 分组标题：同组命令在结果里连续排列，分组顺序按首次出现的位置 */
  group: string
  label: string
  /** 左侧 16px 图标（由调用方设置尺寸，如 <Icon className="size-4" />） */
  icon?: ReactNode
  /** 额外检索词：英文别名、缩写或同义词 */
  keywords?: readonly string[]
  /** 右侧提示：当前状态或快捷键（如「当前」） */
  hint?: string
  onSelect: () => void
}

export interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: readonly CommandPaletteItem[]
  /** 无障碍名称（对话框标题，视觉隐藏） */
  label: string
  placeholder?: string
  emptyTitle?: string
  emptyDescription?: string
}

const KBD_CLASS =
  'inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-line bg-well px-1.5 font-mono text-xs leading-none text-ink-muted'

/**
 * 键盘命令面板（⌘K / Ctrl+K）：顶部限宽浮层，分组即时检索，↑ ↓ 切换、Enter 执行、Esc 关闭。
 * 组合框模式：焦点始终留在搜索框，高亮项通过 aria-activedescendant 暴露给读屏。
 * 选中后先关闭面板、归还焦点，再在 effect 里执行命令——后续若打开对话框 / 抽屉，焦点归还链保持完整。
 */
export function CommandPalette({
  open,
  onOpenChange,
  items,
  label,
  placeholder = '搜索页面、操作或外观…',
  emptyTitle = '没有匹配的命令',
  emptyDescription = '换个关键词试试，或按 Esc 关闭。',
}: CommandPaletteProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const itemRefs = useRef(new Map<string, HTMLButtonElement | null>())
  const pendingRef = useRef<(() => void) | null>(null)
  const baseId = useId()
  const titleId = `${baseId}-title`
  const listboxId = `${baseId}-listbox`
  const optionId = (id: string) => `${baseId}-option-${id}`

  const { reduced } = useMotion()
  const mounted = usePresence(open, panelRef, reduced)
  const state = open ? 'open' : 'closed'

  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)

  useModalOverlay({
    open,
    panelRef,
    onDismiss: () => onOpenChange(false),
  })

  // 每次打开都回到干净的空查询与首个结果
  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveId(null)
  }, [open])

  // 关闭后再执行选中命令：此时面板的焦点已归还，后续弹出的浮层能正确记录归还目标
  useEffect(() => {
    if (open) return
    const pending = pendingRef.current
    if (!pending) return
    pendingRef.current = null
    pending()
  }, [open])

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = useMemo(() => {
    if (!normalizedQuery) return items
    return items.filter((item) => {
      const haystack = [item.label, item.group, ...(item.keywords ?? [])].join(' ').toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [items, normalizedQuery])

  const groups = useMemo(() => {
    const map = new Map<string, CommandPaletteItem[]>()
    for (const item of filtered) {
      const list = map.get(item.group)
      if (list) list.push(item)
      else map.set(item.group, [item])
    }
    return Array.from(map, ([groupLabel, entries]) => ({ label: groupLabel, entries }))
  }, [filtered])

  const activeIndex =
    filtered.length === 0 ? -1 : Math.max(0, filtered.findIndex((item) => item.id === activeId))
  const activeItem = activeIndex >= 0 ? filtered[activeIndex] : null
  const activeItemId = activeItem?.id ?? null

  // 高亮项跟随键盘 / 过滤变化滚入视野
  useEffect(() => {
    if (!open || !activeItemId) return
    itemRefs.current.get(activeItemId)?.scrollIntoView({ block: 'nearest' })
  }, [open, activeItemId])

  const selectItem = (item: CommandPaletteItem) => {
    pendingRef.current = item.onSelect
    onOpenChange(false)
  }

  const moveActive = (step: 1 | -1) => {
    if (filtered.length === 0) return
    const nextIndex =
      activeIndex < 0 ? 0 : (activeIndex + step + filtered.length) % filtered.length
    setActiveId(filtered[nextIndex].id)
  }

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveActive(1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveActive(-1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      if (filtered.length > 0) setActiveId(filtered[0].id)
    } else if (event.key === 'End') {
      event.preventDefault()
      if (filtered.length > 0) setActiveId(filtered[filtered.length - 1].id)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (activeItem) selectItem(activeItem)
    }
  }

  if (!mounted || typeof document === 'undefined') return null

  return createPortal(
    <div
      data-state={state}
      inert={!open}
      className="overlay-backdrop fixed inset-0 z-50 flex items-start justify-center bg-scrim p-4 pt-20 backdrop-blur-sm sm:pt-24"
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
        className="palette-panel flex max-h-[min(68dvh,30rem)] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-line bg-raised text-ink shadow-float outline-none"
      >
        <h2 id={titleId} className="sr-only">
          {label}
        </h2>

        <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 transition-colors duration-fast focus-within:border-ink-muted">
          <Search aria-hidden className="size-4 shrink-0 text-ink-muted" />
          <input
            ref={inputRef}
            data-autofocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={activeItem ? optionId(activeItem.id) : undefined}
            aria-autocomplete="list"
            aria-label={placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveId(null)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-ink-muted focus-visible:outline-none"
          />
          <kbd className={cn(KBD_CLASS, 'hidden shrink-0 sm:inline-flex')}>Esc</kbd>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-ink">{emptyTitle}</p>
              <p className="mt-1 text-xs leading-5 text-ink-muted">{emptyDescription}</p>
            </div>
          ) : (
            <div id={listboxId} role="listbox" aria-label={label}>
              {groups.map((group) => (
                <div key={group.label} role="group" aria-label={group.label}>
                  <p
                    role="presentation"
                    className="px-2.5 pt-2 pb-1 text-xs font-medium text-ink-muted"
                  >
                    {group.label}
                  </p>
                  {group.entries.map((item) => {
                    const active = item.id === activeItemId
                    return (
                      <button
                        key={item.id}
                        ref={(node) => {
                          itemRefs.current.set(item.id, node)
                        }}
                        id={optionId(item.id)}
                        type="button"
                        role="option"
                        aria-selected={active}
                        tabIndex={-1}
                        // 鼠标按下不抢走搜索框焦点，保持「焦点始终在输入框」的组合框语义
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseMove={() => {
                          if (!active) setActiveId(item.id)
                        }}
                        onClick={() => selectItem(item)}
                        className={cn(
                          'flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors duration-fast',
                          active ? 'bg-selected text-ink' : 'text-ink',
                        )}
                      >
                        {item.icon ? (
                          <span
                            aria-hidden
                            className={cn(
                              'grid size-4 shrink-0 place-items-center',
                              active ? 'text-ink' : 'text-ink-muted',
                            )}
                          >
                            {item.icon}
                          </span>
                        ) : null}
                        <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        {item.hint ? (
                          <span className="shrink-0 font-mono text-xs text-ink-muted">
                            {item.hint}
                          </span>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="hidden shrink-0 items-center justify-between gap-3 border-t border-line px-4 py-2 text-xs text-ink-muted sm:flex">
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className={KBD_CLASS}>↑</kbd>
              <kbd className={KBD_CLASS}>↓</kbd>
              选择
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className={KBD_CLASS}>↵</kbd>
              执行
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className={KBD_CLASS}>Esc</kbd>
              关闭
            </span>
          </span>
          <span className="shrink-0 tabular-nums">{filtered.length} 项</span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
