import { useMemo, useState } from 'react'
import { ArrowLeft, ChevronRight, RotateCcw, Star } from 'lucide-react'
import { Badge, type BadgeTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { SearchField } from '@/components/ui/SearchField'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { DesignCardPreview } from './DesignCardPreview'
import { DesignPointDialog } from './DesignPointDialog'
import {
  DIMENSION_DESCRIPTIONS,
  FIDELITY_META,
  FIDELITY_ORDER,
  getPreviewFidelity,
  type PreviewFidelity,
} from './designPointMeta'
import {
  DESIGN_DIMENSIONS,
  DESIGN_POINT_CARDS,
  DESIGN_POINTS_TOTAL,
  DESIGN_STYLE_LABELS,
  type DesignDimensionId,
  type DesignPointCard,
} from './designPointsCatalog'
import { useCardReviews, type CardReviewEntry, type CardReviewStatus } from './useCardReviews'

type QuickFilter =
  | 'all'
  | PreviewFidelity
  | 'literal-color'
  | 'prop-metaphor'
  | 'loop'
  | 'needs-work'
  | 'passed'

const ROWS_PREVIEW = 8
const RESULTS_PAGE_SIZE = 24

const FILTER_GROUPS: readonly { id: string; filters: readonly { id: QuickFilter; label: string }[] }[] = [
  {
    id: 'fidelity',
    filters: [
      { id: 'all', label: '全部' },
      { id: 'specimen', label: '实机' },
      { id: 'blueprint', label: '专属蓝图' },
      { id: 'schematic', label: '通用示意' },
    ],
  },
  {
    id: 'risk',
    filters: [
      { id: 'literal-color', label: '色词' },
      { id: 'prop-metaphor', label: '强隐喻' },
      { id: 'loop', label: '循环' },
    ],
  },
  {
    id: 'review',
    filters: [
      { id: 'needs-work', label: '待调/重写' },
      { id: 'passed', label: '已通过' },
    ],
  },
]

const REVIEW_META: Record<CardReviewStatus, { label: string; tone: BadgeTone }> = {
  pass: { label: '合理', tone: 'success' },
  tweak: { label: '待调', tone: 'warning' },
  rewrite: { label: '重写', tone: 'danger' },
}

const FIDELITY_FILL: Record<PreviewFidelity, string> = {
  specimen: 'bg-admin-primary',
  blueprint: 'bg-admin-ink-muted',
  schematic: 'bg-admin-line-strong',
}

const FIDELITIES: readonly PreviewFidelity[] = ['specimen', 'blueprint', 'schematic']

interface ScopeStats {
  total: number
  specimen: number
  blueprint: number
  schematic: number
  literalColor: number
  propMetaphor: number
  loop: number
  pass: number
  tweak: number
  rewrite: number
}

function emptyStats(): ScopeStats {
  return {
    total: 0,
    specimen: 0,
    blueprint: 0,
    schematic: 0,
    literalColor: 0,
    propMetaphor: 0,
    loop: 0,
    pass: 0,
    tweak: 0,
    rewrite: 0,
  }
}

function accumulate(stats: ScopeStats, card: DesignPointCard, review?: CardReviewEntry) {
  stats.total += 1
  stats[getPreviewFidelity(card)] += 1
  if (card.hasLiteralColor) stats.literalColor += 1
  if (card.heavyPropMetaphor) stats.propMetaphor += 1
  if (card.hasLoop) stats.loop += 1
  if (review) stats[review.status] += 1
}

function share(part: number, total: number) {
  return total > 0 ? (part / total) * 100 : 0
}

function FlagBadges({ card }: { card: DesignPointCard }) {
  if (!card.hasLiteralColor && !card.heavyPropMetaphor && !card.hasLoop) return null
  return (
    <>
      {card.hasLiteralColor ? (
        <Badge
          variant="plain"
          tone="warning"
          title={`含硬编码色词：${card.literalColors.join('、') || '见正文'}`}
        >
          色词
        </Badge>
      ) : null}
      {card.heavyPropMetaphor ? (
        <Badge variant="plain" tone="neutral">
          强隐喻
        </Badge>
      ) : null}
      {card.hasLoop ? (
        <Badge variant="plain" tone="neutral">
          循环
        </Badge>
      ) : null}
    </>
  )
}

function ReviewBadge({ review }: { review?: CardReviewEntry }) {
  if (!review) return null
  const meta = REVIEW_META[review.status]
  return (
    <Badge variant="plain" tone={meta.tone}>
      {meta.label}
    </Badge>
  )
}

/** 有专属预览（实机 / 专属蓝图）的卡片才用图卡陈列 */
function PreviewTile({
  card,
  review,
  onOpen,
  className,
}: {
  card: DesignPointCard
  review?: CardReviewEntry
  onOpen: () => void
  className?: string
}) {
  const isSpecimen = getPreviewFidelity(card) === 'specimen'
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'tactile-press group flex h-full min-w-0 flex-col rounded-lg border border-admin-line bg-admin-surface p-3 text-left transition duration-fast ease-enter hover:border-admin-line-strong hover:shadow-admin-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
        className,
      )}
    >
      <DesignCardPreview card={card} size="card" />

      <div className="mt-3 flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-medium leading-5 text-admin-ink">{card.title}</h3>
          {isSpecimen ? (
            <span
              title="1:1 可操作实机标本"
              className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-admin-primary-soft px-1.5 py-0.5 text-xs font-medium text-admin-primary-text"
            >
              <Star aria-hidden className="size-3 fill-current" />
              实机
            </span>
          ) : null}
        </div>

        <p className="mt-1 truncate font-mono text-xs text-admin-ink-muted">{card.slug}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3 text-xs">
          <span className="text-admin-ink-muted">
            {DESIGN_STYLE_LABELS[card.styleRegister] ?? card.styleRegister}
          </span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <FlagBadges card={card} />
            <ReviewBadge review={review} />
          </span>
        </div>
      </div>
    </button>
  )
}

