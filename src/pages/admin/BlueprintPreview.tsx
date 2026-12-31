import { useId, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Layers, Search, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { DesignPointCard } from './designPointsCatalog'

interface BlueprintPreviewProps {
  card: DesignPointCard
  isStage: boolean
}

export function isBlueprintKind(previewKind: string): boolean {
  return previewKind.startsWith('bp-')
}

/**
 * 78 种专属结构蓝图渲染器（严格使用 Admin 语义色 · 零硬编码色值 · 零自动播放定时器）：
 * 每个 bp-* 对应真实卡片独有的具象视觉母题（挂绳相纸、棋盘分栏、S形游径、24h拨盘、缩略图尺、
 * 半圆拱切、等轴测叠栈、点阵地球仪、纸夹步骤、扇贝云浪、十字准线等），彻底告别大桶模板撞脸。
 */
export function BlueprintPreview({ card, isStage }: BlueprintPreviewProps) {
  const [idx, setIdx] = useState(0)
  const uid = useId()
  const gridPatternId = `bp-grid-${uid}`
  const line = (w: string, strong = false) => (
    <span className={cn('block rounded-full', strong ? 'h-2 bg-admin-ink' : 'h-1.5 bg-admin-line-strong', w)} />
  )
  const soft = (w: string) => <span className={cn('block h-1.5 rounded-full bg-admin-subtle', w)} />
  const ratio = card.ratioHint ? (
    <span className="font-mono text-xs tabular-nums text-admin-ink-muted">{card.ratioHint}</span>
  ) : null

  switch (card.previewKind) {
    /* 1. 陈列 / 卡片母题（解决截图里大面积重复的 showcase 集群） */
    case 'bp-wireframe-ledger':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
          <div className="flex items-end justify-between border-b border-admin-primary pb-1">
            <span className={cn('font-display font-semibold tracking-tight text-admin-line-strong', isStage ? 'text-2xl leading-none' : 'text-sm leading-none')}>
              01—05
            </span>
            {ratio}
          </div>
          <div className="divide-y divide-admin-line">
            {['01', '02', '03', '04'].map((n, i) => (
              <div key={n} className="flex items-center gap-2 py-0.5 text-xs">
                <span className={cn('font-mono tabular-nums', i === idx ? 'text-admin-primary-text' : 'text-admin-ink-muted')}>{n}</span>
                {i === idx ? line('w-20', true) : soft('w-16')}
                <span className="ml-auto size-1.5 rounded-full border border-admin-primary" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'bp-chromatic-exhibition':
      return (
        <div className="grid h-full grid-cols-12 overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
          <div className="col-span-2 flex flex-col items-center justify-between border-r border-admin-line bg-admin-well py-2 font-mono text-xs tabular-nums text-admin-ink-muted">
            <span>0{idx + 1}</span>
            <span className="h-6 w-0.5 bg-admin-primary" />
            <span>04</span>
          </div>
          <div
            onClick={isStage ? () => setIdx((v) => (v + 1) % 4) : undefined}
            className={cn(
              'col-span-10 flex flex-col justify-between p-2.5 transition-colors duration-base',
              idx % 3 === 0 ? 'bg-admin-primary-soft' : idx % 3 === 1 ? 'bg-admin-warning-soft' : 'bg-admin-success-soft',
              isStage && 'cursor-pointer',
            )}
          >
            <span className="font-mono text-xs text-admin-ink-muted">{isStage ? '点击切换展陈色相' : '色相漫变'}</span>
            <div className="grid grid-cols-3 gap-2 border-t border-admin-line pt-1.5">
              {['12', '48%', 'A+'].map((v) => (
                <span key={v} className="font-mono text-xs font-semibold tabular-nums text-admin-ink">{v}</span>
              ))}
            </div>
          </div>
        </div>
      )

    case 'bp-pastel-workflow-split':
      return (
        <div className="grid h-full grid-cols-12 gap-2">
          <div className="col-span-7 grid grid-cols-3 gap-1">
            {[
              { lbl: '工具', bg: 'bg-admin-primary-soft' },
              { lbl: '流图', bg: 'bg-admin-success-soft' },
              { lbl: '三环', bg: 'bg-admin-warning-soft' },
            ].map((c, i) => (
              <div
                key={c.lbl}
                onClick={isStage ? () => setIdx(i) : undefined}
                className={cn(
                  'flex flex-col justify-between rounded-md border p-1.5 transition-transform duration-fast',
                  c.bg,
                  idx === i ? 'border-admin-ink -translate-y-0.5' : 'border-admin-line',
                  isStage && 'cursor-pointer',
                )}
              >
                <span className={cn('size-2.5 rounded-full', i === 2 ? 'border-2 border-admin-warning' : 'bg-admin-surface')} />
                <span className="text-xs font-medium text-admin-ink">{c.lbl}</span>
              </div>
            ))}
          </div>
          <div className="col-span-5 flex flex-col justify-center gap-1.5 pl-1">
            <span className="font-mono text-xs text-admin-primary-text">ATTR {idx + 1}</span>
            {line('w-14', true)}
            {soft('w-full')}
            <div className="h-1.5 w-full rounded-full bg-admin-well">
              <div className="h-full rounded-full bg-admin-primary" style={{ width: `${35 + idx * 30}%` }} />
            </div>
          </div>
        </div>
      )

    case 'bp-wipe-badge-bento':
      return (
        <div className="grid h-full grid-cols-12 gap-1.5">
          <div className="relative col-span-7 overflow-hidden rounded-sm border border-admin-line bg-admin-well">
            <div className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-admin-primary bg-admin-surface" />
            <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full border border-dashed border-admin-warning bg-admin-warning-soft font-mono text-xs text-admin-warning">
              ★
            </span>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
            <span className="font-display text-lg font-semibold leading-none text-admin-line-strong">2026</span>
            <div className="grid grid-cols-2 gap-1">
              <span className="h-5 rounded-sm bg-admin-well" />
              <span className="h-5 rounded-sm bg-admin-primary-soft" />
            </div>
          </div>
        </div>
      )

    case 'bp-wipe-quote-bento':
      return (
        <div className="grid h-full grid-cols-12 gap-1.5">
          <div className="relative col-span-8 overflow-hidden rounded-sm border border-admin-line bg-admin-well">
            <div className="absolute inset-y-0 left-0 w-3/5 border-r-2 border-admin-ink bg-admin-surface p-2">
              {line('w-12', true)}
            </div>
            <span className="absolute bottom-2 right-2 rounded-sm bg-admin-success-soft px-1.5 py-0.5 text-xs text-admin-success">对比</span>
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
            <span className="font-display text-base leading-none text-admin-warning">“</span>
            {soft('w-full')}
            {soft('w-4/5')}
            {line('w-8', true)}
          </div>
        </div>
      )

    case 'bp-arch-cutout-bento':
      return (
        <div className="grid h-full grid-cols-3 gap-1.5">
          <div className="flex flex-col justify-between overflow-hidden rounded-sm border border-admin-line bg-admin-surface p-1.5">
            <div className="h-12 w-full rounded-b-full bg-admin-well" />
            {line('w-10', true)}
          </div>
          <div className="flex flex-col justify-between rounded-sm bg-admin-primary-soft p-2">
            <span className="font-mono text-sm font-semibold tabular-nums text-admin-primary-text">94%</span>
            {soft('w-10')}
          </div>
          <div className="flex flex-col justify-between overflow-hidden rounded-sm border border-admin-line bg-admin-surface p-1.5">
            {line('w-10', true)}
            <div className="h-12 w-full rounded-t-full bg-admin-warning-soft" />
          </div>
        </div>
      )

    case 'bp-ruler-plate-viewer':
      return (
        <div className="grid h-full grid-cols-12 gap-1.5">
          <div className="col-span-2 flex flex-col gap-1 border-r border-admin-line pr-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                onClick={isStage ? () => setIdx(i) : undefined}
                className={cn(
                  'flex-1 rounded-sm border transition-colors',
                  idx === i ? 'border-admin-primary bg-admin-primary-soft' : 'border-admin-line bg-admin-well',
                  isStage && 'cursor-pointer',
                )}
              />
            ))}
          </div>
          <div className="col-span-10 flex items-end justify-between rounded-sm border border-admin-line bg-admin-surface p-2.5">
            <div className="flex gap-1">
              <span className="size-4 rounded-sm bg-admin-ink" />
              <span className="size-4 rounded-sm bg-admin-primary" />
              <span className="size-4 rounded-sm bg-admin-warning-soft" />
            </div>
            <span className="font-mono text-xs tabular-nums text-admin-ink-muted">PLATE 0{idx + 1}</span>
          </div>
        </div>
      )

    case 'bp-checkerboard-splits':
      return (
        <div className="grid h-full grid-cols-2 grid-rows-2 overflow-hidden rounded-sm border border-admin-line">
          <div className="flex items-center justify-center bg-admin-well text-xs font-medium text-admin-ink">50%</div>
          <div className="flex items-center justify-center bg-admin-primary-soft text-xs font-medium text-admin-primary-text">实拍</div>
          <div className="flex items-center justify-center bg-admin-warning-soft text-xs font-medium text-admin-warning">撞色</div>
          <div className="flex items-center justify-center bg-admin-surface text-xs font-medium text-admin-ink">50%</div>
        </div>
      )

    case 'bp-clothesline-polaroids':
      return (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-sm bg-admin-well p-2">
          <svg aria-hidden viewBox="0 0 240 40" className="absolute inset-x-0 top-1 h-8 w-full text-admin-line-strong">
            <path d="M0 8 Q120 34 240 8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
            {['-rotate-6', 'translate-y-2 rotate-3', '-rotate-3'].map((rot, i) => (
              <div key={i} className={cn('rounded-sm border border-admin-line-strong bg-admin-surface p-1 pb-3 shadow-admin-card transition-transform group-hover:rotate-0', rot)}>
                <span className="mx-auto -mt-2 mb-1 block h-2 w-1 rounded-sm bg-admin-warning" />
                <div className="h-9 rounded-sm bg-admin-well" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'bp-prism-dispersion':
      return (
        <div className="relative flex h-full items-center justify-center overflow-hidden rounded-sm bg-admin-surface">
          <span className="size-16 -translate-x-4 rounded-full bg-admin-primary-soft opacity-80 blur-md" />
          <span className="size-16 rounded-full bg-admin-warning-soft opacity-80 blur-md" />
          <span className="size-16 translate-x-4 rounded-full bg-admin-success-soft opacity-80 blur-md" />
          <span className="relative z-10 rounded-md border border-admin-line-strong bg-admin-canvas px-3 py-1 font-mono text-xs text-admin-ink">
            RGB · TRAIL
          </span>
        </div>
      )

    case 'bp-sheet-strip-morph':
      return (
        <div className="grid h-full grid-cols-12 items-center gap-2 rounded-sm bg-admin-well p-2">
          <div className="col-span-4 grid grid-cols-2 gap-1">
            {[0, 1, 2, 3].map((i) => <span key={i} className="h-6 rounded-sm bg-admin-surface" />)}
          </div>
          <ArrowRight aria-hidden className="col-span-1 size-3.5 text-admin-primary-text" />
          <div className="col-span-7 flex gap-1 overflow-hidden">
            {[0, 1, 2].map((i) => <span key={i} className="h-14 w-1/3 shrink-0 rounded-sm border border-admin-line bg-admin-surface" />)}
          </div>
        </div>
      )

    case 'bp-proof-sheet':
      return (
        <div className="grid h-full grid-cols-4 gap-1.5 rounded-sm bg-admin-surface p-2">
          {['01', '02', '03', '04'].map((n, i) => (
            <div key={n} className={cn('flex flex-col justify-between rounded-sm border p-1 transition-opacity', i === 1 ? 'border-admin-primary bg-admin-primary-soft' : 'border-admin-line bg-admin-well opacity-65 group-hover:opacity-100')}>
              <span className="font-mono text-xs tabular-nums text-admin-ink-muted">{n}</span>
              <span className="h-1.5 w-full rounded-full bg-admin-line-strong" />
            </div>
          ))}
        </div>
      )

    case 'bp-flanked-phone':
      return (
        <div className="grid h-full grid-cols-12 items-center gap-1.5 bg-admin-well p-2">
          <div className="col-span-4 flex flex-col gap-1.5">
            <div className="h-8 rounded-sm bg-admin-surface" />
            <div className="h-6 rounded-sm bg-admin-warning-soft" />
          </div>
          <div className="col-span-4 flex h-full flex-col items-center justify-between rounded-lg border-2 border-admin-ink bg-admin-surface p-1.5">
            <span className="h-1 w-6 rounded-full bg-admin-line-strong" />
            <span className="h-8 w-full rounded-sm bg-admin-primary-soft" />
            <span className="h-1 w-8 rounded-full bg-admin-ink" />
          </div>
          <div className="col-span-4 flex flex-col gap-1.5">
            <div className="h-6 rounded-sm bg-admin-success-soft" />
            <div className="h-8 rounded-sm bg-admin-surface" />
          </div>
        </div>
      )

    case 'bp-curled-paper':
      return (
        <div className="flex h-full items-center justify-center rounded-sm bg-admin-well p-2.5">
          <div className="relative h-full w-3/4 overflow-hidden rounded-sm border border-admin-line-strong bg-admin-ink">
            <div
              className="flex h-full w-full flex-col justify-between bg-admin-surface p-2.5"
              style={{ clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)' }}
            >
              {line('w-12', true)}
              {soft('w-16')}
            </div>
            <span className="absolute top-0 right-0 size-5 bg-admin-warning-soft" style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }} />
          </div>
        </div>
      )

    /* 2. 交互流程 14 张 100% 唯一视觉蓝图 */
    case 'bp-scurve-trail':
      return (
        <div className="relative h-full overflow-hidden rounded-sm border border-admin-line bg-admin-surface p-2">
          <svg viewBox="0 0 240 100" className="h-full w-full text-admin-line-strong">
            <path d="M18 78 C72 78, 68 22, 120 22 C172 22, 168 78, 222 78" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            {[[18, 78], [88, 36], [152, 64], [222, 78]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === idx ? 7 : 5} fill="currentColor" className={i === idx ? 'text-admin-primary' : 'text-admin-warning'} />
            ))}
          </svg>
        </div>
      )

    case 'bp-radial-dial':
      return (
        <div className="flex h-full items-center justify-around rounded-sm border border-admin-line bg-admin-surface px-3">
          <div className="relative grid size-20 place-items-center rounded-full border-2 border-dashed border-admin-line-strong">
            <span className="grid size-12 place-items-center rounded-full border border-admin-primary bg-admin-primary-soft font-mono text-xs font-semibold text-admin-primary-text">
              24h
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            {['晨间', '午后', '夜间'].map((t, i) => (
              <span key={t} className={cn('rounded-sm px-2 py-0.5 text-xs', i === 1 ? 'bg-admin-selected font-medium text-admin-ink' : 'text-admin-ink-muted')}>{t}</span>
            ))}
          </div>
        </div>
      )

    case 'bp-filmstrip-inspector':
      return (
        <div className="flex h-full flex-col gap-1.5 rounded-sm bg-admin-well p-1.5">
          <div className="flex flex-1 items-center justify-center rounded-sm border-2 border-admin-line-strong bg-admin-surface">
            <span className="font-mono text-xs text-admin-ink-muted">FRAME 0{idx + 1}</span>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                onClick={isStage ? () => setIdx(i) : undefined}
                className={cn('h-4 rounded-sm border', idx === i ? 'border-admin-primary bg-admin-primary-soft' : 'border-admin-line bg-admin-surface', isStage && 'cursor-pointer')}
              />
            ))}
          </div>
        </div>
      )

    case 'bp-floorplan-cad':
      return (
        <div className="grid h-full grid-cols-12 gap-1.5 rounded-sm border border-admin-line bg-admin-canvas p-1.5">
          <div className="relative col-span-8 rounded-sm border border-admin-line-strong bg-admin-surface p-2">
            <div className="grid h-full grid-cols-2 gap-1.5">
              <span className="border border-dashed border-admin-line-strong" />
              <span className="border border-dashed border-admin-line-strong" />
            </div>
            <span className="absolute top-3 left-5 size-3 rounded-full bg-admin-danger" />
            <span className="absolute bottom-3 right-6 size-3 rounded-full bg-admin-success" />
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded-sm bg-admin-well p-2">
            <span className="font-mono text-xs text-admin-ink-muted">CAD</span>
            <span className="font-mono text-sm font-semibold tabular-nums text-admin-ink">+18㎡</span>
          </div>
        </div>
      )

    case 'bp-z-fan-deck':
      return (
        <div className="relative flex h-full flex-col justify-between rounded-sm bg-admin-well p-2">
          <div className="relative mx-auto h-16 w-4/5">
            <div className="absolute inset-x-4 inset-y-1 rotate-6 rounded-sm border border-admin-line bg-admin-subtle" />
            <div className="absolute inset-x-2 inset-y-1 -rotate-3 rounded-sm border border-admin-line bg-admin-canvas" />
            <div className="absolute inset-x-0 inset-y-2 rounded-sm border border-admin-line-strong bg-admin-surface p-2 shadow-admin-card">{line('w-16', true)}</div>
          </div>
          <div className="mx-auto flex items-center gap-1.5 rounded-full border border-admin-line-strong bg-admin-surface px-3 py-1">
            {[0, 1, 2].map((i) => <span key={i} className={cn('size-2 rounded-full', i === 0 ? 'bg-admin-primary' : 'bg-admin-line-strong')} />)}
          </div>
        </div>
      )

    case 'bp-stacked-folders':
      return (
        <div className="flex h-full flex-col justify-end rounded-sm bg-admin-well p-2">
          <div className="grid grid-cols-4 gap-1">
            {['S/1', 'S/2', 'S/3', 'S/4'].map((lbl, i) => (
              <div key={lbl} className="flex flex-col">
                <span className={cn('w-fit rounded-t-sm px-1.5 py-0.5 font-mono text-xs', i === 0 ? 'bg-admin-primary text-admin-canvas' : 'bg-admin-warning-soft text-admin-warning')}>{lbl}</span>
                <div className="h-12 rounded-b-sm border border-admin-line bg-admin-surface" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'bp-paperclip-steps':
      return (
        <div className="grid h-full grid-cols-12 items-center gap-2 rounded-sm bg-admin-well p-2">
          <div className="relative col-span-5 -rotate-3 rounded-sm border border-admin-line-strong bg-admin-surface p-1.5 shadow-admin-card">
            <span className="absolute -top-1.5 left-1/2 h-3 w-1.5 -translate-x-1/2 rounded-full border border-admin-warning bg-admin-warning-soft" />
            <div className="h-12 rounded-sm bg-admin-well" />
          </div>
          <div className="col-span-7 flex flex-col gap-1.5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-1.5">
                <span className="grid size-4 place-items-center rounded-full bg-admin-danger font-mono text-xs text-admin-canvas">{n}</span>
                {soft('w-16')}
              </div>
            ))}
          </div>
        </div>
      )

    case 'bp-ticket-stub-steps':
      return (
        <div className="flex h-full items-center justify-between gap-2 rounded-sm bg-admin-surface px-2.5">
          <div className="flex h-16 w-2/5 flex-col justify-between rounded-sm border border-dashed border-admin-line-strong bg-admin-well p-1.5 font-mono text-xs text-admin-ink">
            <span>起点</span>
            <span className="text-admin-primary-text">→ 终点</span>
          </div>
          <div className="flex flex-1 items-center justify-between">
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={cn('grid size-5 place-items-center rounded-full font-mono text-xs', n === 1 ? 'bg-admin-ink text-admin-canvas' : 'border border-admin-line-strong text-admin-ink-muted')}>{n}</span>
            ))}
          </div>
        </div>
      )

    case 'bp-chapter-snap-rail':
      return (
        <div className="relative flex h-full items-center rounded-sm border border-admin-line-strong bg-admin-well p-3 text-admin-ink">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-admin-warning">CH 0{idx + 1}</span>
            <p className="font-display text-sm font-semibold">整屏分镜吸附</p>
          </div>
          <div className="ml-auto flex flex-col gap-1.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className={cn('w-1 rounded-full', i === idx ? 'h-5 bg-admin-warning' : 'h-2 bg-admin-line-strong')} />)}
          </div>
        </div>
      )

    case 'bp-inline-loupe':
      return (
        <div className="flex h-full flex-col justify-center rounded-sm bg-admin-surface px-3">
          <p className="text-xs leading-6 text-admin-ink">
            正文内嵌
            <span className="mx-1 inline-flex items-center gap-1 rounded-full border border-admin-primary bg-admin-primary-soft px-2 py-0.5 font-medium text-admin-primary-text">
              <Search aria-hidden className="size-3" />
              显微色片
            </span>
            悬停实时对照。
          </p>
        </div>
      )

    case 'bp-wave-steps-bento':
      return (
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm bg-admin-surface">
          <div className="flex gap-1 bg-admin-primary-soft px-2 py-1.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className="h-2 flex-1 rounded-full bg-admin-surface" />)}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1.5 p-2">
            <div className="rounded-sm bg-admin-well" />
            <div className="col-span-2 rounded-sm border border-admin-primary bg-admin-canvas" />
          </div>
        </div>
      )

    case 'bp-process-deck':
      return (
        <div className="grid h-full grid-cols-12 gap-2 rounded-sm bg-admin-well p-2">
          <div className="col-span-5 flex flex-col justify-center gap-1">
            {['阶段一', '阶段二', '阶段三'].map((s, i) => (
              <span key={s} className={cn('rounded-sm px-1.5 py-0.5 text-xs', i === 0 ? 'bg-admin-surface font-medium text-admin-ink shadow-admin-card' : 'text-admin-ink-muted')}>{s}</span>
            ))}
          </div>
          <div className="relative col-span-7">
            <div className="absolute inset-x-2 inset-y-0 rounded-sm bg-admin-subtle" />
            <div className="absolute inset-x-0 inset-y-2 rounded-sm border border-admin-line-strong bg-admin-surface p-2">{line('w-12', true)}</div>
          </div>
        </div>
      )

    case 'bp-staggered-pills':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm bg-admin-surface p-2">
          <div className="flex items-center justify-around gap-1">
            {['01', '02', '03'].map((n, i) => (
              <span key={n} className={cn('rounded-full border border-admin-line-strong bg-admin-canvas px-2.5 py-1 font-mono text-xs shadow-admin-card', i === 1 ? 'rotate-2' : '-rotate-2')}>{n}</span>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-1 rounded-sm bg-admin-warning-soft p-1.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className="h-2 rounded-full bg-admin-surface" />)}
          </div>
        </div>
      )

    /* 3. 导航 / 检索 / 工具台母题 */
    case 'bp-medallion-row':
      return (
        <div className="flex h-full flex-col justify-center gap-2 bg-admin-surface px-2">
          <div className="flex items-center justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={cn('size-8 rounded-full border border-admin-line-strong', i % 2 === 0 ? 'bg-admin-primary-soft' : 'bg-admin-warning-soft')} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="h-6 rounded-sm bg-admin-well" />
            <span className="col-span-2 h-6 rounded-sm bg-admin-subtle" />
          </div>
        </div>
      )

    case 'bp-scalloped-tracks':
      return (
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm bg-admin-surface p-2">
          <div className="flex justify-center gap-1">{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="h-2 w-5 rounded-b-full bg-admin-well" />)}</div>
          <div className="grid grid-cols-4 gap-1.5">
            {['bg-admin-primary-soft', 'bg-admin-success-soft', 'bg-admin-warning-soft', 'bg-admin-subtle'].map((bg, i) => (
              <span key={i} className={cn('h-12 rounded-md border border-admin-line', bg)} />
            ))}
          </div>
        </div>
      )

    case 'bp-canvas-screens':
      return (
        <div className="grid h-full grid-cols-5 gap-1 rounded-sm border border-admin-line bg-admin-well p-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className={cn('rounded-sm border', i === 2 || i === 6 ? 'border-admin-primary bg-admin-primary-soft' : 'border-admin-line bg-admin-surface')} />
          ))}
        </div>
      )

    case 'bp-token-ruler-switcher':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm bg-admin-surface p-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <span className="size-5 rounded-sm bg-admin-ink" />
              <span className="size-5 rounded-md bg-admin-primary" />
              <span className="size-5 rounded-full bg-admin-warning-soft" />
            </div>
            <SlidersHorizontal aria-hidden className="size-3.5 text-admin-ink-muted" />
          </div>
          <div className="flex items-end justify-between border-t border-admin-line pt-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={cn('w-0.5 bg-admin-line-strong', i % 3 === 0 ? 'h-3' : 'h-1.5')} />
            ))}
          </div>
        </div>
      )

    case 'bp-progress-bars-stack':
      return (
        <div className="flex h-full flex-col justify-center gap-1.5 rounded-sm bg-admin-surface p-2.5">
          {['w-4/5', 'w-3/5', 'w-11/12', 'w-1/2'].map((w, i) => (
            <div key={w} className="h-2 w-full overflow-hidden rounded-full bg-admin-well">
              <div className={cn('h-full rounded-full', i === 2 ? 'bg-admin-success' : 'bg-admin-primary', w)} />
            </div>
          ))}
        </div>
      )

    case 'bp-color-block-four':
      return (
        <div className="grid h-full grid-cols-4 gap-1.5">
          {['border-admin-primary bg-admin-primary-soft', 'border-admin-success bg-admin-success-soft', 'border-admin-warning bg-admin-warning-soft', 'border-admin-ink bg-admin-well'].map((cls, i) => (
            <div key={i} className={cn('rounded-sm border-2 p-1', cls)}>
              <div className="h-full rounded-sm bg-admin-surface opacity-70" />
            </div>
          ))}
        </div>
      )

    case 'bp-radial-ripple':
      return (
        <div className="relative flex h-full items-center justify-center overflow-hidden rounded-sm bg-admin-surface">
          <span className="size-28 rounded-full border border-admin-line bg-admin-well" />
          <span className="absolute size-16 rounded-full border border-admin-primary bg-admin-primary-soft" />
          <span className="absolute size-4 rounded-full bg-admin-primary" />
        </div>
      )

    case 'bp-chip-stage':
      return (
        <div className="flex h-full items-center gap-1.5 rounded-sm border border-admin-line-strong bg-admin-well p-2.5">
          {['18', '24', '09'].map((n) => (
            <div key={n} className="flex flex-1 flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2 text-admin-ink">
              <span className="font-mono text-sm font-semibold tabular-nums">{n}</span>
              {soft('w-8')}
            </div>
          ))}
        </div>
      )

    case 'bp-glass-case-deck':
      return (
        <div className="grid h-full grid-cols-12 items-center gap-2 rounded-sm bg-admin-primary-soft p-2.5">
          <div className="col-span-5 -rotate-3 rounded-sm bg-admin-surface p-2 shadow-admin-card">{line('w-10', true)}</div>
          <div className="col-span-7 flex h-full flex-col justify-between rounded-md border border-admin-line-strong bg-admin-canvas p-2.5">
            <span className="font-mono text-sm font-semibold tabular-nums text-admin-primary-text">+42%</span>
            {soft('w-14')}
          </div>
        </div>
      )

    case 'bp-collab-caret-board':
      return (
        <div className="flex h-full flex-col gap-1.5 rounded-sm border border-admin-line bg-admin-surface p-2">
          <div className="flex items-center gap-1.5">
            <span className="rounded-sm bg-admin-primary-soft px-1.5 py-0.5 text-xs text-admin-primary-text">@林</span>
            <span className="rounded-sm bg-admin-warning-soft px-1.5 py-0.5 text-xs text-admin-warning">@陈</span>
            {soft('w-12')}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1">
            {[0, 1, 2].map((i) => <span key={i} className={cn('rounded-sm border', i === 1 ? 'border-admin-primary bg-admin-well' : 'border-admin-line bg-admin-canvas')} />)}
          </div>
        </div>
      )

    /* 4. 首屏 / 叙事 / 转化专属蓝图 */
    case 'bp-diagonal-conveyor':
      return (
        <div className="relative flex h-full items-center justify-center overflow-hidden rounded-sm bg-admin-well">
          <div className="flex -rotate-12 gap-2">
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-14 w-10 rounded-sm border border-admin-line bg-admin-surface" />)}
          </div>
          <span className="absolute rounded-md border border-admin-line-strong bg-admin-canvas px-3 py-1.5 text-xs font-semibold shadow-admin-float">中心定锚</span>
        </div>
      )

    case 'bp-barcode-rail':
      return (
        <div className="flex h-full overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
          <div className="flex w-7 flex-col items-center justify-between border-r border-admin-line bg-admin-well py-2">
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-0.5 w-3 bg-admin-ink" />)}
          </div>
          <div className="flex flex-1 flex-col justify-between p-2">
            <div className="flex-1 rounded-sm bg-admin-well" />
            <div className="mt-1 h-4 w-full rounded-sm bg-admin-ink" />
          </div>
        </div>
      )

    case 'bp-drafting-grid':
      return (
        <div className="relative flex h-full items-center justify-center overflow-hidden rounded-sm border border-admin-line bg-admin-canvas">
          <svg aria-hidden viewBox="0 0 240 120" className="absolute inset-0 h-full w-full text-admin-line">
            <defs>
              <pattern id={gridPatternId} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M16 0H0V16" fill="none" stroke="currentColor" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="240" height="120" fill={`url(#${gridPatternId})`} />
          </svg>
          <span className="relative z-10 rounded-sm border border-admin-danger bg-admin-danger-soft px-2 py-0.5 font-mono text-xs text-admin-danger">X:120 Y:64</span>
        </div>
      )

    case 'bp-crosshair-quad':
      return (
        <div className="relative grid h-full grid-cols-2 grid-rows-2 rounded-sm border border-admin-line-strong bg-admin-well text-admin-ink">
          <span className="border-r border-b border-admin-line-strong" />
          <span className="border-b border-admin-line-strong" />
          <span className="flex items-end p-2 font-mono text-xs text-admin-warning">FPS 60</span>
          <span className="flex items-end justify-end p-2"><span className="h-6 w-10 rounded-sm border border-admin-line bg-admin-surface" /></span>
        </div>
      )

    case 'bp-awning-hero':
      return (
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm bg-admin-warning-soft">
          <div className="flex flex-1 items-center justify-center">
            <span className="grid size-10 place-items-center rounded-full border-2 border-dashed border-admin-primary bg-admin-surface font-mono text-xs text-admin-primary-text">✦</span>
          </div>
          <div className="grid grid-cols-6">
            {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={cn('h-4 rounded-t-full', i % 2 === 0 ? 'bg-admin-primary' : 'bg-admin-surface')} />)}
          </div>
        </div>
      )

    case 'bp-wax-binder':
      return (
        <div className="flex h-full items-center justify-center gap-2 rounded-sm bg-admin-well p-2">
          <div className="flex h-full w-1/2 flex-col justify-between rounded-sm border border-admin-line-strong bg-admin-surface p-2">
            <div className="flex justify-around">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-admin-line-strong" />)}</div>
            <span className="ml-auto grid size-6 place-items-center rounded-full bg-admin-danger font-mono text-xs text-admin-canvas">印</span>
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            {line('w-full', true)}
            {soft('w-4/5')}
          </div>
        </div>
      )

    case 'bp-stat-strip-hero':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2">
          <span className="h-2 w-full rounded-full bg-admin-primary-soft" />
          <div className="my-1 text-center font-display text-sm font-semibold text-admin-ink">数据驱动排印</div>
          <div className="grid grid-cols-4 divide-x divide-admin-line border-t border-admin-line pt-1.5 text-center font-mono text-xs tabular-nums">
            <span>12k</span><span>99%</span><span>4.9</span><span>0ms</span>
          </div>
        </div>
      )

    case 'bp-masthead-video-hero':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line-strong bg-admin-well p-2 text-admin-ink">
          <div className="mx-auto flex h-12 w-3/4 items-center justify-center rounded-sm border border-admin-line-strong bg-admin-surface font-mono text-xs text-admin-ink">16:9 STAGE</div>
          <p className="text-center font-display text-sm font-semibold tracking-widest">MASTHEAD</p>
        </div>
      )

    case 'bp-bipolar-hero':
      return (
        <div className="grid h-full grid-cols-2 overflow-hidden rounded-sm border border-admin-line">
          <div className="flex flex-col justify-center bg-admin-well p-2.5 text-admin-ink"><span className="font-mono text-xs">DEEP</span></div>
          <div className="flex flex-col justify-center bg-admin-surface p-2.5 text-admin-ink"><span className="font-mono text-xs">LIGHT</span></div>
        </div>
      )

    case 'bp-dotted-globe':
      return (
        <div className="flex h-full items-center justify-between rounded-sm border border-admin-line-strong bg-admin-well px-4 text-admin-ink">
          <div className="space-y-1"><span className="font-mono text-xs text-admin-warning">320 PTS</span>{line('w-12', false)}</div>
          <div className="grid size-16 place-items-center rounded-full border border-dashed border-admin-warning bg-admin-surface">
            <span className="size-10 rounded-full border border-dotted border-admin-ink" />
          </div>
        </div>
      )

    case 'bp-compass-wheel':
      return (
        <div className="flex h-full items-center justify-center rounded-sm bg-admin-primary-soft">
          <div className="relative grid size-20 place-items-center rounded-full border border-admin-primary bg-admin-surface">
            <span className="h-14 w-0.5 rotate-45 bg-admin-warning" />
            <span className="absolute size-3 rounded-full bg-admin-primary" />
          </div>
        </div>
      )

    case 'bp-isometric-stack':
      return (
        <div className="relative flex h-full items-center justify-center bg-admin-well">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn(
                'absolute h-6 w-20 -skew-x-12 rounded-sm border transition-transform',
                i === 3 ? 'border-admin-primary bg-admin-primary-soft' : 'border-admin-line-strong bg-admin-surface',
              )}
              style={{ transform: `translateY(${(i - 1.5) * 8}px) skewX(-24deg)` }}
            />
          ))}
        </div>
      )

    case 'bp-safezone-quad':
      return (
        <div className="relative grid h-full place-items-center rounded-sm bg-admin-well">
          <span className="absolute top-1.5 left-1.5 h-5 w-8 rounded-sm bg-admin-surface" />
          <span className="absolute top-1.5 right-1.5 h-5 w-8 rounded-sm bg-admin-surface" />
          <span className="absolute bottom-1.5 left-1.5 h-5 w-8 rounded-sm bg-admin-surface" />
          <span className="absolute bottom-1.5 right-1.5 h-5 w-8 rounded-sm bg-admin-surface" />
          <span className="rounded-sm border border-dashed border-admin-primary bg-admin-canvas px-2.5 py-1 text-xs font-medium text-admin-primary-text">安全区</span>
        </div>
      )

    case 'bp-corner-cutout-proof':
      return (
        <div className="grid h-full grid-cols-12 gap-2 rounded-sm bg-admin-well p-2">
          <div className="relative col-span-6 rounded-sm bg-admin-surface p-2">
            {line('w-10', true)}
            <span className="absolute right-0 bottom-0 size-5 rounded-tl-md bg-admin-well" />
            <ArrowUpRight aria-hidden className="absolute right-0.5 bottom-0.5 size-3 text-admin-primary-text" />
          </div>
          <div className="col-span-6 flex items-center justify-around border-l border-admin-line pl-2 font-mono text-xs tabular-nums">
            <span>98%</span><span>4.8</span>
          </div>
        </div>
      )

    case 'bp-tilted-ribbon':
      return (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-sm bg-admin-surface p-2">
          <div className="-mx-2 -rotate-1 bg-admin-warning-soft py-1 text-center font-mono text-xs text-admin-warning">DECLARATION · 1.2°</div>
          <div className="grid grid-cols-2 gap-1.5">
            <span className="h-8 rounded-sm border border-admin-line bg-admin-well" />
            <span className="h-8 rounded-sm border border-admin-primary bg-admin-primary-soft" />
          </div>
        </div>
      )

    case 'bp-pricing-ladder':
      return (
        <div className="grid h-full grid-cols-4 items-end gap-1 rounded-sm bg-admin-well p-2">
          {['h-8', 'h-11', 'h-14', 'h-16'].map((h, i) => (
            <div key={h} className={cn('overflow-hidden rounded-sm border border-admin-line bg-admin-surface', h)}>
              <span className={cn('block h-2 w-full', i === 3 ? 'bg-admin-primary' : 'bg-admin-subtle')} />
            </div>
          ))}
        </div>
      )

    case 'bp-dark-glass-trio':
      return (
        <div className="grid h-full grid-cols-3 gap-1.5 rounded-sm border border-admin-line-strong bg-admin-well p-2.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-1.5">
              <span className="h-1.5 w-6 rounded-full bg-admin-line-strong" />
              <span className="h-1 w-4 rounded-full bg-admin-warning" />
            </div>
          ))}
        </div>
      )

    case 'bp-circadian-dimmer':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm bg-admin-warning-soft p-2.5">
          <div className="flex justify-between font-mono text-xs text-admin-ink"><span>6500K</span><span>2700K</span></div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-admin-surface">
            <div className="h-full w-3/5 rounded-full bg-admin-warning" />
          </div>
        </div>
      )

    case 'bp-pipeline-bridge':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm bg-admin-surface p-2">
          <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <span key={i} className="h-4 rounded-full bg-admin-well" />)}</div>
          <div className="flex items-center justify-between border-t border-dashed border-admin-primary pt-2">
            {[1, 2, 3, 4].map((n) => <span key={n} className="grid size-5 place-items-center rounded-sm bg-admin-primary-soft font-mono text-xs text-admin-primary-text">{n}</span>)}
          </div>
        </div>
      )

    case 'bp-sticky-bubbles':
      return (
        <div className="relative flex h-full items-center justify-center rounded-sm bg-admin-surface">
          <span className="font-display text-lg font-semibold text-admin-line-strong">STATEMENT</span>
          <span className="absolute top-3 left-4 -rotate-6 rounded-full border border-admin-ink bg-admin-warning-soft px-2 py-0.5 text-xs shadow-admin-card">气泡 A</span>
          <span className="absolute right-4 bottom-3 rotate-3 rounded-full border border-admin-ink bg-admin-primary-soft px-2 py-0.5 text-xs shadow-admin-card">气泡 B</span>
        </div>
      )

    case 'bp-missed-arrow-cards':
      return (
        <div className="grid h-full grid-cols-2 gap-1.5">
          {[0, 1].map((i) => (
            <div key={i} className="relative rounded-sm border border-admin-line-strong bg-admin-well p-2 text-admin-ink">
              <span className="font-mono text-xs">0{i + 1}</span>
              <span className="absolute right-2 bottom-2 grid size-5 place-items-center rounded-full border border-admin-line bg-admin-surface text-admin-ink">
                <ArrowRight aria-hidden className="size-3" />
              </span>
            </div>
          ))}
        </div>
      )

    case 'bp-grid-footer-form':
      return (
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-admin-line-strong bg-admin-well p-2 text-admin-ink">
          <div className="flex items-center gap-1 rounded-sm border border-admin-line-strong bg-admin-surface p-1">
            <span className="h-3 flex-1 rounded-sm bg-admin-well" />
            <span className="h-3 w-8 rounded-sm bg-admin-warning" />
          </div>
          <div className="grid grid-cols-3 gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-4 rounded-t-md border-t border-x border-admin-line bg-admin-surface" />)}</div>
        </div>
      )

    case 'bp-spotlight-deck':
      return (
        <div className="relative h-full rounded-sm bg-admin-well p-2">
          <div className="absolute right-2 bottom-2 flex items-center gap-2 rounded-sm border border-admin-line-strong bg-admin-surface px-2.5 py-1.5 shadow-admin-float">
            <Layers aria-hidden className="size-3.5 text-admin-primary-text" />
            {line('w-10', true)}
          </div>
        </div>
      )

    case 'bp-liquid-sculpt':
      return (
        <div className="relative flex h-full items-center justify-center rounded-sm bg-admin-well">
          <span className="size-16 rounded-full border border-admin-line-strong bg-admin-primary-soft blur-sm" />
          <div className="absolute bottom-2 flex gap-1.5">
            {[0, 1, 2].map((i) => <span key={i} className={cn('size-2 rounded-full', i === 0 ? 'bg-admin-primary' : 'bg-admin-line-strong')} />)}
          </div>
        </div>
      )

    case 'bp-keypad-bento':
      return (
        <div className="grid h-full grid-cols-12 gap-1.5">
          <div className="col-span-5 rounded-sm bg-admin-primary-soft" />
          <div className="col-span-7 grid grid-cols-3 gap-1 rounded-sm border border-admin-line bg-admin-surface p-1.5">
            {[1, 2, 3, 4, 5, 6].map((k) => (
              <span key={k} className={cn('grid place-items-center rounded-sm border font-mono text-xs', k === 2 ? 'border-admin-primary bg-admin-primary-soft text-admin-primary-text' : 'border-admin-line bg-admin-well text-admin-ink-muted')}>{k}</span>
            ))}
          </div>
        </div>
      )

    case 'bp-asymmetric-mosaic':
      return (
        <div className="grid h-full grid-cols-12 gap-1.5">
          <div className="col-span-7 rounded-sm border border-admin-line bg-admin-surface p-2">{line('w-14', true)}</div>
          <div className="col-span-5 flex flex-col gap-1">
            <span className="flex-1 rounded-sm bg-admin-primary-soft" />
            <span className="flex-1 rounded-sm bg-admin-warning-soft" />
            <span className="flex-1 rounded-sm bg-admin-well" />
          </div>
        </div>
      )

    case 'bp-dashed-paper-bento':
      return (
        <div className="grid h-full grid-cols-3 gap-1.5 rounded-sm bg-admin-canvas p-1.5">
          <div className="col-span-2 -rotate-1 rounded-sm border border-dashed border-admin-line-strong bg-admin-surface" />
          <div className="rotate-1 rounded-sm border border-dashed border-admin-primary bg-admin-primary-soft" />
        </div>
      )

    case 'bp-chroma-bento':
      return (
        <div className="grid h-full grid-cols-12 grid-rows-2 gap-1">
          <span className="col-span-5 row-span-2 rounded-sm bg-admin-primary" />
          <span className="col-span-7 rounded-sm bg-admin-warning-soft" />
          <span className="col-span-4 rounded-sm bg-admin-success-soft" />
          <span className="col-span-3 rounded-sm bg-admin-ink" />
        </div>
      )

    case 'bp-dotted-notes-switch':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm border border-admin-line bg-admin-canvas p-2">
          <div className="grid grid-cols-4 gap-1">
            {['A', 'B', 'C', 'D'].map((t, i) => <span key={t} className={cn('rounded-sm py-0.5 text-center text-xs', i === idx ? 'bg-admin-selected font-medium text-admin-ink' : 'bg-admin-well text-admin-ink-muted')}>{t}</span>)}
          </div>
          <svg viewBox="0 0 200 32" className="h-7 w-full text-admin-primary"><path d="M4 26 Q60 6 120 18 T196 8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </div>
      )

    case 'bp-shader-dock':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm bg-admin-success-soft p-2.5">
          <span className="font-mono text-xs text-admin-success">NOISE · FIELD</span>
          <div className="mx-auto w-2/3 rounded-sm border border-admin-line-strong bg-admin-surface p-1.5 text-center text-xs">制图选框</div>
        </div>
      )

    case 'bp-tilted-wall-cta':
      return (
        <div className="relative flex h-full items-center overflow-hidden rounded-sm border border-admin-line-strong bg-admin-well p-3 text-admin-ink">
          <span className="text-xs font-semibold">订阅墙</span>
          <div className="ml-auto grid rotate-12 grid-cols-2 gap-1">
            {[0, 1, 2, 3].map((i) => <span key={i} className="size-7 rounded-sm border border-admin-line bg-admin-surface" />)}
          </div>
        </div>
      )

    case 'bp-seal-testimonials':
      return (
        <div className="flex h-full items-center gap-2 rounded-sm bg-admin-warning-soft p-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-admin-warning bg-admin-surface font-mono text-xs text-admin-warning">印</span>
          <div className="flex-1 space-y-1">{line('w-4/5', true)}{soft('w-3/5')}</div>
        </div>
      )

    case 'bp-fanned-quotes-map':
      return (
        <div className="grid h-full grid-cols-3 items-center gap-1.5 rounded-sm bg-admin-well p-2">
          <span className="h-14 -rotate-6 rounded-sm border border-admin-line bg-admin-surface" />
          <span className="h-16 rounded-sm bg-admin-ink" />
          <span className="h-14 rotate-6 rounded-sm border border-admin-line bg-admin-surface" />
        </div>
      )

    case 'bp-sticky-rows':
      return (
        <div className="flex h-full flex-col justify-center divide-y divide-admin-line rounded-sm bg-admin-surface px-2.5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex items-center justify-between py-1">
              <span className="font-mono text-xs text-admin-ink-muted">0{n}</span>
              {soft('w-20')}
            </div>
          ))}
        </div>
      )

    case 'bp-bindery-ledger':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm bg-admin-warning-soft p-2">
          <div className="flex justify-between font-mono text-xs text-admin-ink-muted"><span>+</span><span>+</span><span>+</span></div>
          <div className="divide-y divide-admin-line bg-admin-surface px-2">
            <div className="py-1">{line('w-16', true)}</div>
            <div className="py-1">{soft('w-14')}</div>
          </div>
        </div>
      )

    case 'bp-barcode-stub':
      return (
        <div className="flex h-full overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
          <div className="flex-1 p-2 space-y-1.5">{line('w-16', true)}{soft('w-20')}</div>
          <div className="flex w-10 items-center justify-center gap-0.5 border-l border-dashed border-admin-line-strong bg-admin-well">
            {[0, 1, 2, 3].map((i) => <span key={i} className={cn('h-10 bg-admin-ink', i % 2 === 0 ? 'w-0.5' : 'w-1')} />)}
          </div>
        </div>
      )

    case 'bp-flip-roll-card':
      return (
        <div className="flex h-full flex-col items-center justify-center gap-1 overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
          <span className="font-display text-sm font-semibold text-admin-ink transition-transform group-hover:-translate-y-1">翻牌前</span>
          <span className="font-display text-sm font-semibold text-admin-primary-text opacity-50 transition-all group-hover:opacity-100">翻牌后</span>
        </div>
      )

    case 'bp-circle-overlap-steps':
      return (
        <div className="flex h-full flex-col justify-between rounded-sm border-t-4 border-admin-primary bg-admin-surface p-2">
          <div className="flex justify-center -space-x-2">
            <span className="size-8 rounded-full bg-admin-primary-soft" />
            <span className="size-8 rounded-md bg-admin-warning-soft" />
          </div>
          <div className="flex justify-around font-mono text-xs text-admin-ink-muted"><span>01</span><span>02</span><span>03</span></div>
        </div>
      )

    case 'bp-rate-timeline':
      return (
        <div className="grid h-full grid-cols-12 gap-2 rounded-sm bg-admin-surface p-2">
          <div className="col-span-7 grid grid-cols-2 gap-1 font-mono text-xs tabular-nums">
            {['春', '夏', '秋', '冬'].map((s) => <span key={s} className="rounded-sm bg-admin-well p-1 text-center">{s}</span>)}
          </div>
          <div className="col-span-5 flex flex-col justify-between border-l border-admin-line pl-2">
            {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-admin-primary" />)}
          </div>
        </div>
      )

    case 'bp-stacked-step-deck':
      return (
        <div className="relative flex h-full flex-col justify-end rounded-sm border border-admin-line-strong bg-admin-well p-2.5">
          <div className="mb-1 h-4 w-5/6 rounded-t-sm border-t border-x border-admin-line bg-admin-surface" />
          <div className="flex items-center justify-between rounded-sm border border-admin-line bg-admin-surface px-2.5 py-2 text-admin-ink">
            <span className="text-xs font-medium">步骤栈</span>
            <Check aria-hidden className="size-3.5 text-admin-success" />
          </div>
        </div>
      )

    case 'bp-borderless-trio':
    default:
      return (
        <div className="grid h-full grid-cols-3 items-center gap-2 bg-admin-surface px-2.5">
          {['01', '02', '03'].map((n) => (
            <div key={n} className="space-y-1">
              <span className="font-mono text-xs text-admin-primary-text">{n}</span>
              {line('w-10', true)}
              {soft('w-full')}
            </div>
          ))}
        </div>
      )
  }
}
