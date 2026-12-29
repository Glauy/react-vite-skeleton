import { useMemo, useState } from 'react'
import { AlertTriangle, RotateCcw, Star } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SearchField } from '@/components/ui/SearchField'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { DesignCardPreview } from './DesignCardPreview'
import { DesignPointDialog } from './DesignPointDialog'
import {
  DESIGN_DIMENSIONS,
  DESIGN_POINT_CARDS,
  DESIGN_POINTS_TOTAL,
  DESIGN_STYLE_LABELS,
  type DesignDimensionId,
  type DesignPointCard,
} from './designPointsCatalog'
import { useCardReviews, type CardReviewStatus } from './useCardReviews'

type QuickFilter = 'all' | 'featured' | 'literal-color' | 'prop-metaphor' | 'loop' | 'needs-work' | 'passed'

const PAGE_SIZE = 24

const QUICK_FILTERS: readonly { id: QuickFilter; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'featured', label: '实机标本' },
  { id: 'literal-color', label: '含硬编码色' },
  { id: 'prop-metaphor', label: '强隐喻' },
  { id: 'loop', label: '含循环' },
  { id: 'needs-work', label: '待调 / 重写' },
  { id: 'passed', label: '已通过' },
]

const REVIEW_BADGE_META: Record<CardReviewStatus, { label: string; cls: string }> = {
  pass: { label: '合理', cls: 'bg-admin-success-soft text-admin-success' },
  tweak: { label: '待调', cls: 'bg-admin-warning-soft text-admin-warning' },
  rewrite: { label: '重写', cls: 'bg-admin-danger-soft text-admin-danger' },
}

/**
 * 设计点卡片工坊（Operate 视角）：
 * 将 ux-ui-craft 全部 222 张真实设计点卡片从「黑盒提示词」变为可视化小卡片网格，
 * 支持维度切片、风险体检筛选、微缩构图预览、一键复制提示词与本地审校打标。
 */
