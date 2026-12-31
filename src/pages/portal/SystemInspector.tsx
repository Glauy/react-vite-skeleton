import { useRef, useState, type KeyboardEvent } from 'react'
import { THEMES } from '@/constants/theme'
import { cn } from '@/lib/cn'

/** 校验分组数 = Portal 固定品牌 2 组（浅/暗） + Admin 主题数 × 2；随 THEMES 推导 */
const THEME_GROUPS = 2 + THEMES.length * 2

/** 叠层逐级缩进；层数超过缩进档位时沿用最后一档 */
const LAYER_INDENT = ['', 'sm:ml-4', 'sm:ml-8', 'sm:ml-12'] as const

interface LayerRule {
  index: string
  text: string
  guard: string
}

interface Layer {
  id: string
  index: string
  name: string
  file: string
  status: string
  summary: string
  tokens: readonly string[]
  rules: readonly LayerRule[]
}

const LAYERS: readonly Layer[] = [
  {
    id: 'foundation',
    index: '01',
    name: '共享地基',
    file: 'foundation.css',
    status: '共享',
    summary:
      '两个表面共用的原语：字体栈、缓动曲线、契约映射与无障碍默认值。它不含任何语义颜色，也不替任何一端做视觉决定。',
    tokens: [
      '--stack-sans',
      '--stack-grotesk',
      '--stack-mono',
      '--stack-fraunces',
      '--ease-out-expo',
      '--ease-spring',
      '--ease-editorial',
    ],
    rules: [
      {
        index: '01',
        text: '清空 Tailwind 默认调色板，只允许写语义类。',
        guard: 'check:ui · 裸色值',
      },
      {
        index: '02',
        text: '不定义语义颜色，只放共享原语与映射。',
        guard: 'check:ui · 地基约束',
      },
      {
        index: '03',
        text: '圆角档位由表面绑定，地基只保留清空项。',
        guard: 'check:ui · 契约绑定',
      },
    ],
  },
  {
    id: 'surfaces',
    index: '02',
    name: '表面语义',
    file: 'admin.css · portal.css',
    status: '分叉',
    summary:
      '两端共用一套语义角色词表、各持一套取值：Portal 只绑定唯一一套品牌体系色（不随工作台切换），Admin 提供三套独立的工作台主题。',
    tokens: [
      '--admin-canvas',
      '--admin-surface',
      '--admin-sidebar',
      '--portal-canvas',
      '--portal-surface',
      '--portal-primary',
      '--portal-tertiary',
    ],
    rules: [
      {
        index: '01',
        text: 'Portal 不得响应 data-theme 切换，确保品牌识别稳定。',
        guard: 'check:ui · 品牌锁定',
      },
      {
        index: '02',
        text: 'Portal 品牌与 Admin 各主题均提供浅色与暗色完整值。',
        guard: `check:themes · ${THEME_GROUPS} 组`,
      },
      {
        index: '03',
        text: '改色值要同步文档表与按表面的预览色板。',
        guard: 'check:themes · 文档同步',
      },
    ],
  },
  {
    id: 'contract',
    index: '03',
    name: '契约角色与动效契约',
    file: ':root · portal 根作用域',
    status: '绑定',
    summary:
      '共享原语只消费契约角色，取值由 data-surface 决定；动效的时长、缓动、距离与 stagger 也按同一方式绑定。',
    tokens: [
      '--canvas',
      '--surface',
      '--ink',
      '--primary',
      '--line',
      '--focus',
      '--duration-base',
      '--ease-enter',
      '--stagger',
      '--motion-distance',
    ],
    rules: [
      {
        index: '01',
        text: 'Portal 文件不得出现 admin- 令牌，反之亦然。',
        guard: 'check:ui · 命名空间守卫',
      },
      {
        index: '02',
        text: '共享原语不得写任一表面的专属令牌。',
        guard: 'check:ui · 共享原语越界',
      },
      {
        index: '03',
        text: '动效契约在两个表面必须解析为不同值。',
        guard: 'check:ui · 动效分叉',
      },
    ],
  },
]

const PIPELINE = [
  { index: '01', command: 'check:themes', detail: `主题 ${THEME_GROUPS} 组一致` },
  { index: '02', command: 'check:ui', detail: '对比度矩阵 · 表面分叉 · 源码守卫' },
  { index: '03', command: 'tsc --noEmit', detail: '类型检查' },
  { index: '04', command: 'vite build', detail: '生产构建' },
] as const

/**
 * 规范检视台：三层令牌叠栈与右侧面板联动。
 * 选中某一层时展示它包含的令牌与守护规则；下方列出 build 依次执行的检查。
 * 叠层用 tablist 语义，方向键 / Home / End 切换并聚焦。
 */
