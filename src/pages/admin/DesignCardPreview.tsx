import { useEffect, useRef, useState } from 'react'
import { Check, ChevronRight, Layers, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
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
 * 轻量 DOM 隔离承载引擎（Zero iframe + CSS Containment）：
 * - 通过 contain: layout paint style 隔离每个预览的布局/绘制/样式计算，222 卡网格保持丝滑；
 * - 10 张 ★ 精选设计点直通 FeaturedSpecimens，渲染真实可操作页面组件；
 * - 其余 212 张渲染对应「结构原型」，响应点击/拖拽/悬停与视口宽度变化，无视频式假播放定时器。
 */
export function DesignCardPreview({
  card,
  size = 'card',
  resetKey = 0,
  className,
}: DesignCardPreviewProps) {
  const [splitPos, setSplitPos] = useState(52)
  const [draggingSplit, setDraggingSplit] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const splitRef = useRef<HTMLDivElement | null>(null)
  const isStage = size === 'stage'

  useEffect(() => {
    setSplitPos(52)
    setActiveTab(0)
    setOpenFaq(0)
  }, [resetKey, card.slug])

  const updateSplitFromClientX = (clientX: number) => {
    const el = splitRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = ((clientX - rect.left) / rect.width) * 100
    setSplitPos(Math.max(18, Math.min(82, Math.round(ratio))))
  }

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

  const line = (w: string, strong = false) => (
    <span
      className={cn(
        'block rounded-full',
        strong ? 'h-2 bg-admin-ink' : 'h-1.5 bg-admin-line-strong',
        w,
      )}
    />
  )

  const softLine = (w: string) => (
    <span className={cn('block h-1.5 rounded-full bg-admin-subtle', w)} />
  )

  const accentDot = (sizeCls = 'size-2') => (
    <span className={cn('inline-block shrink-0 rounded-full bg-admin-accent', sizeCls)} />
  )

  const mediaBox = (extra?: string) => (
    <div
      className={cn(
        'relative overflow-hidden rounded-sm border border-admin-line bg-admin-well',
        extra,
      )}
    >
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-admin-subtle" />
      <span className="absolute top-2 right-2 size-2 rounded-full bg-admin-line-strong" />
    </div>
  )

  const renderContent = () => {
    switch (card.previewKind) {
      /* ---------------- HERO (50 cards) ---------------- */
      case 'hero-opposing-gallery':
        return (
          <div className="flex h-full flex-col justify-between gap-2 overflow-hidden">
            <div className="flex flex-col items-center gap-1 pt-0.5">
              <div className="flex items-center gap-1">
                {line(isStage ? 'w-28' : 'w-16', true)}
                <span className="size-1.5 rounded-full border border-admin-accent" />
              </div>
              {softLine(isStage ? 'w-44' : 'w-24')}
            </div>
            <div className="grid flex-1 grid-cols-4 gap-1.5 overflow-hidden pt-1">
              {[0, 1, 2, 3].map((col) => {
                const isEven = col % 2 === 0
                return (
                  <div
                    key={col}
                    className={cn(
                      'flex flex-col gap-1 transition-transform duration-slow ease-enter',
                      isEven ? 'group-hover:-translate-y-2' : 'translate-y-1.5 group-hover:-translate-y-0.5',
                    )}
                  >
                    <div className="h-12 rounded-sm border border-admin-line bg-admin-well" />
                    <div className="h-10 rounded-sm border border-admin-line bg-admin-subtle" />
                    <div className="h-8 rounded-sm border border-admin-line bg-admin-well" />
                  </div>
                )
              })}
            </div>
          </div>
        )

      case 'hero-circle-cutout':
        return (
          <div className="grid h-full grid-cols-12 items-center gap-2">
            <div className="col-span-6 flex flex-col gap-1.5">
              <div className="flex items-center gap-1">
                {accentDot('size-1')}
                {softLine('w-10')}
                {accentDot('size-1')}
              </div>
              {line(isStage ? 'w-32' : 'w-20', true)}
              <span className="block h-1.5 w-14 rounded-full bg-admin-warning-soft" />
              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-4 w-12 rounded-sm bg-admin-accent" />
                <span className="h-4 w-7 rounded-sm border border-admin-line bg-admin-surface" />
              </div>
            </div>
            <div className="relative col-span-6 flex h-full items-center justify-end">
              <div className="h-full w-4/5 rounded-l-full border border-admin-line bg-admin-well" />
              <span
                className={cn(
                  'absolute left-0 grid place-items-center rounded-full border border-dashed border-admin-accent bg-admin-surface font-mono text-admin-accent-text transition-transform duration-slow ease-enter hover:rotate-90 group-hover:rotate-45',
                  isStage ? 'size-12 text-xs' : 'size-7 text-xs',
                )}
              >
                •
              </span>
            </div>
          </div>
        )

      case 'hero-aurora-center':
        return (
          <div className="relative flex h-full flex-col overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
            {/* 顶部柔彩极光洗底：严格使用 Admin 语义浅色叠加 + 模糊光斑，替代平涂矩形 */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-2/3 overflow-hidden">
              <span className="absolute -top-8 left-1/4 h-28 w-1/2 rounded-full bg-admin-accent-soft opacity-90 blur-2xl" />
              <span className="absolute -top-6 right-1/6 h-24 w-1/3 rounded-full bg-admin-warning-soft opacity-80 blur-2xl" />
            </div>
            {/* 轻透明无实底导航锚点 */}
            {isStage ? (
              <div className="relative z-10 flex items-center justify-between px-4 pt-3 text-xs text-admin-ink-muted">
                <span className="font-display font-semibold text-admin-ink">Brand</span>
                <div className="flex items-center gap-3">
                  <span>特性</span>
                  <span>文档</span>
                  <span>定价</span>
                </div>
                <span className="font-medium text-admin-ink">登录</span>
              </div>
            ) : null}
            {/* 居中衬线主标题与双操作 */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-1.5 px-4 text-center">
              <p
                className={cn(
                  'font-display font-semibold tracking-tight text-admin-ink',
                  isStage ? 'text-2xl leading-tight' : 'text-xs',
                )}
              >
                自然留白与柔光，承托主叙事
              </p>
              {isStage ? (
                <p className="max-w-sm text-xs leading-5 text-admin-ink-muted">
                  无需实底导航栏截断画布，以低饱和渐变极光与衬线字重拉开首屏层次。
                </p>
              ) : (
                softLine('w-28')
              )}
              <div className="mt-1.5 flex items-center gap-2">
                <span
                  className={cn(
                    'rounded-full bg-admin-ink font-medium text-admin-canvas',
                    isStage ? 'px-4 py-1.5 text-xs' : 'h-4 w-14',
                  )}
                >
                  {isStage ? '开始体验' : null}
                </span>
                {isStage ? (
                  <span className="px-2 py-1 text-xs font-medium text-admin-ink-muted">
                    了解更多 →
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        )

      case 'hero-sticky-pillars':
        return (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-5 flex flex-col justify-end gap-1.5 pb-1">
              {softLine('w-10')}
              {line('w-full', true)}
              {line('w-4/5', true)}
              <span className="mt-1 h-4 w-12 rounded-sm bg-admin-accent" />
            </div>
            <div className="col-span-7 grid grid-cols-2 gap-1.5">
              <div className="flex flex-col gap-1.5">
                {mediaBox('flex-1')}
                <div className="h-6 rounded-sm border border-admin-line bg-admin-surface" />
              </div>
              <div className="flex translate-y-2 flex-col gap-1.5">
                <div className="h-6 rounded-sm border border-admin-line bg-admin-surface" />
                {mediaBox('flex-1')}
              </div>
            </div>
          </div>
        )

      case 'hero-scroll-pillars':
        return (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-6 flex flex-col justify-center gap-1 pr-1">
              <span className={cn('font-display font-semibold leading-tight text-admin-ink', isStage ? 'text-base' : 'text-xs')}>
                先立结构
              </span>
              <span className={cn('font-display font-semibold leading-tight text-admin-accent-text', isStage ? 'text-base' : 'text-xs')}>
                再逐词点亮
              </span>
              <span className={cn('font-display leading-tight text-admin-ink-muted opacity-45', isStage ? 'text-sm' : 'text-xs')}>
                随滚动推进
              </span>
            </div>
            <div className="col-span-6 flex flex-col gap-1.5">
              <div className="flex flex-1 gap-1.5">
                {mediaBox('flex-1')}
                <div className="w-2/5 rounded-sm border border-admin-line bg-admin-surface" />
              </div>
              <div className="flex h-4 items-center gap-1">
                <span className="size-1.5 rounded-full bg-admin-warning" />
                {softLine('w-12')}
              </div>
            </div>
          </div>
        )

      case 'hero-dome-coords':
        return (
          <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line-strong bg-admin-well p-2.5 text-admin-ink">
            <div className="grid grid-cols-4 gap-1 border-b border-admin-line pb-1.5 font-mono text-xs tabular-nums">
              <span className="h-1.5 w-6 rounded-full bg-admin-ink" />
              <span className="h-1.5 w-5 rounded-full bg-admin-line-strong" />
              <span className="h-1.5 w-5 rounded-full bg-admin-line-strong" />
              <span className="ml-auto size-1.5 rounded-full bg-admin-warning" />
            </div>
            <div className="flex items-end justify-between gap-2 rounded-sm bg-admin-surface px-2.5 py-2">
              <span className={cn('font-display font-semibold tracking-tight text-admin-ink', isStage ? 'text-3xl' : 'text-lg')}>
                A<span className="text-admin-warning">.</span>01
              </span>
              <div className="flex flex-col items-end gap-1 pb-1">
                <span className="h-1.5 w-12 rounded-full bg-admin-line-strong" />
                <span className="h-1.5 w-8 rounded-full bg-admin-warning" />
              </div>
            </div>
          </div>
        )

      case 'hero-radial-dome':
        return (
          <div className="relative flex h-full flex-col items-center justify-end overflow-hidden rounded-sm border border-admin-line bg-admin-well pt-2">
            <div className="absolute inset-x-0 top-2 flex items-center justify-center gap-2">
              <span className="h-7 w-4 -rotate-12 rounded-full border border-admin-line-strong bg-admin-surface" />
              <span className="h-8 w-4 -rotate-6 -translate-y-1 rounded-full border border-admin-line-strong bg-admin-subtle" />
              <span className="h-8 w-4 -translate-y-2 rounded-full border border-admin-accent bg-admin-accent-soft" />
              <span className="h-8 w-4 rotate-6 -translate-y-1 rounded-full border border-admin-line-strong bg-admin-subtle" />
              <span className="h-7 w-4 rotate-12 rounded-full border border-admin-line-strong bg-admin-surface" />
            </div>
            <div className="relative z-10 flex h-12 w-3/4 flex-col items-center justify-end gap-1 rounded-t-full border-t border-x border-admin-line bg-admin-surface pb-2.5">
              {line(isStage ? 'w-24' : 'w-14', true)}
              {softLine(isStage ? 'w-32' : 'w-20')}
            </div>
          </div>
        )

      case 'hero-mosaic-collage':
        return (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-5 flex flex-col justify-center gap-1.5">
              {line('w-full', true)}
              {softLine('w-4/5')}
              <span className="mt-1.5 h-4 w-14 rounded-sm bg-admin-accent" />
            </div>
            <div className="col-span-7 grid grid-cols-2 gap-1.5">
              <div className="rounded-sm border border-admin-line bg-admin-well transition-transform duration-base ease-enter group-hover:-rotate-1" />
              <div className="translate-y-1.5 rounded-sm border border-admin-accent bg-admin-accent-soft transition-transform duration-base ease-enter group-hover:rotate-1" />
              <div className="-translate-y-1 rounded-sm border border-admin-line bg-admin-surface" />
              <div className="rounded-sm border border-admin-line bg-admin-subtle" />
            </div>
          </div>
        )

      case 'hero-card-stack':
        return (
          <div className="grid h-full grid-cols-12 items-center gap-2">
            <div className="col-span-6 flex flex-col gap-1.5">
              {line('w-5/6', true)}
              {softLine('w-3/4')}
              <div className="mt-1 flex gap-1.5">
                <span className="h-4 w-12 rounded-sm bg-admin-accent" />
                <span className="h-4 w-10 rounded-sm border border-admin-line bg-admin-surface" />
              </div>
            </div>
            <div className="relative col-span-6 h-full">
              <div className="absolute inset-x-3 inset-y-2 rotate-6 rounded-md border border-admin-line bg-admin-well transition-transform duration-base ease-enter hover:rotate-12 group-hover:rotate-12" />
              <div className="absolute inset-x-2 inset-y-2.5 -rotate-3 rounded-md border border-admin-line bg-admin-subtle transition-transform duration-base ease-enter hover:-rotate-6 group-hover:-rotate-6" />
              <div className="absolute inset-x-1 inset-y-3 rounded-md border border-admin-line-strong bg-admin-surface p-2 shadow-admin-card transition-transform duration-base ease-enter hover:-translate-y-1 group-hover:-translate-y-0.5">
                {line('w-3/4', true)}
                <div className="mt-2 h-6 rounded-sm bg-admin-accent-soft" />
              </div>
            </div>
          </div>
        )

      case 'hero-product-stage':
        return (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                {line(isStage ? 'w-32' : 'w-20', true)}
                {softLine(isStage ? 'w-44' : 'w-28')}
              </div>
              <span className="h-4 w-12 shrink-0 rounded-sm bg-admin-accent" />
            </div>
            <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-admin-line bg-admin-surface">
              <div className="flex h-4 items-center gap-1 border-b border-admin-line bg-admin-well px-2">
                <span className="size-1.5 rounded-full bg-admin-line-strong" />
                <span className="size-1.5 rounded-full bg-admin-line-strong" />
                <span className="size-1.5 rounded-full bg-admin-line-strong" />
              </div>
              <div className="grid flex-1 grid-cols-12 gap-1.5 p-2">
                <div className="col-span-3 rounded-sm bg-admin-well" />
                <div className="col-span-9 grid grid-cols-3 gap-1.5">
                  <div className="rounded-sm border border-admin-line bg-admin-canvas" />
                  <div className="rounded-sm border border-admin-line bg-admin-canvas" />
                  <div className="rounded-sm border border-admin-accent bg-admin-accent-soft" />
                </div>
              </div>
            </div>
          </div>
        )

      case 'hero-search-center':
        return (
          <div className="flex h-full flex-col items-center justify-center gap-2.5 text-center">
            {line(isStage ? 'w-40' : 'w-24', true)}
            {softLine(isStage ? 'w-56' : 'w-32')}
            <div
              className={cn(
                'flex items-center gap-2 rounded-md border border-admin-line-strong bg-admin-surface px-2.5 shadow-admin-card',
                isStage ? 'h-9 w-4/5' : 'h-7 w-11/12',
              )}
            >
              <Search aria-hidden className="size-3 shrink-0 text-admin-ink-muted" />
              {softLine('w-20')}
              <span className="ml-auto h-4 w-8 rounded-sm bg-admin-accent" />
            </div>
          </div>
        )

      case 'hero-typographic-wave':
        return (
          <div className="flex h-full flex-col justify-center gap-2">
            <div className="flex flex-col gap-1">
              <span className={cn('font-display font-semibold tracking-tight text-admin-ink', isStage ? 'text-2xl' : 'text-sm')}>
                主标题焦点，
              </span>
              <span className={cn('font-display font-semibold tracking-tight text-admin-accent-text', isStage ? 'text-2xl' : 'text-sm')}>
                <span className="relative inline-block">
                  核心词波浪
                  <svg
                    aria-hidden
                    viewBox="0 0 120 12"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-1 left-0 h-2 w-full text-admin-warning"
                  >
                    <path
                      d="M2 7C20 2 38 11 58 6C78 1.5 98 10.5 118 5.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="text-admin-warning">。</span>
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-4 w-14 rounded-sm bg-admin-accent" />
              {softLine('w-16')}
            </div>
          </div>
        )

      case 'hero-split-editorial':
        return (
          <div className="grid h-full grid-cols-12 items-center gap-2.5">
            <div className="col-span-6 flex flex-col gap-1.5">
              {line('w-5/6', true)}
              {line('w-3/5', true)}
              {softLine('w-full')}
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="h-4 w-12 rounded-sm bg-admin-accent" />
                {softLine('w-8')}
              </div>
            </div>
            {mediaBox('col-span-6 h-full')}
          </div>
        )

      case 'hero-centered-frame':
        return (
          <div className="flex h-full flex-col items-center justify-center gap-2 rounded-sm border border-admin-line bg-admin-surface p-2.5">
            {softLine('w-12')}
            {line(isStage ? 'w-44' : 'w-28', true)}
            {softLine(isStage ? 'w-52' : 'w-32')}
            <div className="mt-1 flex gap-1.5">
              <span className="h-4 w-14 rounded-sm bg-admin-accent" />
              <span className="h-4 w-12 rounded-sm border border-admin-line bg-admin-well" />
            </div>
          </div>
        )

      /* ---------------- NAV (41 cards) ---------------- */
      case 'nav-sidebar-rail':
        return (
          <div className="flex h-full overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
            <div className="flex w-10 shrink-0 flex-col items-center justify-between border-r border-admin-line bg-admin-well py-2">
              <span className="size-4 rounded-sm bg-admin-ink" />
              <div className="flex flex-col gap-1.5">
                <span className="size-4 rounded-sm bg-admin-selected" />
                <span className="size-4 rounded-sm bg-admin-subtle" />
                <span className="size-4 rounded-sm bg-admin-subtle" />
              </div>
              <span className="size-3.5 rounded-full bg-admin-line-strong" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-2.5">
              <div className="flex items-center justify-between border-b border-admin-line pb-1.5">
                {line('w-16', true)}
                <span className="h-3.5 w-10 rounded-sm bg-admin-accent" />
              </div>
              <div className="grid flex-1 grid-cols-2 gap-1.5">
                <div className="rounded-sm bg-admin-well" />
                <div className="rounded-sm bg-admin-well" />
              </div>
            </div>
          </div>
        )

      case 'nav-command-toolbar':
        return (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center gap-1.5 rounded-sm border border-admin-line bg-admin-surface px-2 py-1.5">
              <Search aria-hidden className="size-3 shrink-0 text-admin-ink-muted" />
              {softLine('w-20')}
              <span className="ml-auto rounded-sm bg-admin-well px-1 font-mono text-xs text-admin-ink-muted">
                ⌘K
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-1 rounded-sm border border-admin-line bg-admin-surface p-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={cn(
                    'flex items-center justify-between rounded-sm px-2 py-1',
                    i === 0 && 'bg-admin-selected',
                  )}
                >
                  {i === 0 ? line('w-24', true) : softLine(i === 1 ? 'w-20' : 'w-16')}
                  <ChevronRight aria-hidden className="size-3 text-admin-ink-muted" />
                </div>
              ))}
            </div>
          </div>
        )

      case 'nav-floating-island':
        return (
          <div className="flex h-full flex-col justify-between bg-admin-well p-2">
            <div className="mx-auto flex items-center gap-2 rounded-full border border-admin-line-strong bg-admin-surface px-3 py-1.5 shadow-admin-card">
              {accentDot('size-2.5')}
              <span className="h-1.5 w-6 rounded-full bg-admin-ink" />
              <span className="h-1.5 w-6 rounded-full bg-admin-subtle" />
              <span className="h-1.5 w-6 rounded-full bg-admin-subtle" />
              <span className="h-3.5 w-8 rounded-full bg-admin-accent" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-12 rounded-sm bg-admin-surface" />
              <div className="h-12 rounded-sm bg-admin-surface" />
              <div className="h-12 rounded-sm bg-admin-surface" />
            </div>
          </div>
        )

      case 'nav-mega-dropdown':
        return (
          <div className="flex h-full flex-col gap-1.5">
            <div className="flex items-center justify-between border-b border-admin-line pb-1.5">
              <span className="size-3.5 rounded-sm bg-admin-ink" />
              <div className="flex gap-2">
                {line('w-8', true)}
                {softLine('w-8')}
                {softLine('w-8')}
              </div>
              <span className="h-3.5 w-8 rounded-sm bg-admin-accent" />
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2 rounded-md border border-admin-line bg-admin-surface p-2 shadow-admin-card">
              {[0, 1, 2].map((col) => (
                <div key={col} className="flex flex-col gap-1.5">
                  {line('w-10', col === 0)}
                  {softLine('w-full')}
                  {softLine('w-4/5')}
                </div>
              ))}
            </div>
          </div>
        )

      case 'nav-tabs-indicator':
        return (
          <div className="flex h-full flex-col justify-center gap-3">
            <div className="inline-flex w-fit rounded-md border border-admin-line bg-admin-well p-1">
              {['概览', '规格', '动效'].map((label, idx) => {
                const tabCls = cn(
                  'rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-fast',
                  activeTab === idx
                    ? 'bg-admin-surface text-admin-ink shadow-admin-card'
                    : 'text-admin-ink-muted',
                )
                return isStage ? (
                  <button key={label} type="button" onClick={() => setActiveTab(idx)} className={tabCls}>
                    {label}
                  </button>
                ) : (
                  <span key={label} className={tabCls}>
                    {label}
                  </span>
                )
              })}
            </div>
            <div className="flex flex-1 items-center rounded-sm border border-admin-line bg-admin-surface px-3">
              {line(activeTab === 0 ? 'w-32' : activeTab === 1 ? 'w-24' : 'w-28', true)}
            </div>
          </div>
        )

      case 'nav-breadcrumb-toc':
        return (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-4 flex flex-col gap-1.5 border-r border-admin-line pr-2">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-0.5 rounded-full bg-admin-accent" />
                {line('w-12', true)}
              </div>
              {softLine('w-14')}
              {softLine('w-10')}
              {softLine('w-12')}
            </div>
            <div className="col-span-8 flex flex-col gap-2">
              <div className="flex items-center gap-1 text-xs text-admin-ink-muted">
                {softLine('w-8')}
                <span>/</span>
                {line('w-10', true)}
              </div>
              <div className="flex-1 rounded-sm bg-admin-well" />
            </div>
          </div>
        )

      case 'nav-three-segment':
        return (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between rounded-sm border border-admin-line bg-admin-surface px-2.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="size-3 rounded-sm bg-admin-ink" />
                {line('w-10', true)}
              </div>
              <div className="flex gap-2">
                {softLine('w-6')}
                {softLine('w-6')}
                {softLine('w-6')}
              </div>
              <span className="h-3.5 w-9 rounded-sm bg-admin-accent" />
            </div>
            <div className="flex-1 rounded-sm bg-admin-well" />
          </div>
        )

      /* ---------------- SHOWCASE (43 cards) ---------------- */
      case 'showcase-bento':
        return (
          <div className="grid h-full grid-cols-12 grid-rows-2 gap-1.5">
            <div className="col-span-7 row-span-2 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
              {line('w-16', true)}
              <div className="h-10 rounded-sm bg-admin-well" />
            </div>
            <div className="col-span-5 rounded-sm border border-admin-accent bg-admin-accent-soft p-2">
              {line('w-10', true)}
            </div>
            <div className="col-span-5 grid grid-cols-2 gap-1.5">
              <div className="rounded-sm border border-admin-line bg-admin-well" />
              <div className="rounded-sm border border-admin-line bg-admin-surface" />
            </div>
          </div>
        )

      case 'showcase-horizontal-rail':
        return (
          <div className="flex h-full flex-col justify-center gap-2">
            <div className="flex items-center justify-between">
              {line('w-16', true)}
              {softLine('w-8')}
            </div>
            <div className="overflow-hidden">
              <div className="flex gap-1.5 transition-transform duration-slow ease-enter hover:-translate-x-12 group-hover:-translate-x-4">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={cn(
                      'h-16 w-1/3 shrink-0 rounded-sm border border-admin-line p-1.5',
                      idx === 0 ? 'bg-admin-surface' : 'bg-admin-well',
                    )}
                  >
                    <div className="h-8 rounded-sm bg-admin-subtle" />
                    <div className="mt-1.5">{softLine('w-3/4')}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'showcase-spec-matrix':
        return (
          <div className="flex h-full flex-col overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
            <div className="grid grid-cols-3 border-b border-admin-line bg-admin-well px-2 py-1 text-xs">
              {softLine('w-8')}
              {softLine('w-8')}
              {softLine('w-8')}
            </div>
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="grid flex-1 grid-cols-3 items-center border-b border-admin-line px-2 last:border-b-0"
              >
                {line('w-12', row === 0)}
                {softLine('w-10')}
                <span className="ml-auto h-1.5 w-6 rounded-full bg-admin-accent" />
              </div>
            ))}
          </div>
        )

      case 'showcase-split-compare':
      case 'interactive-split-wipe': {
        const displaySplit = splitPos
        return (
          <div className="flex h-full flex-col justify-center gap-1.5">
            <div
              ref={splitRef}
              onPointerDown={
                isStage
                  ? (e) => {
                      e.currentTarget.setPointerCapture(e.pointerId)
                      setDraggingSplit(true)
                      updateSplitFromClientX(e.clientX)
                    }
                  : undefined
              }
              onPointerMove={isStage && draggingSplit ? (e) => updateSplitFromClientX(e.clientX) : undefined}
              onPointerUp={isStage ? () => setDraggingSplit(false) : undefined}
              onPointerCancel={isStage ? () => setDraggingSplit(false) : undefined}
              className={cn(
                'relative flex-1 overflow-hidden rounded-sm border border-admin-line bg-admin-well touch-none',
                isStage && 'cursor-ew-resize',
              )}
            >
              {/* 右侧：修改后 */}
              <div className="absolute inset-0 flex items-center justify-end pr-4">
                <div className="flex flex-col items-end gap-1.5">
                  <span className="rounded-sm bg-admin-success-soft px-1.5 py-0.5 text-xs font-medium text-admin-success">
                    {isStage ? '优化后' : '后'}
                  </span>
                  {line(isStage ? 'w-20' : 'w-10', true)}
                  {softLine(isStage ? 'w-14' : 'w-8')}
                </div>
              </div>
              {/* 左侧：修改前 */}
              <div
                className="absolute inset-y-0 left-0 flex flex-col justify-center gap-1.5 overflow-hidden border-r-2 border-admin-accent bg-admin-surface pl-4"
                style={{
                  width: `${displaySplit}%`,
                  transition: draggingSplit ? 'none' : 'width 900ms var(--ease-enter)',
                }}
              >
                <span className="w-fit rounded-sm bg-admin-well px-1.5 py-0.5 text-xs font-medium text-admin-ink-muted">
                  {isStage ? '改版前' : '前'}
                </span>
                {line(isStage ? 'w-20' : 'w-10', true)}
                {softLine(isStage ? 'w-14' : 'w-8')}
              </div>
              {/* 可拖拽把手 */}
              <span
                className="pointer-events-none absolute top-1/2 grid h-8 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-sm border border-admin-accent bg-admin-surface shadow-admin-card"
                style={{
                  left: `${displaySplit}%`,
                  transition: draggingSplit ? 'none' : 'left 900ms var(--ease-enter)',
                }}
              >
                <span className="h-3.5 w-0.5 bg-admin-accent" />
              </span>
            </div>
            {isStage ? (
              <div className="flex items-center justify-between text-xs text-admin-ink-muted">
                <span>直接按住分割线左右拖拽对比</span>
                <span className="font-mono tabular-nums text-admin-ink">{displaySplit}%</span>
              </div>
            ) : null}
          </div>
        )
      }

      case 'showcase-layered-deck':
        return (
          <div className="relative flex h-full items-center justify-center">
            <div className="absolute inset-x-6 top-2 bottom-4 rounded-md border border-admin-line bg-admin-well" />
            <div className="absolute inset-x-4 top-4 bottom-2 rounded-md border border-admin-line bg-admin-subtle" />
            <div className="relative z-10 flex h-16 w-4/5 items-center justify-between rounded-md border border-admin-line-strong bg-admin-surface px-3 shadow-admin-card">
              <div className="flex flex-col gap-1">
                {line('w-16', true)}
                {softLine('w-12')}
              </div>
              <Layers aria-hidden className="size-4 text-admin-accent-text" />
            </div>
          </div>
        )

      case 'showcase-masonry':
        return (
          <div className="grid h-full grid-cols-3 gap-1.5">
            <div className="flex flex-col gap-1.5">
              {mediaBox('h-14')}
              {mediaBox('flex-1')}
            </div>
            <div className="flex flex-col gap-1.5">
              {mediaBox('h-9')}
              {mediaBox('flex-1')}
            </div>
            <div className="flex flex-col gap-1.5">
              {mediaBox('flex-1')}
              {mediaBox('h-10')}
            </div>
          </div>
        )

      case 'showcase-editorial-grid':
        return (
          <div className="grid h-full grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex flex-col gap-1.5 rounded-sm border border-admin-line bg-admin-surface p-1.5"
              >
                <div className={cn('flex-1 rounded-sm', i === 1 ? 'bg-admin-accent-soft' : 'bg-admin-well')} />
                {line('w-4/5', i === 0)}
                {softLine('w-3/5')}
              </div>
            ))}
          </div>
        )

      /* ---------------- VALUE (25 cards) ---------------- */
      case 'value-pricing-tiers':
        return (
          <div className="grid h-full grid-cols-3 gap-1.5">
            {[0, 1, 2].map((tier) => (
              <div
                key={tier}
                className={cn(
                  'flex flex-col justify-between rounded-sm border p-1.5',
                  tier === 1
                    ? 'border-admin-accent bg-admin-accent-soft'
                    : 'border-admin-line bg-admin-surface',
                )}
              >
                <div className="flex flex-col gap-1">
                  {softLine('w-8')}
                  {line('w-10', true)}
                </div>
                <div className="flex flex-col gap-1">
                  {softLine('w-full')}
                  <span
                    className={cn(
                      'mt-0.5 h-3.5 w-full rounded-sm',
                      tier === 1 ? 'bg-admin-accent' : 'bg-admin-well',
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        )

      case 'value-kpi-band':
        return (
          <div className="grid h-full grid-cols-3 items-center gap-2 rounded-sm border border-admin-line bg-admin-surface px-2.5">
            {[
              { val: '692', label: '对比度' },
              { val: '9.6:1', label: '品牌锚' },
              { val: '0ms', label: '无硬切' },
            ].map((item, idx) => (
              <div key={item.label} className={cn(idx > 0 && 'border-l border-admin-line pl-2')}>
                <p className={cn('font-mono font-semibold tabular-nums', isStage ? 'text-lg' : 'text-xs', idx === 1 ? 'text-admin-accent-text' : 'text-admin-ink')}>
                  {item.val}
                </p>
                <p className="mt-0.5 text-xs text-admin-ink-muted">{item.label}</p>
              </div>
            ))}
          </div>
        )

      case 'value-testimonial':
        return (
          <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2.5">
            <span className="font-display text-lg leading-none text-admin-warning">“</span>
            <div className="flex flex-col gap-1.5">
              {line('w-full', true)}
              {softLine('w-4/5')}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-4 rounded-full bg-admin-well" />
              {softLine('w-16')}
            </div>
          </div>
        )

      case 'value-faq-accordion':
        return (
          <div className="flex h-full flex-col justify-center divide-y divide-admin-line rounded-sm border border-admin-line bg-admin-surface px-2.5">
            {[0, 1, 2].map((i) => {
              const open = openFaq === i
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    {line(i === 0 ? 'w-24' : 'w-20', open)}
                    <span className="text-xs text-admin-ink-muted">{open ? '−' : '+'}</span>
                  </div>
                  {open ? <div className="mt-1">{softLine('w-5/6')}</div> : null}
                </>
              )
              return isStage ? (
                <button
                  key={i}
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  className="py-1.5 text-left"
                >
                  {inner}
                </button>
              ) : (
                <div key={i} className="py-1.5 text-left">
                  {inner}
                </div>
              )
            })}
          </div>
        )

      case 'value-closing-cta':
        return (
          <div className="flex h-full items-center justify-between gap-3 rounded-sm bg-admin-ink px-3.5 text-admin-canvas">
            <div className="flex flex-col gap-1.5">
              <span className="block h-2 w-24 rounded-full bg-admin-canvas" />
              <span className="block h-1.5 w-16 rounded-full bg-admin-line-strong" />
            </div>
            <span className="h-6 w-14 shrink-0 rounded-sm bg-admin-accent" />
          </div>
        )

      case 'value-proof-split':
        return (
          <div className="grid h-full grid-cols-12 items-center gap-2 rounded-sm border border-admin-line bg-admin-surface p-2.5">
            <div className="col-span-7 flex flex-col gap-1.5">
              {line('w-20', true)}
              {softLine('w-full')}
              {softLine('w-4/5')}
            </div>
            <div className="col-span-5 flex flex-col gap-1.5 rounded-sm bg-admin-well p-2">
              <span className="font-mono text-sm font-semibold tabular-nums text-admin-accent-text">
                4.7:1
              </span>
              {softLine('w-12')}
            </div>
          </div>
        )

      /* ---------------- INTERACTIVE (14 cards) ---------------- */
      case 'interactive-step-flow': {
        const currentStep = isStage ? activeTab % 3 : 1
        const stepLabels = ['发现问题', '预览改量', '确认采纳']
        return (
          <div className="grid h-full grid-cols-12 gap-1.5 overflow-hidden rounded-sm border border-admin-line bg-admin-well p-1.5">
            <div className="col-span-5 flex flex-col gap-1">
              {[0, 1, 2].map((i) => {
                const isDone = i < currentStep
                const isCurrent = i === currentStep
                const cls = cn(
                  'flex flex-1 items-center gap-1.5 rounded-sm border-l-2 px-2 text-left transition-colors duration-fast',
                  isCurrent
                    ? 'border-admin-accent bg-admin-surface shadow-admin-card'
                    : 'border-transparent',
                )
                const body = (
                  <>
                    {isDone ? (
                      <Check aria-hidden className="size-3 shrink-0 text-admin-success" />
                    ) : (
                      <span
                        className={cn(
                          'size-1.5 shrink-0 rounded-full',
                          isCurrent ? 'bg-admin-accent' : 'bg-admin-line-strong',
                        )}
                      />
                    )}
                    {isStage ? (
                      <span className={cn('truncate text-xs', isCurrent ? 'font-medium text-admin-ink' : 'text-admin-ink-muted')}>
                        {stepLabels[i]}
                      </span>
                    ) : (
                      softLine('w-10')
                    )}
                  </>
                )
                return isStage ? (
                  <button key={i} type="button" onClick={() => setActiveTab(i)} className={cls}>
                    {body}
                  </button>
                ) : (
                  <div key={i} className={cls}>
                    {body}
                  </div>
                )
              })}
            </div>
            <div
              key={currentStep}
              className="animate-panel-enter col-span-7 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2.5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs tabular-nums text-admin-accent-text">
                  0{currentStep + 1} / 03
                </span>
                {isStage ? (
                  <p className="text-sm font-semibold text-admin-ink">{stepLabels[currentStep]}</p>
                ) : (
                  line('w-16', true)
                )}
                {softLine(currentStep === 2 ? 'w-3/5' : 'w-full')}
              </div>
              <span
                className={cn(
                  'h-5 w-16 rounded-sm transition-colors duration-base',
                  currentStep === 2 ? 'bg-admin-success' : 'bg-admin-accent',
                )}
              />
            </div>
          </div>
        )
      }

      case 'interactive-live-toggle':
        return (
          <div className="flex h-full flex-col justify-center gap-2.5">
            <div className="inline-flex w-fit rounded-md border border-admin-line bg-admin-well p-0.5">
              {['慢节奏', '快反馈'].map((label, idx) => {
                const toggleCls = cn(
                  'rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-fast',
                  activeTab === idx
                    ? 'bg-admin-surface text-admin-ink shadow-admin-card'
                    : 'text-admin-ink-muted',
                )
                return isStage ? (
                  <button key={label} type="button" onClick={() => setActiveTab(idx)} className={toggleCls}>
                    {label}
                  </button>
                ) : (
                  <span key={label} className={toggleCls}>
                    {label}
                  </span>
                )
              })}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className={cn('h-10 rounded-sm border p-2', activeTab === 0 ? 'border-admin-accent bg-admin-accent-soft' : 'border-admin-line bg-admin-surface')}>
                {line('w-10', true)}
              </div>
              <div className={cn('h-10 rounded-sm border p-2', activeTab === 1 ? 'border-admin-accent bg-admin-accent-soft' : 'border-admin-line bg-admin-surface')}>
                {line('w-10', true)}
              </div>
            </div>
          </div>
        )

      case 'interactive-configurator':
      case 'interactive-sandbox':
        return (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-5 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
              <div className="flex items-center gap-1.5">
                <SlidersHorizontal aria-hidden className="size-3 text-admin-accent-text" />
                {line('w-10', true)}
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-admin-well">
                  <div className="h-full w-3/5 bg-admin-accent" />
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-admin-well">
                  <div className="h-full w-2/5 bg-admin-line-strong" />
                </div>
              </div>
            </div>
            <div className="col-span-7 flex items-center justify-center rounded-sm border border-admin-line bg-admin-well">
              <Sparkles aria-hidden className="size-5 text-admin-accent-text" />
            </div>
          </div>
        )

      /* ---------------- NARRATIVE (29 cards) ---------------- */
      case 'narrative-footer-map':
        return (
          <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-well p-2.5">
            <div className="grid grid-cols-4 gap-2">
              <div className="col-span-2 flex flex-col gap-1">
                <span className="size-3.5 rounded-sm bg-admin-ink" />
                {softLine('w-16')}
              </div>
              {[0, 1].map((col) => (
                <div key={col} className="flex flex-col gap-1">
                  {line('w-8', true)}
                  {softLine('w-10')}
                  {softLine('w-8')}
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t border-admin-line pt-1.5">
              {softLine('w-16')}
              {softLine('w-10')}
            </div>
          </div>
        )

      case 'narrative-scroll-quote':
        return (
          <div className="flex h-full flex-col justify-center gap-1.5 px-1">
            <span className={cn('font-display font-semibold text-admin-ink', isStage ? 'text-lg' : 'text-xs')}>
              先有秩序，
            </span>
            <span className={cn('font-display font-semibold text-admin-accent-text', isStage ? 'text-lg' : 'text-xs')}>
              再有克制的过渡。
            </span>
            <span className={cn('font-display text-admin-ink-muted opacity-45', isStage ? 'text-lg' : 'text-xs')}>
              随滚动逐词点亮
            </span>
          </div>
        )

      case 'narrative-accent-copy':
        return (
          <div className="flex h-full flex-col justify-center gap-2 rounded-sm border border-admin-line bg-admin-surface px-3">
            <p className={cn('font-display font-semibold leading-snug text-admin-ink', isStage ? 'text-lg' : 'text-xs')}>
              用第三色调
              <span className="mx-0.5 rounded-sm bg-admin-warning-soft px-1 text-admin-warning">
                点亮核心词
              </span>
              。
            </p>
            {softLine('w-4/5')}
          </div>
        )

      case 'narrative-chapter-list':
        return (
          <div className="flex h-full flex-col justify-center divide-y divide-admin-line">
            {['01', '02', '03'].map((num) => (
              <div key={num} className="flex items-center gap-2 py-1.5">
                <span className="font-mono text-xs tabular-nums text-admin-warning">{num}</span>
                {line('w-20', num === '01')}
                <span className="ml-auto">{softLine('w-8')}</span>
              </div>
            ))}
          </div>
        )

      case 'narrative-story-split':
        return (
          <div className="grid h-full grid-cols-12 items-center gap-2.5">
            {mediaBox('col-span-5 h-full')}
            <div className="col-span-7 flex flex-col gap-1.5">
              {line('w-20', true)}
              {softLine('w-full')}
              {softLine('w-4/5')}
              {softLine('w-3/5')}
            </div>
          </div>
        )

      /* ---------------- OPERATE & ELEMENTS (20 cards) ---------------- */
      case 'operate-data-table':
        return (
          <div className="flex h-full flex-col overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
            <div className="flex items-center justify-between border-b border-admin-line bg-admin-well px-2 py-1">
              {softLine('w-10')}
              {softLine('w-8')}
              {softLine('w-8')}
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-1 items-center justify-between border-b border-admin-line px-2 last:border-b-0">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm border border-admin-line-strong" />
                  {line('w-14', i === 0)}
                </div>
                <span className={cn('h-2 w-8 rounded-full', i === 1 ? 'bg-admin-warning-soft' : 'bg-admin-success-soft')} />
                {softLine('w-6')}
              </div>
            ))}
          </div>
        )

      case 'operate-batch-dock':
        return (
          <div className="relative flex h-full flex-col gap-1.5">
            <div className="flex items-center gap-2 rounded-sm border border-admin-accent bg-admin-accent-soft px-2 py-1.5">
              <span className="size-2.5 rounded-sm bg-admin-accent" />
              {line('w-20', true)}
            </div>
            <div className="flex items-center gap-2 rounded-sm border border-admin-line bg-admin-surface px-2 py-1.5">
              <span className="size-2.5 rounded-sm border border-admin-line-strong" />
              {softLine('w-16')}
            </div>
            <div className="absolute inset-x-3 bottom-1 flex items-center justify-between rounded-md border border-admin-line-strong bg-admin-ink px-2.5 py-1.5 shadow-admin-float transition-transform duration-base ease-enter group-hover:-translate-y-0.5">
              <span className="h-1.5 w-10 rounded-full bg-admin-canvas" />
              <div className="flex gap-1">
                <span className="h-3 w-8 rounded-sm bg-admin-accent" />
                <span className="h-3 w-6 rounded-sm bg-admin-line-strong" />
              </div>
            </div>
          </div>
        )

      case 'operate-undo-toast':
        return (
          <div className="flex h-full flex-col justify-between overflow-hidden">
            <div className="h-10 rounded-sm border border-admin-line bg-admin-well" />
            <div className="overflow-hidden rounded-md border border-admin-line-strong bg-admin-surface shadow-admin-float transition-transform duration-base ease-enter group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  {accentDot('size-2')}
                  {line('w-16', true)}
                </div>
                <span className="text-xs font-medium text-admin-accent-text">撤销</span>
              </div>
              <div className="h-0.5 w-full bg-admin-well">
                <div className="h-full w-2/3 bg-admin-accent" />
              </div>
            </div>
          </div>
        )

      case 'operate-filter-toolbar':
        return (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <div className="flex h-6 flex-1 items-center gap-1.5 rounded-sm border border-admin-line bg-admin-surface px-2">
                <Search aria-hidden className="size-3 text-admin-ink-muted" />
                {softLine('w-12')}
              </div>
              <div className="flex h-6 items-center gap-1 rounded-sm bg-admin-well px-1.5">
                <span className="h-4 w-6 rounded-sm bg-admin-surface shadow-admin-card" />
                <span className="h-4 w-5 rounded-sm" />
              </div>
            </div>
            <div className="flex-1 rounded-sm border border-admin-line bg-admin-surface" />
          </div>
        )

      case 'operate-kpi-strip':
        return (
          <div className="grid h-full grid-cols-3 gap-1.5">
            {['12', '89%', '0'].map((num, idx) => (
              <div
                key={num}
                className="flex flex-col justify-center rounded-sm border border-admin-line bg-admin-surface px-2"
              >
                <span className={cn('font-mono text-sm font-semibold tabular-nums', idx === 1 ? 'text-admin-success' : 'text-admin-ink')}>
                  {num}
                </span>
                <div className="mt-1">{softLine('w-8')}</div>
              </div>
            ))}
          </div>
        )

      case 'operate-status-badges':
        return (
          <div className="flex h-full flex-wrap content-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-admin-accent-soft px-2 py-1 text-xs text-admin-accent-text">
              <span className="size-1.5 rounded-full bg-admin-accent" />
              进行中
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-admin-success-soft px-2 py-1 text-xs text-admin-success">
              <span className="size-1.5 rounded-full bg-admin-success" />
              已通过
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-admin-warning-soft px-2 py-1 text-xs text-admin-warning">
              <span className="size-1.5 rounded-full bg-admin-warning" />
              待确认
            </span>
          </div>
        )

      case 'operate-empty-state':
        return (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 rounded-sm border border-dashed border-admin-line-strong bg-admin-surface">
            <span className="grid size-7 place-items-center rounded-md bg-admin-well text-admin-ink-muted">
              <Layers aria-hidden className="size-3.5" />
            </span>
            {line('w-16', true)}
            <span className="mt-0.5 h-4 w-12 rounded-sm bg-admin-accent" />
          </div>
        )

      case 'operate-modal-popover':
        return (
          <div className="relative flex h-full items-center justify-center rounded-sm bg-admin-well">
            <div className="w-3/4 rounded-md border border-admin-line-strong bg-admin-surface p-2.5 shadow-admin-float">
              {line('w-14', true)}
              <div className="mt-1.5">{softLine('w-full')}</div>
              <div className="mt-2 flex justify-end gap-1">
                <span className="h-3.5 w-7 rounded-sm border border-admin-line bg-admin-well" />
                <span className="h-3.5 w-9 rounded-sm bg-admin-accent" />
              </div>
            </div>
          </div>
        )

      case 'operate-form-field':
        return (
          <div className="flex h-full flex-col justify-center gap-2">
            <div className="flex flex-col gap-1">
              {softLine('w-10')}
              <div className="h-6 rounded-sm border border-admin-focus bg-admin-field" />
            </div>
            <div className="flex flex-col gap-1">
              {softLine('w-12')}
              <div className="h-6 rounded-sm border border-admin-line bg-admin-field" />
            </div>
          </div>
        )

      case 'operate-master-detail':
        return (
          <div className="grid h-full grid-cols-12 gap-1.5 overflow-hidden rounded-sm border border-admin-line bg-admin-well p-1.5">
            <div className="col-span-5 flex flex-col gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={cn(
                    'flex flex-1 items-center gap-1.5 rounded-sm px-1.5',
                    i === 1 ? 'border-l-2 border-admin-accent bg-admin-surface shadow-admin-card' : 'bg-admin-canvas',
                  )}
                >
                  {line('w-10', i === 1)}
                </div>
              ))}
            </div>
            <div className="col-span-7 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
              <div className="flex flex-col gap-1.5">
                {line('w-16', true)}
                {softLine('w-full')}
                {softLine('w-4/5')}
              </div>
              <div className="flex justify-end gap-1">
                <span className="h-3.5 w-8 rounded-sm bg-admin-well" />
                <span className="h-3.5 w-10 rounded-sm bg-admin-accent" />
              </div>
            </div>
          </div>
        )

      case 'operate-settings-split':
        return (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-7 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center justify-between gap-2">
                  {softLine(i === 0 ? 'w-14' : 'w-10')}
                  <span
                    className={cn(
                      'flex h-3.5 w-7 items-center rounded-full px-0.5',
                      i === 0 ? 'justify-end bg-admin-accent' : 'justify-start bg-admin-line-strong',
                    )}
                  >
                    <span className="size-2.5 rounded-full bg-admin-canvas" />
                  </span>
                </div>
              ))}
              <div className="border-t border-admin-line pt-1.5">
                <span className="block h-1.5 w-10 rounded-full bg-admin-danger" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-center gap-1.5 rounded-sm border border-dashed border-admin-line-strong bg-admin-well p-2">
              {line('w-10', true)}
              <div className="h-8 rounded-sm bg-admin-surface" />
            </div>
          </div>
        )

      case 'operate-activity-feed':
        return (
          <div className="flex h-full flex-col justify-center gap-1.5 px-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className={cn('size-2 shrink-0 rounded-full', i === 0 ? 'bg-admin-accent' : 'bg-admin-line-strong')} />
                <div className="flex flex-1 flex-col gap-1 border-b border-admin-line pb-1.5">
                  {i === 0 ? line('w-24', true) : softLine(i === 1 ? 'w-20' : 'w-16')}
                </div>
              </div>
            ))}
          </div>
        )

      case 'operate-checklist':
        return (
          <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
            <div className="flex items-center justify-between gap-2">
              {line('w-14', true)}
              <span className="font-mono text-xs tabular-nums text-admin-accent-text">2/3</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-admin-well">
              <div className="h-full w-2/3 rounded-full bg-admin-accent" />
            </div>
            <div className="flex flex-col gap-1">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <Check aria-hidden className={cn('size-2.5', i === 0 ? 'text-admin-success' : 'text-admin-line-strong')} />
                  {softLine(i === 0 ? 'w-20' : 'w-16')}
                </div>
              ))}
            </div>
          </div>
        )

      case 'operate-skeleton-match':
        return (
          <div className="flex h-full flex-col gap-2 rounded-sm border border-admin-line bg-admin-surface p-2.5">
            <div className="flex items-center gap-2">
              <span className="size-6 shrink-0 rounded-full bg-admin-well" />
              <div className="flex flex-1 flex-col gap-1">
                <span className="h-2 w-1/2 rounded-sm bg-admin-well" />
                <span className="h-1.5 w-1/3 rounded-sm bg-admin-subtle" />
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-1.5">
              <span className="rounded-sm bg-admin-well" />
              <span className="rounded-sm bg-admin-subtle" />
            </div>
          </div>
        )

      case 'operate-alert-banner':
        return (
          <div className="flex h-full flex-col justify-center gap-2">
            <div className="flex items-center justify-between gap-2 rounded-sm border border-admin-warning bg-admin-warning-soft px-2.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-admin-warning" />
                <span className="h-1.5 w-20 rounded-full bg-admin-warning" />
              </div>
              <span className="h-4 w-8 rounded-sm border border-admin-warning bg-admin-surface" />
            </div>
            <div className="h-8 rounded-sm border border-admin-line bg-admin-well" />
          </div>
        )

      default:
        return (
          <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2.5">
            {line('w-20', true)}
            <div className="flex-1 py-2">
              <div className="h-full rounded-sm bg-admin-well" />
            </div>
            {softLine('w-12')}
          </div>
        )
    }
  }

  return (
    <div aria-hidden={!isStage} className={frameClass} style={containStyle}>
      {renderContent()}
    </div>
  )
}
