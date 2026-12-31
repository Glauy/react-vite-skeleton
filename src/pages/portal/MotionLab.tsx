import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { buttonClassName } from '@/components/ui/Button'
import { SegmentedControl, type SegmentedOption } from '@/components/ui/SegmentedControl'
import { useFlip } from '@/hooks/useFlip'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

type RhythmMode = 'portal' | 'admin'

const RHYTHMS: Record<RhythmMode, { label: string; spec: string; durationMs: number; easing: string }> = {
  portal: {
    label: 'Portal 节奏',
    spec: '420ms · ease-editorial',
    durationMs: 420,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  admin: {
    label: 'Admin 节奏',
    spec: '180ms · ease-out-expo',
    durationMs: 180,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
}

const RHYTHM_OPTIONS: readonly SegmentedOption<RhythmMode>[] = [
  { id: 'portal', label: RHYTHMS.portal.label },
  { id: 'admin', label: RHYTHMS.admin.label },
]

const BEATS = [
  { id: 'feedback', index: '01', title: '反馈', detail: '按下、悬停、聚焦在 100ms 内给出回应' },
  { id: 'continuity', index: '02', title: '连续', detail: '路由、视图、浮层与列表都不硬切' },
  { id: 'choreography', index: '03', title: '编排', detail: '每屏最多一个编排时刻，其余保持克制' },
  { id: 'restraint', index: '04', title: '克制', detail: '只动 opacity 与 transform，减弱动效落到终态' },
] as const

/**
 * 连续性实验室：支持按表面切换物理节奏（Portal 420ms vs Admin 180ms），
 * 既可随机轮换顺序，也可直接点击任一张卡片将其置顶为首位，直观感受 FLIP 物理位移。
 */
export function MotionLab() {
  const { reduced } = useMotion()
  const [orderIds, setOrderIds] = useState<string[]>(() => BEATS.map((item) => item.id))
  const [rhythm, setRhythm] = useState<RhythmMode>('portal')

  const timing = RHYTHMS[rhythm]
  const gridRef = useFlip<HTMLDivElement>(
    [orderIds.join(','), rhythm, reduced],
    reduced,
    timing,
  )

  const orderedBeats = orderIds.map(
    (id) => BEATS.find((item) => item.id === id) ?? BEATS[0],
  )

  const rotateOrder = () => {
    setOrderIds((prev) => [...prev.slice(1), prev[0]])
  }

  const promoteBeat = (id: string) => {
    setOrderIds((prev) => {
      if (prev[0] === id) return prev
      return [id, ...prev.filter((entry) => entry !== id)]
    })
  }

  return (
    <div className="min-w-0 rounded-lg border border-portal-line bg-portal-surface p-5 shadow-portal-card dark:shadow-portal-top sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-portal-line pb-4">
        <SegmentedControl
          ariaLabel="切换物理节奏"
          options={RHYTHM_OPTIONS}
          value={rhythm}
          onChange={setRhythm}
          optionClassName="h-7 px-2.5 text-xs"
        />

        <button
          type="button"
          onClick={rotateOrder}
          className={buttonClassName({ variant: 'outline', size: 'sm', className: 'shrink-0' })}
        >
          <Shuffle aria-hidden className="size-3.5" />
          换一个顺序
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-portal-ink-muted">
        <span>点击任意卡片置顶为首位，观察 FLIP 物理滑移。</span>
        <code className="font-mono tabular-nums text-portal-primary-text">{timing.spec}</code>
      </div>

      <div ref={gridRef} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {orderedBeats.map((beat, slot) => {
          const isLead = slot === 0
          return (
            <button
              key={beat.id}
              type="button"
              data-flip-id={beat.id}
              onClick={() => promoteBeat(beat.id)}
              className={cn(
                'min-w-0 cursor-pointer rounded-md border p-4 text-left transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-portal-focus',
                isLead
                  ? 'border-portal-primary-text bg-portal-selected'
                  : 'border-portal-line bg-portal-canvas hover:border-portal-line-strong hover:bg-portal-well',
              )}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  aria-hidden
                  className="font-editorial text-2xl leading-none tabular-nums text-portal-ink-subtle"
                >
                  {beat.index}
                </span>
                <span className="font-mono text-xs text-portal-ink-muted">
                  {isLead ? '首位' : `第 ${slot + 1} 格`}
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-lg text-portal-ink">{beat.title}</h3>
              <p className="mt-1 text-xs leading-5 text-portal-ink-muted">{beat.detail}</p>
            </button>
          )
        })}
      </div>

      <p className="mt-4 border-t border-portal-line pt-3 text-xs leading-5 text-portal-ink-muted">
        仅驱动 <code className="font-mono text-portal-ink">transform</code> 与{' '}
        <code className="font-mono text-portal-ink">opacity</code>；开启「减弱动效」后自动跳过过渡，直接落定终态。
      </p>
    </div>
  )
}
