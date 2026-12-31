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
  overlayPanelClass,
  overlayTitleClass,
} from './overlayShared'

export type DialogSize = 'sm' | 'md' | 'lg' | 'xl'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  /** 底部操作区，默认右对齐；左侧放说明时给子元素加 mr-auto */
  footer?: ReactNode
  /** sm 448 / md 512 / lg 672 / xl 768（px 上限） */
  size?: DialogSize
  closeOnBackdrop?: boolean
  closeOnEscape?: boolean
  showClose?: boolean
  /** 关闭后显式归还焦点的元素；默认归还打开前聚焦的元素 */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** 作用在对话框面板上，可覆盖宽度或高度上限 */
  className?: string
  bodyClassName?: string
}

const SIZES: Record<DialogSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-3xl',
}

/**
 * 模态对话框：受控 open；portal 到 body，负责焦点圈定与归还、背景滚动锁、Esc / 遮罩关闭。
 * 外观是扁平化的同平面头部（无分隔线、无图标块）：标题 + 可选说明 + 右上 ghost 关闭键，
 * 主体独立滚动，底部操作区以 1px 发丝线与主体分隔。
 * 初始焦点优先保留子元素的 React autoFocus，其次 [data-autofocus]，再退到第一个可聚焦元素或面板本身。
 * 更重的分区设置窗口用 SectionedDialog、侧边表单用 Sheet、命令面板用 CommandPalette，共用同一套模态内核。
 */
export function Dialog({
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
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const baseId = useId()
  const titleId = `${baseId}-title`
  const descriptionId = `${baseId}-description`
  const { reduced } = useMotion()
  // 关闭后保持挂载跑完退场过渡（data-state="closed"），再卸载；减弱动效时立即卸载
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
      className="overlay-backdrop fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4 backdrop-blur-sm"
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
          'overlay-panel max-h-[min(86dvh,52rem)] w-full outline-none',
          overlayPanelClass,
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
              aria-label="关闭对话框"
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
