import { useEffect, useRef } from 'react'
import { Archive, ArchiveRestore, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'

interface BatchActionDockProps {
  selectedCount: number
  /** 所选项目中是否全部已归档（决定安全动作文案是「恢复」还是「归档」） */
  allArchived: boolean
  /** 撤销提示条打开时避让，避免两个底部浮层叠在一起 */
  suppressed?: boolean
  onToggleArchive: () => void
  onDelete: () => void
  onClear: () => void
}

/**
 * 批量操作浮动底栏（op-batch-action-dock）：
 * 平时完全隐身；勾选 ≥1 项后在底部居中浮现，显示选中计数、高频安全动作、分离的危险删除与取消/Esc。
 * 退场由 data-state="closed" + transform/opacity 驱动，遵守减弱动效偏好。
 */
export function BatchActionDock({
  selectedCount,
  allArchived,
  suppressed = false,
  onToggleArchive,
  onDelete,
  onClear,
}: BatchActionDockProps) {
  const dockRef = useRef<HTMLDivElement>(null)
  const { reduced } = useMotion()
  const open = selectedCount > 0 && !suppressed
  const mounted = usePresence(open, dockRef, reduced)
  const lastCountRef = useRef(selectedCount)
  if (selectedCount > 0) lastCountRef.current = selectedCount
  const shownCount = selectedCount > 0 ? selectedCount : lastCountRef.current

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      // 若焦点在对话框内，不抢占 Dialog 的 Esc 关闭行为
      if (document.querySelector('[role="dialog"]')) return
      event.preventDefault()
      onClear()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClear])

  if (!mounted) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 lg:pl-60">
      <div
        ref={dockRef}
        data-state={open ? 'open' : 'closed'}
        inert={!open}
        role="region"
        aria-label="批量操作"
        className={cn(
          'pointer-events-auto flex max-w-full items-center gap-2 rounded-xl border border-admin-line-strong bg-admin-raised px-3 py-2 shadow-admin-float sm:gap-3 sm:px-4',
          'toast-surface',
        )}
      >
        <p className="shrink-0 pl-1 text-sm font-medium text-admin-ink">
          已选 <span className="font-mono tabular-nums">{shownCount}</span> 项
        </p>

        <span aria-hidden className="h-4 w-px shrink-0 bg-admin-line" />

        <Button
          variant="outline"
          size="sm"
          onClick={onToggleArchive}
          className="shrink-0"
        >
          {allArchived ? (
            <ArchiveRestore aria-hidden className="size-4" />
          ) : (
            <Archive aria-hidden className="size-4" />
          )}
          {allArchived ? '批量恢复' : '批量归档'}
        </Button>

        <span aria-hidden className="hidden h-4 w-px shrink-0 bg-admin-line sm:block" />

        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="shrink-0 text-admin-danger hover:bg-admin-danger-soft"
        >
          <Trash2 aria-hidden className="size-4" />
          删除
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onClear}
          aria-label="取消选择"
          className="shrink-0 text-admin-ink-muted"
        >
          <X aria-hidden className="size-4" />
        </Button>
      </div>
    </div>
  )
}
