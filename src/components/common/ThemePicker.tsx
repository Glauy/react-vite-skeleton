import { useState } from 'react'
import { Check } from 'lucide-react'
import { THEMES } from '@/constants/theme'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

interface ThemePickerProps {
  /** compact：浮层内紧凑卡片（只留名称，说明在悬浮 / 聚焦时于网格下方单行显示）；full：设置窗口完整卡片（主色点 + 常驻说明） */
  density?: 'compact' | 'full'
  className?: string
}

/**
 * 主题选择网格：AppearancePopover、SettingsDialog 与 ThemeSwitcher 共用的唯一实现。
 * 缩略图取自 THEMES[].preview[resolvedMode]（与 admin.css / docs/reference/themes.md 同源），随实际明暗切换。
 * 选中态 = 描边加深 + 预览右上角主色对勾（主色只做选中指示），不铺整卡底色，避免在暖色主题下出现米色块。
 * compact 下说明不常驻：卡片只留名称，悬浮 / 键盘聚焦时在网格下方预留的一行里淡入，
 * 不覆盖分区边界、不随面板裁剪，静止时保持干净留白。
 */
export function ThemePicker({ density = 'full', className }: ThemePickerProps) {
  const { theme, resolvedMode, setTheme } = useTheme()
  const compact = density === 'compact'
  const [preview, setPreview] = useState<string | null>(null)

  return (
    <div className={className}>
      <div
        role="group"
        aria-label="选择主题"
        className="grid grid-cols-3 gap-2"
        onPointerLeave={() => setPreview(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPreview(null)
        }}
      >
        {THEMES.map((item) => {
          const active = item.id === theme
          /* 预览色板来自 constants/theme.ts，按当前实际明暗取色，无法用静态类表达 */
          const palette = item.preview[resolvedMode]
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTheme(item.id)}
              onPointerEnter={compact ? () => setPreview(item.hint) : undefined}
              onFocus={compact ? () => setPreview(item.hint) : undefined}
              className={cn(
                'group relative flex flex-col rounded-lg border bg-surface text-left transition-colors duration-fast',
                compact ? 'p-1.5' : 'p-2',
                active ? 'border-line-strong' : 'border-line hover:border-line-strong',
              )}
            >
              <span
                aria-hidden
                className={cn(
                  'relative block w-full overflow-hidden rounded-sm border',
                  compact ? 'h-11' : 'h-16',
                )}
                style={{ backgroundColor: palette.canvas, borderColor: palette.line }}
              >
                <span
                  className={cn('absolute inset-y-0 left-0 border-r', compact ? 'w-3' : 'w-4')}
                  style={{ backgroundColor: palette.well, borderColor: palette.line }}
                />
                <span
                  className={cn(
                    'absolute flex flex-col justify-center gap-1 rounded-sm border',
                    compact
                      ? 'top-1.5 right-1.5 bottom-1.5 left-4 p-1.5'
                      : 'top-2 right-2 bottom-2 left-5 p-2',
                  )}
                  style={{ backgroundColor: palette.surface, borderColor: palette.line }}
                >
                  <span
                    className={cn('block rounded-full', compact ? 'h-1.5 w-5' : 'h-1.5 w-7')}
                    style={{ backgroundColor: palette.primary }}
                  />
                  <span
                    className={cn('block h-1 rounded-full', compact ? 'w-6' : 'w-9')}
                    style={{ backgroundColor: palette.line }}
                  />
                  <span
                    className={cn('block h-1 rounded-full', compact ? 'w-4' : 'w-5')}
                    style={{ backgroundColor: palette.line }}
                  />
                </span>
                {active ? (
                  <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-primary text-on-primary shadow-card">
                    <Check aria-hidden className="size-2.5" />
                  </span>
                ) : null}
              </span>

              <span
                className={cn(
                  'flex min-w-0 items-center gap-1.5 px-0.5',
                  compact ? 'mt-1.5' : 'mt-2',
                )}
              >
                {!compact ? (
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-full ring-1 ring-line"
                    style={{ backgroundColor: palette.primary }}
                  />
                ) : null}
                <span
                  className={cn(
                    'truncate',
                    compact ? 'text-xs' : 'text-sm',
                    active ? 'font-medium text-ink' : 'text-ink-muted',
                  )}
                >
                  {item.label}
                </span>
              </span>
              {!compact ? (
                <span className="mt-0.5 block px-0.5 text-xs leading-5 text-ink-muted">
                  {item.hint}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      {compact ? (
        <p
          aria-live="polite"
          className={cn(
            'mt-1.5 h-4 truncate px-1.5 text-xs leading-4 text-ink-muted transition-opacity duration-fast',
            preview ? 'opacity-100' : 'opacity-0',
          )}
        >
          {preview}
        </p>
      ) : null}
    </div>
  )
}
