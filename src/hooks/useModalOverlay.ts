import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'summary',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function getFocusable(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      element.getClientRects().length > 0 &&
      window.getComputedStyle(element).visibility !== 'hidden' &&
      !element.closest('[inert]'),
  )
}

/* 多个模态浮层同时挂载时只有最顶层的响应 Esc / Tab；滚动锁按层数计数，关闭最后一层才恢复 */
const overlayStack: symbol[] = []
let scrollLockDepth = 0
let savedBodyOverflow = ''
let savedBodyPaddingRight = ''

function lockBodyScroll() {
  if (scrollLockDepth === 0) {
    const body = document.body
    savedBodyOverflow = body.style.overflow
    savedBodyPaddingRight = body.style.paddingRight
    // 隐藏滚动条会让页面横向抖动，按缺口补 padding-right
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarGap > 0) {
      const currentPadding = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${currentPadding + scrollbarGap}px`
    }
    body.style.overflow = 'hidden'
  }
  scrollLockDepth += 1
}

function unlockBodyScroll() {
  scrollLockDepth = Math.max(0, scrollLockDepth - 1)
  if (scrollLockDepth === 0) {
    const body = document.body
    body.style.overflow = savedBodyOverflow
    body.style.paddingRight = savedBodyPaddingRight
  }
}

export interface UseModalOverlayOptions {
  open: boolean
  /** 模态面板：焦点圈定、初始焦点与 Tab 循环都限定在它内部 */
  panelRef: RefObject<HTMLElement | null>
  /** Esc / 关闭请求：由调用方把 open 置为 false */
  onDismiss: () => void
  closeOnEscape?: boolean
  /** 初始焦点优先匹配的选择器，默认取 [data-autofocus] */
  initialFocusSelector?: string
  /** 关闭后显式归还焦点的元素；未提供时归还打开前聚焦的元素 */
  returnFocusRef?: RefObject<HTMLElement | null>
}

/**
 * 模态浮层共享内核：Dialog / Sheet / CommandPalette / SectionedDialog 共用同一套
 * 焦点圈定与归还、背景滚动锁、Esc 关闭与叠层裁决，保证所有对话框的键盘行为一致。
 */
export function useModalOverlay({
  open,
  panelRef,
  onDismiss,
  closeOnEscape = true,
  initialFocusSelector = '[data-autofocus]',
  returnFocusRef,
}: UseModalOverlayOptions) {
  // 在提交前记录打开前的焦点：React autoFocus 会在 commit 阶段先于 effect 抢走焦点
  const wasOpenRef = useRef(false)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  if (open !== wasOpenRef.current) {
    if (open && typeof document !== 'undefined') {
      const active = document.activeElement
      restoreFocusRef.current =
        returnFocusRef?.current ?? (active instanceof HTMLElement ? active : null)
    }
    wasOpenRef.current = open
  }

  // 回调与选项走 ref，避免父组件每次渲染换内联函数时重新执行锁滚动 / 抢焦点
  const latestRef = useRef({ onDismiss, closeOnEscape, initialFocusSelector, returnFocusRef })
  useEffect(() => {
    latestRef.current = { onDismiss, closeOnEscape, initialFocusSelector, returnFocusRef }
  })

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return

    const stackId = Symbol('overlay')
    overlayStack.push(stackId)
    lockBodyScroll()
    const restoreTarget = restoreFocusRef.current

    const activeOnOpen = document.activeElement
    if (
      !(activeOnOpen instanceof HTMLElement && panel.contains(activeOnOpen) && activeOnOpen !== panel)
    ) {
      const preferred = panel.querySelector<HTMLElement>(latestRef.current.initialFocusSelector)
      if (preferred) preferred.focus()
      const afterPreferred = document.activeElement
      if (
        !(
          afterPreferred instanceof HTMLElement &&
          panel.contains(afterPreferred) &&
          afterPreferred !== panel
        )
      ) {
        const first = getFocusable(panel)[0]
        if (first) first.focus()
        else panel.focus()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (overlayStack[overlayStack.length - 1] !== stackId) return

      if (event.key === 'Escape') {
        if (!latestRef.current.closeOnEscape) return
        event.preventDefault()
        event.stopPropagation()
        latestRef.current.onDismiss()
        return
      }

      if (event.key !== 'Tab') return
      const focusables = getFocusable(panel)
      if (focusables.length === 0) {
        event.preventDefault()
        panel.focus()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      const isInside = active instanceof Node && panel.contains(active)

      if (event.shiftKey) {
        if (!isInside || active === first || active === panel) {
          event.preventDefault()
          last.focus()
        }
      } else if (!isInside || active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      const stackIndex = overlayStack.lastIndexOf(stackId)
      if (stackIndex !== -1) overlayStack.splice(stackIndex, 1)
      unlockBodyScroll()
      if (!restoreTarget?.isConnected) return
      // 关闭时若还有别的模态接管（栈非空），只有原焦点仍落在某个打开中的对话框内才归还，
      // 避免把新浮层的焦点抢回页面触发器；嵌套确认框（设置 → 确认）属于这种情况，照常归还
      const stillOwnedByOpenOverlay = restoreTarget.closest('[role="dialog"][data-state="open"]')
      if (overlayStack.length === 0 || stillOwnedByOpenOverlay) restoreTarget.focus()
    }
  }, [open, panelRef])
}
