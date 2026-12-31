import { History, User } from 'lucide-react'
import { useFlip } from '@/hooks/useFlip'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import type { ActivityItem } from './adminData'

/** 活动主体头像：本人用用户图标，其余取姓名首字；概览与「活动」视图共用同一形态 */
export function ActivityAvatar({ actor, className }: { actor: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid size-6 shrink-0 place-items-center rounded-full bg-admin-well text-xs font-medium text-admin-ink',
        className,
      )}
    >
      {actor === '我' ? <User className="size-3.5" /> : actor.slice(0, 1)}
    </span>
  )
}

interface ActivityViewProps {
  activities: readonly ActivityItem[]
  knownProjectNames?: ReadonlySet<string>
  onOpenProject?: (projectName: string) => void
}

type ActivityBucket = '今天' | '昨天' | '更早'

const BUCKET_ORDER: readonly ActivityBucket[] = ['今天', '昨天', '更早']

function getActivityBucket(time: string): ActivityBucket {
  if (time === '刚刚' || time.includes('分钟前') || time.includes('小时前')) {
    return '今天'
  }
  if (time.startsWith('昨天')) {
    return '昨天'
  }
  return '更早'
}

function groupActivities(
  activities: readonly ActivityItem[],
): { label: ActivityBucket; items: ActivityItem[] }[] {
  const buckets = new Map<ActivityBucket, ActivityItem[]>()
  for (const label of BUCKET_ORDER) buckets.set(label, [])
  for (const item of activities) {
    buckets.get(getActivityBucket(item.time))?.push(item)
  }
  return BUCKET_ORDER.map((label) => ({
    label,
    items: buckets.get(label) ?? [],
  })).filter((group) => group.items.length > 0)
}

/**
 * 全部活动（op-activity-grouped-feed）：按 今天 / 昨天 / 更早 分组并吸顶，
 * 匹配现有项目的目标名可直接点击进入详情；新条目通过 FLIP 平滑落位。
 */
export function ActivityView({
  activities,
  knownProjectNames,
  onOpenProject,
}: ActivityViewProps) {
  const { reduced } = useMotion()
  const orderKey = activities.map((item) => item.id).join('|')
  const listRef = useFlip<HTMLDivElement>([orderKey], reduced)
  const groups = groupActivities(activities)

  return (
    <section
      aria-labelledby="activity-log-title"
      className="mt-6 min-w-0 rounded-lg border border-admin-line bg-admin-surface"
    >
      <div className="flex items-center justify-between gap-3 border-b border-admin-line px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <h2
            id="activity-log-title"
            className="font-display text-sm font-semibold tracking-tight text-admin-ink"
          >
            全部活动
          </h2>
          <span className="font-mono text-xs tabular-nums text-admin-ink-subtle">
            {activities.length} 条
          </span>
        </div>
        <History aria-hidden className="size-4 shrink-0 text-admin-ink-muted" />
      </div>

      {activities.length === 0 ? (
        <p className="px-4 py-10 text-center text-sm text-admin-ink-muted sm:px-5">
          还没有活动记录，新建或编辑项目后会出现在这里。
        </p>
      ) : (
        <div ref={listRef} className="divide-y divide-admin-line">
          {groups.map((group) => (
            <div key={group.label} role="group" aria-label={group.label}>
              <div className="sticky top-14 z-10 flex items-center justify-between border-b border-admin-line bg-admin-well px-4 py-1.5 text-xs font-medium text-admin-ink-muted sm:px-5">
                <span>{group.label}</span>
                <span className="font-mono tabular-nums">{group.items.length}</span>
              </div>
              <ol className="divide-y divide-admin-line">
                {group.items.map((item) => {
                  const canOpen =
                    onOpenProject !== undefined &&
                    (knownProjectNames?.has(item.target) ?? false)
                  return (
                    <li
                      key={item.id}
                      data-flip-id={item.id}
                      className="flex items-start gap-3 px-4 py-3 sm:px-5"
                    >
                      <ActivityAvatar actor={item.actor} className="mt-0.5" />
                      <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
                        <p className="wrap-anywhere text-sm leading-5 text-admin-ink">
                          <span className="font-medium">{item.actor}</span>
                          <span className="text-admin-ink-muted"> {item.action} </span>
                          {canOpen ? (
                            <button
                              type="button"
                              onClick={() => onOpenProject(item.target)}
                              className="rounded-sm font-medium text-admin-ink underline decoration-admin-line-strong underline-offset-4 transition-colors duration-fast hover:decoration-admin-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                            >
                              {item.target}
                            </button>
                          ) : (
                            <span className="font-medium">{item.target}</span>
                          )}
                        </p>
                        <p className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-admin-ink-subtle sm:mt-0">
                          {item.time}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

