import { PORTAL_BRAND_PREVIEW, THEMES } from '@/constants/theme'
import { VALUE_GROUP_COUNT } from './modelContent'

const MODES = [
  { id: 'light', label: '浅色' },
  { id: 'dark', label: '深色' },
] as const

const SWATCHES = [
  { key: 'canvas', label: '底' },
  { key: 'surface', label: '卡' },
  { key: 'well', label: '凹槽' },
  { key: 'primary', label: '主色' },
  { key: 'line', label: '线' },
] as const

/** 8 组色值矩阵：Portal 固定品牌（浅/暗 2 组）+ Admin 3 主题 × 浅/暗（6 组） */
export function ValueMatrix() {
  return (
    <div className="min-w-0">
      <p className="font-mono text-xs text-portal-ink-muted">
        Portal 固定品牌 2 组 + Admin {THEMES.length} 主题 × 2 明暗 = {VALUE_GROUP_COUNT} 组
      </p>

      <div className="mt-4 space-y-4">
        <article className="rounded-xl border border-portal-line bg-portal-surface p-5 shadow-portal-card dark:shadow-portal-top sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-editorial text-xl text-portal-ink">Portal · 唯一品牌体系</h3>
            <p className="font-mono text-xs text-portal-ink-muted">portal · 固定品牌，不随管理端主题变化</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {MODES.map((mode) => {
              const palette = PORTAL_BRAND_PREVIEW[mode.id]
              return (
                <div
                  key={`portal-${mode.id}`}
                  className="min-w-0 rounded-lg border border-portal-line bg-portal-well p-3"
                >
                  <p className="font-mono text-xs text-portal-ink">portal · {mode.label}</p>
                  <span className="sr-only">
                    Portal 品牌 · {mode.label} 五色示意：底、卡、凹槽、主色、线
                  </span>
                  <div aria-hidden className="mt-2 flex items-center gap-1.5">
                    {SWATCHES.map((swatch) => (
                      <span
                        key={swatch.key}
                        title={swatch.label}
                        className="size-5 rounded-sm border"
                        style={{
                          backgroundColor: palette[swatch.key],
                          borderColor: palette.line,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </article>

        {THEMES.map((theme) => (
          <article
            key={theme.id}
            className="rounded-xl border border-portal-line bg-portal-surface p-5 shadow-portal-card dark:shadow-portal-top sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-editorial text-xl text-portal-ink">Admin · {theme.label}</h3>
              <p className="font-mono text-xs text-portal-ink-muted">{theme.hint}</p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {MODES.map((mode) => {
                const palette = theme.preview[mode.id]
                return (
                  <div
                    key={`${theme.id}-${mode.id}`}
                    className="min-w-0 rounded-lg border border-portal-line bg-portal-well p-3"
                  >
                    <p className="font-mono text-xs text-portal-ink">admin · {mode.label}</p>
                    <span className="sr-only">
                      Admin {theme.label} · {mode.label} 五色示意：底、卡、凹槽、主色、线
                    </span>
                    <div aria-hidden className="mt-2 flex items-center gap-1.5">
                      {SWATCHES.map((swatch) => (
                        <span
                          key={swatch.key}
                          title={swatch.label}
                          className="size-5 rounded-sm border"
                          style={{
                            backgroundColor: palette[swatch.key],
                            borderColor: palette.line,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 border-t border-portal-line pt-4 text-xs leading-5 text-portal-ink-muted">
        Portal 从 <code className="font-mono text-portal-ink">PORTAL_BRAND_PREVIEW</code> 读取唯一品牌色板，Admin 从{' '}
        <code className="font-mono text-portal-ink">THEMES[].preview</code> 读取三套工作台主题色板；结构参数按表面各一份，不随主题或明暗变化。
      </p>
    </div>
  )
}
