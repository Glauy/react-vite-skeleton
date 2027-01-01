import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowUpRight, Check, ChevronRight, Minus, Plus, X } from 'lucide-react'
import { AppShell } from '@/components/layouts/AppShell'
import { Accordion } from '@/components/ui/Accordion'
import { Button, buttonClassName } from '@/components/ui/Button'
import { SearchField } from '@/components/ui/SearchField'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { SITE } from '@/constants/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { cn } from '@/lib/cn'
import { withViewTransition } from '@/lib/motion'
import { ActivityAvatar, ActivityView } from './admin/ActivityView'
import { BatchActionDock } from './admin/BatchActionDock'
import { DesignCardPreview } from './admin/DesignCardPreview'
import { DesignPointsView } from './admin/DesignPointsView'
import { ProjectDetail } from './admin/ProjectDetail'
import { ProjectFormDialog } from './admin/ProjectFormDialog'
import { ProjectList } from './admin/ProjectList'
import { SettingsDialog } from './admin/SettingsDialog'
import { StatusOverview } from './admin/StatusOverview'
import { UndoNotice } from './admin/UndoNotice'
import { DESIGN_POINT_CARDS, type DesignPointCard } from './admin/designPointsCatalog'
import { WorkflowsView } from './admin/WorkflowsView'
import { WorkspaceCommandPalette } from './admin/WorkspaceCommandPalette'
import { WorkspaceSidebar } from './admin/WorkspaceSidebar'
import { WorkspaceTopbar } from './admin/WorkspaceTopbar'
import {
  FILTER_OPTIONS,
  GUIDE_ITEMS,
  INITIAL_ACTIVITY_ITEMS,
  INITIAL_PROJECTS,
  matchesProjectQuery,
  STATUS_META,
  VIEW_DESCRIPTIONS,
  VIEW_LABELS,
  type ActivityItem,
  type Project,
  type ProjectEditor,
  type ProjectFilter,
  type ProjectFormValues,
  type ProjectStatus,
  type ViewId,
} from './admin/adminData'

const cardClass = 'rounded-lg border border-admin-line bg-admin-surface'

/** 概览签名元素：主从检视台实机标本——Admin 表面唯一的「活组件」签名，来自设计点库 */
const SIGNATURE_SPECIMEN: DesignPointCard | undefined = DESIGN_POINT_CARDS.find(
  (card) => card.slug === 'op-master-detail-inspector',
)

interface PendingDelete {
  items: { project: Project; index: number }[]
  key: string
  message: string
  undoLabel: string
}

/**
 * Admin 管理端（Operate）：固定侧栏 + 吸顶顶栏的高密度工作台示例。
 * 视图（概览 / 项目 / 活动 / 设置）与项目详情都在同一壳层内切换，经 View Transition 交叉淡化；
 * 项目详情标题与列表行共享元素。示例数据只保存在当前会话；接入业务时用真实页面整体替换本文件与 ./admin/ 示例目录。
 */
