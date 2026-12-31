import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Monitor,
  RotateCcw,
  Smartphone,
  Star,
  Tablet,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { Textarea } from '@/components/ui/Textarea'
import { cn } from '@/lib/cn'
import { DesignCardPreview } from './DesignCardPreview'
import {
  DESIGN_DIMENSIONS,
  DESIGN_STYLE_LABELS,
  DESIGN_SURFACE_LABELS,
  type DesignPointCard,
} from './designPointsCatalog'
import { FIDELITY_META, getPreviewFidelity } from './designPointMeta'
import type { CardReviewEntry, CardReviewStatus } from './useCardReviews'

type StageViewport = 'desktop' | 'tablet' | 'mobile'

const STAGE_VIEWPORTS: readonly { id: StageViewport; label: string; widthCls: string; Icon: typeof Monitor }[] = [
  { id: 'desktop', label: '桌面', widthCls: 'w-full', Icon: Monitor },
  { id: 'tablet', label: '平板', widthCls: 'w-full max-w-md', Icon: Tablet },
  { id: 'mobile', label: '手机', widthCls: 'w-full max-w-72', Icon: Smartphone },
]

const MOTION_BUDGET_LABELS: Record<string, string> = {
  static: '静态',
  subtle: '轻柔过渡',
  authored: '编排动效',
  'continuous-loop': '持续循环',
}

interface DesignPointDialogProps {
  card: DesignPointCard | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onPrev?: () => void
  onNext?: () => void
  positionLabel?: string
  review?: CardReviewEntry
  onSetReview: (slug: string, status: CardReviewStatus | null) => void
  onUpdateNote: (slug: string, note: string) => void
}

const REVIEW_OPTIONS: readonly { id: CardReviewStatus; label: string; activeCls: string }[] = [
  {
    id: 'pass',
    label: '合理可用',
    activeCls: 'border-admin-success bg-admin-success-soft text-admin-success',
  },
  {
    id: 'tweak',
    label: '待微调',
    activeCls: 'border-admin-warning bg-admin-warning-soft text-admin-warning',
  },
  {
    id: 'rewrite',
    label: '需重写',
    activeCls: 'border-admin-danger bg-admin-danger-soft text-admin-danger',
  },
]

/**
 * 设计点检视弹窗：展示放大可交互微缩预览、结构化提示词拆解、自动化风险体检、
 * 一键复制原始提示词与本地实测审校记录，方便把「黑盒设计库」变成可验证工坊。
 */
