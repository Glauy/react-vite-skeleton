import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Check, Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { MODES, THEMES } from '@/constants/theme'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import type { ThemeMode } from '@/types/theme'

const MODE_ICONS: Record<ThemeMode, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const MODE_OPTIONS = MODES.map((item) => {
  const Icon = MODE_ICONS[item.value]
  return {
    id: item.value,
    label: item.label,
    icon: (
      <span className="hidden sm:inline-flex">
        <Icon aria-hidden className="size-3.5" />
      </span>
    ),
  }
})

interface AppearancePopoverProps {
  onOpenSettings: () => void
}

/**
 * 顶栏统一外观面板：一个克制的触发入口弹出精致浮层，集中完成主题色系选择与明暗（夜间模式）切换；
 * 动效与数据管理收口在侧栏底部的「设置」对话框中。
 */
export function AppearancePopover({ onOpenSettings }: AppearancePopoverProps) {
  const { theme, mode, resolvedMode, setTheme, setMode } = useTheme()
  const { reduced } = useMotion()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const mounted = usePresence(open, panelRef, reduced)

  const baseId = useId()
  const triggerId = `${baseId}-trigger`
  const panelId = `${baseId}-panel`
  const titleId = `${baseId}-title`

  const currentTheme = THEMES.find((item) => item.id === theme) ?? THEMES[0]
  const ActiveModeIcon = MODE_ICONS[mode]

  const closeAndRestoreFocus = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Node && rootRef.current?.contains(target)) return
      setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      closeAndRestoreFocus()
    }
    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('keydown', handleKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [open, closeAndRestoreFocus])

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={mounted ? panelId : undefined}
        aria-label={`外观与夜间模式（当前：${currentTheme.label} · ${resolvedMode === 'dark' ? '深色' : '浅色'}）`}
        onClick={() => setOpen((previous) => !previous)}
        className={cn(
          'inline-flex h-8 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs font-medium transition-colors duration-fast ease-enter sm:gap-2 sm:px-2.5',
          open
            ? 'border-admin-line bg-admin-selected text-admin-ink'
            : 'text-admin-ink-muted hover:border-admin-line hover:bg-admin-selected hover:text-admin-ink',
        )}
      >
        <span aria-hidden className="size-2 shrink-0 rounded-full bg-admin-accent" />
        <span className="hidden text-admin-ink sm:inline">{currentTheme.label}</span>
        <span aria-hidden className="hidden h-3 w-px bg-admin-line sm:inline-block" />
        <ActiveModeIcon aria-hidden className="size-3.5 shrink-0" />
      </button>

      {mounted ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          data-state={open ? 'open' : 'closed'}
          inert={!open}
          className="menu-surface absolute top-full right-0 z-50 mt-2 w-72 origin-top-right rounded-xl border border-admin-line bg-admin-raised p-4 shadow-admin-float sm:w-80"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h2
              id={titleId}
              className="font-display text-xs font-semibold tracking-tight text-admin-ink"
            >
              外观与夜间模式
            </h2>
            <span className="font-mono text-xs text-admin-ink-muted">
              {resolvedMode === 'dark' ? '深色' : '浅色'}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="选择主题">
            {THEMES.map((item) => {
              const active = item.id === theme
              const preview = item.preview[resolvedMode]
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTheme(item.id)}
                  className={cn(
                    'group flex flex-col rounded-lg border p-1.5 text-left transition-colors duration-fast',
                    active
                      ? 'border-admin-line-strong bg-admin-selected'
                      : 'border-admin-line bg-admin-surface hover:bg-admin-subtle',
                  )}
                >
                  {/* 极简三层架构色板：画布底 + 左侧栏 + 抬升卡片角标，取值源自 THEMES[].preview.admin */}
                  <span
                    aria-hidden
                    className="relative block h-11 w-full overflow-hidden rounded-sm border"
                    style={{ backgroundColor: preview.canvas, borderColor: preview.line }}
                  >
                    <span
                      className="absolute inset-y-0 left-0 w-3 border-r"
                      style={{ backgroundColor: preview.inset, borderColor: preview.line }}
                    />
                    <span
                      className="absolute top-2 right-0 bottom-0 left-4 rounded-tl-sm border-t border-l p-1.5"
                      style={{ backgroundColor: preview.surface, borderColor: preview.line }}
                    >
                      <span
                        className="block h-1.5 w-5 rounded-full"
                        style={{ backgroundColor: preview.accent }}
                      />
                    </span>
                  </span>

                  <span className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
                    <span
                      className={cn(
                        'truncate text-xs',
                        active ? 'font-medium text-admin-ink' : 'text-admin-ink-muted',
                      )}
                    >
                      {item.label}
                    </span>
                    {active ? <Check aria-hidden className="size-3 shrink-0 text-admin-accent-text" /> : null}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-3.5 border-t border-admin-line pt-3.5">
            <p className="text-xs font-medium text-admin-ink-muted">明暗</p>
            <SegmentedControl
              ariaLabel="明暗模式"
              options={MODE_OPTIONS}
              value={mode}
              onChange={setMode}
              className="mt-2 w-full"
              optionClassName="flex-1 basis-0 px-2"
            />
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-admin-line pt-3">
            <span className="text-xs text-admin-ink-muted">动效与数据重置</span>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onOpenSettings()
              }}
              className="rounded-sm text-xs font-medium text-admin-accent-text underline-offset-4 hover:underline"
            >
              打开设置
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
