import { MIGRATION } from './modelContent'

/** 旧 → 现状：同义词映射表已收成一条词表；每行对应一次改名或一次收编 */
export function MigrationTable() {
  return (
    <div className="min-w-0">
      <div className="hidden gap-4 border-y border-portal-line py-3 font-mono text-xs text-portal-ink-muted md:grid md:grid-cols-12">
        <span className="md:col-span-3">旧名</span>
        <span className="md:col-span-5">问题</span>
        <span className="md:col-span-4">目标</span>
      </div>

      <ol className="divide-y divide-portal-line border-y border-portal-line md:border-t-0">
        {MIGRATION.map((row) => (
          <li key={row.from} className="grid gap-2 py-4 md:grid-cols-12 md:gap-4">
            <p className="min-w-0 font-mono text-xs leading-5 text-portal-ink md:col-span-3">
              <span className="mr-2 text-portal-ink-muted md:hidden">旧名</span>
              {row.from}
            </p>
            <p className="min-w-0 text-sm leading-6 text-portal-ink-muted md:col-span-5">
              <span className="mr-2 font-mono text-xs text-portal-ink-muted md:hidden">问题</span>
              {row.issue}
            </p>
            <p className="min-w-0 text-sm leading-6 text-portal-ink md:col-span-4">
              <span className="mr-2 font-mono text-xs text-portal-ink-muted md:hidden">目标</span>
              {row.to}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-5 text-xs leading-5 text-portal-ink-muted">
        改名已经落地：同义词映射表与 Portal 契约翻译块一起消失，只剩一套共享角色、两个表面的同名绑定，以及表面扩展角色。
      </p>
    </div>
  )
}