export function SystemInspector() {
  const [selectedId, setSelectedId] = useState(LAYERS[0].id)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const selected = LAYERS.find((layer) => layer.id === selectedId) ?? LAYERS[0]

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = LAYERS.findIndex((layer) => layer.id === selectedId)
    let next = current
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (current + 1) % LAYERS.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (current - 1 + LAYERS.length) % LAYERS.length
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = LAYERS.length - 1
    } else {
      return
    }
    event.preventDefault()
    const target = LAYERS[next]
    setSelectedId(target.id)
    tabRefs.current[target.id]?.focus()
  }

  return (
    <div className="min-w-0">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-medium text-portal-ink-muted">三层令牌</p>
          <div
            role="tablist"
            aria-label="令牌层级"
            aria-orientation="vertical"
            className="mt-4 flex flex-col"
            onKeyDown={handleKeyDown}
          >
            {LAYERS.map((layer, position) => {
              const active = layer.id === selectedId
              return (
                <button
                  key={layer.id}
                  ref={(node) => {
                    tabRefs.current[layer.id] = node
                  }}
                  type="button"
                  role="tab"
                  id={`system-layer-${layer.id}`}
                  aria-selected={active}
                  aria-controls="system-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedId(layer.id)}
                  className={cn(
                    'relative rounded-lg border px-4 py-4 text-left transition-colors duration-fast ease-enter sm:px-5',
                    position > 0 && '-mt-3',
                    LAYER_INDENT[Math.min(position, LAYER_INDENT.length - 1)],
                    active
                      ? 'z-10 border-portal-primary-text bg-portal-surface'
                      : 'z-0 border-portal-line bg-portal-canvas hover:border-portal-line-strong hover:bg-portal-selected',
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-portal-ink-subtle">{layer.index}</span>
                    <span
                      title={layer.file}
                      className="truncate font-mono text-xs text-portal-ink-muted"
                    >
                      {layer.file}
                    </span>
                  </span>
                  <span className="mt-2 flex items-baseline justify-between gap-3">
                    <span className="font-editorial text-xl text-portal-ink sm:text-2xl">
                      {layer.name}
                    </span>
                    <span
                      className={cn(
                        'shrink-0 font-mono text-xs',
                        active ? 'text-portal-primary-text' : 'text-portal-ink-muted',
                      )}
                    >
                      {layer.status}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <p className="mt-5 text-xs leading-5 text-portal-ink-muted">
            点选或按 ↑ ↓ 切换层级，右侧同步显示该层的令牌与守护规则。
          </p>
          <p className="mt-6 border-t border-portal-line pt-4 text-xs leading-5 text-portal-ink-muted">
            <span className="font-editorial text-sm text-portal-ink">共享的是行为。</span>{' '}
            Button、Badge、Dialog、Accordion 保留同一套键盘与焦点行为，外观与节奏由所在表面的契约令牌决定。
          </p>
        </div>

        <div
          role="tabpanel"
          id="system-panel"
          aria-labelledby={`system-layer-${selected.id}`}
          className="min-w-0 lg:col-span-7"
        >
          <div className="rounded-lg border border-portal-line bg-portal-surface p-5 shadow-portal-card dark:shadow-portal-top sm:p-7">
            <div key={selected.id} className="animate-panel-enter">
              <p className="font-mono text-xs tabular-nums text-portal-primary-text">
                第 {selected.index} 层 · {selected.status}
              </p>
            <h3 className="mt-3 font-editorial text-2xl text-portal-ink sm:text-3xl">
              {selected.name}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-portal-ink-muted">{selected.summary}</p>

            <p className="mt-6 text-xs font-medium text-portal-ink-muted">令牌</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {selected.tokens.map((token) => (
                <li
                  key={token}
                  className="rounded-sm border border-portal-line bg-portal-well px-2 py-1 font-mono text-xs leading-none text-portal-ink"
                >
                  {token}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs font-medium text-portal-ink-muted">
              守护规则
            </p>
            <ol className="mt-3 divide-y divide-portal-line border-y border-portal-line">
              {selected.rules.map((rule) => (
                <li key={rule.index} className="flex gap-4 py-3">
                  <span
                    aria-hidden
                    className="w-6 shrink-0 font-mono text-xs leading-6 text-portal-ink-subtle"
                  >
                    {rule.index}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm leading-6 text-portal-ink">{rule.text}</span>
                    <span className="mt-1 block font-mono text-xs leading-5 text-portal-ink-muted">
                      {rule.guard}
                    </span>
                  </span>
                </li>
              ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-portal-line pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-mono text-xs text-portal-ink">
            <span className="text-portal-ink-muted">$ </span>npm run build
          </p>
          <p className="font-mono text-xs text-portal-ink-muted">
            每次构建依次执行 {PIPELINE.length} 道自动校验
          </p>
        </div>
        <ol className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE.map((step) => (
            <li key={step.index} className="flex min-w-0 gap-3 pt-1">
              <span
                aria-hidden
                className="font-mono text-xs leading-5 tabular-nums text-portal-ink-subtle"
              >
                {step.index}
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs leading-5 text-portal-ink">
                  {step.command}
                </span>
                <span className="mt-0.5 block text-xs leading-5 text-portal-ink-muted">
                  {step.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
