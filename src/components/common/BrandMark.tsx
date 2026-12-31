import { Layers } from 'lucide-react'
import { SITE } from '@/constants/site'
import { cn } from '@/lib/cn'

export interface BrandMarkProps {
  className?: string
  /** 显示在名称右侧的版本号小标 */
  version?: string
  /** 仅渲染品牌图标块（用于侧栏折叠图标轨） */
  iconOnly?: boolean
}

/** 跨页面品牌锁定：Layers 图标块 + 可选 SITE.name，只消费既有语义令牌 */
export function BrandMark({ className, version, iconOnly = false }: BrandMarkProps) {
  if (iconOnly) {
    return (
      <span
        className={cn(
          'grid size-7 shrink-0 place-items-center rounded-md bg-primary text-on-primary',
          className,
        )}
      >
        <Layers aria-hidden className="size-4" />
      </span>
    )
  }

  return (
    <span className={cn('inline-flex min-w-0 items-center gap-2.5', className)}>
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-on-primary">
        <Layers aria-hidden className="size-4" />
      </span>
      <span className="truncate font-display text-sm font-semibold tracking-tight">{SITE.name}</span>
      {version ? (
        <span className="ml-auto shrink-0 rounded-sm bg-well px-1.5 py-0.5 font-mono text-xs text-ink-muted">
          v{version}
        </span>
      ) : null}
    </span>
  )
}
