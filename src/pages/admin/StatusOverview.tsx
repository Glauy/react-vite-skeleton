import { ArrowUpRight } from 'lucide-react'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { STATUS_META, type Project, type ProjectFilter, type ProjectStatus } from './adminData'

interface StatusOverviewProps {
  projects: readonly Project[]
  onSelectFilter?: (filter: ProjectFilter) => void
}

/** 分段条与图例色块：与 Badge plain 的状态圆点一一对应（success / warning / 中性灰） */
const STATUS_BAR: Record<ProjectStatus, string> = {
  active: 'bg-admin-success',
  review: 'bg-admin-warning',
  archived: 'bg-admin-line-strong',
}

const STATUS_ORDER: readonly ProjectStatus[] = ['active', 'review', 'archived']

/**
 * 状态概览：两个量纲分成左右两区，不再让四栏同宽平铺。
 * - 左区「项目总数 + 状态分布」：一条分段条编码三个状态的构成（段宽 = 数量占比），图例即筛选入口；
 *   数量本身就是刻度，不再重复写「占比 xx%」（5 个项目的百分比是假精度）
 * - 右区「平均进度」：唯一的百分比量纲，独立进度条 + 口径说明
 * - 只有两个 36px 数字锚点，页面第一落点回到数据，且不与标题抢
 */
export function StatusOverview({ projects, onSelectFilter }: StatusOverviewProps) {
  const { reduced } = useMotion()
  const total = projects.length
  const counts: Record<ProjectStatus, number> = { active: 0, review: 0, archived: 0 }
  let progressSum = 0
  for (const project of projects) {
    counts[project.status] += 1
    progressSum += project.progress
  }
  const averageProgress = total > 0 ? Math.round(progressSum / total) : 0

  const totalDisplay = useAnimatedNumber(total, reduced) ?? 0
  const averageDisplay = useAnimatedNumber(total > 0 ? averageProgress : null, reduced)

  return (
    <section aria-labelledby="status-overview-title" className="min-w-0">
      <h2
        id="status-overview-title"
        className="text-xs font-medium tracking-wide text-admin-ink-muted"
      >
        状态概览
      </h2>

      <div className="mt-4 grid gap-x-10 gap-y-8 sm:grid-cols-2 sm:gap-x-14">
        <div className="min-w-0">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-admin-ink">
              {totalDisplay}
            </span>
            <span className="text-sm text-admin-ink-muted">个项目</span>
          </p>

          <div
            aria-hidden
            className="mt-4 flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-admin-well"
          >
            {STATUS_ORDER.map((status) =>
              counts[status] > 0 ? (
                <span
                  key={status}
                  className={cn('h-full min-w-1 rounded-full', STATUS_BAR[status])}
                  style={{ flexGrow: counts[status], flexBasis: 0 }}
                />
              ) : null,
            )}
          </div>

          <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {STATUS_ORDER.map((status) => {
              const meta = STATUS_META[status]
              return (
                <li key={status}>
                  <button
                    type="button"
                    onClick={() => onSelectFilter?.(status)}
                    aria-label={`筛选${meta.label}的 ${counts[status]} 个项目`}
                    className="group inline-flex items-center gap-1.5 rounded-sm text-sm text-admin-ink-muted transition-colors duration-fast hover:text-admin-ink focus-visible:ring-2 focus-visible:ring-admin-focus focus-visible:ring-offset-2 focus-visible:ring-offset-admin-canvas focus-visible:outline-none"
                  >
                    <span
                      aria-hidden
                      className={cn('size-1.5 shrink-0 rounded-full', STATUS_BAR[status])}
                    />
                    <span>{meta.label}</span>
                    <span className="font-medium tabular-nums text-admin-ink">{counts[status]}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3 opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-admin-ink">
              {averageDisplay === null ? '—' : `${averageDisplay}%`}
            </span>
            <span className="text-sm text-admin-ink-muted">平均进度</span>
          </p>

          <div
            role="progressbar"
            aria-label="平均进度"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={total > 0 ? averageProgress : 0}
            className="mt-4 h-2 w-full overflow-hidden rounded-full bg-admin-well"
          >
            <div
              className="h-full w-full origin-left rounded-full bg-admin-ink transition-transform duration-slow ease-enter"
              style={{ transform: `scaleX(${total > 0 ? averageProgress / 100 : 0})` }}
            />
          </div>

          <p className="mt-3 text-xs text-admin-ink-subtle">
            {total > 0 ? '按各项目当前进度取平均' : '暂无项目'}
          </p>
        </div>
      </div>
    </section>
  )
}
