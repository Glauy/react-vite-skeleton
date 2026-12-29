import { useState } from 'react'
import { SegmentedControl, type SegmentedOption } from '@/components/ui/SegmentedControl'
import { cn } from '@/lib/cn'

type SpecimenTab = 'type' | 'roles' | 'geometry'

const TABS: readonly SegmentedOption<SpecimenTab>[] = [
  { id: 'type', label: '排印' },
  { id: 'roles', label: '色役' },
  { id: 'geometry', label: '圆角' },
]

const SURFACE_LAYERS = [
  { token: 'portal-paper', role: '冷白纸面底', contrast: '基底', swatch: 'bg-portal-paper' },
  { token: 'portal-card', role: '主标本浮纸', contrast: '1.05:1', swatch: 'bg-portal-card' },
  { token: 'portal-inset', role: '凹槽对比带', contrast: '1.12:1', swatch: 'bg-portal-inset' },
  { token: 'portal-brand', role: '墨钴品牌锚', contrast: '9.6:1', swatch: 'bg-portal-brand' },
  { token: 'portal-highlight', role: '赤陶编辑高亮', contrast: '4.7:1', swatch: 'bg-portal-highlight' },
  { token: 'portal-inverse', role: '墨黑收尾带', contrast: '14.5:1', swatch: 'bg-portal-inverse' },
] as const

const RADIUS_RULER = [
  { token: 'radius-sm', px: '6', usage: '行内标识与标签', className: 'rounded-sm' },
  { token: 'radius-md', px: '10', usage: '按钮与建筑级 CTA', className: 'rounded-md' },
  { token: 'radius-lg', px: '16', usage: '标本画框与面板', className: 'rounded-lg' },
  { token: 'radius-xl', px: '24', usage: '封顶容器外廓', className: 'rounded-xl' },
] as const

/**
 * Portal 首屏交互式品牌视觉样张：
 * 直接用真正在页面上渲染的编辑体排印、固定品牌色役与圆角几何标尺作为标本窗，
 * 取代静态装饰色块与圆点胶囊。
 */
export function TokenSpecimen() {
  const [tab, setTab] = useState<SpecimenTab>('type')
  const [selectedRadius, setSelectedRadius] = useState<string>('radius-md')

  const activeRadius =
    RADIUS_RULER.find((item) => item.token === selectedRadius) ?? RADIUS_RULER[1]

  return (
    <aside
      aria-label="Portal 品牌视觉样张"
      className="rounded-lg border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-portal-rule pb-3.5">
        <div className="flex items-baseline gap-2.5">
          <span className="text-xs font-medium text-portal-ink">视觉样张</span>
          <code className="font-mono text-xs text-portal-ink-soft">portal.css</code>
        </div>

        <SegmentedControl
          ariaLabel="样张维度"
          options={TABS}
          value={tab}
          onChange={setTab}
          optionClassName="h-7 px-2.5 text-xs"
        />
      </div>

      {tab === 'type' ? (
        <div key="type" className="animate-panel-enter mt-5 space-y-5">
          <div className="border-b border-portal-rule pb-5">
            <p className="font-mono text-xs text-portal-ink-soft">
              Fraunces · Noto Serif SC · 600
            </p>
            <p className="mt-2 font-editorial text-2xl leading-snug text-portal-ink sm:text-3xl">
              纸面、墨色与<mark className="editorial-mark">克制秩序</mark>。
            </p>
            <p className="mt-2 font-editorial text-base text-portal-brand-ink">
              Editorial Serifs · <span className="text-portal-highlight">Warm Accent</span> · 640ms
            </p>
          </div>

          <dl className="divide-y divide-portal-rule text-xs">
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-portal-ink-soft">界面正文</dt>
              <dd className="text-right font-sans text-sm text-portal-ink">
                Inter · Noto Sans SC 16px
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-portal-ink-soft">数据标尺</dt>
              <dd className="text-right font-mono tabular-nums text-portal-ink">
                JetBrains Mono · 14.5 : 1
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-2.5">
              <dt className="text-portal-ink-soft">编辑节奏</dt>
              <dd className="text-right font-mono tabular-nums text-portal-highlight">
                140 / 220 / 420 / 640ms
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      {tab === 'roles' ? (
        <div key="roles" className="animate-panel-enter mt-5">
          <div
            aria-hidden
            className="flex h-3 w-full overflow-hidden rounded-sm border border-portal-rule"
          >
            {SURFACE_LAYERS.map((layer) => (
              <span key={layer.token} className={cn('h-full flex-1', layer.swatch)} />
            ))}
          </div>
          <ul className="mt-4 divide-y divide-portal-rule border-t border-portal-rule text-xs">
            {SURFACE_LAYERS.map((layer) => (
              <li key={layer.token} className="flex items-center justify-between gap-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden
                    className={cn(
                      'size-3.5 shrink-0 rounded-sm border border-portal-rule',
                      layer.swatch,
                    )}
                  />
                  <code className="truncate font-mono text-portal-ink">{layer.token}</code>
                </div>
                <div className="flex shrink-0 items-baseline gap-3">
                  <span className="text-portal-ink-soft">{layer.role}</span>
                  <span className="w-12 text-right font-mono tabular-nums text-portal-ink">
                    {layer.contrast}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {tab === 'geometry' ? (
        <div key="geometry" className="animate-panel-enter mt-5 space-y-4">
          <div className="grid grid-cols-4 gap-2.5" role="group" aria-label="选择圆角档位">
            {RADIUS_RULER.map((item) => {
              const selected = item.token === activeRadius.token
              return (
                <button
                  key={item.token}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedRadius(item.token)}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-md border p-3 text-center transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-portal-focus',
                    selected
                      ? 'border-portal-brand-ink bg-portal-wash text-portal-ink'
                      : 'border-portal-rule bg-portal-paper text-portal-ink-soft hover:border-portal-rule-strong hover:text-portal-ink',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'size-8 border-2 border-portal-brand-ink bg-portal-card',
                      item.className,
                    )}
                  />
                  <span className="font-mono text-xs tabular-nums text-portal-ink">
                    {item.px}px
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex items-baseline justify-between gap-3 border-t border-portal-rule pt-3.5 text-xs">
            <code className="font-mono text-portal-brand-ink">{activeRadius.token}</code>
            <span className="text-portal-ink-soft">{activeRadius.usage}</span>
          </div>
          <p className="font-mono text-xs tabular-nums text-portal-ink-soft">
            对比 Admin 工作台：4 / 6 / 8 / 10px
          </p>
        </div>
      ) : null}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-portal-rule pt-3.5 text-xs text-portal-ink-soft">
        <span>品牌锁定：不随后台主题变化</span>
        <span className="font-mono tabular-nums text-portal-brand-ink">1 品牌 · 2 明暗</span>
      </div>
    </aside>
  )
}
