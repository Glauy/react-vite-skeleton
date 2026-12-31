import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { SegmentedControl, type SegmentedOption } from '@/components/ui/SegmentedControl'
import { DEFAULT_THEME, THEMES } from '@/constants/theme'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import type { ThemeId } from '@/types/theme'

const THEME_OPTIONS: readonly SegmentedOption<ThemeId>[] = THEMES.map((theme) => ({
  id: theme.id,
  label: theme.label,
}))

const DEFAULT_SPLIT = 52
const MIN_SPLIT = 14
const MAX_SPLIT = 86

function clampSplit(value: number): number {
  return Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, Math.round(value)))
}

/**
 * 双表面拖拽分屏对照仪（Live Split-Wipe Comparator）：
 * 左侧裁剪层使用真实的 Portal portal-* 语义类渲染编辑式纸面预览（绝不随主题切变色）；
 * 右侧底层按 Admin 所选主题实时渲染紧凑工作台微缩视图；
 * 支持指针拖拽（setPointerCapture）与键盘方向键精确校对。
 */
export function SurfaceComparator() {
  const { resolvedMode } = useTheme()
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME)
  const [split, setSplit] = useState(DEFAULT_SPLIT)
  const [dragging, setDragging] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  const theme = THEMES.find((item) => item.id === themeId) ?? THEMES[0]
  const admin = theme.preview[resolvedMode]

  const updateSplitFromClientX = (clientX: number) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    if (rect.width <= 0) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplit(clampSplit(pct))
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    updateSplitFromClientX(event.clientX)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    updateSplitFromClientX(event.clientX)
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setDragging(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setSplit((prev) => clampSplit(prev - step))
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setSplit((prev) => clampSplit(prev + step))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setSplit(MIN_SPLIT)
    } else if (event.key === 'End') {
      event.preventDefault()
      setSplit(MAX_SPLIT)
    }
  }

  return (
    <div className="min-w-0">
      <div className="flex flex-col gap-4 border-b border-portal-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-portal-ink">双表面交互分屏对比</p>
          <p className="mt-1 text-sm leading-6 text-portal-ink-muted">
            左右拖动光学标尺，实时核对右侧切换工作台主题时左侧品牌门户纹丝不动。
          </p>
        </div>
        <SegmentedControl
          ariaLabel="切换对比的 Admin 主题"
          options={THEME_OPTIONS}
          value={themeId}
          onChange={setThemeId}
          className="shrink-0"
          optionClassName="px-2.5"
        />
      </div>

      {/* 交互分屏舞台：底层真实 Admin 工作台样式 + 顶层真实 Portal 裁剪样张 */}
      <div
        ref={stageRef}
        className="relative mt-6 h-72 select-none overflow-hidden rounded-lg border border-portal-line sm:h-80"
      >
        {/* 底层：Admin 工作台实时微缩界面（色值来自 THEMES[].preview） */}
        <div
          aria-hidden={split >= 84}
          className="absolute inset-0 flex transition-colors duration-base ease-enter"
          style={{ backgroundColor: admin.canvas }}
        >
          <div
            className="hidden w-40 shrink-0 flex-col justify-between border-r p-3.5 transition-colors duration-base ease-enter sm:flex"
            style={{ backgroundColor: admin.well, borderColor: admin.line }}
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-portal-ink">
                <span
                  className="size-2.5 rounded-sm transition-colors duration-base ease-enter"
                  style={{ backgroundColor: admin.primary }}
                />
                <span>Workspace</span>
              </div>
              <div className="space-y-1 text-xs">
                <div
                  className="rounded-sm px-2 py-1 font-medium text-portal-ink transition-colors duration-base ease-enter"
                  style={{ backgroundColor: admin.surface }}
                >
                  概览
                </div>
                <div className="px-2 py-1 text-portal-ink-muted">项目列表</div>
                <div className="px-2 py-1 text-portal-ink-muted">研发流程</div>
              </div>
            </div>
            <p className="font-mono text-xs text-portal-ink-muted">{theme.label}</p>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
            <div
              className="flex items-center justify-between gap-3 border-b pb-3 transition-colors duration-base ease-enter"
              style={{ borderColor: admin.line }}
            >
              <span className="font-mono text-xs text-portal-ink-muted">
                Admin · {theme.label}
              </span>
              <span
                className="rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.primary, color: admin.surface }}
              >
                新建项目
              </span>
            </div>

            <div
              className="mt-4 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2"
            >
              <div
                className="flex flex-col justify-between rounded-md border p-3.5 transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.surface, borderColor: admin.line }}
              >
                <div>
                  <p className="text-xs text-portal-ink-muted">工作台概览 · 紧凑密度</p>
                  <p className="mt-1 font-sans text-sm font-semibold text-portal-ink">
                    设计系统治理与规范校验
                  </p>
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t pt-2.5 text-xs" style={{ borderColor: admin.line }}>
                  <span className="text-portal-ink-muted">进行中项目</span>
                  <span className="font-mono font-semibold tabular-nums text-portal-ink">03</span>
                </div>
              </div>

              <div
                className="flex flex-col justify-between rounded-md border p-3.5 transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.surface, borderColor: admin.line }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-portal-ink-muted">对比度矩阵</span>
                  <span className="font-mono text-base font-semibold tabular-nums text-portal-ink">
                    788
                  </span>
                </div>
                <ul
                  className="my-2.5 divide-y border-y text-xs transition-colors duration-base ease-enter"
                  style={{ borderColor: admin.line }}
                >
                  <li className="flex items-center justify-between py-1.5">
                    <span className="text-portal-ink">核心骨架重构</span>
                    <span className="font-mono text-portal-ink-muted">进行中</span>
                  </li>
                  <li className="flex items-center justify-between py-1.5" style={{ borderColor: admin.line }}>
                    <span className="text-portal-ink">工作台多主题隔离</span>
                    <span className="font-mono text-portal-ink-muted">已校验</span>
                  </li>
                </ul>
                <div
                  className="grid grid-cols-2 gap-3 text-xs"
                >
                  <div>
                    <p className="text-portal-ink-muted">工作台圆角</p>
                    <p className="mt-0.5 font-mono font-medium tabular-nums text-portal-ink">6px</p>
                  </div>
                  <div>
                    <p className="text-portal-ink-muted">反馈时延</p>
                    <p className="mt-0.5 font-mono font-medium tabular-nums text-portal-ink">180ms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 顶层裁剪：Portal 门户真实样式预览（纯 portal-* 语义类，零行内色值） */}
        <div
          aria-hidden={split <= 16}
          className={cn(
            'pointer-events-none absolute inset-0 bg-portal-canvas text-portal-ink',
            !dragging && 'transition-transform duration-fast',
          )}
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="flex h-full flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-portal-line pb-3">
              <span className="font-mono text-xs text-portal-primary-text">
                Portal · 品牌锁定
              </span>
              <span className="font-mono text-xs text-portal-ink-muted">portal.css</span>
            </div>

            <div className="my-auto max-w-md py-3">
              <p className="font-editorial text-2xl leading-snug text-portal-ink sm:text-3xl">
                冷白纸面与墨钴品牌，
                <span className="inline-block text-portal-primary-text">永不随后台漂移。</span>
              </p>
              <p className="mt-2.5 text-xs leading-5 text-portal-ink-muted sm:text-sm sm:leading-6">
                编辑体展示字阶搭配 640ms 柔和揭示，保持面向外部受众的品牌权威感。
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="inline-flex h-8 items-center rounded-md bg-portal-primary px-3.5 text-xs font-medium text-portal-on-primary">
                  品牌主行动
                </span>
                <span className="font-mono text-xs tabular-nums text-portal-tertiary">
                  420ms · ease-editorial
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-portal-line pt-3 font-mono text-xs text-portal-ink-muted">
              <span>圆角 10 / 16px</span>
              <span className="tabular-nums">品牌独立锁定</span>
            </div>
          </div>
        </div>

        {/* 光学垂直分割线与 44px 居中抓取热区 */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="左右拖拽对比 Portal 与 Admin 表面"
          aria-valuemin={MIN_SPLIT}
          aria-valuemax={MAX_SPLIT}
          aria-valuenow={split}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ left: `${split}%` }}
          className="group absolute inset-y-0 z-10 w-11 -translate-x-1/2 cursor-ew-resize touch-none focus-visible:outline-none"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-portal-primary-text"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 flex h-9 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-portal-primary-text bg-portal-surface shadow-portal-card transition-transform duration-fast group-hover:scale-105 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-portal-focus"
          >
            <span className="h-3.5 w-0.5 rounded-full bg-portal-primary-text" />
          </span>
        </div>
      </div>

      {/* 下方纯无边框 3 栏架构总结带 */}
      <div className="mt-6 grid gap-6 border-t border-portal-line pt-5 sm:grid-cols-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-portal-ink">Portal · 固定品牌色</p>
          <p className="mt-1 text-xs leading-5 text-portal-ink-muted">
            消费 <code className="font-mono text-portal-ink">portal-canvas / primary</code>，无论工作台切至何主题均保持一致。
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-portal-ink">Admin · {theme.label}</p>
          <p className="mt-1 text-xs leading-5 text-portal-ink-muted">
            消费 <code className="font-mono text-portal-ink">admin-canvas / primary</code>，专为高密度日常操作与多主题偏好设计。
          </p>
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-medium text-portal-ink">分界比例</span>
            <span className="font-mono text-xs tabular-nums text-portal-primary-text">
              {split}% / {100 - split}%
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs text-portal-ink-muted">
            <span>支持拖拽与 ← / → 键微调</span>
            {split !== DEFAULT_SPLIT ? (
              <button
                type="button"
                onClick={() => setSplit(DEFAULT_SPLIT)}
                className="font-medium text-portal-primary-text underline underline-offset-4 hover:text-portal-ink focus-visible:outline-2 focus-visible:outline-portal-focus"
              >
                恢复对半
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