/** 没有独立预览的卡片：不画假预览，用结构条目呈现（标题 + 摘要 + 关键词 + 风险 + 审校） */
function StructureRow({
  card,
  review,
  index,
  showDimension,
  onOpen,
}: {
  card: DesignPointCard
  review?: CardReviewEntry
  index: number
  showDimension?: boolean
  onOpen: () => void
}) {
  const fidelity = getPreviewFidelity(card)
  const dimShort =
    DESIGN_DIMENSIONS.find((dim) => dim.id === card.dimension)?.shortLabel ?? card.dimension

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-fast hover:bg-admin-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-admin-focus"
    >
      <span className="mt-0.5 w-6 shrink-0 font-mono text-xs tabular-nums text-admin-ink-subtle">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sm font-medium leading-5 text-admin-ink">{card.title}</span>
          {showDimension ? (
            <Badge variant="plain" tone="neutral">
              {dimShort}
            </Badge>
          ) : null}
          {showDimension ? (
            <Badge variant="plain" tone={fidelity === 'specimen' ? 'primary' : 'neutral'}>
              {FIDELITY_META[fidelity].short}
            </Badge>
          ) : null}
          <FlagBadges card={card} />
          <ReviewBadge review={review} />
        </span>
        <span className="mt-1 flex min-w-0 items-baseline gap-2 text-xs text-admin-ink-muted">
          <span className="shrink-0 font-mono">{card.slug}</span>
          <span className="hidden min-w-0 truncate sm:inline">{card.summary}</span>
        </span>
      </span>
      <ChevronRight
        aria-hidden
        className="mt-0.5 size-4 shrink-0 text-admin-ink-muted transition-transform duration-fast group-hover:translate-x-0.5"
      />
    </button>
  )
}

/**
 * 设计点库工作台（Operate 视角）：
 * 不再把 222 张卡平铺成等权图卡墙——预览分三档保真度（实机标本 / 专属蓝图 / 通用示意），
 * 只有前两档用图卡陈列，通用示意以结构条目呈现，避免同族共用示意被误读成重复卡片。
 * 信息架构：库体检 → 实机标本 → 按维度进入 → 维度内「专属预览 + 结构条目」；检索 / 体检 / 审校筛选时切换为跨维度结果列表。
 */
