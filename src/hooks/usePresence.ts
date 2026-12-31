import { useEffect, useState, type RefObject } from 'react'

function parseDurationMs(value: string): number {
  const trimmed = value.trim()
  if (trimmed.endsWith('ms')) return Number.parseFloat(trimmed) || 0
  if (trimmed.endsWith('s')) return (Number.parseFloat(trimmed) || 0) * 1000
  return 0
}

/**
 * 退场保活：open 变 false 后保持挂载，等所在表面的 --duration-base 过渡跑完再卸载。
 * 元素读不到时长或减弱动效时立即卸载；组件用 data-state="open | closed" 驱动进出场过渡。
 */
export function usePresence(
  open: boolean,
  elementRef: RefObject<HTMLElement | null>,
  reduced: boolean,
): boolean {
  const [mounted, setMounted] = useState(open)

  // 打开时在渲染阶段就派生为已挂载：面板与 open 必须落在同一次提交里，
  // 依赖面板元素的模态内核 / 定位 effect 才能在这一轮拿到 ref；若等 effect 再 setMounted，
  // 面板会晚一次渲染出现，而这些 effect 的依赖没变，不会再执行。
  if (open && !mounted) setMounted(true)

  useEffect(() => {
    if (open || !mounted) return
    if (reduced) {
      setMounted(false)
      return
    }
    const element = elementRef.current
    const raw = element ? window.getComputedStyle(element).getPropertyValue('--duration-base') : ''
    const wait = parseDurationMs(raw) || 180
    const timer = window.setTimeout(() => setMounted(false), wait + 40)
    return () => window.clearTimeout(timer)
  }, [open, mounted, reduced, elementRef])

  return mounted
}
