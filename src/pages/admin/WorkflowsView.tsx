import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  CornerDownRight,
  RotateCcw,
  Terminal,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SegmentedControl, type SegmentedOption } from '@/components/ui/SegmentedControl'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import {
  AUTOMATED_GATE_ITEMS,
  CRITIQUE_VERBS,
  LANE_DEFINITIONS,
  VERIFICATION_MATRIX,
  type FlowNode,
  type LaneId,
} from './workflowData'

const LANE_OPTIONS: readonly SegmentedOption<LaneId>[] = LANE_DEFINITIONS.map((lane) => ({
  id: lane.id,
  label: lane.shortLabel,
  title: lane.title,
}))

type NodeStatus = 'passed' | 'active' | 'bypassed' | 'pending'

function getNodeStatus(
  node: FlowNode,
  selectedId: string,
  checkedIds: ReadonlySet<string>,
): NodeStatus {
  if (node.kind === 'bypassed') return 'bypassed'
  if (node.checks.length > 0 && node.checks.every((check) => checkedIds.has(check.id))) {
    return 'passed'
  }
  if (node.id === selectedId) return 'active'
  return 'pending'
}

/**
 * 研发流程与门禁检视台（Operate）：
 * - 以明度台阶（admin-well 轨道 × admin-surface 检视舞台）替代满屏 border-y 表格切割；
 * - 与 WorkspaceSidebar / SegmentedControl 统一物理语言：左侧节点共享滑动指示块、
 *   右侧切换 animate-panel-enter 连续过渡、勾选与复制 animate-check-pop 弹性确认、
 *   进度计数 useAnimatedNumber 补间；
 * - 下方收束为克制开放的双栏工具参考，去掉与顶部泳道切换器重复的分诊格子。
 */
