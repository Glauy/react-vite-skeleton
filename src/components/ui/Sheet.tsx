import { useId, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModalOverlay } from '@/hooks/useModalOverlay'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'
import { Button } from './Button'
import {
  handleBackdropMouseDown,
  overlayBodyClass,
  overlayCloseButtonClass,
  overlayCloseKeyClass,
  overlayDescriptionClass,
  overlayFooterClass,
  overlayHeaderClass,
  overlayTitleClass,
} from './overlayShared'

export type SheetSize = 'sm' | 'md' | 'lg'

export interface SheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  footer?: ReactNode
  /** sm 448 / md 512 / lg 576（px 宽度上限；窄屏始终占满） */
  size?: SheetSize
  closeOnBackdrop?: boolean
  closeOnEscape?: boolean
  showClose?: boolean
  returnFocusRef?: RefObject<HTMLElement | null>
  className?: string
  bodyClassName?: string
}

const SIZES: Record<SheetSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-xl',
}

/**
 * 侧边抽屉（Sheet）：桌面贴右侧全高滑入，窄屏改为自底部升起的全屏面板。
 * 适合承载表单编辑、筛选与详情补充——不打断列表上下文，又能容纳比确认框更长的内容。
 * 与 Dialog 共用模态内核（焦点圈定 / 归还、滚动锁、Esc、叠层）和扁平化头部语言。
 */
export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  showClose = true,
  returnFocusRef,
  className,
  bodyClassName,
}: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const baseId = useId()
  const titleId = `${baseId}-title`
  const descriptionId = `${baseId}-description`
  const { reduced } = useMotion()
  const mounted = usePresence(open, panelRef, reduced)
  const state = open ? 'open' : 'closed'

  useModalOverlay({
    open,
    panelRef,
    onDismiss: () => onOpenChange(false),
    closeOnEscape,
    returnFocusRef,
  })

  if (!mounted || typeof document === 'undefined') return null

  return createPortal(
    <div
      data-state={state}
      inert={!open}
      className="overlay-backdrop fixed inset-0 z-50 flex justify-end bg-scrim backdrop-blur-sm"
      onMouseDown={(event) => {
        if (!open) return
        handleBackdropMouseDown(event, closeOnBackdrop, () => onOpenChange(false))
      }}
    >
      <div
        ref={panelRef}
        data-state={state}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          'sheet-panel flex h-dvh w-full flex-col overflow-hidden border-l border-line bg-raised text-ink shadow-float outline-none',
          SIZES[size],
          className,
        )}
      >
        <header className={overlayHeaderClass}>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className={overlayTitleClass}>
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className={overlayDescriptionClass}>
                {description}
              </p>
            ) : null}
          </div>
          {showClose ? (
            <Button
              variant="ghost"
              size="icon"
              aria-label="关闭抽屉"
              className={overlayCloseButtonClass}
              onClick={() => onOpenChange(false)}
            >
              <X aria-hidden className="size-3.5" />
              {closeOnEscape ? (
                <kbd aria-hidden className={overlayCloseKeyClass}>
                  Esc
                </kbd>
              ) : null}
            </Button>
          ) : null}
        </header>

        {children !== undefined && children !== null ? (
          <div className={cn(overlayBodyClass, bodyClassName)}>{children}</div>
        ) : null}

        {footer ? <footer className={overlayFooterClass}>{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  )
}
