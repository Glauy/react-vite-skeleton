import { useState } from 'react'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { cn } from '@/lib/cn'
import { EXCLUDED_SLOTS, ROLE_GROUPS, type SurfaceScope } from './modelContent'

type Filter = 'all' | 'canonical' | SurfaceScope

const FILTERS: readonly { id: Filter; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'canonical', label: '共享' },
  { id: 'admin', label: 'admin' },
  { id: 'portal', label: 'portal' },
]

const SURFACE_LABEL: Record<SurfaceScope, string> = {
  admin: 'admin',
  portal: 'portal',
}

/** 槽位词表：唯一词表按决策链分层；表面扩展角色只能加、不能改名 */
export function RoleVocab() {
  const [filter, setFilter] = useState<Filter>('all')

  const groups = ROLE_GROUPS.map((group) => {
    if (filter === 'all') return group
    if (filter === 'canonical') {
      return group.id === 'surface' ? { ...group, slots: [] } : group
    }
    return { ...group, slots: group.slots.filter((slot) => slot.surface === filter) }
  }).filter((group) => group.slots.length > 0)

  const visibleCount = groups.reduce((total, group) => total + group.slots.length, 0)

  return (
    <div className="min-w-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SegmentedControl<Filter>
          options={FILTERS}
          value={filter}
          onChange={setFilter}
          ariaLabel="槽位筛选"
          className="flex w-full sm:w-auto"
          optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-3"
        />
        <p className="font-mono text-xs text-portal-ink-muted" role="status">
          显示 {visibleCount} 个槽位
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {groups.map((group) => {
          const wide = group.id === 'structure'
          return (
            <section
              key={group.id}
              aria-label={group.name}
              className={cn(
                'min-w-0 rounded-xl border border-portal-line bg-portal-surface p-5 shadow-portal-card dark:shadow-portal-top',
                wide && 'md:col-span-2',
              )}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-editorial text-xl text-portal-ink">{group.name}</h3>
                <span className="font-mono text-xs text-portal-ink-muted">{group.slots.length}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-portal-ink-muted">{group.layer}</p>

              <ul
                className={cn(
                  'mt-4',
                  wide
                    ? 'border-t border-portal-line sm:columns-2 sm:gap-x-6'
                    : 'divide-y divide-portal-line border-t border-portal-line',
                )}
              >
                {group.slots.map((slot) => (
                  <li
                    key={slot.name}
                    className={cn(
                      'flex items-baseline justify-between gap-3 py-2',
                      wide && 'break-inside-avoid border-b border-portal-line',
                    )}
                  >
                    <code className="font-mono text-xs text-portal-ink">{slot.name}</code>
                    <span className="flex shrink-0 items-center gap-2 text-right text-xs leading-5 text-portal-ink-muted">
                      {slot.surface ? (
                        <span className="font-mono text-portal-tertiary">
                          {SURFACE_LABEL[slot.surface]}
                        </span>
                      ) : null}
                      <span>{slot.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <p className="mt-5 border-t border-portal-line pt-4 text-xs leading-5 text-portal-ink-muted">
        <span className="font-mono text-portal-ink">不进词表：</span>
        {EXCLUDED_SLOTS.map((slot, index) => (
          <span key={slot.name}>
            {index > 0 ? '；' : ''}
            <code className="font-mono text-portal-ink">{slot.name}</code>（{slot.note}）
          </span>
        ))}
        ——它们是实现参数，不是设计决策，留在表面内部。
      </p>
    </div>
  )
}
