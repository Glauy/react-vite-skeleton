import { cn } from '@/lib/cn'
import type { DesignPointCard } from './designPointsCatalog'
import { BlueprintPreview, isBlueprintKind } from './BlueprintPreview'
import { FeaturedSpecimen, hasFeaturedSpecimen } from './FeaturedSpecimens'

interface DesignCardPreviewProps {
  card: DesignPointCard
  size?: 'card' | 'stage'
  resetKey?: number
  className?: string
}

/**
 * 预览承载引擎（Zero iframe + CSS Containment）：
 * - 实机标本（featured）→ FeaturedSpecimens，1:1 可操作组件；
 * - 专属结构蓝图（bp-*）→ BlueprintPreview，按该卡结构手绘的示意；
 * - 通用示意（其余）→ 返回 null：同族多张卡共用一张示意，渲染出来会被误读成这张卡的独立构图，
 *   页面改为用结构条目（标题 / 摘要 / 关键词 / 风险）呈现，不再伪造独立预览。
 */
export function DesignCardPreview({
  card,
  size = 'card',
  resetKey = 0,
  className,
}: DesignCardPreviewProps) {
  const isStage = size === 'stage'
  const frameClass = cn(
    'relative w-full overflow-hidden rounded-md border border-admin-line bg-admin-canvas text-admin-ink select-none',
    isStage ? 'h-56 p-4 sm:h-64 sm:p-5' : 'h-32 p-2.5',
    className,
  )
  const containStyle = { contain: 'layout paint style' as const }

  if (hasFeaturedSpecimen(card.slug)) {
    return (
      <div aria-hidden={!isStage} className={frameClass} style={containStyle}>
        <FeaturedSpecimen
          key={`${card.slug}-${resetKey}`}
          slug={card.slug}
          isStage={isStage}
          resetKey={resetKey}
        />
      </div>
    )
  }

  if (isBlueprintKind(card.previewKind)) {
    return (
      <div aria-hidden={!isStage} className={frameClass} style={containStyle}>
        <BlueprintPreview key={`${card.slug}-${resetKey}`} card={card} isStage={isStage} />
      </div>
    )
  }

  return null
}
