import { Link } from 'react-router'
import { Menu, Search, Settings2 } from 'lucide-react'
import { BrandMark } from '@/components/common/BrandMark'
import { buttonClassName } from '@/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { AppearancePopover } from './AppearancePopover'
import { NAV_ITEMS, type ViewId } from './adminData'

interface WorkspaceTopbarProps {
  view: ViewId
  onNavigate: (view: ViewId) => void
  onOpenSettings: () => void
  onOpenCommand: () => void
  /** 命令面板快捷键提示：Mac 显示 ⌘K，其余显示 Ctrl K */
  shortcutLabel: string
}

/**
 * 顶栏内容：左侧桌面端命令面板触发器 / 窄屏品牌；右侧依次是门户链接（窄屏）、外观与夜间模式入口、导航菜单（窄屏）。
 * 当前视图名只由页面 H1 承担，不再重复面包屑。
 */
export function WorkspaceTopbar({
  view,
  onNavigate,
  onOpenSettings,
  onOpenCommand,
  shortcutLabel,
}: WorkspaceTopbarProps) {
  return (
    <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 xl:px-12">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="min-w-0 lg:hidden">
          <BrandMark />
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onOpenCommand}
          className="hidden h-8 w-56 items-center gap-2 rounded-md border border-admin-line bg-admin-field px-2.5 text-left text-xs text-admin-ink-muted transition-colors duration-fast hover:border-admin-line-strong hover:bg-admin-surface hover:text-admin-ink lg:inline-flex xl:w-64"
        >
          <Search aria-hidden className="size-3.5 shrink-0" />
          <span className="min-w-0 flex-1 truncate">搜索或跳转…</span>
          <kbd className="shrink-0 rounded-sm border border-admin-line bg-admin-surface px-1.5 py-0.5 font-mono text-xs leading-none text-admin-ink-muted">
            {shortcutLabel}
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <Link
          to="/"
          viewTransition
          className={buttonClassName({ variant: 'outline', size: 'sm', className: 'shrink-0 lg:hidden' })}
        >
          门户页
        </Link>

        <AppearancePopover onOpenSettings={onOpenSettings} />

        <DropdownMenu className="lg:hidden">
          <DropdownMenuTrigger variant="outline" size="icon" aria-label="打开导航菜单">
            <Menu aria-hidden className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuItem
              icon={<Search aria-hidden className="size-4" />}
              onSelect={onOpenCommand}
            >
              搜索或跳转
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>导航</DropdownMenuLabel>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <DropdownMenuItem
                  key={item.id}
                  icon={<Icon aria-hidden className="size-4" />}
                  aria-current={item.id === view ? 'page' : undefined}
                  onSelect={() => onNavigate(item.id)}
                >
                  {item.label}
                </DropdownMenuItem>
              )
            })}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              icon={<Settings2 aria-hidden className="size-4" />}
              onSelect={onOpenSettings}
            >
              设置
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
