import {
  FolderKanban,
  GitBranch,
  History,
  LayoutDashboard,
  SwatchBook,
  type LucideIcon,
} from 'lucide-react'
import type { AccordionItem } from '@/components/ui/Accordion'
import type { BadgeTone } from '@/components/ui/Badge'
import type { SegmentedOption } from '@/components/ui/SegmentedControl'

export type ViewId = 'overview' | 'projects' | 'activity' | 'workflows' | 'design-points'
export type ProjectStatus = 'active' | 'review' | 'archived'
export type ProjectFilter = 'all' | ProjectStatus

export interface Project {
  id: string
  name: string
  summary: string
  owner: string
  updatedAt: string
  status: ProjectStatus
  progress: number
}

export interface ProjectFormValues {
  name: string
  status: ProjectStatus
  progress: number
  summary: string
}

export type ProjectEditor = { mode: 'create' } | { mode: 'edit'; projectId: string }

export interface ActivityItem {
  id: string
  actor: string
  action: string
  target: string
  time: string
}

export const VIEW_LABELS: Record<ViewId, string> = {
  overview: '概览',
  projects: '项目',
  activity: '活动',
  workflows: '流程',
  'design-points': '设计点',
}

export const VIEW_DESCRIPTIONS: Record<ViewId, string> = {
  overview: '查看状态分布、平均进度与最近动态。',
  projects: '筛选、批量管理与编辑项目。',
  activity: '当前会话内的操作记录。',
  workflows: '研发泳道、阶段门禁、双表面隔离边界与自动化校验闭环。',
  'design-points': '222 张真实设计点卡片：按维度与预览保真度（实机 / 专属蓝图 / 通用示意）分组，支持提示词体检、检索与实测审校。',
}

export const NAV_ITEMS: readonly { id: ViewId; label: string; icon: LucideIcon }[] = [
  { id: 'overview', label: '概览', icon: LayoutDashboard },
  { id: 'projects', label: '项目', icon: FolderKanban },
  { id: 'activity', label: '活动', icon: History },
  { id: 'workflows', label: '流程', icon: GitBranch },
  { id: 'design-points', label: '设计点', icon: SwatchBook },
]

/**
 * 业务状态只映射状态色家族（success / warning / danger）与中性色；
 * primary 只服务行动与选中（主按钮、侧栏指示条、链接），不得借作状态色——否则状态点会跟同行进度色混淆。
 */
export const STATUS_META: Record<ProjectStatus, { label: string; tone: BadgeTone }> = {
  active: { label: '进行中', tone: 'success' },
  review: { label: '待确认', tone: 'warning' },
  archived: { label: '已归档', tone: 'neutral' },
}

export const FILTER_OPTIONS: readonly SegmentedOption<ProjectFilter>[] = [
  { id: 'all', label: '全部' },
  { id: 'active', label: '进行中' },
  { id: 'review', label: '待确认' },
  { id: 'archived', label: '已归档' },
]

/** 示例项目只用于演示真实页面结构，落地新项目时整页替换 */
export const INITIAL_PROJECTS: readonly Project[] = [
  {
    id: 'design-system',
    name: '设计系统 2.0',
    summary: '统一三套主题、组件规格与文档示例。',
    owner: '林',
    updatedAt: '12 分钟前',
    status: 'active',
    progress: 72,
  },
  {
    id: 'workspace-home',
    name: '工作台首页改版',
    summary: '重构信息层级与项目列表的日常操作路径。',
    owner: '周',
    updatedAt: '1 小时前',
    status: 'review',
    progress: 90,
  },
  {
    id: 'component-docs',
    name: '组件文档补全',
    summary: '补充 Dialog、DropdownMenu 与表单校验示例。',
    owner: '陈',
    updatedAt: '昨天 16:40',
    status: 'active',
    progress: 45,
  },
  {
    id: 'mobile-pass',
    name: '移动端适配',
    summary: '侧栏导航收起与表单在窄屏下的布局。',
    owner: '苏',
    updatedAt: '3 天前',
    status: 'archived',
    progress: 100,
  },
  {
    id: 'onboarding',
    name: '新成员引导',
    summary: '从脚手架到第一张页面的十分钟路径。',
    owner: '何',
    updatedAt: '7 天前',
    status: 'active',
    progress: 30,
  },
]

/** 会话内示例动态的种子：与初始示例项目一一对应，之后由页面操作继续追加 */
export const INITIAL_ACTIVITY_ITEMS: readonly ActivityItem[] = [
  { id: 'a1', actor: '林夏', action: '更新了', target: '设计系统 2.0', time: '12 分钟前' },
  { id: 'a2', actor: '周舟', action: '请求确认', target: '工作台首页改版', time: '1 小时前' },
  { id: 'a3', actor: '陈默', action: '创建了', target: '组件文档补全', time: '昨天 16:40' },
  { id: 'a4', actor: '苏禾', action: '归档了', target: '移动端适配', time: '3 天前' },
  { id: 'a5', actor: '何川', action: '创建了', target: '新成员引导', time: '7 天前' },
]

export function matchesProjectQuery(
  project: Pick<Project, 'name' | 'summary'>,
  query: string,
) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return true
  return (
    project.name.toLowerCase().includes(normalized) ||
    project.summary.toLowerCase().includes(normalized)
  )
}

const inlineCodeClass = 'font-mono text-xs text-admin-ink'

export const GUIDE_ITEMS: readonly AccordionItem[] = [
  {
    id: 'identity',
    title: '替换项目身份',
    meta: '必需',
    content: (
      <p>
        修改 <code className={inlineCodeClass}>constants/site.ts</code>、
        <code className={inlineCodeClass}>index.html</code> 的标题与描述、
        <code className={inlineCodeClass}>package.json</code>
        ，再按{' '}
        <code className={inlineCodeClass}>docs/guides/01-getting-started.md</code>{' '}
        替换 Portal 与 Admin 示例页面及数据。
      </p>
    ),
  },
  {
    id: 'theme',
    title: '换主题或新增主题',
    meta: '主题',
    content: (
      <p>
        按 <code className={inlineCodeClass}>docs/reference/themes.md</code> 的方法推导色值：Admin 改{' '}
        <code className={inlineCodeClass}>admin.css</code>，Portal 改{' '}
        <code className={inlineCodeClass}>portal.css</code>，再同步文档与{' '}
        <code className={inlineCodeClass}>THEMES.preview</code>，运行{' '}
        <code className={inlineCodeClass}>npm run check:themes</code> 与{' '}
        <code className={inlineCodeClass}>npm run check:ui</code> 确认同步与对比度。
      </p>
    ),
  },
  {
    id: 'architecture',
    title: '扩展页面与业务模块',
    meta: '结构',
    content: (
      <p>
        页面放 <code className={inlineCodeClass}>pages/</code>
        ，业务按域垂直切片放{' '}
        <code className={inlineCodeClass}>features/&lt;模块&gt;/</code>，取数走{' '}
        <code className={inlineCodeClass}>hooks/</code>，跨模块复用组件再提升到{' '}
        <code className={inlineCodeClass}>components/common/</code>。
      </p>
    ),
  },
]
