import { useNavigate } from 'react-router'
import {
  ArrowUpRight,
  Monitor,
  Moon,
  Palette,
  Plus,
  Settings2,
  Sun,
  type LucideIcon,
} from 'lucide-react'
import { CommandPalette, type CommandPaletteItem } from '@/components/ui/CommandPalette'
import { MODES, THEMES } from '@/constants/theme'
import { useTheme } from '@/hooks/useTheme'
import type { ThemeMode } from '@/types/theme'
import { NAV_ITEMS, type ViewId } from './adminData'

const MODE_ICONS: Record<ThemeMode, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

// 面板标签用的是「浅色 / 深色 / 跟随系统」，这里补上日常说法，输入「暗色」「夜间」「自动」也能命中
const MODE_KEYWORDS: Record<ThemeMode, string[]> = {
  light: ['light', '浅色', '亮色', '白天', '白色'],
  dark: ['dark', '深色', '暗色', '夜间', '黑夜', '黑色'],
  system: ['system', '跟随系统', '系统', '自动'],
}

interface WorkspaceCommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  view: ViewId
  onNavigate: (view: ViewId) => void
  onCreateProject: () => void
  onOpenSettings: () => void
}

/**
 * 工作台命令面板：把「导航 / 操作 / 外观」收进 ⌘K / Ctrl+K 一处检索，
 * 命令全部映射到真实动作（视图切换、新建项目、打开设置、切换主题与明暗、跳转门户页）。
 */
export function WorkspaceCommandPalette({
  open,
  onOpenChange,
  view,
  onNavigate,
  onCreateProject,
  onOpenSettings,
}: WorkspaceCommandPaletteProps) {
  const navigate = useNavigate()
  const { theme, mode, setTheme, setMode } = useTheme()

  const items: CommandPaletteItem[] = [
    ...NAV_ITEMS.map((item) => {
      const Icon = item.icon
      return {
        id: `view-${item.id}`,
        group: '导航',
        label: item.label,
        icon: <Icon aria-hidden className="size-4" />,
        keywords: ['view', 'page', 'go', item.id],
        hint: view === item.id ? '当前' : undefined,
        onSelect: () => onNavigate(item.id),
      }
    }),
    {
      id: 'create-project',
      group: '操作',
      label: '新建项目',
      icon: <Plus aria-hidden className="size-4" />,
      keywords: ['new', 'create', 'project', 'add'],
      onSelect: onCreateProject,
    },
    {
      id: 'open-settings',
      group: '操作',
      label: '打开设置',
      icon: <Settings2 aria-hidden className="size-4" />,
      keywords: ['settings', 'preferences', 'motion', 'data'],
      onSelect: onOpenSettings,
    },
    {
      id: 'open-portal',
      group: '操作',
      label: '查看门户页',
      icon: <ArrowUpRight aria-hidden className="size-4" />,
      keywords: ['portal', 'home', 'website'],
      onSelect: () => navigate('/', { viewTransition: true }),
    },
    ...THEMES.map((item) => ({
      id: `theme-${item.id}`,
      group: '外观',
      label: `主题：${item.label}`,
      icon: <Palette aria-hidden className="size-4" />,
      keywords: ['theme', 'appearance', item.id, item.hint],
      hint: theme === item.id ? '当前' : undefined,
      onSelect: () => setTheme(item.id),
    })),
    ...MODES.map((item) => {
      const Icon = MODE_ICONS[item.value]
      return {
        id: `mode-${item.value}`,
        group: '外观',
        label: `明暗：${item.label}`,
        icon: <Icon aria-hidden className="size-4" />,
        keywords: ['mode', 'appearance', item.value, ...MODE_KEYWORDS[item.value]],
        hint: mode === item.value ? '当前' : undefined,
        onSelect: () => setMode(item.value),
      }
    }),
  ]

  return (
    <CommandPalette
      open={open}
      onOpenChange={onOpenChange}
      items={items}
      label="命令面板"
      placeholder="搜索页面、操作或外观…"
      emptyTitle="没有匹配的命令"
      emptyDescription="试试「项目」「主题」或「设置」，或按 Esc 关闭。"
    />
  )
}