export function DesignPointDialog({
  card,
  open,
  onOpenChange,
  onPrev,
  onNext,
  positionLabel,
  review,
  onSetReview,
  onUpdateNote,
}: DesignPointDialogProps) {
  const [copied, setCopied] = useState(false)
  const [rawOpen, setRawOpen] = useState(false)
  const [viewport, setViewport] = useState<StageViewport>('desktop')
  const [resetKey, setResetKey] = useState(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    setCopied(false)
    setRawOpen(false)
    setResetKey(0)
    setViewport('desktop')
  }, [card?.slug])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) return
      if (event.key === 'ArrowLeft' && onPrev) {
        event.preventDefault()
        onPrev()
      } else if (event.key === 'ArrowRight' && onNext) {
        event.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onPrev, onNext])

  const handleCopyPrompt = useCallback(async () => {
    if (!card) return
    try {
      await navigator.clipboard?.writeText(card.prompt)
      setCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* 剪贴板受限时静默失败 */
    }
  }, [card])

  if (!card) return null

  const dimension = DESIGN_DIMENSIONS.find((item) => item.id === card.dimension)
  const fidelity = getPreviewFidelity(card)
  const isSpecimen = fidelity === 'specimen'
  const risks: string[] = []
  if (card.hasLiteralColor) {
    risks.push(
      `含硬编码色词（${card.literalColors.join('、') || '见正文'}）：复用时需改写为语义令牌，避免串色`,
    )
  }
  if (card.heavyPropMetaphor) {
    risks.push('含强道具隐喻：请确认目标产品气质匹配，防止强行套模板显廉价')
  }
  if (card.hasLoop) {
    risks.push('含持续循环动效：必须遵守 reduced-motion 静态降级')
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="xl"
      title={
        <span className="flex flex-wrap items-center gap-2">
          <span>{card.title}</span>
          {card.featured ? (
            <Badge tone="primary">
              <Star aria-hidden className="size-3" />
              精选
            </Badge>
          ) : null}
        </span>
      }
      description={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-admin-ink-muted">
          <span>{card.slug}</span>
          <span>·</span>
          <span>{dimension?.label ?? card.dimension}</span>
          <span>·</span>
          <span>{DESIGN_STYLE_LABELS[card.styleRegister] ?? card.styleRegister}</span>
          {positionLabel ? (
            <>
              <span>·</span>
              <span className="tabular-nums">{positionLabel}</span>
            </>
          ) : null}
        </span>
      }
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              disabled={!onPrev}
              onClick={onPrev}
              aria-label="上一张设计点"
            >
              <ChevronLeft aria-hidden className="size-4" />
              上一张
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!onNext}
              onClick={onNext}
              aria-label="下一张设计点"
            >
              下一张
              <ChevronRight aria-hidden className="size-4" />
            </Button>
          </div>
          <Button variant="primary" size="sm" onClick={handleCopyPrompt}>
            {copied ? (
              <Check aria-hidden className="animate-check-pop size-4" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
            {copied ? '已复制完整提示词' : '复制完整提示词'}
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span
                title={FIDELITY_META[fidelity].description}
                className={cn(
                  'inline-flex items-center gap-1 rounded-sm px-2 py-0.5 font-medium',
                  isSpecimen
                    ? 'bg-admin-primary-soft text-admin-primary-text'
                    : 'bg-admin-well text-admin-ink-muted',
                )}
              >
                {FIDELITY_META[fidelity].label}
              </span>
              <span className="text-admin-ink-muted">
                动效预算：{MOTION_BUDGET_LABELS[card.motionBudget] ?? card.motionBudget}
              </span>
            </div>

            {isSpecimen ? (
            <div className="flex items-center gap-1.5">
              <div
                role="group"
                aria-label="预览视口宽度"
                className="inline-flex items-center rounded-sm border border-admin-line bg-admin-well p-0.5"
              >
                {STAGE_VIEWPORTS.map(({ id, label, Icon }) => {
                  const active = viewport === id
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      aria-label={`${label}视口`}
                      title={`${label}视口`}
                      onClick={() => setViewport(id)}
                      className={cn(
                        'tactile-press inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs font-medium transition-colors duration-fast',
                        active
                          ? 'bg-admin-surface text-admin-ink shadow-admin-card'
                          : 'text-admin-ink-muted hover:text-admin-ink',
                      )}
                    >
                      <Icon aria-hidden className="size-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                title="重置组件状态"
                aria-label="重置组件状态"
                onClick={() => setResetKey((prev) => prev + 1)}
                className="tactile-press inline-flex items-center gap-1 rounded-sm border border-admin-line bg-admin-surface px-2 py-1 text-xs font-medium text-admin-ink-muted transition-colors duration-fast hover:border-admin-line-strong hover:text-admin-ink"
              >
                <RotateCcw aria-hidden className="size-3.5" />
                重置
              </button>
            </div>
            ) : null}
          </div>

          {fidelity === 'schematic' ? (
            /* 通用示意是同族共用的一张图，放大展示会被误读成这张卡的独立构图，所以直接收起 */
            <div className="rounded-md border border-dashed border-admin-line-strong bg-admin-well px-4 py-4 text-xs leading-5 text-admin-ink-muted">
              <p className="font-medium text-admin-ink">没有独立预览</p>
              <p className="mt-1">
                生成器按标题关键词把它归入「{card.previewKind}」结构族，同族多张卡共用同一张示意，不代表本卡独有构图，因此不在此放大展示；请以下方结构化拆解与原始提示词为准。
              </p>
            </div>
          ) : (
            /* 轻量 DOM 隔离舞台：CSS Containment 替代重型 iframe，共享主题且可即时响应视口宽度 */
            <div className="flex justify-center rounded-md border border-admin-line bg-admin-well p-2.5 sm:p-3">
              <div
                className={cn(
                  'transition-all duration-base ease-enter',
                  STAGE_VIEWPORTS.find((v) => v.id === viewport)?.widthCls ?? 'w-full',
                )}
              >
                <DesignCardPreview card={card} size="stage" resetKey={resetKey} />
              </div>
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-admin-ink-muted">
            <span>
              {isSpecimen
                ? '实机标本（CSS Containment 隔离舞台，零 iframe）：直接点击、输入或切换视口宽度即可验收。'
                : fidelity === 'blueprint'
                  ? `专属结构蓝图：按该卡结构手绘的示意，非像素级终稿${card.ratioHint ? ` · 比例/节奏 ${card.ratioHint}` : ''}。`
                  : '同族共用示意已收起，避免误读为独立构图。'}
            </span>
            <span className="font-mono">{card.sourceRef}</span>
          </div>
        </div>

        {risks.length > 0 ? (
          <div className="rounded-md border border-admin-warning bg-admin-warning-soft px-3.5 py-2.5 text-xs leading-5 text-admin-ink">
            <p className="flex items-center gap-1.5 font-medium text-admin-warning">
              <AlertTriangle aria-hidden className="size-3.5 shrink-0" />
              提示词风险体检（{risks.length} 项）
            </p>
            <ul className="mt-1.5 space-y-1 text-admin-ink">
              {risks.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-md bg-admin-well px-3.5 py-2 text-xs text-admin-ink-muted">
            <Check aria-hidden className="size-3.5 shrink-0 text-admin-success" />
            <span>提示词体检通过：无硬编码色词、无强道具隐喻、无持续循环负担。</span>
          </div>
        )}

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-md bg-admin-well p-3.5 sm:col-span-2">
            <dt className="text-xs font-medium text-admin-ink-muted">核心体验意图</dt>
            <dd className="mt-1 text-sm leading-6 text-admin-ink">{card.summary}</dd>
          </div>
          {card.layoutSpec ? (
            <div className="rounded-md bg-admin-well p-3.5">
              <dt className="text-xs font-medium text-admin-ink-muted">构图与层次</dt>
              <dd className="mt-1 text-xs leading-5 text-admin-ink">{card.layoutSpec}</dd>
            </div>
          ) : null}
          {card.interactionSpec ? (
            <div className="rounded-md bg-admin-well p-3.5">
              <dt className="text-xs font-medium text-admin-ink-muted">交互与动态手感</dt>
              <dd className="mt-1 text-xs leading-5 text-admin-ink">{card.interactionSpec}</dd>
            </div>
          ) : null}
          {card.avoidSpec ? (
            <div className="rounded-md border border-admin-line bg-admin-surface p-3.5 sm:col-span-2">
              <dt className="text-xs font-medium text-admin-danger">必须避免（红线）</dt>
              <dd className="mt-1 text-xs leading-5 text-admin-ink">{card.avoidSpec}</dd>
            </div>
          ) : null}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-admin-line pt-4 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-admin-ink-muted">适用表面：</span>
            {card.surfaces.map((surface) => (
              <span
                key={surface}
                className="rounded-sm bg-admin-well px-2 py-0.5 text-admin-ink"
              >
                {DESIGN_SURFACE_LABELS[surface] ?? surface}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRawOpen((prev) => !prev)}
            className="font-medium text-admin-primary-text underline-offset-4 hover:underline"
          >
            {rawOpen ? '收起原始提示词' : '展开原始提示词'}
          </button>
        </div>

        {rawOpen ? (
          <pre className="whitespace-pre-wrap rounded-md border border-admin-line bg-admin-well p-3 font-mono text-xs leading-5 text-admin-ink">
            {card.prompt}
          </pre>
        ) : null}

        <div className="border-t border-admin-line pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-admin-ink">实测审校标记</p>
            {review ? (
              <button
                type="button"
                onClick={() => onSetReview(card.slug, null)}
                className="inline-flex items-center gap-1 text-xs text-admin-ink-muted hover:text-admin-ink"
              >
                <RotateCcw aria-hidden className="size-3" />
                清除
              </button>
            ) : (
              <span className="text-xs text-admin-ink-muted">本地保存，用于追踪提示词质量</span>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {REVIEW_OPTIONS.map((option) => {
              const active = review?.status === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetReview(card.slug, active ? null : option.id)}
                  className={cn(
                    'tactile-press rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                    active
                      ? option.activeCls
                      : 'border-admin-line bg-admin-surface text-admin-ink-muted hover:border-admin-line-strong hover:text-admin-ink',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
          <div className="mt-3">
            <Textarea
              value={review?.note ?? ''}
              onChange={(event) => onUpdateNote(card.slug, event.target.value)}
              rows={2}
              placeholder="记录这条提示词哪里好用、或者哪里生成容易跑偏…"
              aria-label="提示词审校备注"
            />
          </div>
        </div>
      </div>
    </Dialog>
  )
}