export function WorkflowsView() {
  const { reduced } = useMotion()
  const [laneId, setLaneId] = useState<LaneId>('lane-b')
  const [selectedByLane, setSelectedByLane] = useState<Record<LaneId, string>>({
    'lane-a': LANE_DEFINITIONS[0].nodes[0].id,
    'lane-b': LANE_DEFINITIONS[1].nodes[1].id,
    'lane-c': LANE_DEFINITIONS[2].nodes[0].id,
  })
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set())
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')

  const railRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map())
  const [indicator, setIndicator] = useState<{ y: number; height: number } | null>(null)
  const [indicatorReady, setIndicatorReady] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const activeLane = LANE_DEFINITIONS.find((lane) => lane.id === laneId) ?? LANE_DEFINITIONS[0]
  const activeNodes = activeLane.nodes.filter((node) => node.kind === 'active')
  const selectedId = selectedByLane[laneId]
  const selectedNode =
    activeLane.nodes.find((node) => node.id === selectedId) ?? activeNodes[0] ?? activeLane.nodes[0]

  const passedNodesCount = activeNodes.filter((node) =>
    node.checks.every((check) => checkedIds.has(check.id)),
  ).length
  const animatedPassed = useAnimatedNumber(passedNodesCount, reduced) ?? passedNodesCount
  const totalActiveCount = activeNodes.length
  const progressRatio = totalActiveCount > 0 ? passedNodesCount / totalActiveCount : 0
  const allPassed = totalActiveCount > 0 && passedNodesCount === totalActiveCount

  const selectedAllChecked =
    selectedNode.kind === 'active' &&
    selectedNode.checks.length > 0 &&
    selectedNode.checks.every((check) => checkedIds.has(check.id))

  const nextActiveNode = (() => {
    const idx = activeNodes.findIndex((node) => node.id === selectedNode.id)
    if (idx >= 0 && idx + 1 < activeNodes.length) return activeNodes[idx + 1]
    return null
  })()

  // 共享滑动指示块：与侧栏导航保持一致的物理平移节奏
  const measureIndicator = useCallback(() => {
    const rail = railRef.current
    const active = nodeRefs.current.get(selectedNode.id)
    if (!rail || !active) {
      setIndicator(null)
      return
    }
    const railRect = rail.getBoundingClientRect()
    const rect = active.getBoundingClientRect()
    const next = { y: rect.top - railRect.top, height: rect.height }
    setIndicator((previous) =>
      previous && previous.y === next.y && previous.height === next.height ? previous : next,
    )
  }, [selectedNode.id])

  useLayoutEffect(() => {
    measureIndicator()
    const rail = railRef.current
    if (!rail || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measureIndicator)
    observer.observe(rail)
    return () => observer.disconnect()
  }, [measureIndicator, laneId])

  useLayoutEffect(() => {
    if (!indicator || indicatorReady) return
    const frame = requestAnimationFrame(() => setIndicatorReady(true))
    return () => cancelAnimationFrame(frame)
  }, [indicator, indicatorReady])

  const handleLaneChange = (nextLane: LaneId) => {
    if (nextLane === laneId) return
    setIndicatorReady(false)
    setLaneId(nextLane)
  }

  const selectNode = (nodeId: string) => {
    setSelectedByLane((previous) => ({ ...previous, [laneId]: nodeId }))
  }

  const handleCanvasKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const nodes = activeLane.nodes
    const current = nodes.findIndex((node) => node.id === selectedNode.id)
    let next = current
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (current + 1) % nodes.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (current - 1 + nodes.length) % nodes.length
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = nodes.length - 1
    } else {
      return
    }
    event.preventDefault()
    const target = nodes[next]
    if (!target) return
    selectNode(target.id)
    nodeRefs.current.get(target.id)?.focus()
  }

  const toggleCheck = (checkId: string) => {
    setCheckedIds((previous) => {
      const next = new Set(previous)
      if (next.has(checkId)) next.delete(checkId)
      else next.add(checkId)
      return next
    })
  }

  const handleVerifyAndAdvance = () => {
    if (selectedNode.kind !== 'active') return
    setCheckedIds((previous) => {
      const next = new Set(previous)
      if (selectedAllChecked) {
        for (const item of selectedNode.checks) next.delete(item.id)
      } else {
        for (const item of selectedNode.checks) next.add(item.id)
      }
      return next
    })
    if (!selectedAllChecked) {
      setAnnouncement(`已通过门禁：${selectedNode.shortTitle}`)
      if (nextActiveNode) selectNode(nextActiveNode.id)
    } else {
      setAnnouncement(`已取消门禁确认：${selectedNode.shortTitle}`)
    }
  }

  const handleResetLane = () => {
    const laneCheckIds = activeNodes.flatMap((node) => node.checks.map((item) => item.id))
    setCheckedIds((previous) => {
      const next = new Set(previous)
      for (const id of laneCheckIds) next.delete(id)
      return next
    })
    setAnnouncement(`已重置「${activeLane.shortLabel}」核验状态`)
  }

  const handleCopyCommand = useCallback(async (key: string, command: string) => {
    try {
      await navigator.clipboard?.writeText(command)
      setCopiedKey(key)
      setAnnouncement(`已复制命令：${command}`)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current))
      }, 1800)
    } catch {
      setAnnouncement('当前环境不支持剪贴板写入')
    }
  }, [])

  return (
    <div className="mt-4 min-w-0 space-y-4">
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {/* 1. 顶部控制条：无重框呼吸排布，SegmentedControl 与进度计量左右呼应 */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <SegmentedControl
            ariaLabel="选择研发泳道"
            options={LANE_OPTIONS}
            value={laneId}
            onChange={handleLaneChange}
            optionClassName="px-3 text-xs sm:text-sm"
          />
          <p className="hidden min-w-0 truncate text-xs text-admin-ink-muted xl:block">
            {activeLane.triggerScenario}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-admin-ink-muted">门禁通过</span>
            <div
              role="progressbar"
              aria-label="当前泳道门禁通过率"
              aria-valuemin={0}
              aria-valuemax={totalActiveCount}
              aria-valuenow={passedNodesCount}
              className="h-1.5 w-24 overflow-hidden rounded-full bg-admin-well"
            >
              <div
                className={cn(
                  'h-full origin-left rounded-full transition-transform duration-base ease-enter',
                  allPassed ? 'bg-admin-success' : 'bg-admin-accent',
                )}
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
            <span className="min-w-7 text-right font-mono text-xs font-medium tabular-nums text-admin-ink">
              {animatedPassed}/{totalActiveCount}
            </span>
          </div>
          {passedNodesCount > 0 ? (
            <Button variant="ghost" size="sm" onClick={handleResetLane}>
              <RotateCcw aria-hidden className="size-3.5" />
              重置
            </Button>
          ) : null}
        </div>
      </div>

      {/* 2. 主检视舞台：明度台阶分离「凹槽导航轨 × 浮起检视面」，告别扁平表格线 */}
      <section
        aria-labelledby="flow-workbench-title"
        className="grid grid-cols-1 overflow-hidden rounded-lg border border-admin-line bg-admin-well shadow-admin-card dark:shadow-admin-top lg:grid-cols-12"
      >
        <h2 id="flow-workbench-title" className="sr-only">
          {activeLane.title}
        </h2>

        {/* 左：凹槽序列表 + 共享滑动指示块 */}
        <div className="flex min-w-0 flex-col p-2 sm:p-2.5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 px-2.5 pt-0.5 pb-2">
            <span className="min-w-0 truncate text-xs font-medium text-admin-ink-muted">
              {activeLane.ruleSummary}
            </span>
          </div>

          <div
            ref={railRef}
            role="tablist"
            aria-label={`${activeLane.shortLabel}阶段节点`}
            aria-orientation="vertical"
            onKeyDown={handleCanvasKeyDown}
            className="relative flex flex-1 flex-col gap-1"
          >
            {indicator ? (
              <span
                aria-hidden
                className={cn(
                  'pointer-events-none absolute inset-x-0 top-0 z-0 rounded-md bg-admin-surface shadow-admin-card dark:shadow-admin-top',
                  indicatorReady && 'transition-transform duration-base ease-enter',
                )}
                style={{
                  height: indicator.height,
                  transform: `translate3d(0, ${indicator.y}px, 0)`,
                }}
              >
                <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-admin-accent" />
              </span>
            ) : null}

            {activeLane.nodes.map((node) => {
              const status = getNodeStatus(node, selectedNode.id, checkedIds)
              const isSelected = node.id === selectedNode.id
              const isBypassed = node.kind === 'bypassed'

              return (
                <button
                  key={node.id}
                  ref={(el) => {
                    nodeRefs.current.set(node.id, el)
                  }}
                  type="button"
                  role="tab"
                  id={`topology-node-${node.id}`}
                  aria-selected={isSelected}
                  aria-controls="topology-inspector"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectNode(node.id)}
                  className={cn(
                    'tactile-press relative z-10 flex w-full items-center justify-between gap-3 rounded-md py-2 pr-3 text-left transition duration-fast ease-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                    isBypassed ? 'pl-7' : 'pl-3.5',
                    !isSelected && 'hover:bg-admin-subtle',
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="flex w-5 shrink-0 items-center justify-center">
                      {status === 'passed' ? (
                        <Check
                          key={`passed-${node.id}`}
                          aria-hidden
                          className="animate-check-pop size-3.5 stroke-2 text-admin-success"
                        />
                      ) : isBypassed ? (
                        <CornerDownRight
                          aria-hidden
                          className="size-3.5 text-admin-ink-muted"
                        />
                      ) : (
                        <span
                          className={cn(
                            'font-mono text-xs tabular-nums',
                            isSelected ? 'font-semibold text-admin-accent-text' : 'text-admin-ink-muted',
                          )}
                        >
                          {node.index}
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'truncate text-sm',
                        isBypassed
                          ? 'text-admin-ink-muted'
                          : isSelected
                            ? 'font-semibold text-admin-ink'
                            : 'font-medium text-admin-ink',
                      )}
                    >
                      {node.shortTitle}
                    </span>
                  </span>

                  <span
                    className={cn(
                      'shrink-0 font-mono text-xs tabular-nums',
                      status === 'passed'
                        ? 'text-admin-success'
                        : isSelected
                          ? 'text-admin-ink'
                          : 'text-admin-ink-muted',
                    )}
                  >
                    {status === 'passed' ? '已通过' : node.gate}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 右：浮起检视面，切换节点/泳道时通过 key + animate-panel-enter 顺滑过渡 */}
        <div
          role="tabpanel"
          id="topology-inspector"
          aria-labelledby={`topology-node-${selectedNode.id}`}
          className="flex min-w-0 flex-col justify-between bg-admin-surface p-4 sm:p-5 lg:col-span-7 lg:border-l lg:border-admin-line"
        >
          <div key={`${laneId}-${selectedNode.id}`} className="animate-panel-enter flex flex-1 flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-admin-ink-muted">
                <span className="font-mono tabular-nums">
                  阶段 {selectedNode.index} · {selectedNode.gate}
                </span>
                <span>{selectedNode.pillar}</span>
              </div>

              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-admin-ink sm:text-2xl">
                {selectedNode.shortTitle}
              </h3>

              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-admin-ink-muted">
                {selectedNode.question}
              </p>

              {selectedNode.kind === 'bypassed' ? (
                <div className="mt-4 rounded-md bg-admin-well px-4 py-3 text-xs leading-6 text-admin-ink-muted">
                  <span className="font-medium text-admin-ink">旁路依据：</span>
                  {selectedNode.bypassNote}
                </div>
              ) : null}

              {/* 用温和明度块面替代生硬十字分割线 */}
              <dl className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-md bg-admin-well px-3.5 py-2.5">
                  <dt className="text-xs font-medium text-admin-ink-muted">关键产出</dt>
                  <dd className="mt-0.5 text-sm leading-5 text-admin-ink">
                    {selectedNode.deliverable}
                  </dd>
                </div>
                <div className="rounded-md bg-admin-well px-3.5 py-2.5">
                  <dt className="text-xs font-medium text-admin-ink-muted">一票否决红线</dt>
                  <dd className="mt-0.5 text-sm leading-5 text-admin-ink">
                    {selectedNode.redline}
                  </dd>
                </div>
              </dl>

              {selectedNode.checks.length > 0 ? (
                <div className="mt-3.5">
                  <p className="text-xs font-medium text-admin-ink-muted">核验清单</p>
                  <ul className="mt-1.5 space-y-1">
                    {selectedNode.checks.map((item) => {
                      const checked = checkedIds.has(item.id)
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleCheck(item.id)}
                            className={cn(
                              'tactile-press flex w-full items-start gap-2.5 rounded-md px-2.5 py-1.5 text-left transition duration-fast ease-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                              checked ? 'bg-admin-success-soft' : 'hover:bg-admin-subtle',
                            )}
                          >
                            <span
                              aria-hidden
                              className={cn(
                                'mt-0.5 grid size-4 shrink-0 place-items-center rounded-sm border transition duration-fast',
                                checked
                                  ? 'border-admin-success bg-admin-success text-admin-on-accent'
                                  : 'border-admin-line-strong bg-admin-field',
                              )}
                            >
                              {checked ? (
                                <Check
                                  key={`chk-${item.id}`}
                                  className="animate-check-pop size-3 stroke-2"
                                />
                              ) : null}
                            </span>
                            <span
                              className={cn(
                                'text-xs leading-5 transition-colors duration-fast',
                                checked ? 'text-admin-ink-muted line-through' : 'text-admin-ink',
                              )}
                            >
                              {item.label}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}

              {selectedNode.command ? (
                <div className="mt-3 flex min-w-0 items-center justify-between gap-2 rounded-md border border-admin-line bg-admin-well px-3 py-1.5">
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <Terminal aria-hidden className="size-3.5 shrink-0 text-admin-ink-muted" />
                    <code className="min-w-0 flex-1 truncate font-mono text-xs text-admin-ink">
                      {selectedNode.command}
                    </code>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyCommand(`node-${selectedNode.id}`, selectedNode.command!)}
                    aria-label="复制门禁检查命令"
                    className="h-7 shrink-0 px-2"
                  >
                    {copiedKey === `node-${selectedNode.id}` ? (
                      <Check
                        key="copied-node"
                        aria-hidden
                        className="animate-check-pop size-3.5 text-admin-success"
                      />
                    ) : (
                      <Copy aria-hidden className="size-3.5" />
                    )}
                  </Button>
                </div>
              ) : null}
            </div>

            {selectedNode.kind === 'active' ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-admin-line pt-3">
                <Button
                  variant={selectedAllChecked ? 'outline' : 'primary'}
                  size="sm"
                  onClick={handleVerifyAndAdvance}
                >
                  <Check aria-hidden className="size-4" />
                  {selectedAllChecked
                    ? '已通过（点击撤回）'
                    : nextActiveNode
                      ? '通过并前往下一步'
                      : '通过此门禁'}
                </Button>

                {nextActiveNode ? (
                  <button
                    type="button"
                    onClick={() => selectNode(nextActiveNode.id)}
                    className="group inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                  >
                    <span>跳至 {nextActiveNode.shortTitle}</span>
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-fast ease-enter group-hover:translate-x-0.5"
                    />
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* 3. 下方舒展参考区：去重复、去紧凑表格汤，保留真实可复制命令与精修速查 */}
      <section
        aria-label="自动校验命令与精修基准"
        className="grid grid-cols-1 gap-6 pt-0 lg:grid-cols-12"
      >
        <div className="min-w-0 lg:col-span-6">
          <div className="flex items-baseline justify-between pb-2">
            <h2 className="font-display text-sm font-semibold tracking-tight text-admin-ink">
              自动护栏命令
            </h2>
            <span className="text-xs text-admin-ink-muted">点击整行复制命令</span>
          </div>
          <ul className="space-y-1.5">
            {AUTOMATED_GATE_ITEMS.map((gate) => {
              const copied = copiedKey === `gate-${gate.id}`
              return (
                <li key={gate.id}>
                  <button
                    type="button"
                    onClick={() => handleCopyCommand(`gate-${gate.id}`, gate.command)}
                    aria-label={`复制 ${gate.label} 命令`}
                    className={cn(
                      'tactile-press group flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left transition duration-fast ease-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                      copied
                        ? 'border-admin-success bg-admin-success-soft'
                        : 'border-admin-line bg-admin-surface hover:border-admin-line-strong hover:bg-admin-subtle',
                    )}
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                      <span className="shrink-0 text-xs font-medium text-admin-ink">
                        {gate.label}
                      </span>
                      <code className="min-w-0 truncate font-mono text-xs text-admin-ink-muted">
                        {gate.command}
                      </code>
                    </div>
                    <span className="flex shrink-0 items-center gap-2 text-xs">
                      <span className="hidden font-mono tabular-nums text-admin-ink-muted sm:inline">
                        {copied ? '已复制' : gate.badge}
                      </span>
                      {copied ? (
                        <Check
                          key={`ok-${gate.id}`}
                          aria-hidden
                          className="animate-check-pop size-3.5 text-admin-success"
                        />
                      ) : (
                        <Copy
                          aria-hidden
                          className="size-3.5 text-admin-ink-muted transition-colors duration-fast group-hover:text-admin-ink"
                        />
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="flex items-baseline justify-between pb-2">
            <h2 className="font-display text-sm font-semibold tracking-tight text-admin-ink">
              精修动词与验收基准
            </h2>
            <span className="text-xs text-admin-ink-muted">终审口径</span>
          </div>

          <div className="rounded-lg bg-admin-well p-3.5 sm:p-4">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
              {CRITIQUE_VERBS.map((item) => (
                <div key={item.verb} className="min-w-0">
                  <dt className="font-mono text-xs font-medium text-admin-ink">{item.verb}</dt>
                  <dd className="mt-0.5 text-xs text-admin-ink-muted">{item.label}</dd>
                </div>
              ))}
            </dl>

            <dl className="mt-3 grid grid-cols-1 gap-2.5 border-t border-admin-line pt-3 sm:grid-cols-3">
              {VERIFICATION_MATRIX.map((row) => (
                <div key={row.axis} className="min-w-0">
                  <dt className="text-xs font-medium text-admin-ink">{row.axis}</dt>
                  <dd className="mt-0.5 text-xs leading-5 text-admin-ink-muted">{row.targets}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
