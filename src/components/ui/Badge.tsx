import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeVariant = 'soft' | 'plain'

const SOFT_TONES: Record<BadgeTone, string> = {
  neutral: 'bg-well text-ink-muted',
  primary: 'bg-primary-soft text-primary-text',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-info-soft text-info',
}

const PLAIN_DOT_TONES: Record<BadgeTone, string> = {
  neutral: 'bg-line-strong',
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
}

/* plain 模式文字同时着色：颜色只留在 6px 圆点上会分辨不出状态，文字着色后依然不加胶囊底 */
const PLAIN_TEXT_TONES: Record<BadgeTone, string> = {
  neutral: 'text-ink-muted',
  primary: 'text-primary-text',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
}

export interface BadgeProps extends ComponentProps<'span'> {
  tone?: BadgeTone
  /** soft：带轻底色徽标（仅用于例外/警示或标签）；plain：去胶囊圆点 + 文字（常规状态首选） */
  variant?: BadgeVariant
  /** 状态徽标左侧 6px 圆点；plain 模式下默认开启 */
  dot?: boolean
}

/** 状态徽标：soft 为高 20px / 4px 圆角淡底；plain 为无边框微圆点 + 清晰文字，避免列表胶囊汤 */
export function Badge({
  tone = 'neutral',
  variant = 'soft',
  dot,
  className,
  children,
  ...props
}: BadgeProps) {
  const showDot = dot ?? variant === 'plain'

  if (variant === 'plain') {
    return (
      <span
        className={cn(
          'inline-flex shrink-0 items-center gap-1.5 text-xs font-medium whitespace-nowrap',
          PLAIN_TEXT_TONES[tone],
          className,
        )}
        {...props}
      >
        {showDot ? (
          <span
            aria-hidden
            className={cn('size-1.5 shrink-0 rounded-full', PLAIN_DOT_TONES[tone])}
          />
        ) : null}
        {children}
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex h-5 shrink-0 items-center gap-1.5 rounded-sm px-2 text-xs leading-none font-medium whitespace-nowrap',
        SOFT_TONES[tone],
        className,
      )}
      {...props}
    >
      {showDot ? <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}
