import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, ChevronRight, Monitor, Moon, Settings2, Sun, type LucideIcon } from 'lucide-react'
import { ThemePicker } from '@/components/common/ThemePicker'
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

// 浮层内三段等宽、空间充足，图标始终显示（不跟随视口断点隐藏）
const MODE_OPTIONS = MODES.map((item) => {
  const Icon = MODE_ICONS[item.value]
  return {
    id: item.value,
    label: item.label,
    icon: <Icon aria-hidden className="size-3.5" />,
  }
})

interface AppearancePopoverProps {
  onOpenSettings: () => void
}

/**
 * 顶栏外观浮层：主题色系（共用 ThemePicker 紧凑卡，说明只在悬浮 / 聚焦时于网格下方一行显示）+ 明暗分段 + 「打开设置」整行入口。
 * 信息层级：标题 → 主题 → 明暗 → 次级入口；解析出的实际明暗只在「跟随系统」时紧贴明暗控件显示，
 * 不再悬在标题行右侧造成与分段选中的语义冲突。关闭方式：点击外部 / Esc（焦点还给触发器）。
 */
export function AppearancePopover({ onOpenSettings }: AppearancePopoverProps) {
  const { theme, mode, resolvedMode, setMode } = useTheme()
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
  const TriggerModeIcon = MODE_ICONS[mode]
  const ResolvedModeIcon = MODE_ICONS[resolvedMode]
  const resolvedLabel = resolvedMode === 'dark' ? '深色' : '浅色'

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

  // 先把焦点还给顶栏触发器再打开设置窗口：窗口关闭时才能把焦点归还到仍然挂载的触发器
  const handleOpenSettings = () => {
    setOpen(false)
    triggerRef.current?.focus()
    onOpenSettings()
  }

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={mounted ? panelId : undefined}
        aria-label={`外观与夜间模式（当前：${currentTheme.label} · ${resolvedLabel}）`}
        onClick={() => setOpen((previous) => !previous)}
        className={cn(
          'inline-flex h-8 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs font-medium transition-colors duration-fast ease-enter sm:gap-2 sm:px-2.5',
          open
            ? 'border-admin-line bg-admin-selected text-admin-ink'
            : 'text-admin-ink-muted hover:border-admin-line hover:bg-admin-selected hover:text-admin-ink',
        )}
      >
        <span aria-hidden className="size-2 shrink-0 rounded-full bg-admin-primary" />
        <span className="hidden text-admin-ink sm:inline">{currentTheme.label}</span>
        <span aria-hidden className="hidden h-3 w-px bg-admin-line sm:inline-block" />
        <TriggerModeIcon aria-hidden className="size-3.5 shrink-0" />
        <ChevronDown aria-hidden className="size-3.5 shrink-0 text-admin-ink-subtle" />
      </button>

      {mounted ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          data-state={open ? 'open' : 'closed'}
          inert={!open}
          className="menu-surface fixed top-16 right-3 left-3 z-50 w-auto origin-top-right overflow-hidden rounded-xl border border-admin-line bg-admin-raised shadow-admin-float sm:absolute sm:top-full sm:right-0 sm:left-auto sm:mt-2 sm:w-80"
        >
          <div className="px-4 pt-4 pb-2.5">
            <h2
              id={titleId}
              className="font-display text-sm leading-5 font-semibold tracking-tight text-admin-ink"
            >
              外观
            </h2>
            <ThemePicker density="compact" className="mt-3" />
          </div>

          <div className="border-t border-admin-line px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-admin-ink-muted">明暗</p>
              {mode === 'system' ? (
                <span className="inline-flex items-center gap-1 text-xs text-admin-ink-muted">
                  <ResolvedModeIcon aria-hidden className="size-3.5 shrink-0" />
                  当前{resolvedLabel}
                </span>
              ) : null}
            </div>
            <SegmentedControl
              ariaLabel="明暗模式"
              options={MODE_OPTIONS}
              value={mode}
              onChange={setMode}
              className="mt-2 w-full"
              optionClassName="flex-1 basis-0 px-2"
            />
          </div>

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={handleOpenSettings}
            className="group flex w-full items-center gap-2.5 border-t border-admin-line px-4 py-3 text-left transition-colors duration-fast hover:bg-admin-selected focus-visible:ring-2 focus-visible:ring-admin-focus focus-visible:ring-inset focus-visible:outline-none"
          >
            <span
              aria-hidden
              className="grid size-7 shrink-0 place-items-center rounded-md border border-admin-line bg-admin-surface text-admin-ink-muted transition-colors duration-fast group-hover:text-admin-ink"
            >
              <Settings2 className="size-3.5" />
            </span>
            <span className="min-w-0 flex-1 text-sm leading-5 font-medium text-admin-ink">
              打开设置
            </span>
            <ChevronRight
              aria-hidden
              className="size-4 shrink-0 text-admin-ink-muted transition-transform duration-fast group-hover:translate-x-0.5"
            />
          </button>
        </div>
      ) : null}
    </div>
  )
}
