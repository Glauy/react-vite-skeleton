import { Link } from 'react-router'
import { ChevronRight, Menu, Settings2 } from 'lucide-react'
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
import { NAV_ITEMS, VIEW_LABELS, type ViewId } from './adminData'

interface WorkspaceTopbarProps {
  view: ViewId
  onNavigate: (view: ViewId) => void
  onOpenSettings: () => void
}

/**
 * 顶栏内容：左侧桌面端面包屑 / 窄屏品牌；右侧放统一的外观与夜间模式小面板入口，
 * 窄屏额外提供门户链接与页面导航菜单（底部含「设置」弹窗入口）。
 */
export function WorkspaceTopbar({ view, onNavigate, onOpenSettings }: WorkspaceTopbarProps) {
  return (
    <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="min-w-0 lg:hidden">
          <BrandMark />
        </div>
        <nav aria-label="面包屑" className="hidden items-center gap-1.5 text-sm lg:flex">
          <span className="text-admin-ink-muted">工作台</span>
          <ChevronRight aria-hidden className="size-3.5 text-admin-ink-muted" />
          <span className="font-medium text-admin-ink">{VIEW_LABELS[view]}</span>
        </nav>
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
          <DropdownMenuContent align="end" className="w-48">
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
