import type { CSSProperties, ReactNode } from 'react'
import {
  Archive,
  ArchiveRestore,
  Check,
  Inbox,
  MoreHorizontal,
  Pencil,
  Trash2,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { useFlip } from '@/hooks/useFlip'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { STATUS_META, type Project } from './adminData'

interface ProjectListProps {
  projects: readonly Project[]
  selectedIds?: ReadonlySet<string>
  onToggleSelect?: (projectId: string) => void
  onOpen: (project: Project) => void
  onEdit: (project: Project) => void
  onToggleArchive: (project: Project) => void
  onDelete: (project: Project) => void
  emptyTitle: string
  emptyDescription: string
  emptyAction?: ReactNode
  /** 桌面端在列表上方补一行列标签（项目 / 负责人·更新 / 状态 / 进度）；多选列表因复选框列偏移不启用 */
  columnLabels?: boolean
}

/**
 * 项目列表：移动端信息 + 菜单在上、进度在下；md 起为单行对齐列。
 * 传入 selectedIds / onToggleSelect 时开启多选态，配合 BatchActionDock 批量归档或删除。
 * 行内菜单向右展开，所在卡片不能加 overflow-hidden，否则浮层会被裁切。
 * 增删 / 筛选 / 归档后行位置变化由 useFlip 做 FLIP 平移；项目名带 view-transition-name，进入详情时与详情标题共享元素。
 */
export function ProjectList({
  projects,
  selectedIds,
  onToggleSelect,
  onOpen,
  onEdit,
  onToggleArchive,
  onDelete,
  emptyTitle,
  emptyDescription,
  emptyAction,
  columnLabels = false,
}: ProjectListProps) {
  const { reduced } = useMotion()
  const orderKey = projects.map((project) => project.id).join('|')
  const listRef = useFlip<HTMLUListElement>([orderKey], reduced)
  const selectable = Boolean(selectedIds && onToggleSelect)

  if (projects.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
        <span className="grid size-10 place-items-center rounded-lg border border-admin-line bg-admin-well text-admin-ink-muted">
          <Inbox aria-hidden className="size-5" />
        </span>
        <p className="mt-3 text-sm font-medium text-admin-ink">{emptyTitle}</p>
        <p className="mt-1 max-w-xs text-xs leading-5 text-admin-ink-muted">{emptyDescription}</p>
        {emptyAction ? <div className="mt-4">{emptyAction}</div> : null}
      </div>
    )
  }

  return (
    <>
      {columnLabels ? (
        <div
          aria-hidden
          className="hidden items-center gap-4 border-b border-admin-line px-4 py-2 text-xs text-admin-ink-subtle sm:px-5 md:flex"
        >
          <span className="min-w-0 flex-1">项目</span>
          <span className="w-28 shrink-0">负责人 · 更新</span>
          <span className="w-20 shrink-0">状态</span>
          <span className="w-28 shrink-0">进度</span>
          <span className="w-8 shrink-0" />
        </div>
      ) : null}
      <ul ref={listRef} className="divide-y divide-admin-line">
      {projects.map((project) => {
        const statusMeta = STATUS_META[project.status]
        const archived = project.status === 'archived'
        const selected = selectable ? selectedIds!.has(project.id) : false
        return (
          <li
            key={project.id}
            data-flip-id={project.id}
            className={cn(
              'group flex flex-col gap-3 px-4 py-4 transition-colors duration-fast last:rounded-b-lg sm:px-5 md:flex-row md:items-center md:gap-4 md:py-4',
              selected ? 'bg-admin-well' : 'hover:bg-admin-subtle',
            )}
          >
            {/* 行内状态使用去胶囊圆点 + 文字；悬停/选中用 admin-subtle / admin-well */}
            <div className="flex min-w-0 flex-1 items-start gap-3 md:items-center">
              {selectable ? (
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={selected}
                  aria-label={`选择项目「${project.name}」`}
                  onClick={() => onToggleSelect!(project.id)}
                  className={cn(
                    'mt-0.5 grid size-4 shrink-0 place-items-center rounded-sm border transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus md:mt-0',
                    selected
                      ? 'border-admin-primary bg-admin-primary text-admin-on-primary'
                      : 'border-admin-line-strong bg-admin-field hover:border-admin-ink',
                  )}
                >
                  {selected ? <Check aria-hidden className="size-3 stroke-2" /> : null}
                </button>
              ) : null}

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      id={`project-open-${project.id}`}
                      title={project.name}
                      onClick={() => onOpen(project)}
                      style={{ viewTransitionName: `project-title-${project.id}` } as CSSProperties}
                      className="min-w-0 rounded-sm text-left text-sm font-medium wrap-anywhere text-admin-ink underline-offset-4 hover:underline focus-visible:underline md:truncate"
                    >
                      {project.name}
                    </button>
                    <Badge variant="plain" tone={statusMeta.tone} className="md:hidden">
                      {statusMeta.label}
                    </Badge>
                  </div>

                  <div className="shrink-0 md:hidden">
                    <RowMenu
                      project={project}
                      archived={archived}
                      onEdit={onEdit}
                      onToggleArchive={onToggleArchive}
                      onDelete={onDelete}
                    />
                  </div>
                </div>

                <p
                  title={project.summary}
                  className="mt-0.5 min-w-0 text-sm leading-5 wrap-anywhere text-admin-ink-muted md:truncate"
                >
                  {project.summary}
                </p>
                <p className="mt-1 text-xs text-admin-ink-muted md:hidden">
                  {project.owner} · {project.updatedAt}
                </p>
              </div>
            </div>

            <div className="hidden md:block md:w-28 md:shrink-0 md:truncate md:text-xs md:text-admin-ink-muted">
              {project.owner} · {project.updatedAt}
            </div>

            <div className="hidden md:flex md:w-20 md:shrink-0 md:items-center">
              <Badge variant="plain" tone={statusMeta.tone}>
                {statusMeta.label}
              </Badge>
            </div>

            <div className="flex items-center gap-2.5 md:w-28 md:shrink-0">
              <div
                role="progressbar"
                aria-label={`${project.name} 进度`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={project.progress}
                className="h-1 flex-1 overflow-hidden rounded-full bg-admin-well"
              >
                <div
                  className="h-full origin-left rounded-full bg-admin-ink transition-transform duration-base ease-enter"
                  style={{ transform: `scaleX(${project.progress / 100})` }}
                />
              </div>
              <span className="w-8 shrink-0 text-right text-xs font-medium tabular-nums text-admin-ink-subtle">
                {project.progress}%
              </span>
            </div>

            {/* 行操作在桌面端悬停 / 聚焦时才出现，避免每行常驻 ⋯ 造成视觉噪音 */}
            <div className="hidden md:flex md:w-8 md:shrink-0 md:justify-end md:opacity-0 md:transition-opacity md:duration-fast md:group-hover:opacity-100 md:group-focus-within:opacity-100">
              <RowMenu
                project={project}
                archived={archived}
                onEdit={onEdit}
                onToggleArchive={onToggleArchive}
                onDelete={onDelete}
              />
            </div>
          </li>
        )
      })}
      </ul>
    </>
  )
}

function RowMenu({
  project,
  archived,
  onEdit,
  onToggleArchive,
  onDelete,
}: {
  project: Project
  archived: boolean
  onEdit: (project: Project) => void
  onToggleArchive: (project: Project) => void
  onDelete: (project: Project) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id={`project-trigger-${project.id}`}
        variant="ghost"
        size="icon"
        aria-label={`${project.name} 操作`}
        className="text-admin-ink-muted"
      >
        <MoreHorizontal aria-hidden className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>项目操作</DropdownMenuLabel>
        <DropdownMenuItem
          icon={<Pencil aria-hidden className="size-4" />}
          onSelect={() => onEdit(project)}
        >
          编辑项目
        </DropdownMenuItem>
        <DropdownMenuItem
          icon={
            archived ? (
              <ArchiveRestore aria-hidden className="size-4" />
            ) : (
              <Archive aria-hidden className="size-4" />
            )
          }
          onSelect={() => onToggleArchive(project)}
        >
          {archived ? '恢复项目' : '归档项目'}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          tone="danger"
          icon={<Trash2 aria-hidden className="size-4" />}
          onSelect={() => onDelete(project)}
        >
          删除项目
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
