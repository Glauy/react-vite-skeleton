import { ArrowUpRight } from 'lucide-react'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import type { Project, ProjectFilter, ProjectStatus } from './adminData'

/**
 * 与 STATUS_META 严格 1:1 对应的单强调色语义映射：
 * 进行中 = admin-accent，待确认 = admin-warning，已归档 = 中性灰（admin-line-strong）。
 */
const SEGMENTS: readonly {
  status: ProjectStatus
  label: string
  toneClassName: string
}[] = [
  { status: 'active', label: '进行中', toneClassName: 'bg-admin-accent' },
  { status: 'review', label: '待确认', toneClassName: 'bg-admin-warning' },
  { status: 'archived', label: '已归档', toneClassName: 'bg-admin-line-strong' },
]

interface StatusOverviewProps {
  projects: readonly Project[]
  onSelectFilter?: (filter: ProjectFilter) => void
}

/**
 * 紧凑基准指标带（op-kpi-benchmark-strip）：
 * 四项指标单排发丝竖线切分，下方一条 2px 语义比例发丝条；无冗余说明文案。
 * 点击任一状态指标直接下钻到项目列表并预置筛选条件。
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
  const averageProgress = total > 0 ? Math.round(progressSum / total) : null
  const activeShare = total > 0 ? Math.round((counts.active / total) * 100) : null

  const activeCount = useAnimatedNumber(counts.active, reduced) ?? 0
  const reviewCount = useAnimatedNumber(counts.review, reduced) ?? 0
  const archivedCount = useAnimatedNumber(counts.archived, reduced) ?? 0
  const averageDisplay = useAnimatedNumber(averageProgress, reduced)

  const cellItems: readonly {
    id: ProjectFilter
    label: string
    value: string | number
    hint: string
    dotClass?: string
  }[] = [
    {
      id: 'active',
      label: '进行中',
      value: activeCount,
      hint: activeShare !== null ? `占比 ${activeShare}%` : '—',
      dotClass: 'bg-admin-accent',
    },
    {
      id: 'review',
      label: '待确认',
      value: reviewCount,
      hint: total > 0 ? `共 ${total} 项` : '—',
      dotClass: 'bg-admin-warning',
    },
    {
      id: 'archived',
      label: '已归档',
      value: archivedCount,
      hint: total > 0 ? `共 ${total} 项` : '—',
      dotClass: 'bg-admin-line-strong',
    },
  ]

  return (
    <section
      aria-label="项目状态概览"
      className="min-w-0 border-y border-admin-line bg-admin-surface"
    >
      <div className="grid grid-cols-2 divide-y divide-admin-line sm:grid-cols-4 sm:divide-y-0">
        {cellItems.map((item, index) => {
          const content = (
            <>
              <span className="flex w-full items-center justify-between gap-2 text-xs text-admin-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  {item.dotClass ? (
                    <span aria-hidden className={cn('size-1.5 shrink-0 rounded-full', item.dotClass)} />
                  ) : null}
                  <span>{item.label}</span>
                </span>
                {onSelectFilter ? (
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 text-admin-ink-muted opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                ) : null}
              </span>
              <span className="mt-1.5 flex items-baseline gap-2">
                <span className="font-display text-2xl font-medium tracking-tight tabular-nums text-admin-ink">
                  {item.value}
                </span>
                <span className="text-xs tabular-nums text-admin-ink-muted">{item.hint}</span>
              </span>
            </>
          )

          return (
            <div
              key={item.id}
              className={cn(
                'min-w-0',
                index % 2 === 1 && 'border-l border-admin-line',
                index >= 2 && 'sm:border-l sm:border-admin-line',
              )}
            >
              {onSelectFilter ? (
                <button
                  type="button"
                  onClick={() => onSelectFilter(item.id)}
                  aria-label={`筛选${item.label}的 ${counts[item.id as ProjectStatus]} 个项目`}
                  className="group flex h-full w-full flex-col px-4 py-3.5 text-left transition-colors duration-fast hover:bg-admin-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus focus-visible:ring-inset sm:px-5"
                >
                  {content}
                </button>
              ) : (
                <div className="flex h-full flex-col px-4 py-3.5 sm:px-5">{content}</div>
              )}
            </div>
          )
        })}

        <div className="flex min-w-0 flex-col border-l border-admin-line px-4 py-3.5 sm:px-5">
          <span className="text-xs text-admin-ink-muted">平均进度</span>
          <span className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-2xl font-medium tracking-tight tabular-nums text-admin-ink">
              {averageDisplay === null ? '—' : `${averageDisplay}%`}
            </span>
            <span className="text-xs tabular-nums text-admin-ink-muted">
              {total > 0 ? `${total} 项均值` : '暂无'}
            </span>
          </span>
        </div>
      </div>

      {total > 0 ? (
        <div
          aria-hidden
          className="flex h-0.5 w-full gap-0.5 bg-admin-well"
        >
          {SEGMENTS.map((segment) => {
            const count = counts[segment.status]
            if (count === 0) return null
            return (
              <span
                key={segment.status}
                className={cn('h-full min-w-0 basis-0', segment.toneClassName)}
                style={{ flexGrow: count }}
              />
            )
          })}
        </div>
      ) : null}
    </section>
  )
}
