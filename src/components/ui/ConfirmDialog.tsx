import type { ReactNode } from 'react'
import { Button } from './Button'
import { Dialog } from './Dialog'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  /** 影响范围 / 后果清单，逐条列在浅凹槽里，确认前可核对 */
  details?: readonly ReactNode[]
  confirmLabel: string
  cancelLabel?: string
  tone?: 'danger' | 'default'
  onConfirm: () => void
}

/**
 * 分级确认对话框：只给不可逆或影响面大的操作使用，可撤销的小删除仍走撤销条。
 * 标题写清动作 + 对象，正文直述后果；初始焦点默认落在「取消」而不是确认键，避免误触。
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  details,
  confirmLabel,
  cancelLabel = '取消',
  tone = 'danger',
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="sm"
      title={title}
      description={description}
      footer={
        <>
          <Button variant="outline" data-autofocus onClick={() => onOpenChange(false)}>
            {cancelLabel}
          </Button>
          <Button
            variant={tone === 'danger' ? 'danger' : 'primary'}
            onClick={() => {
              onConfirm()
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {details && details.length > 0 ? (
        <ul className="space-y-1.5 rounded-md border border-line bg-well px-3.5 py-3 text-xs leading-5 text-ink-muted">
          {details.map((detail, index) => (
            <li key={index} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-current" />
              <span className="min-w-0 flex-1 wrap-anywhere">{detail}</span>
            </li>
          ))}
        </ul>
      ) : undefined}
    </Dialog>
  )
}