export function DesignPointsView() {
  const { reduced } = useMotion()
  const { reviews, setReview, updateNote, resetReviews } = useCardReviews()

  const [dimension, setDimension] = useState<'all' | DesignDimensionId>('all')
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(RESULTS_PAGE_SIZE)
  const [expandedDims, setExpandedDims] = useState<Record<string, boolean>>({})
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [resetReviewsOpen, setResetReviewsOpen] = useState(false)

  const queryText = query.trim().toLowerCase()

  const { globalStats, dimStats } = useMemo(() => {
    const global = emptyStats()
    const byDim = new Map<DesignDimensionId, ScopeStats>()
    for (const dim of DESIGN_DIMENSIONS) byDim.set(dim.id, emptyStats())
    for (const card of DESIGN_POINT_CARDS) {
      const review = reviews[card.slug]
      accumulate(global, card, review)
      const bucket = byDim.get(card.dimension)
      if (bucket) accumulate(bucket, card, review)
    }
    return { globalStats: global, dimStats: byDim }
  }, [reviews])

  const scopeStats = dimension === 'all' ? globalStats : (dimStats.get(dimension) ?? globalStats)
  const reviewedTotal = globalStats.pass + globalStats.tweak + globalStats.rewrite
  const animatedReviewed = useAnimatedNumber(reviewedTotal, reduced) ?? reviewedTotal

  const matchesFilter = (card: DesignPointCard): boolean => {
    const review = reviews[card.slug]
    switch (quickFilter) {
      case 'specimen':
      case 'blueprint':
      case 'schematic':
        if (getPreviewFidelity(card) !== quickFilter) return false
        break
      case 'literal-color':
        if (!card.hasLiteralColor) return false
        break
      case 'prop-metaphor':
        if (!card.heavyPropMetaphor) return false
        break
      case 'loop':
        if (!card.hasLoop) return false
        break
      case 'needs-work':
        if (review?.status !== 'tweak' && review?.status !== 'rewrite') return false
        break
      case 'passed':
        if (review?.status !== 'pass') return false
        break
      default:
        break
    }
    if (!queryText) return true
    const haystack =
      `${card.title} ${card.slug} ${card.role} ${card.keywords.join(' ')} ${card.summary} ${card.literalColors.join(' ')}`.toLowerCase()
    return haystack.includes(queryText)
  }

  const isFiltering = quickFilter !== 'all' || queryText !== ''

  const resultCards = useMemo(() => {
    if (!isFiltering) return []
    const dimOrder = new Map(DESIGN_DIMENSIONS.map((dim, index) => [dim.id, index]))
    return DESIGN_POINT_CARDS.filter(
      (card) => (dimension === 'all' || card.dimension === dimension) && matchesFilter(card),
    ).sort((a, b) => {
      const da = dimOrder.get(a.dimension) ?? 0
      const db = dimOrder.get(b.dimension) ?? 0
      if (da !== db) return da - db
      return FIDELITY_ORDER[getPreviewFidelity(a)] - FIDELITY_ORDER[getPreviewFidelity(b)]
    })
    // matchesFilter 只依赖 quickFilter / queryText / reviews
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFiltering, dimension, quickFilter, queryText, reviews])

  const dimensionView = useMemo(() => {
    if (dimension === 'all' || isFiltering) return null
    const cards = DESIGN_POINT_CARDS.filter((card) => card.dimension === dimension)
    const tiles = cards
      .filter((card) => getPreviewFidelity(card) !== 'schematic')
      .sort((a, b) => FIDELITY_ORDER[getPreviewFidelity(a)] - FIDELITY_ORDER[getPreviewFidelity(b)])
    const rows = cards.filter((card) => getPreviewFidelity(card) === 'schematic')
    return { tiles, rows }
  }, [dimension, isFiltering])

  const specimenCards = useMemo(
    () => DESIGN_POINT_CARDS.filter((card) => getPreviewFidelity(card) === 'specimen'),
    [],
  )

  const visibleResults = resultCards.slice(0, limit)
  const hasMoreResults = visibleResults.length < resultCards.length

  const dimExpanded = dimension !== 'all' && Boolean(expandedDims[dimension])
  const visibleRows = dimensionView
    ? dimExpanded
      ? dimensionView.rows
      : dimensionView.rows.slice(0, ROWS_PREVIEW)
    : []

  const activeList: readonly DesignPointCard[] = isFiltering
    ? resultCards
    : dimensionView
      ? [...dimensionView.tiles, ...dimensionView.rows]
      : specimenCards
  const activeIndex = activeSlug ? activeList.findIndex((card) => card.slug === activeSlug) : -1
  const activeCard: DesignPointCard | null = activeIndex >= 0 ? activeList[activeIndex] : null

  const filterCount = (id: QuickFilter): number => {
    switch (id) {
      case 'all':
        return scopeStats.total
      case 'specimen':
        return scopeStats.specimen
      case 'blueprint':
        return scopeStats.blueprint
      case 'schematic':
        return scopeStats.schematic
      case 'literal-color':
        return scopeStats.literalColor
      case 'prop-metaphor':
        return scopeStats.propMetaphor
      case 'loop':
        return scopeStats.loop
      case 'needs-work':
        return scopeStats.tweak + scopeStats.rewrite
      case 'passed':
        return scopeStats.pass
    }
  }

  const handleDimensionChange = (next: 'all' | DesignDimensionId) => {
    setDimension(next)
    setLimit(RESULTS_PAGE_SIZE)
  }

  const handleQuickFilterChange = (next: QuickFilter) => {
    setQuickFilter(next)
    setLimit(RESULTS_PAGE_SIZE)
  }

  // 体检条 / 构成图例是「全库口径」：点它时回到全部维度，避免图例计数与当前结果范围不一致
  const applyGlobalFilter = (next: QuickFilter) => {
    setDimension('all')
    setQuickFilter(next)
    setLimit(RESULTS_PAGE_SIZE)
  }

  const handleClearFilters = () => {
    setQuickFilter('all')
    setQuery('')
    setLimit(RESULTS_PAGE_SIZE)
  }

  const hasFilters = quickFilter !== 'all' || queryText !== ''
  const globalActive = dimension === 'all' && quickFilter !== 'all'

  const activeDim = dimension === 'all' ? null : DESIGN_DIMENSIONS.find((dim) => dim.id === dimension)
  const activeDimIndex = activeDim ? DESIGN_DIMENSIONS.indexOf(activeDim) : -1

  return (
    <div className="mt-5 min-w-0 space-y-6">
      {/* 库体检：构成 / 提示词体检 / 审校进度 */}
      <section
        aria-label="设计点库体检"
        className="grid gap-5 rounded-lg border border-admin-line bg-admin-surface p-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8 xl:p-5"
      >
        <div className="min-w-0">
          <p className="text-xs font-medium text-admin-ink-muted">卡片构成</p>
          <p className="mt-1.5 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-semibold tabular-nums text-admin-ink">
              {DESIGN_POINTS_TOTAL}
            </span>
            <span className="text-xs text-admin-ink-muted">
              张 · {DESIGN_DIMENSIONS.length} 个维度
            </span>
          </p>
          <div
            className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-admin-well"
            role="img"
            aria-label={`实机 ${globalStats.specimen}、专属蓝图 ${globalStats.blueprint}、通用示意 ${globalStats.schematic}`}
          >
            {FIDELITIES.map((fid) => (
              <span
                key={fid}
                className={FIDELITY_FILL[fid]}
                style={{ width: `${share(globalStats[fid], globalStats.total)}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {FIDELITIES.map((fid) => {
              const active = globalActive && quickFilter === fid
              return (
                <button
                  key={fid}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyGlobalFilter(active ? 'all' : fid)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-sm transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                    active ? 'font-medium text-admin-ink' : 'text-admin-ink-muted hover:text-admin-ink',
                  )}
                >
                  <span aria-hidden className={cn('size-2 rounded-full', FIDELITY_FILL[fid])} />
                  {FIDELITY_META[fid].short}
                  <span className="font-mono tabular-nums">{globalStats[fid]}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-medium text-admin-ink-muted">提示词体检</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(
              [
                { id: 'literal-color', label: '含硬编码色词', value: globalStats.literalColor },
                { id: 'prop-metaphor', label: '强道具隐喻', value: globalStats.propMetaphor },
                { id: 'loop', label: '持续循环', value: globalStats.loop },
              ] as const
            ).map((item) => {
              const active = globalActive && quickFilter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyGlobalFilter(active ? 'all' : item.id)}
                  className={cn(
                    'rounded-md px-3 py-2 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                    active
                      ? 'bg-admin-primary-soft ring-1 ring-admin-primary'
                      : 'bg-admin-well hover:bg-admin-subtle',
                  )}
                >
                  <span className="block font-mono text-lg font-semibold leading-none tabular-nums text-admin-ink">
                    {item.value}
                  </span>
                  <span className="mt-1.5 block text-xs leading-4 text-admin-ink-muted">
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="min-w-0 sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-admin-ink-muted">实测审校</p>
            {reviewedTotal > 0 ? (
              <button
                type="button"
                onClick={() => setResetReviewsOpen(true)}
                aria-label="重置全部审校标记"
                title="重置全部审校标记"
                className="grid size-7 shrink-0 place-items-center rounded-md text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink"
              >
                <RotateCcw aria-hidden className="size-3.5" />
              </button>
            ) : null}
          </div>
          <p className="mt-1.5 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-semibold tabular-nums text-admin-ink">
              {animatedReviewed}
            </span>
            <span className="text-xs text-admin-ink-muted">/ {DESIGN_POINTS_TOTAL} 已审</span>
          </p>
          <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-admin-well">
            <span
              className="bg-admin-success"
              style={{ width: `${share(globalStats.pass, globalStats.total)}%` }}
            />
            <span
              className="bg-admin-warning"
              style={{ width: `${share(globalStats.tweak, globalStats.total)}%` }}
            />
            <span
              className="bg-admin-danger"
              style={{ width: `${share(globalStats.rewrite, globalStats.total)}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <button
              type="button"
              aria-pressed={globalActive && quickFilter === 'needs-work'}
              onClick={() =>
                applyGlobalFilter(globalActive && quickFilter === 'needs-work' ? 'all' : 'needs-work')
              }
              className={cn(
                'inline-flex items-center gap-1.5 rounded-sm transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                globalActive && quickFilter === 'needs-work'
                  ? 'font-medium text-admin-ink'
                  : 'text-admin-ink-muted hover:text-admin-ink',
              )}
            >
              待调/重写
              <span className="font-mono tabular-nums">
                {globalStats.tweak + globalStats.rewrite}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={globalActive && quickFilter === 'passed'}
              onClick={() =>
                applyGlobalFilter(globalActive && quickFilter === 'passed' ? 'all' : 'passed')
              }
              className={cn(
                'inline-flex items-center gap-1.5 rounded-sm transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                globalActive && quickFilter === 'passed'
                  ? 'font-medium text-admin-ink'
                  : 'text-admin-ink-muted hover:text-admin-ink',
              )}
            >
              已通过
              <span className="font-mono tabular-nums">{globalStats.pass}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 工具栏：维度页签 + 搜索 + 三组筛选 */}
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
              setLimit(RESULTS_PAGE_SIZE)
            }}
            placeholder="搜标题、关键词、摘要或风险色…"
            ariaLabel="搜索设计点卡片"
            className="w-full lg:w-72"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-admin-line pb-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            {FILTER_GROUPS.map((group, groupIndex) => (
              <div key={group.id} className="flex flex-wrap items-center gap-1.5">
                {groupIndex > 0 ? (
                  <span aria-hidden className="mx-1 hidden h-4 w-px bg-admin-line sm:block" />
                ) : null}
                {group.filters.map((item) => {
                  const active = quickFilter === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleQuickFilterChange(active ? 'all' : item.id)}
                      className={cn(
                        'tactile-press inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                        active
                          ? 'border-admin-primary bg-admin-primary-soft text-admin-primary-text'
                          : 'border-admin-line bg-admin-surface text-admin-ink-muted hover:border-admin-line-strong hover:text-admin-ink',
                      )}
                    >
                      {item.label}
                      <span className="font-mono tabular-nums">{filterCount(item.id)}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-admin-ink-muted">
            {isFiltering ? (
              <span className="tabular-nums">
                匹配 <span className="font-medium text-admin-ink">{resultCards.length}</span> 张
              </span>
            ) : null}
            {hasFilters ? (
              <button
                type="button"
                onClick={handleClearFilters}
                className="font-medium text-admin-primary-text underline-offset-4 hover:underline"
              >
                清除筛选
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {isFiltering ? (
        /* 结果模式：跨维度扁平列表 */
        <section aria-label="筛选结果" className="space-y-3">
          {resultCards.length > 0 ? (
            <>
              <div className="divide-y divide-admin-line overflow-hidden rounded-lg border border-admin-line bg-admin-surface">
                {visibleResults.map((card, index) => (
                  <StructureRow
                    key={card.slug}
                    card={card}
                    review={reviews[card.slug]}
                    index={index}
                    showDimension
                    onOpen={() => setActiveSlug(card.slug)}
                  />
                ))}
              </div>
              {hasMoreResults ? (
                <div className="flex flex-col items-center gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setLimit((prev) => prev + RESULTS_PAGE_SIZE)}
                  >
                    加载更多（剩余 {resultCards.length - visibleResults.length} 张）
                  </Button>
                  <p className="text-xs tabular-nums text-admin-ink-muted">
                    当前显示 {visibleResults.length} / {resultCards.length}
                  </p>
                </div>
              ) : (
                <p className="text-center text-xs tabular-nums text-admin-ink-muted">
                  已显示全部 {resultCards.length} 张匹配卡片
                </p>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-admin-line-strong bg-admin-well px-6 py-14 text-center">
              <p className="text-sm font-medium text-admin-ink">没有匹配的设计点卡片</p>
              <p className="mt-1.5 text-xs text-admin-ink-muted">
                换一个关键词，或清除维度与筛选条件后重试。
              </p>
              <Button variant="outline" size="sm" className="mt-4" onClick={handleClearFilters}>
                清除全部筛选
              </Button>
            </div>
          )}
        </section>
      ) : dimensionView && activeDim ? (
        /* 维度模式：带专属预览的图卡 + 通用示意的结构条目 */
        <section aria-label={activeDim.label} className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-xs tabular-nums text-admin-ink-muted">
                {String(activeDimIndex + 1).padStart(2, '0')} /{' '}
                {String(DESIGN_DIMENSIONS.length).padStart(2, '0')} ·{' '}
                {dimensionView.tiles.length + dimensionView.rows.length} 张
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-admin-ink">
                {activeDim.label}
              </h2>
              <p className="mt-1 text-sm text-admin-ink-muted">
                {DIMENSION_DESCRIPTIONS[activeDim.id]}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => handleDimensionChange('all')}>
              <ArrowLeft aria-hidden className="size-4" />
              全部维度
            </Button>
          </div>

          {dimensionView.tiles.length > 0 ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-medium text-admin-ink">带专属预览</h3>
                <span className="font-mono text-xs tabular-nums text-admin-ink-muted">
                  实机{' '}
                  {dimensionView.tiles.filter((card) => getPreviewFidelity(card) === 'specimen').length}{' '}
                  · 专属蓝图{' '}
                  {
                    dimensionView.tiles.filter((card) => getPreviewFidelity(card) === 'blueprint')
                      .length
                  }
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {dimensionView.tiles.map((card) => (
                  <PreviewTile
                    key={card.slug}
                    card={card}
                    review={reviews[card.slug]}
                    onOpen={() => setActiveSlug(card.slug)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {dimensionView.rows.length > 0 ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-medium text-admin-ink">通用示意</h3>
                  <p className="mt-0.5 text-xs leading-5 text-admin-ink-muted">
                    这些卡片没有独立预览（同族共用一张示意，不代表本卡构图），按结构摘要浏览，点开看提示词拆解。
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-admin-ink-muted">
                  {dimensionView.rows.length} 张
                </span>
              </div>
              <div className="divide-y divide-admin-line overflow-hidden rounded-lg border border-admin-line bg-admin-surface">
                {visibleRows.map((card, index) => (
                  <StructureRow
                    key={card.slug}
                    card={card}
                    review={reviews[card.slug]}
                    index={index}
                    onOpen={() => setActiveSlug(card.slug)}
                  />
                ))}
              </div>
              {visibleRows.length < dimensionView.rows.length ? (
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setExpandedDims((prev) => ({ ...prev, [dimension]: true }))
                    }
                  >
                    展开剩余 {dimensionView.rows.length - visibleRows.length} 张
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : (
        /* 总览模式：实机标本 + 七个维度入口 */
        <>
          <section aria-label="实机标本" className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold tracking-tight text-admin-ink">
                  实机标本
                </h2>
                <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
                  {specimenCards.length}{' '}
                  张 1:1 可操作组件，直接点击、输入、切换状态验收；它们是库里唯一经过实机还原的卡片。
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-admin-ink-muted">
                {specimenCards.length} / {DESIGN_POINTS_TOTAL}
              </span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {specimenCards.map((card) => (
                <PreviewTile
                  key={card.slug}
                  card={card}
                  review={reviews[card.slug]}
                  onOpen={() => setActiveSlug(card.slug)}
                  className="w-72 shrink-0"
                />
              ))}
            </div>
          </section>

          <section aria-label="按维度进入" className="space-y-3">
            <div className="min-w-0">
              <h2 className="font-display text-lg font-semibold tracking-tight text-admin-ink">
                按维度进入
              </h2>
              <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
                7 个页面区域，共 {DESIGN_POINTS_TOTAL} 张卡。维度内先列有专属预览的卡片（实机 +
                专属蓝图），其余卡片以结构条目列出，不再用同族共用的示意冒充独立预览。
              </p>
            </div>
            <div className="divide-y divide-admin-line overflow-hidden rounded-lg border border-admin-line bg-admin-surface">
              {DESIGN_DIMENSIONS.map((dim, index) => {
                const stats = dimStats.get(dim.id) ?? globalStats
                const reviewed = stats.pass + stats.tweak + stats.rewrite
                return (
                  <button
                    key={dim.id}
                    type="button"
                    onClick={() => handleDimensionChange(dim.id)}
                    className="group grid w-full grid-cols-1 gap-3 px-4 py-4 text-left transition-colors duration-fast hover:bg-admin-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-admin-focus sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <span className="hidden font-mono text-xs tabular-nums text-admin-ink-muted sm:col-span-1 sm:block">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 sm:col-span-5">
                      <span className="block text-sm font-medium text-admin-ink">{dim.label}</span>
                      <span className="mt-0.5 block text-xs leading-5 text-admin-ink-muted">
                        {DIMENSION_DESCRIPTIONS[dim.id]}
                      </span>
                    </span>
                    <span className="min-w-0 sm:col-span-4">
                      <span
                        className="flex h-1.5 overflow-hidden rounded-full bg-admin-well"
                        aria-hidden
                      >
                        {FIDELITIES.map((fid) => (
                          <span
                            key={fid}
                            className={FIDELITY_FILL[fid]}
                            style={{ width: `${share(stats[fid], stats.total)}%` }}
                          />
                        ))}
                      </span>
                      <span className="mt-1.5 block text-xs text-admin-ink-muted">
                        实机 <span className="font-mono tabular-nums">{stats.specimen}</span> ·
                        专属蓝图 <span className="font-mono tabular-nums">{stats.blueprint}</span> ·
                        通用示意 <span className="font-mono tabular-nums">{stats.schematic}</span>
                      </span>
                    </span>
                    <span className="flex items-center justify-between gap-3 sm:col-span-2 sm:justify-end">
                      <span className="text-right">
                        <span className="block font-mono text-sm font-semibold tabular-nums text-admin-ink">
                          {stats.total}
                        </span>
                        <span className="block font-mono text-xs tabular-nums text-admin-ink-muted">
                          已审 {reviewed}/{stats.total}
                        </span>
                      </span>
                      <ChevronRight
                        aria-hidden
                        className="size-4 shrink-0 text-admin-ink-muted transition-transform duration-fast group-hover:translate-x-0.5"
                      />
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        </>
      )}

      <DesignPointDialog
        card={activeCard}
        open={activeCard !== null}
        onOpenChange={(open) => {
          if (!open) setActiveSlug(null)
        }}
        positionLabel={
          activeIndex >= 0 ? `${activeIndex + 1} / ${activeList.length}` : undefined
        }
        onPrev={
          activeIndex > 0 ? () => setActiveSlug(activeList[activeIndex - 1].slug) : undefined
        }
        onNext={
          activeIndex >= 0 && activeIndex + 1 < activeList.length
            ? () => setActiveSlug(activeList[activeIndex + 1].slug)
            : undefined
        }
        review={activeCard ? reviews[activeCard.slug] : undefined}
        onSetReview={setReview}
        onUpdateNote={updateNote}
      />

      <ConfirmDialog
        open={resetReviewsOpen}
        onOpenChange={setResetReviewsOpen}
        title="清除全部审校标记？"
        description={`将移除本地保存的 ${reviewedTotal} 条实测审校标记与备注，且无法撤销。`}
        details={['全部卡片恢复为未审校状态', '只影响本机保存的审校记录，不改动卡片提示词']}
        confirmLabel="清除全部标记"
        onConfirm={() => {
          resetReviews()
          setResetReviewsOpen(false)
        }}
      />
    </div>
  )
}