export function DesignPointsView() {
  const { reduced } = useMotion()
  const { reviews, setReview, updateNote, resetReviews } = useCardReviews()

  const [dimension, setDimension] = useState<'all' | DesignDimensionId>('all')
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [activeSlug, setActiveSlug] = useState<string | null>(null)

  const stats = useMemo(() => {
    let featured = 0
    let literalColor = 0
    let propMetaphor = 0
    let reviewed = 0
    for (const card of DESIGN_POINT_CARDS) {
      if (card.featured) featured += 1
      if (card.hasLiteralColor) literalColor += 1
      if (card.heavyPropMetaphor) propMetaphor += 1
      if (reviews[card.slug]) reviewed += 1
    }
    return { featured, literalColor, propMetaphor, reviewed }
  }, [reviews])

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase()
    return DESIGN_POINT_CARDS.filter((card) => {
      if (dimension !== 'all' && card.dimension !== dimension) return false
      const review = reviews[card.slug]
      if (quickFilter === 'featured' && !card.featured) return false
      if (quickFilter === 'literal-color' && !card.hasLiteralColor) return false
      if (quickFilter === 'prop-metaphor' && !card.heavyPropMetaphor) return false
      if (quickFilter === 'loop' && !card.hasLoop) return false
      if (quickFilter === 'needs-work' && review?.status !== 'tweak' && review?.status !== 'rewrite') {
        return false
      }
      if (quickFilter === 'passed' && review?.status !== 'pass') return false
      if (!q) return true
      const haystack = `${card.title} ${card.slug} ${card.role} ${card.keywords.join(' ')} ${card.summary} ${card.literalColors.join(' ')}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [dimension, quickFilter, query, reviews])

  const visibleCards = filteredCards.slice(0, limit)
  const hasMore = visibleCards.length < filteredCards.length
  const animatedReviewed = useAnimatedNumber(stats.reviewed, reduced) ?? stats.reviewed

  const activeIndex = activeSlug
    ? filteredCards.findIndex((card) => card.slug === activeSlug)
    : -1
  const activeCard: DesignPointCard | null = activeIndex >= 0 ? filteredCards[activeIndex] : null

  const handleDimensionChange = (next: 'all' | DesignDimensionId) => {
    setDimension(next)
    setLimit(PAGE_SIZE)
  }

  const handleQuickFilterChange = (next: QuickFilter) => {
    setQuickFilter(next)
    setLimit(PAGE_SIZE)
  }

  const handleClearFilters = () => {
    setDimension('all')
    setQuickFilter('all')
    setQuery('')
    setLimit(PAGE_SIZE)
  }

  const hasFilters = dimension !== 'all' || quickFilter !== 'all' || query.trim() !== ''

  return (
    <div className="mt-5 min-w-0 space-y-5">
      <section
        aria-label="设计点库概览指标"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        <div className="rounded-lg bg-admin-well px-4 py-3">
          <p className="text-xs text-admin-ink-muted">真实卡片总数</p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-admin-ink">
            {DESIGN_POINTS_TOTAL}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleQuickFilterChange(quickFilter === 'literal-color' ? 'all' : 'literal-color')}
          className={cn(
            'tactile-press rounded-lg px-4 py-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
            quickFilter === 'literal-color'
              ? 'bg-admin-warning-soft ring-1 ring-admin-warning'
              : 'bg-admin-well hover:bg-admin-subtle',
          )}
        >
          <p className="text-xs text-admin-ink-muted">含硬编码色词</p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-admin-warning">
            {stats.literalColor}
          </p>
        </button>
        <button
          type="button"
          onClick={() => handleQuickFilterChange(quickFilter === 'prop-metaphor' ? 'all' : 'prop-metaphor')}
          className={cn(
            'tactile-press rounded-lg px-4 py-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
            quickFilter === 'prop-metaphor'
              ? 'bg-admin-accent-soft ring-1 ring-admin-accent'
              : 'bg-admin-well hover:bg-admin-subtle',
          )}
        >
          <p className="text-xs text-admin-ink-muted">强道具隐喻</p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-admin-ink">
            {stats.propMetaphor}
          </p>
        </button>
        <div className="flex items-center justify-between gap-2 rounded-lg bg-admin-well px-4 py-3">
          <div>
            <p className="text-xs text-admin-ink-muted">已实测审校</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-admin-ink">
              {animatedReviewed}
              <span className="text-xs font-normal text-admin-ink-muted"> / {DESIGN_POINTS_TOTAL}</span>
            </p>
          </div>
          {stats.reviewed > 0 ? (
            <button
              type="button"
              onClick={resetReviews}
              aria-label="重置全部审校标记"
              title="重置全部审校标记"
              className="grid size-8 shrink-0 place-items-center rounded-md text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink"
            >
              <RotateCcw aria-hidden className="size-3.5" />
            </button>
          ) : null}
        </div>
      </section>

      <section aria-label="筛选设计点" className="space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="设计点维度"
            className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={dimension === 'all'}
              onClick={() => handleDimensionChange('all')}
              className={cn(
                'tactile-press shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                dimension === 'all'
                  ? 'bg-admin-selected text-admin-ink'
                  : 'text-admin-ink-muted hover:bg-admin-subtle hover:text-admin-ink',
              )}
            >
              全部
              <span className="ml-1.5 font-mono tabular-nums text-admin-ink-muted">
                {DESIGN_POINTS_TOTAL}
              </span>
            </button>
            {DESIGN_DIMENSIONS.map((dim) => {
              const active = dimension === dim.id
              return (
                <button
                  key={dim.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleDimensionChange(dim.id)}
                  className={cn(
                    'tactile-press shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                    active
                      ? 'bg-admin-selected text-admin-ink'
                      : 'text-admin-ink-muted hover:bg-admin-subtle hover:text-admin-ink',
                  )}
                >
                  {dim.shortLabel}
                  <span className="ml-1.5 font-mono tabular-nums text-admin-ink-muted">
                    {dim.count}
                  </span>
                </button>
              )
            })}
          </div>

          <SearchField
            value={query}
            onChange={(value) => {
              setQuery(value)
              setLimit(PAGE_SIZE)
            }}
            placeholder="搜标题、关键词或风险色…"
            ariaLabel="搜索设计点卡片"
            className="w-full lg:w-72"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-admin-line pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_FILTERS.map((item) => {
              const active = quickFilter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleQuickFilterChange(item.id)}
                  className={cn(
                    'tactile-press rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                    active
                      ? 'border-admin-accent bg-admin-accent-soft text-admin-accent-text'
                      : 'border-admin-line bg-admin-surface text-admin-ink-muted hover:border-admin-line-strong hover:text-admin-ink',
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-admin-ink-muted">
            <span className="tabular-nums">
              匹配 <span className="font-medium text-admin-ink">{filteredCards.length}</span> 张
            </span>
            {hasFilters ? (
              <button
                type="button"
                onClick={handleClearFilters}
                className="font-medium text-admin-accent-text underline-offset-4 hover:underline"
              >
                清除筛选
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {visibleCards.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((card) => {
              const review = reviews[card.slug]
              const reviewMeta = review ? REVIEW_BADGE_META[review.status] : null
              const dimLabel =
                DESIGN_DIMENSIONS.find((item) => item.id === card.dimension)?.shortLabel ??
                card.dimension

              return (
                <button
                  key={card.slug}
                  type="button"
                  onClick={() => setActiveSlug(card.slug)}
                  className="tactile-press group flex h-full min-w-0 flex-col rounded-lg border border-admin-line bg-admin-surface p-3 text-left transition duration-fast ease-enter hover:border-admin-line-strong hover:shadow-admin-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                >
                  <DesignCardPreview card={card} size="card" />

                  <div className="mt-3 flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-sm font-medium leading-5 text-admin-ink">
                        {card.title}
                      </h3>
                      {card.featured ? (
                        <span
                          title="含 1:1 实机交互标本"
                          className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-admin-accent-soft px-1.5 py-0.5 text-xs font-medium text-admin-accent-text"
                        >
                          <Star aria-hidden className="size-3 fill-current" />
                          实机
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-1 truncate font-mono text-xs text-admin-ink-muted">
                      {card.slug}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 text-xs">
                      <div className="flex min-w-0 items-center gap-2 text-admin-ink-muted">
                        <span>{dimLabel}</span>
                        <span aria-hidden>·</span>
                        <span>{DESIGN_STYLE_LABELS[card.styleRegister] ?? card.styleRegister}</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {card.hasLiteralColor ? (
                          <span
                            title={`含硬编码色词：${card.literalColors.join('、')}`}
                            className="inline-flex items-center gap-1 rounded-sm bg-admin-warning-soft px-1.5 py-0.5 text-admin-warning"
                          >
                            <AlertTriangle aria-hidden className="size-3" />
                            色词
                          </span>
                        ) : null}
                        {card.heavyPropMetaphor ? (
                          <span className="rounded-sm bg-admin-well px-1.5 py-0.5 text-admin-ink-muted">
                            强隐喻
                          </span>
                        ) : null}
                        {reviewMeta ? (
                          <span className={cn('rounded-sm px-1.5 py-0.5 font-medium', reviewMeta.cls)}>
                            {reviewMeta.label}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {hasMore ? (
            <div className="flex flex-col items-center gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
              >
                加载更多（剩余 {filteredCards.length - visibleCards.length} 张）
              </Button>
              <p className="text-xs tabular-nums text-admin-ink-muted">
                当前显示 {visibleCards.length} / {filteredCards.length}
              </p>
            </div>
          ) : (
            <p className="pt-2 text-center text-xs tabular-nums text-admin-ink-muted">
              已显示全部 {filteredCards.length} 张匹配卡片
            </p>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-admin-line-strong bg-admin-well px-6 py-16 text-center">
          <p className="text-sm font-medium text-admin-ink">没有匹配的设计点卡片</p>
          <p className="mt-1.5 text-xs text-admin-ink-muted">
            换一个关键词，或清除维度与体检快筛条件后重试。
          </p>
          <Button variant="outline" size="sm" className="mt-4" onClick={handleClearFilters}>
            清除全部筛选
          </Button>
        </div>
      )}

      <DesignPointDialog
        card={activeCard}
        open={activeCard !== null}
        onOpenChange={(open) => {
          if (!open) setActiveSlug(null)
        }}
        positionLabel={
          activeIndex >= 0 ? `${activeIndex + 1} / ${filteredCards.length}` : undefined
        }
        onPrev={
          activeIndex > 0
            ? () => setActiveSlug(filteredCards[activeIndex - 1].slug)
            : undefined
        }
        onNext={
          activeIndex >= 0 && activeIndex + 1 < filteredCards.length
            ? () => setActiveSlug(filteredCards[activeIndex + 1].slug)
            : undefined
        }
        review={activeCard ? reviews[activeCard.slug] : undefined}
        onSetReview={setReview}
        onUpdateNote={updateNote}
      />
    </div>
  )
}
