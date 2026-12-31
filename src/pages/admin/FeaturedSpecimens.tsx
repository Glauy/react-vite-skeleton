import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  FolderPlus,
  Lock,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { cn } from '@/lib/cn'

export const FEATURED_SPECIMEN_SLUGS = new Set([
  'heron-banchi-pattern-audit',
  'goodgarms-centered-opposing-hero',
  'leafline-pastel-service-grid',
  'trevornoah-curled-paper-card',
  'goodgarms-borderless-value-matrix',
  'daylight-interrupted-manifesto',
  'op-master-detail-inspector',
  'op-filter-saved-view-toolbar',
  'el-empty-state-action',
  'el-error-recovery-banner',
])

export function hasFeaturedSpecimen(slug: string): boolean {
  return FEATURED_SPECIMEN_SLUGS.has(slug)
}

interface SpecimenProps {
  slug: string
  isStage: boolean
  resetKey: number
}

/**
 * 精选设计点 1:1 实机交互组件（Strictly admin-* 语义令牌 · 零自动播放假演示）：
 * - card 模式：纯展示结构（无嵌套 button），悬停即响应位移/描边/掀角；
 * - stage 模式：完整可点击、可输入、可变形、可恢复的真实页面元素，仅由用户直接交互驱动。
 */
export function FeaturedSpecimen({ slug, isStage, resetKey }: SpecimenProps) {
  switch (slug) {
    case 'heron-banchi-pattern-audit':
      return <PatternAuditSpecimen isStage={isStage} resetKey={resetKey} />
    case 'goodgarms-centered-opposing-hero':
      return <OpposingHeroSpecimen isStage={isStage} resetKey={resetKey} />
    case 'leafline-pastel-service-grid':
      return <PastelServiceGridSpecimen isStage={isStage} resetKey={resetKey} />
    case 'trevornoah-curled-paper-card':
      return <CurledPaperCardSpecimen isStage={isStage} resetKey={resetKey} />
    case 'goodgarms-borderless-value-matrix':
      return <BorderlessMatrixSpecimen isStage={isStage} resetKey={resetKey} />
    case 'daylight-interrupted-manifesto':
      return <InterruptedManifestoSpecimen isStage={isStage} resetKey={resetKey} />
    case 'op-master-detail-inspector':
      return <MasterDetailSpecimen isStage={isStage} resetKey={resetKey} />
    case 'op-filter-saved-view-toolbar':
      return <FilterToolbarSpecimen isStage={isStage} resetKey={resetKey} />
    case 'el-empty-state-action':
      return <EmptyStateActionSpecimen isStage={isStage} resetKey={resetKey} />
    case 'el-error-recovery-banner':
      return <ErrorRecoverySpecimen isStage={isStage} resetKey={resetKey} />
    default:
      return null
  }
}

/* 1. heron-banchi-pattern-audit —— 红笔批注与一键采纳矢量图形实时变形检视台 */
interface AuditIssue {
  id: number
  label: string
  delta: string
  cx: number
  cy: number
}

const AUDIT_ISSUES: readonly AuditIssue[] = [
  { id: 1, label: '左肩曲率偏生硬', delta: '张力 +18px', cx: 58, cy: 52 },
  { id: 2, label: '基线重心偏右倾', delta: '回正 −12px', cx: 120, cy: 86 },
  { id: 3, label: '收尾弧段缺阻尼', delta: '平滑 +22px', cx: 178, cy: 48 },
]

function PatternAuditSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [selectedId, setSelectedId] = useState(1)
  const [fixedIds, setFixedIds] = useState<number[]>([])

  useEffect(() => {
    setSelectedId(1)
    setFixedIds([])
  }, [resetKey])

  const f1 = fixedIds.includes(1)
  const f2 = fixedIds.includes(2)
  const f3 = fixedIds.includes(3)

  // SVG path real geometry morph based on adopted fixes
  const pathD = `M 24 88 C ${f1 ? 42 : 34} ${f1 ? 26 : 62}, ${f1 ? 82 : 76} ${f1 ? 26 : 44}, ${f2 ? 120 : 128} ${f2 ? 62 : 92} C ${f2 ? 148 : 158} ${f3 ? 98 : 108}, ${f3 ? 182 : 176} ${f3 ? 28 : 54}, 216 44`
  const doneCount = fixedIds.length

  const toggleFix = (id: number) => {
    setSelectedId(id)
    setFixedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  return (
    <div className="grid h-full grid-cols-12 gap-0 overflow-hidden rounded-sm border border-admin-line bg-admin-surface">
      {/* 左侧 1.2：约 24px 细格画布舞台 + 可变形 SVG + 编号批注点 */}
      <div className="relative col-span-7 flex flex-col justify-between border-r border-admin-line bg-admin-canvas p-2">
        <svg
          aria-hidden
          viewBox="0 0 240 120"
          className="pointer-events-none absolute inset-0 h-full w-full text-admin-line"
        >
          <defs>
            <pattern id={`audit-grid-${isStage ? 's' : 'c'}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="240" height="120" fill={`url(#audit-grid-${isStage ? 's' : 'c'})`} />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs">
          <span className="font-mono text-admin-ink-muted tabular-nums">
            {doneCount === 3 ? '几何已达标' : '检视画布'}
          </span>
          <span
            className={cn(
              'rounded-sm px-1.5 py-0.5 font-mono font-medium tabular-nums transition-colors duration-fast',
              doneCount === 3
                ? 'bg-admin-success-soft text-admin-success'
                : 'bg-admin-danger-soft text-admin-danger',
            )}
          >
            {doneCount}/3
          </span>
        </div>

        <svg
          viewBox="0 0 240 120"
          className="relative z-10 h-full w-full overflow-visible"
          aria-label="可变形矢量曲线"
        >
          {/* 基准虚线参考 */}
          <path
            d="M 24 88 C 42 26, 82 26, 120 62 C 148 98, 182 28, 216 44"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeWidth="1"
            className="text-admin-line-strong"
          />
          {/* 实时变形曲线 */}
          <path
            d={pathD}
            fill="none"
            stroke="currentColor"
            strokeWidth={isStage ? 2.6 : 2.2}
            strokeLinecap="round"
            className={cn(
              'transition-all duration-slow ease-enter',
              doneCount === 3 ? 'text-admin-success' : 'text-admin-ink',
            )}
          />
          {/* 编号圆点 */}
          {AUDIT_ISSUES.map((issue) => {
            const fixed = fixedIds.includes(issue.id)
            const active = selectedId === issue.id
            const pinX = issue.id === 1 ? (f1 ? 62 : 58) : issue.id === 2 ? (f2 ? 120 : 128) : f3 ? 178 : 172
            const pinY = issue.id === 1 ? (f1 ? 31 : 52) : issue.id === 2 ? (f2 ? 62 : 90) : f3 ? 46 : 58
            return (
              <g
                key={issue.id}
                onClick={isStage ? () => setSelectedId(issue.id) : undefined}
                className={isStage ? 'cursor-pointer' : undefined}
                style={{
                  transform: `translate(${pinX}px, ${pinY}px)`,
                  transition: 'transform 360ms var(--ease-enter)',
                }}
              >
                {active ? (
                  <circle
                    r={isStage ? 13 : 10}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className={fixed ? 'text-admin-success' : 'text-admin-danger'}
                    opacity="0.45"
                  />
                ) : null}
                <circle
                  r={isStage ? 9 : 7}
                  fill="currentColor"
                  className={cn(
                    'transition-colors duration-base',
                    fixed ? 'text-admin-success' : 'text-admin-danger',
                  )}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="currentColor"
                  className="font-mono text-xs font-semibold text-admin-canvas"
                >
                  {fixed ? '✓' : issue.id}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* 右侧 0.8：批注队列与「采纳修正」 */}
      <div
        className={cn(
          'col-span-5 flex flex-col bg-admin-surface',
          isStage ? 'justify-between p-2' : 'justify-center p-1.5',
        )}
      >
        <div className={cn(isStage ? 'space-y-1' : 'space-y-1')}>
          {AUDIT_ISSUES.map((issue) => {
            const fixed = fixedIds.includes(issue.id)
            const active = selectedId === issue.id
            const rowCls = cn(
              'flex w-full items-center justify-between gap-1 rounded-sm border-l-2 px-1.5 text-left transition-colors duration-fast',
              isStage ? 'py-1' : 'py-0.5',
              fixed
                ? 'border-admin-success bg-admin-success-soft'
                : active
                  ? 'border-admin-danger bg-admin-danger-soft'
                  : 'border-admin-line bg-admin-well',
            )
            const body = (
              <>
                <div className="min-w-0">
                  <p className={cn('truncate text-xs font-medium text-admin-ink', !isStage && 'leading-4')}>
                    {isStage ? `${issue.id}. ${issue.label}` : `批注 ${issue.id}`}
                  </p>
                  {isStage ? (
                    <p className="font-mono text-xs tabular-nums text-admin-ink-muted">
                      {fixed ? '已修正' : issue.delta}
                    </p>
                  ) : null}
                </div>
                <span
                  className={cn(
                    'size-1.5 shrink-0 rounded-full',
                    fixed ? 'bg-admin-success' : 'bg-admin-danger',
                  )}
                />
              </>
            )
            return isStage ? (
              <button key={issue.id} type="button" onClick={() => setSelectedId(issue.id)} className={rowCls}>
                {body}
              </button>
            ) : (
              <div key={issue.id} className={rowCls}>
                {body}
              </div>
            )
          })}
        </div>

        {isStage ? (
          <div className="flex items-center gap-1.5 pt-2">
            {doneCount < 3 ? (
              <button
                type="button"
                onClick={() => toggleFix(fixedIds.includes(selectedId) ? (AUDIT_ISSUES.find((i) => !fixedIds.includes(i.id))?.id ?? selectedId) : selectedId)}
                className="tactile-press flex-1 rounded-sm bg-admin-primary px-2 py-1.5 text-xs font-medium text-admin-canvas transition-colors duration-fast hover:bg-admin-primary-hover"
              >
                采纳修正
              </button>
            ) : (
              <span className="flex flex-1 items-center justify-center gap-1 rounded-sm bg-admin-success-soft px-2 py-1.5 text-xs font-medium text-admin-success">
                <Check aria-hidden className="size-3.5" />
                全部已采纳
              </span>
            )}
            {doneCount > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setFixedIds([])
                  setSelectedId(1)
                }}
                aria-label="重置变形演示"
                className="grid size-7 shrink-0 place-items-center rounded-sm border border-admin-line bg-admin-well text-admin-ink-muted hover:text-admin-ink"
              >
                <RotateCcw aria-hidden className="size-3.5" />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}

/* 2. goodgarms-centered-opposing-hero —— 居中超大字 + 4 列对向瀑布流 */
function OpposingHeroSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [hoveredCol, setHoveredCol] = useState(false)
  const shift = hoveredCol

  useEffect(() => {
    setHoveredCol(false)
  }, [resetKey])

  return (
    <div
      className="flex h-full flex-col justify-between overflow-hidden rounded-sm bg-admin-surface px-3 pt-2.5"
      onPointerEnter={isStage ? () => setHoveredCol(true) : undefined}
      onPointerLeave={isStage ? () => setHoveredCol(false) : undefined}
    >
      <div className="flex flex-col items-center text-center">
        <p className={cn('font-display font-semibold leading-none tracking-tight text-admin-ink', isStage ? 'text-2xl' : 'text-sm')}>
          秩序生于留白
          <span className="ml-0.5 text-admin-primary-text">。</span>
        </p>
        {isStage ? (
          <p className="mt-1.5 text-xs text-admin-ink-muted">
            偶数列上行、奇数列下行 · 悬停长廊即暂停
          </p>
        ) : null}
      </div>

      <div className="mt-2 grid flex-1 grid-cols-4 gap-1.5 overflow-hidden">
        {[0, 1, 2, 3].map((col) => {
          const isEven = col % 2 === 0
          return (
            <div
              key={col}
              className={cn(
                'flex flex-col gap-1.5 transition-transform duration-slow ease-enter',
                !isStage && (isEven ? 'group-hover:-translate-y-3' : 'translate-y-2 group-hover:translate-y-0'),
              )}
              style={
                isStage
                  ? {
                      transform: shift
                        ? isEven
                          ? 'translateY(-18px)'
                          : 'translateY(8px)'
                        : isEven
                          ? 'translateY(4px)'
                          : 'translateY(-16px)',
                      transition: 'transform 1400ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
                  : undefined
              }
            >
              <div className={cn('h-14 rounded-sm border border-admin-line', col === 1 ? 'bg-admin-primary-soft' : 'bg-admin-well')} />
              <div className={cn('h-14 rounded-sm border border-admin-line', col === 2 ? 'bg-admin-warning-soft' : 'bg-admin-subtle')} />
              <div className="h-14 rounded-sm border border-admin-line bg-admin-well" />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* 3. leafline-pastel-service-grid —— 四色粉彩方卡矩阵 × 统一底部信息线 */
function PastelServiceGridSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    setActiveIdx(0)
  }, [resetKey])

  const tiles = [
    { label: '策略', meta: '01', cls: 'bg-admin-primary-soft text-admin-primary-text' },
    { label: '系统', meta: '02', cls: 'bg-admin-success-soft text-admin-success' },
    { label: '排印', meta: '03', cls: 'bg-admin-warning-soft text-admin-warning' },
    { label: '动效', meta: '04', cls: 'bg-admin-subtle text-admin-ink' },
  ]

  return (
    <div className="grid h-full grid-cols-4 gap-1.5">
      {tiles.map((tile, idx) => {
        const lifted = isStage && activeIdx === idx
        const cls = cn(
          'flex flex-col justify-between rounded-xl p-2 text-left transition-transform duration-base ease-enter',
          tile.cls,
          lifted ? '-translate-y-1.5 shadow-admin-card' : 'hover:-translate-y-1',
          !isStage && (idx % 2 === 0 ? 'group-hover:-translate-y-1' : 'group-hover:translate-y-0.5'),
        )
        const content = (
          <>
            <span className="size-3.5 rounded-sm bg-admin-surface opacity-85" />
            <div>
              {isStage ? <p className="text-xs font-semibold text-admin-ink">{tile.label}</p> : null}
              <div className="mt-1 flex items-center justify-between border-t border-dashed border-admin-line-strong pt-1">
                <span className="font-mono text-xs tabular-nums text-admin-ink-muted">{tile.meta}</span>
                <ArrowUpRight aria-hidden className="size-3 text-admin-ink-muted" />
              </div>
            </div>
          </>
        )
        return isStage ? (
          <button
            key={tile.meta}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={cls}
          >
            {content}
          </button>
        ) : (
          <div key={tile.meta} className={cls}>
            {content}
          </div>
        )
      })}
    </div>
  )
}

/* 4. trevornoah-curled-paper-card —— 几何裁切动态纸张折角卡 */
function CurledPaperCardSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [peeled, setPeeled] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    setPeeled(false)
  }, [resetKey])

  const cut = peeled ? (isStage ? 66 : 42) : hovered ? (isStage ? 46 : 32) : isStage ? 26 : 18

  return (
    <div className="relative flex h-full items-center justify-center rounded-sm bg-admin-well p-3">
      <div
        role={isStage ? 'button' : undefined}
        tabIndex={isStage ? 0 : undefined}
        onClick={isStage ? () => setPeeled((prev) => !prev) : undefined}
        onKeyDown={
          isStage
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setPeeled((prev) => !prev)
                }
              }
            : undefined
        }
        onPointerEnter={isStage ? () => setHovered(true) : undefined}
        onPointerLeave={isStage ? () => setHovered(false) : undefined}
        className={cn(
          'relative flex h-full w-4/5 overflow-hidden rounded-sm border border-admin-line-strong bg-admin-ink text-admin-canvas',
          isStage && 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
        )}
      >
        {/* 底层揭示参数：仅在放大舞台显示，避免小卡片右上角暗角过小溢出白字 */}
        {isStage ? (
          <div className="pointer-events-none absolute top-1.5 right-1.5 z-30 text-right font-mono text-xs leading-none tabular-nums">
            <p className="text-admin-canvas">{cut}px</p>
          </div>
        ) : null}

        {/* 表层动态裁切纸面 */}
        <div
          className="relative z-10 flex h-full w-full flex-col justify-between bg-admin-surface p-3 text-admin-ink"
          style={{
            clipPath: `polygon(0 0, calc(100% - ${cut}px) 0, 100% ${cut}px, 100% 100%, 0 100%)`,
            transition: 'clip-path 320ms var(--ease-enter)',
          }}
        >
          <div>
            <p className={cn('font-display font-semibold text-admin-ink', isStage ? 'text-base' : 'text-xs')}>
              折角纸卡
            </p>
            {isStage ? (
              <p className="mt-1 text-xs text-admin-ink-muted">
                {peeled ? '再次点击合回纸面' : '悬停微掀，点击展开底层参数'}
              </p>
            ) : null}
          </div>
          <span className="font-mono text-xs tabular-nums text-admin-ink-muted">
            {peeled ? 'EXPANDED' : 'REST / HOVER'}
          </span>
        </div>

        {/* 右上折角三角 */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 z-20 bg-admin-warning-soft shadow-admin-card"
          style={{
            width: `${cut}px`,
            height: `${cut}px`,
            clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
            transition: 'width 320ms var(--ease-enter), height 320ms var(--ease-enter)',
          }}
        />
      </div>
    </div>
  )
}

/* 5. goodgarms-borderless-value-matrix —— 无边框三栏矩阵 + 焦点压暗 + 手绘弧线 */
function BorderlessMatrixSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [focusCol, setFocusCol] = useState<number | null>(null)
  const [drawn, setDrawn] = useState(true)

  useEffect(() => {
    setDrawn(false)
    const id = window.setTimeout(() => setDrawn(true), 60)
    return () => window.clearTimeout(id)
  }, [resetKey])

  const cols = [
    { num: '01', title: '无框留白', desc: '零底色、零阴影，靠节奏分隔' },
    { num: '02', title: '聚光压暗', desc: '悬停本栏，其余栏退至 55%' },
    { num: '03', title: '弧线落点', desc: '标题关键词逐笔描出弧线' },
  ]

  return (
    <div className="flex h-full flex-col justify-center gap-3 bg-admin-surface px-3 py-2">
      <div className="text-center">
        <span
          className={cn('relative inline-block font-display font-semibold text-admin-ink', isStage ? 'text-base' : 'text-xs')}
          onPointerEnter={
            isStage
              ? () => {
                  setDrawn(false)
                  window.setTimeout(() => setDrawn(true), 40)
                }
              : undefined
          }
        >
          克制即层次
          <svg
            aria-hidden
            viewBox="0 0 100 12"
            fill="none"
            className="pointer-events-none absolute -bottom-1 left-0 h-2 w-full text-admin-warning"
          >
            <path
              d="M2 8 Q50 1 98 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength="100"
              style={{
                strokeDasharray: 100,
                strokeDashoffset: drawn ? 0 : 100,
                transition: 'stroke-dashoffset 480ms var(--ease-enter)',
              }}
            />
          </svg>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 border-t border-admin-line pt-2.5">
        {cols.map((col, idx) => {
          const dimmed = focusCol !== null && focusCol !== idx
          return (
            <div
              key={col.num}
              onPointerEnter={isStage ? () => setFocusCol(idx) : undefined}
              onPointerLeave={isStage ? () => setFocusCol(null) : undefined}
              className={cn(
                'transition-opacity duration-base ease-enter',
                dimmed ? 'opacity-45' : 'opacity-100',
              )}
            >
              <span className="font-mono text-xs tabular-nums text-admin-primary-text">{col.num}</span>
              <p className="mt-0.5 text-xs font-medium text-admin-ink">{col.title}</p>
              {isStage ? <p className="mt-0.5 text-xs text-admin-ink-muted">{col.desc}</p> : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* 6. daylight-interrupted-manifesto —— 句内可点击消除红点提示徽章 */
function InterruptedManifestoSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [resolved, setResolved] = useState(false)

  useEffect(() => {
    setResolved(false)
  }, [resetKey])

  return (
    <div className="flex h-full flex-col justify-center bg-admin-surface px-4 text-left">
      <p className={cn('font-display font-medium leading-relaxed', isStage ? 'text-xl' : 'text-xs')}>
        <span
          className={cn(
            'transition-colors duration-slow ease-enter',
            resolved ? 'text-admin-ink' : 'text-admin-ink-muted',
          )}
        >
          真正克制的界面，会让视觉噪声在你需要时
        </span>
        <span className="relative inline-flex items-baseline">
          <span className="mx-0.5 text-admin-ink">瞬间安静</span>
          {isStage ? (
            <button
              type="button"
              onClick={() => setResolved((prev) => !prev)}
              className={cn(
                'tactile-press ml-1 inline-flex -translate-y-2 items-center gap-1 rounded-full px-2 py-0.5 font-sans text-xs font-medium transition-colors duration-base',
                resolved
                  ? 'bg-admin-success-soft text-admin-success'
                  : 'bg-admin-danger-soft text-admin-danger',
              )}
            >
              {resolved ? <Check aria-hidden className="size-3" /> : null}
              {resolved ? '已净化' : '1 · 点击消除'}
            </button>
          ) : (
            <span
              className={cn(
                'ml-1 inline-block size-3 -translate-y-1.5 rounded-full text-center font-mono text-xs leading-3 transition-colors duration-fast',
                'bg-admin-danger-soft text-admin-danger group-hover:bg-admin-success-soft group-hover:text-admin-success',
              )}
            >
              1
            </span>
          )}
        </span>
        <span className="text-admin-ink">。</span>
      </p>
    </div>
  )
}

/* 7. op-master-detail-inspector —— 主从分栏实时检视台 */
const MD_ITEMS = [
  { id: '01', name: '令牌对比度守卫', status: '已通过', detail: '788 组前景色/底色实时达标，无裸色值渗透。' },
  { id: '02', name: '动效减弱降级', status: '待核验', detail: 'prefers-reduced-motion 下所有位移收拢至 opacity。' },
  { id: '03', name: '双表面隔离边界', status: '已通过', detail: 'Admin 与 Portal 词表独立，零跨表面引用。' },
]

function MasterDetailSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    setSelected(0)
  }, [resetKey])

  const active = MD_ITEMS[selected]

  return (
    <div className="grid h-full grid-cols-12 gap-1.5 overflow-hidden rounded-sm border border-admin-line bg-admin-well p-1.5">
      <div className="col-span-5 flex flex-col gap-1">
        {MD_ITEMS.map((item, idx) => {
          const isCurrent = selected === idx
          const cls = cn(
            'flex flex-1 items-center gap-1.5 rounded-sm border-l-2 px-2 text-left transition-colors duration-fast',
            isCurrent
              ? 'border-admin-primary bg-admin-surface shadow-admin-card'
              : 'border-transparent bg-admin-canvas hover:bg-admin-surface',
          )
          const inner = (
            <>
              <span className="font-mono text-xs tabular-nums text-admin-ink-muted">{item.id}</span>
              <span className="truncate text-xs font-medium text-admin-ink">{item.name}</span>
            </>
          )
          return isStage ? (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(idx)}
              className={cls}
            >
              {inner}
            </button>
          ) : (
            <div key={item.id} className={cls}>
              {inner}
            </div>
          )
        })}
      </div>

      <div
        key={active.id}
        className="animate-panel-enter col-span-7 flex flex-col justify-between rounded-sm border border-admin-line bg-admin-surface p-2.5"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-admin-ink-muted">#{active.id}</span>
            <span
              className={cn(
                'rounded-sm px-1.5 py-0.5 text-xs',
                active.status === '已通过'
                  ? 'bg-admin-success-soft text-admin-success'
                  : 'bg-admin-warning-soft text-admin-warning',
              )}
            >
              {active.status}
            </span>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-admin-ink">{active.name}</p>
          {isStage ? <p className="mt-1 text-xs leading-5 text-admin-ink-muted">{active.detail}</p> : null}
        </div>
        <span className="h-1.5 w-16 rounded-full bg-admin-primary-soft" />
      </div>
    </div>
  )
}

/* 8. op-filter-saved-view-toolbar —— 单行紧凑筛选工具条 */
const FILTER_SAMPLE = [
  { id: 1, title: '主从分栏', tag: '工作台' },
  { id: 2, title: '折角纸卡', tag: '陈列' },
  { id: 3, title: '筛选工具条', tag: '工作台' },
  { id: 4, title: '红笔变形', tag: '交互' },
]

function FilterToolbarSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [term, setTerm] = useState('')
  const [tag, setTag] = useState<'全部' | '工作台' | '交互'>('全部')

  useEffect(() => {
    setTerm('')
    setTag('全部')
  }, [resetKey])

  const filtered = FILTER_SAMPLE.filter((item) => {
    if (tag !== '全部' && item.tag !== tag) return false
    if (term.trim() && !item.title.includes(term.trim())) return false
    return true
  })

  return (
    <div className="flex h-full flex-col gap-2 rounded-sm border border-admin-line bg-admin-canvas p-2">
      <div className="flex items-center gap-1.5">
        <div className="flex h-7 flex-1 items-center gap-1.5 rounded-sm border border-admin-line bg-admin-surface px-2">
          <Search aria-hidden className="size-3 shrink-0 text-admin-ink-muted" />
          {isStage ? (
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="筛示例项…"
              aria-label="筛选工具条演示输入"
              className="w-full bg-transparent text-xs text-admin-ink outline-none placeholder:text-admin-ink-muted"
            />
          ) : (
            <span className="text-xs text-admin-ink-muted">搜示例…</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {(['全部', '工作台', '交互'] as const).map((t) =>
            isStage ? (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={cn(
                  'rounded-sm px-2 py-1 text-xs transition-colors duration-fast',
                  tag === t ? 'bg-admin-selected font-medium text-admin-ink' : 'text-admin-ink-muted hover:bg-admin-subtle',
                )}
              >
                {t}
              </button>
            ) : (
              <span
                key={t}
                className={cn(
                  'rounded-sm px-1.5 py-0.5 text-xs',
                  t === '全部' ? 'bg-admin-selected text-admin-ink' : 'text-admin-ink-muted',
                )}
              >
                {t}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-admin-ink-muted">
        <span className="tabular-nums">
          匹配 <strong className="font-mono text-admin-ink">{filtered.length}</strong> 条
        </span>
        {(tag !== '全部' || term) && isStage ? (
          <button
            type="button"
            onClick={() => {
              setTag('全部')
              setTerm('')
            }}
            className="inline-flex items-center gap-0.5 text-admin-primary-text hover:underline"
          >
            <X aria-hidden className="size-3" />
            清除全部
          </button>
        ) : null}
      </div>

      <div className="grid flex-1 grid-cols-2 gap-1.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="animate-panel-enter flex items-center justify-between rounded-sm border border-admin-line bg-admin-surface px-2 py-1.5 text-xs"
          >
            <span className="truncate text-admin-ink">{item.title}</span>
            <span className="text-admin-ink-muted">{item.tag}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 9. el-empty-state-action —— 三语境行动型空状态 */
const EMPTY_MODES = [
  { id: 'first', label: '首次使用', title: '还没有设计记录', cta: '创建第一条', icon: FolderPlus },
  { id: 'filter', label: '筛选为空', title: '当前条件无匹配', cta: '清除筛选条件', icon: Search },
  { id: 'perm', label: '无权限', title: '暂未获得查看授权', cta: '申请访问权限', icon: Lock },
] as const

function EmptyStateActionSpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [modeIdx, setModeIdx] = useState(0)

  useEffect(() => {
    setModeIdx(0)
  }, [resetKey])

  const mode = EMPTY_MODES[modeIdx]
  const Icon = mode.icon

  return (
    <div className="flex h-full flex-col gap-2">
      {isStage ? (
        <div className="inline-flex w-fit rounded-md border border-admin-line bg-admin-well p-0.5">
          {EMPTY_MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeIdx(idx)}
              className={cn(
                'rounded-sm px-2 py-0.5 text-xs transition-colors duration-fast',
                modeIdx === idx ? 'bg-admin-surface font-medium text-admin-ink shadow-admin-card' : 'text-admin-ink-muted',
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      ) : null}

      <div
        key={mode.id}
        className="animate-panel-enter flex flex-1 flex-col items-center justify-center gap-1.5 rounded-sm border border-dashed border-admin-line-strong bg-admin-surface px-3 text-center"
      >
        <span className="grid size-7 place-items-center rounded-md bg-admin-well text-admin-ink-muted">
          <Icon aria-hidden className="size-3.5" />
        </span>
        <p className="text-xs font-medium text-admin-ink">{mode.title}</p>
        <span className="mt-0.5 rounded-sm bg-admin-primary px-2.5 py-1 text-xs font-medium text-admin-canvas">
          {mode.cta}
        </span>
      </div>
    </div>
  )
}

/* 10. el-error-recovery-banner —— 可恢复错误横幅与上下文保留 */
function ErrorRecoverySpecimen({ isStage, resetKey }: Omit<SpecimenProps, 'slug'>) {
  const [draft, setDraft] = useState('品牌排版规范 v2')
  const [phase, setPhase] = useState<'error' | 'retrying' | 'ok'>('error')

  useEffect(() => {
    setPhase('error')
  }, [resetKey])

  const handleRetry = () => {
    setPhase('retrying')
    window.setTimeout(() => setPhase('ok'), 600)
  }

  return (
    <div className="flex h-full flex-col justify-center gap-2 rounded-sm bg-admin-canvas p-2.5">
      <div
        role="alert"
        className={cn(
          'flex items-center justify-between gap-2 rounded-sm border px-2.5 py-1.5 text-xs transition-colors duration-base',
          phase === 'ok'
            ? 'border-admin-success bg-admin-success-soft text-admin-success'
            : 'border-admin-danger bg-admin-danger-soft text-admin-danger',
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          {phase === 'ok' ? (
            <Sparkles aria-hidden className="size-3.5 shrink-0" />
          ) : (
            <AlertCircle aria-hidden className="size-3.5 shrink-0" />
          )}
          {phase === 'ok' ? '同步成功，草稿已安全保留' : phase === 'retrying' ? '正在重试连接…' : '保存失败：网络短暂中断'}
        </span>
        {isStage ? (
          phase === 'ok' ? (
            <button
              type="button"
              onClick={() => setPhase('error')}
              className="shrink-0 underline underline-offset-2"
            >
              模拟报错
            </button>
          ) : (
            <button
              type="button"
              disabled={phase === 'retrying'}
              onClick={handleRetry}
              className="shrink-0 rounded-sm border border-admin-danger bg-admin-surface px-2 py-0.5 font-medium text-admin-danger disabled:opacity-60"
            >
              {phase === 'retrying' ? '重试中' : '重试'}
            </button>
          )
        ) : null}
      </div>

      <div className="rounded-sm border border-admin-line bg-admin-surface px-2.5 py-2">
        <p className="text-xs text-admin-ink-muted">已保留用户输入：</p>
        {isStage ? (
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="错误恢复保留内容演示"
            className="mt-1 w-full bg-transparent text-xs font-medium text-admin-ink outline-none"
          />
        ) : (
          <p className="mt-0.5 truncate text-xs font-medium text-admin-ink">{draft}</p>
        )}
      </div>
    </div>
  )
}