export function AdminPage() {
  useDocumentMeta({
    title: `管理端 | ${SITE.name}`,
    description:
      'Skeleton 示例管理端：用本地会话数据演示项目的新建、编辑、归档、撤销删除、详情、活动记录、搜索筛选与外观设置。',
    robots: 'noindex, nofollow',
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const initialParam = searchParams.get('view')
  const validInitialView: ViewId =
    initialParam === 'projects' ||
    initialParam === 'activity' ||
    initialParam === 'workflows' ||
    initialParam === 'design-points'
      ? initialParam
      : 'overview'

  const [view, setView] = useState<ViewId>(validInitialView)
  const [detailId, setDetailId] = useState<string | null>(null)
  const [projects, setProjects] = useState<Project[]>(() => [...INITIAL_PROJECTS])
  const [activities, setActivities] = useState<ActivityItem[]>(() => [...INITIAL_ACTIVITY_ITEMS])
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [query, setQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set())
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [editor, setEditor] = useState<ProjectEditor | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null)
  const primaryActionRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const projectSeqRef = useRef(0)
  const activitySeqRef = useRef(0)
  const shortcutLabel =
    typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
      ? '⌘K'
      : 'Ctrl K'

  // ⌘K / Ctrl+K 呼出或收起命令面板；输入框内同样可用，避免浏览器默认的地址栏 / 搜索快捷键抢焦点
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || (!event.metaKey && !event.ctrlKey) || event.altKey) {
        return
      }
      event.preventDefault()
      setCommandOpen((open) => !open)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const activeNav: ViewId = detailId ? 'projects' : view
  const detailProject = detailId
    ? (projects.find((project) => project.id === detailId) ?? null)
    : null

  const logActivity = useCallback((action: string, target: string) => {
    activitySeqRef.current += 1
    const entry: ActivityItem = {
      id: `activity-${Date.now().toString(36)}-${activitySeqRef.current}`,
      actor: '我',
      action,
      target,
      time: '刚刚',
    }
    setActivities((previous) => [entry, ...previous])
  }, [])

  const visibleProjects = projects.filter((project) => {
    const matchesStatus = filter === 'all' || project.status === filter
    return matchesStatus && matchesProjectQuery(project, query)
  })
  const overviewProjects = projects.slice(0, 4)
  const visibleActivities = activities.slice(0, 5)
  const projectByName = new Map(projects.map((project) => [project.name, project]))
  const hasActiveFilter = filter !== 'all' || query.trim() !== ''
  const selectedProjects = visibleProjects.filter((project) => selectedIds.has(project.id))
  const selectedCount = selectedProjects.length
  const allVisibleSelected =
    visibleProjects.length > 0 && selectedCount === visibleProjects.length
  const someVisibleSelected = selectedCount > 0 && !allVisibleSelected
  const allSelectedArchived =
    selectedProjects.length > 0 && selectedProjects.every((project) => project.status === 'archived')
  const editingProject =
    editor?.mode === 'edit'
      ? (projects.find((project) => project.id === editor.projectId) ?? null)
      : null

  // 客户端视图 / 详情切换类似路由切换：滚回顶部并把焦点交给新视图标题
  const focusHeading = () => {
    window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      headingRef.current?.focus({ preventScroll: true })
    })
  }

  const clearSelection = useCallback(() => {
    setSelectedIds((previous) => (previous.size === 0 ? previous : new Set()))
  }, [])

  const handleNavigate = (next: ViewId) => {
    if (next === view && !detailId) return
    clearSelection()
    withViewTransition(() => {
      setDetailId(null)
      setView(next)
      setSearchParams(next === 'overview' ? {} : { view: next }, { replace: true })
    })
    focusHeading()
  }

  const handleSelectOverviewFilter = (nextFilter: ProjectFilter) => {
    setFilter(nextFilter)
    setQuery('')
    clearSelection()
    withViewTransition(() => {
      setDetailId(null)
      setView('projects')
    })
    focusHeading()
  }

  const handleToggleSelect = (projectId: string) => {
    setSelectedIds((previous) => {
      const next = new Set(previous)
      if (next.has(projectId)) next.delete(projectId)
      else next.add(projectId)
      return next
    })
  }

  const handleToggleSelectAll = () => {
    if (allVisibleSelected) {
      clearSelection()
      return
    }
    setSelectedIds(new Set(visibleProjects.map((project) => project.id)))
  }

  const handleOpenDetail = (project: Project) => {
    clearSelection()
    withViewTransition(() => setDetailId(project.id))
    focusHeading()
  }

  const handleCloseDetail = () => {
    const previousId = detailId
    withViewTransition(() => setDetailId(null))
    window.requestAnimationFrame(() => {
      const trigger = previousId ? document.getElementById(`project-open-${previousId}`) : null
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
      else headingRef.current?.focus({ preventScroll: true })
    })
  }

  const openCreateDialog = () => setEditor({ mode: 'create' })
  const openEditDialog = (project: Project) =>
    setEditor({ mode: 'edit', projectId: project.id })

  const clearFilters = () => {
    setQuery('')
    setFilter('all')
    // 「清除筛选」按钮会随空态卸载，下一帧把焦点交给列表标题
    window.requestAnimationFrame(() => {
      document.getElementById('projects-title')?.focus()
    })
  }

  const handleSaveProject = (values: ProjectFormValues) => {
    if (editor?.mode === 'edit') {
      setProjects((previous) => {
        const current = previous.find((project) => project.id === editor.projectId)
        if (!current) return previous
        const updated: Project = {
          ...current,
          ...values,
          summary: values.summary || '暂无说明',
          updatedAt: '刚刚',
        }
        // 最近项目 = 按最近更新排序，因此更新后移到列表顶部
        return [updated, ...previous.filter((project) => project.id !== editor.projectId)]
      })
      logActivity('更新了', values.name)
      setAnnouncement(`已更新项目「${values.name}」`)
      const staysVisible =
        view !== 'projects' ||
        detailId !== null ||
        ((filter === 'all' || values.status === filter) && matchesProjectQuery(values, query))
      if (!staysVisible) {
        window.requestAnimationFrame(() => primaryActionRef.current?.focus())
      }
    } else {
      projectSeqRef.current += 1
      const newProject: Project = {
        id: `project-${Date.now().toString(36)}-${projectSeqRef.current}`,
        owner: '我',
        updatedAt: '刚刚',
        ...values,
        summary: values.summary || '暂无说明',
      }
      setProjects((previous) => [newProject, ...previous])
      setFilter('all')
      setQuery('')
      logActivity('创建了', values.name)
      setAnnouncement(`已创建项目「${values.name}」`)
    }
    setEditor(null)
  }

  const handleToggleArchive = (project: Project) => {
    const nextStatus: ProjectStatus = project.status === 'archived' ? 'active' : 'archived'
    const updated: Project = { ...project, status: nextStatus, updatedAt: '刚刚' }
    setProjects((previous) => [
      updated,
      ...previous.filter((entry) => entry.id !== project.id),
    ])
    logActivity(nextStatus === 'archived' ? '归档了' : '恢复了', project.name)
    setAnnouncement(
      nextStatus === 'archived' ? `已归档「${project.name}」` : `已恢复「${project.name}」`,
    )
    const hiddenByFilter =
      view === 'projects' && !detailId && filter !== 'all' && filter !== nextStatus
    // 归档 / 恢复后不再符合当前筛选时，行被移除，焦点回退到页面主操作
    if (hiddenByFilter) {
      window.requestAnimationFrame(() => primaryActionRef.current?.focus())
    }
  }

  const handleDeleteProject = (project: Project) => {
    const index = projects.findIndex((entry) => entry.id === project.id)
    if (index < 0) return
    setProjects((previous) => previous.filter((entry) => entry.id !== project.id))
    setSelectedIds((previous) => {
      if (!previous.has(project.id)) return previous
      const next = new Set(previous)
      next.delete(project.id)
      return next
    })
    if (detailId === project.id) setDetailId(null)
    activitySeqRef.current += 1
    setPendingDelete({
      items: [{ project, index }],
      key: `${project.id}-${Date.now().toString(36)}-${activitySeqRef.current}`,
      message: `已删除「${project.name}」`,
      undoLabel: `撤销删除「${project.name}」`,
    })
    logActivity('删除了', project.name)
    // 撤销条自带 role="status"，清空其它公告避免重复播报
    setAnnouncement('')
  }

  const handleBatchToggleArchive = () => {
    if (selectedProjects.length === 0) return
    const targetIds = new Set(selectedProjects.map((project) => project.id))
    const nextStatus: ProjectStatus = allSelectedArchived ? 'active' : 'archived'
    setProjects((previous) => {
      const updated = previous
        .filter((project) => targetIds.has(project.id))
        .map((project) => ({ ...project, status: nextStatus, updatedAt: '刚刚' }))
      const untouched = previous.filter((project) => !targetIds.has(project.id))
      return [...updated, ...untouched]
    })
    const actionLabel = nextStatus === 'archived' ? '归档' : '恢复'
    logActivity(`批量${actionLabel}了`, `${selectedProjects.length} 个项目`)
    setAnnouncement(`已${actionLabel} ${selectedProjects.length} 个项目`)
    clearSelection()
  }

  const handleBatchDelete = () => {
    if (selectedProjects.length === 0) return
    const targetIds = new Set(selectedProjects.map((project) => project.id))
    const items = projects
      .map((project, index) => ({ project, index }))
      .filter((entry) => targetIds.has(entry.project.id))
    if (items.length === 0) return
    setProjects((previous) => previous.filter((entry) => !targetIds.has(entry.id)))
    clearSelection()
    activitySeqRef.current += 1
    setPendingDelete({
      items,
      key: `batch-${Date.now().toString(36)}-${activitySeqRef.current}`,
      message:
        items.length === 1
          ? `已删除「${items[0].project.name}」`
          : `已删除 ${items.length} 个项目`,
      undoLabel:
        items.length === 1 ? `撤销删除「${items[0].project.name}」` : `撤销删除 ${items.length} 个项目`,
    })
    logActivity('批量删除了', `${items.length} 个项目`)
    setAnnouncement('')
  }

  const handleUndoDelete = useCallback(() => {
    if (!pendingDelete) return
    const sorted = [...pendingDelete.items].sort((a, b) => a.index - b.index)
    setProjects((previous) => {
      const next = [...previous]
      for (const entry of sorted) {
        next.splice(Math.min(entry.index, next.length), 0, entry.project)
      }
      return next
    })
    const summaryLabel =
      sorted.length === 1 ? sorted[0].project.name : `${sorted.length} 个项目`
    logActivity('恢复了', summaryLabel)
    setPendingDelete(null)
    setAnnouncement(`已恢复 ${summaryLabel}`)
    window.requestAnimationFrame(() => {
      const firstId = sorted[0]?.project.id
      const trigger = firstId ? document.getElementById(`project-trigger-${firstId}`) : null
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus()
      } else if (primaryActionRef.current) {
        primaryActionRef.current.focus()
      } else {
        headingRef.current?.focus({ preventScroll: true })
      }
    })
  }, [logActivity, pendingDelete])

  const handleUndoExpire = useCallback(() => setPendingDelete(null), [])

  const handleResetDemo = () => {
    setProjects([...INITIAL_PROJECTS])
    setActivities([...INITIAL_ACTIVITY_ITEMS])
    setFilter('all')
    setQuery('')
    clearSelection()
    setPendingDelete(null)
    setDetailId(null)
    setAnnouncement('已重置示例数据')
  }

  const projectListHandlers = {
    onOpen: handleOpenDetail,
    onEdit: openEditDialog,
    onToggleArchive: handleToggleArchive,
    onDelete: handleDeleteProject,
  }

  return (
    <AppShell
      sidebarLabel="侧栏"
      sidebar={({ collapsed, toggle }) => (
        <WorkspaceSidebar
          view={activeNav}
          collapsed={collapsed}
          onToggleCollapse={toggle}
          onNavigate={handleNavigate}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}
      header={
        <WorkspaceTopbar
          view={activeNav}
          onNavigate={handleNavigate}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
          shortcutLabel={shortcutLabel}
        />
      }
    >
      <div
        className={cn(
          'mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-10 lg:pt-10 xl:px-12',
          view === 'projects' && !detailProject && selectedCount > 0 ? 'pb-24' : 'pb-12',
        )}
      >
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        <UndoNotice
          notice={
            pendingDelete
              ? {
                  key: pendingDelete.key,
                  message: pendingDelete.message,
                  undoLabel: pendingDelete.undoLabel,
                }
              : null
          }
          onUndo={handleUndoDelete}
          onExpire={handleUndoExpire}
        />

        <BatchActionDock
          selectedCount={view === 'projects' && !detailProject ? selectedCount : 0}
          allArchived={allSelectedArchived}
          suppressed={pendingDelete !== null}
          onToggleArchive={handleBatchToggleArchive}
          onDelete={handleBatchDelete}
          onClear={clearSelection}
        />

        <p className="mb-3 text-xs leading-5 text-admin-ink-muted lg:hidden">
          本地预览：示例数据仅保存在当前会话，刷新即重置。
        </p>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0">
            <h1
              ref={headingRef}
              id="admin-view-title"
              tabIndex={-1}
              className="font-display text-3xl font-semibold tracking-tight text-admin-ink outline-none"
            >
              {detailProject ? '项目详情' : VIEW_LABELS[view]}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-admin-ink-muted">
              {detailProject
                ? '查看项目详情、进度与相关动态；编辑、归档或删除后会即时反映到列表、概览与活动记录。'
                : VIEW_DESCRIPTIONS[view]}
            </p>
          </div>
          {(view === 'workflows' || view === 'design-points') && !detailProject ? (
            <div className="flex flex-wrap items-center gap-2">
              {view === 'workflows' ? (
                <Button variant="outline" size="sm" onClick={() => handleNavigate('design-points')}>
                  浏览设计点
                  <ChevronRight aria-hidden className="size-4" />
                </Button>
              ) : (
                <Button variant="outline" size="sm" onClick={() => handleNavigate('workflows')}>
                  查看流程门禁
                  <ChevronRight aria-hidden className="size-4" />
                </Button>
              )}
              <Link
                to="/model"
                viewTransition
                className={buttonClassName({ variant: 'ghost', size: 'sm' })}
              >
                设计模型
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>
          ) : view !== 'activity' ? (
            <Button ref={primaryActionRef} onClick={openCreateDialog}>
              <Plus aria-hidden className="size-4" />
              新建项目
            </Button>
          ) : null}
          {/* 活动是纯记录视图，页头不放主 CTA——「每屏一个实心主按钮」的前提是它确实是该屏的主操作 */}
        </div>

        {detailProject ? (
          <ProjectDetail
            project={detailProject}
            activities={activities}
            onBack={handleCloseDetail}
            onEdit={openEditDialog}
            onToggleArchive={handleToggleArchive}
            onDelete={handleDeleteProject}
          />
        ) : view === 'overview' ? (
          <>
            <div className="mt-10 min-w-0 sm:mt-12">
              <StatusOverview projects={projects} onSelectFilter={handleSelectOverviewFilter} />
            </div>

            <div className="mt-8 grid items-stretch gap-6 sm:mt-10 xl:grid-cols-3 xl:gap-8">
              <section
                aria-labelledby="recent-projects-title"
                className="flex min-w-0 flex-col rounded-lg border border-admin-line bg-admin-surface shadow-admin-card xl:col-span-2"
              >
                <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <h2
                      id="recent-projects-title"
                      className="font-display text-sm font-semibold tracking-tight text-admin-ink"
                    >
                      最近项目
                    </h2>
                    <span className="rounded-sm bg-admin-well px-1.5 py-0.5 font-mono text-xs leading-4 tabular-nums text-admin-ink-muted">
                      {projects.length}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigate('projects')}
                  >
                    全部
                    <ChevronRight aria-hidden className="size-3.5" />
                  </Button>
                </div>

                <div className="min-w-0 flex-1">
                  <ProjectList
                    projects={overviewProjects}
                    {...projectListHandlers}
                    columnLabels
                    emptyTitle="还没有项目"
                    emptyDescription="创建第一条示例项目，即可在此查看状态与进度。"
                    emptyAction={
                      <Button size="sm" onClick={openCreateDialog}>
                        <Plus aria-hidden className="size-4" />
                        新建项目
                      </Button>
                    }
                  />
                </div>
              </section>

              {/* 与最近项目同为白卡：大面积中性面只用 surface 纸面 + 1px 边线 + 卡片影，
                  well 只留给计数徽标 / 进度轨等小面积凹槽（无边框的 well 大面板会读成脏灰块） */}
              <section
                aria-labelledby="activity-title"
                className="flex min-w-0 flex-col rounded-lg border border-admin-line bg-admin-surface shadow-admin-card"
              >
                <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <h2
                      id="activity-title"
                      className="font-display text-sm font-semibold tracking-tight text-admin-ink"
                    >
                      最近活动
                    </h2>
                    <span className="rounded-sm bg-admin-well px-1.5 py-0.5 font-mono text-xs leading-4 tabular-nums text-admin-ink-muted">
                      {activities.length}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleNavigate('activity')}>
                    全部
                    <ChevronRight aria-hidden className="size-3.5" />
                  </Button>
                </div>
                <ol className="min-w-0 flex-1 divide-y divide-admin-line">
                  {visibleActivities.map((item) => {
                    const targetProject = projectByName.get(item.target)
                    return (
                      <li key={item.id} className="flex items-start gap-3 px-5 py-3">
                        <ActivityAvatar actor={item.actor} className="mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-sm leading-5 wrap-anywhere text-admin-ink-muted">
                            <span className="font-medium text-admin-ink">{item.actor}</span>
                            {` ${item.action} `}
                            {targetProject ? (
                              <button
                                type="button"
                                onClick={() => handleOpenDetail(targetProject)}
                                className="rounded-sm font-medium text-admin-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                              >
                                {item.target}
                              </button>
                            ) : (
                              <span className="font-medium text-admin-ink">{item.target}</span>
                            )}
                          </p>
                          <p className="mt-0.5 text-xs leading-4 tabular-nums text-admin-ink-subtle">
                            {item.time}
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </section>
            </div>

            <section
              aria-labelledby="guide-title"
              className="mt-12 grid min-w-0 gap-6 sm:mt-14 lg:grid-cols-3 lg:gap-8"
            >
              <div className="min-w-0 lg:col-span-2">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <h2
                      id="guide-title"
                      className="font-display text-sm font-semibold tracking-tight text-admin-ink"
                    >
                      模板使用说明
                    </h2>
                    <span className="font-mono text-xs text-admin-ink-subtle">3 步</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleNavigate('workflows')}>
                    完整流程规范
                    <ChevronRight aria-hidden className="size-3.5" />
                  </Button>
                </div>
                <Accordion
                  ariaLabel="模板使用说明"
                  headingAs="h3"
                  variant="flush"
                  items={GUIDE_ITEMS}
                />
              </div>
              {/* 签名元素：1:1 可交互实机标本——只属于这个产品的活组件，静态截图给不了 */}
              {SIGNATURE_SPECIMEN ? (
                <figure className="hidden min-w-0 lg:block">
                  <DesignCardPreview card={SIGNATURE_SPECIMEN} size="card" />
                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-1 text-xs">
                    <span className="text-admin-ink-muted">
                      实机标本 · {SIGNATURE_SPECIMEN.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleNavigate('design-points')}
                      className="shrink-0 font-medium text-admin-primary-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                    >
                      更多
                    </button>
                  </figcaption>
                </figure>
              ) : null}
            </section>
          </>
        ) : view === 'projects' ? (
          <section aria-labelledby="projects-title" className={cn(cardClass, 'mt-6 min-w-0')}>
            {/* 单行紧凑筛选工具条（op-filter-saved-view-toolbar）：搜索 + 分段切换 + 实时计数 */}
            <div className="flex flex-col gap-3 px-4 py-3.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <h2
                    id="projects-title"
                    tabIndex={-1}
                    className="font-display text-base font-semibold tracking-tight outline-none"
                  >
                    全部项目
                  </h2>
                  <span className="text-xs font-medium tabular-nums text-admin-ink-subtle">
                    {visibleProjects.length}
                  </span>
                </div>
                <SearchField
                  value={query}
                  onChange={setQuery}
                  placeholder="搜索项目名称或说明…"
                  ariaLabel="搜索项目"
                  className="w-full sm:w-64"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
                <SegmentedControl
                  ariaLabel="按状态筛选项目"
                  options={FILTER_OPTIONS}
                  value={filter}
                  onChange={setFilter}
                  optionClassName="px-2 sm:px-3"
                />
                {/* 未筛选时与标题计数重复，只在筛掉部分项目时显示 */}
                {visibleProjects.length !== projects.length ? (
                  <p className="shrink-0 text-xs text-admin-ink-muted">
                    显示{' '}
                    <span className="font-medium tabular-nums text-admin-ink">
                      {visibleProjects.length}
                    </span>{' '}
                    / <span className="tabular-nums">{projects.length}</span>
                  </p>
                ) : null}
              </div>
            </div>

            {hasActiveFilter ? (
              <div className="flex flex-wrap items-center gap-2 border-b border-admin-line bg-admin-well px-4 py-2 text-xs sm:px-5">
                <span className="text-admin-ink-muted">已启用筛选：</span>
                {filter !== 'all' ? (
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className="inline-flex items-center gap-1 rounded-full border border-admin-line-strong bg-admin-surface px-2.5 py-0.5 text-admin-ink transition-colors duration-fast hover:bg-admin-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                  >
                    <span>状态：{STATUS_META[filter].label}</span>
                    <X aria-hidden className="size-3 text-admin-ink-muted" />
                    <span className="sr-only">移除状态筛选</span>
                  </button>
                ) : null}
                {query.trim() !== '' ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="inline-flex items-center gap-1 rounded-full border border-admin-line-strong bg-admin-surface px-2.5 py-0.5 text-admin-ink transition-colors duration-fast hover:bg-admin-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                  >
                    <span>关键词：{query.trim()}</span>
                    <X aria-hidden className="size-3 text-admin-ink-muted" />
                    <span className="sr-only">移除关键词筛选</span>
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-auto rounded-sm font-medium text-admin-primary-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus"
                >
                  清除全部
                </button>
              </div>
            ) : null}

            {visibleProjects.length > 0 ? (
              <div className="flex items-center gap-4 border-b border-admin-line px-4 py-2 text-xs font-medium text-admin-ink-muted sm:px-5">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={someVisibleSelected ? 'mixed' : allVisibleSelected}
                    aria-label={allVisibleSelected ? '取消全选当前列表' : '全选当前列表'}
                    onClick={handleToggleSelectAll}
                    className={cn(
                      'grid size-4 shrink-0 place-items-center rounded-sm border transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-admin-focus',
                      allVisibleSelected || someVisibleSelected
                        ? 'border-admin-primary bg-admin-primary text-admin-on-primary'
                        : 'border-admin-line-strong bg-admin-field hover:border-admin-ink',
                    )}
                  >
                    {allVisibleSelected ? (
                      <Check aria-hidden className="size-3 stroke-2" />
                    ) : someVisibleSelected ? (
                      <Minus aria-hidden className="size-3 stroke-2" />
                    ) : null}
                  </button>
                  <span>项目</span>
                </div>
                <span className="hidden md:block md:w-28 md:shrink-0">更新</span>
                <span className="hidden md:block md:w-20 md:shrink-0">状态</span>
                <span className="hidden md:block md:w-28 md:shrink-0">进度</span>
                <span className="hidden md:block md:w-8 md:shrink-0">
                  <span className="sr-only">操作</span>
                </span>
              </div>
            ) : null}

            <ProjectList
              projects={visibleProjects}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              {...projectListHandlers}
              emptyTitle={projects.length === 0 ? '还没有项目' : '没有匹配的项目'}
              emptyDescription={
                projects.length === 0
                  ? '创建第一条项目，开始使用多选、筛选与状态管理。'
                  : '换一个关键词，或清除当前筛选条件查看全部项目。'
              }
              emptyAction={
                projects.length === 0 ? (
                  <Button size="sm" onClick={openCreateDialog}>
                    <Plus aria-hidden className="size-4" />
                    新建项目
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    清除筛选条件
                  </Button>
                )
              }
            />
          </section>
        ) : view === 'activity' ? (
          <ActivityView
            activities={activities}
            knownProjectNames={new Set(projects.map((project) => project.name))}
            onOpenProject={(projectName) => {
              const match = projects.find((project) => project.name === projectName)
              if (match) handleOpenDetail(match)
            }}
          />
        ) : view === 'workflows' ? (
          <WorkflowsView />
        ) : (
          <DesignPointsView />
        )}
      </div>

      <WorkspaceCommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        view={activeNav}
        onNavigate={handleNavigate}
        onCreateProject={openCreateDialog}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        projectCount={projects.length}
        activityCount={activities.length}
        onReset={handleResetDemo}
      />

      <ProjectFormDialog
        open={editor !== null}
        mode={editor?.mode === 'edit' ? 'edit' : 'create'}
        initial={editingProject}
        onClose={() => setEditor(null)}
        onSubmit={handleSaveProject}
      />
    </AppShell>
  )
}
