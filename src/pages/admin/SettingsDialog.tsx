import { useState } from 'react'
import {
  Database,
  Info,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Sparkles,
  Sun,
  type LucideIcon,
} from 'lucide-react'
import { ThemePicker } from '@/components/common/ThemePicker'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { SectionedDialog, type SectionedDialogSection } from '@/components/ui/SectionedDialog'
import { SITE } from '@/constants/site'
import { MODES, MOTION_OPTIONS, THEMES } from '@/constants/theme'
import { useMotion } from '@/hooks/useMotion'
import { useTheme } from '@/hooks/useTheme'
import type { ThemeMode } from '@/types/theme'
import { INITIAL_ACTIVITY_ITEMS, INITIAL_PROJECTS } from './adminData'

const MODE_ICONS: Record<ThemeMode, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const MODE_ITEMS = MODES.map((item) => {
  const Icon = MODE_ICONS[item.value]
  return {
    id: item.value,
    label: item.label,
    icon: <Icon aria-hidden className="size-4" />,
  }
})

const MOTION_ITEMS = MOTION_OPTIONS.map((item) => ({ id: item.value, label: item.label }))

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  projectCount: number
  activityCount: number
  onReset: () => void
}

/**
 * 工作台设置窗口：从侧栏底部 / 顶栏 / 命令面板打开。
 * 用双栏分区对话框承载——左栏切换「外观 / 动效 / 数据 / 关于」，右栏内容独立滚动：
 * 外观区提供真实组件渲染的实时预览；数据区把破坏性的重置操作隔离在底部，并经确认框二次确认。
 * 主题与明暗由顶栏「外观」小面板就近调节，这里提供同一套控件的完整版。
 * 设置即时生效，因此不设底部「完成」按钮：关闭走头部药丸键（含 Esc 键帽）、Esc 或遮罩。
 */
export function SettingsDialog({
  open,
  onOpenChange,
  projectCount,
  activityCount,
  onReset,
}: SettingsDialogProps) {
  const { mode, setMode } = useTheme()
  const { motion, setMotion } = useMotion()
  const [resetOpen, setResetOpen] = useState(false)

  const appearanceContent = (
    <div className="space-y-6">
      <fieldset>
        <legend className="text-sm font-medium text-admin-ink">主题</legend>
        <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
          决定中性色的冷暖与主色色相；只作用于工作台，门户页始终守住固定品牌色。
        </p>
        <ThemePicker className="mt-3" />
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-admin-ink">明暗</legend>
        <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
          只切换亮度方向，主题与表面不变。
        </p>
        <SegmentedControl
          ariaLabel="明暗模式"
          options={MODE_ITEMS}
          value={mode}
          onChange={setMode}
          className="mt-3 w-full sm:w-auto"
          optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-4"
        />
      </fieldset>

      <div>
        <p className="text-sm font-medium text-admin-ink">实时预览</p>
        <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
          下面是用当前主题与明暗渲染的真实组件，切换上方选项即刻换肤。
        </p>
        <div className="mt-3 rounded-lg border border-admin-line bg-admin-canvas p-3 sm:p-4">
          <div className="rounded-lg border border-admin-line bg-admin-surface p-3 shadow-admin-card">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-admin-ink">设计系统 2.0</p>
                <p className="mt-0.5 truncate text-xs text-admin-ink-muted">
                  统一三套主题、组件规格与文档示例。
                </p>
              </div>
              <Badge tone="primary">进行中</Badge>
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-admin-well">
                <div
                  className="h-full w-full origin-left rounded-full bg-admin-ink"
                  style={{ transform: 'scaleX(0.72)' }}
                />
              </div>
              <span className="text-xs font-medium tabular-nums text-admin-ink">72%</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button size="sm">新建项目</Button>
              <Button size="sm" variant="outline">
                编辑
              </Button>
              <Button size="sm" variant="ghost">
                归档
              </Button>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs leading-5 text-admin-ink-muted">更改即时生效并保存在本机，按 Esc 或点击右上角关闭。</p>
    </div>
  )

  const motionContent = (
    <div className="space-y-5">
      <fieldset>
        <legend className="text-sm font-medium text-admin-ink">动效偏好</legend>
        <p className="mt-1 max-w-lg text-xs leading-5 text-admin-ink-muted">
          减弱后保留全部内容与状态切换，只去掉位移、滚动揭示与长过渡。
        </p>
        <SegmentedControl
          ariaLabel="动效偏好"
          options={MOTION_ITEMS}
          value={motion}
          onChange={setMotion}
          className="mt-3 w-full sm:w-auto"
          optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-4"
        />
      </fieldset>
      <div className="rounded-lg border border-admin-line bg-admin-well px-4 py-3 text-xs leading-5 text-admin-ink-muted">
        <span className="font-medium text-admin-ink">
          当前：{motion === 'reduced' ? '减弱' : '跟随系统'}
        </span>
        <span aria-hidden className="mx-2">
          ·
        </span>
        浮层进出场、列表重排、数字补间与页面切换过渡都会遵守这个偏好。
      </div>
    </div>
  )

  const dataContent = (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-admin-ink">当前会话</p>
        <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
          示例项目与活动记录只保存在当前标签页，刷新页面即恢复初始示例。
        </p>
        <dl className="mt-4 grid grid-cols-2 divide-x divide-admin-line border-y border-admin-line">
          <div className="py-3 pr-4">
            <dt className="text-xs text-admin-ink-muted">示例项目</dt>
            <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-admin-ink">
              {projectCount}
            </dd>
          </div>
          <div className="py-3 pl-4">
            <dt className="text-xs text-admin-ink-muted">活动记录</dt>
            <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-admin-ink">
              {activityCount}
            </dd>
          </div>
        </dl>
      </div>

      {/* 破坏性操作与常规设置隔开，放在分区最底部 */}
      <div className="border-t border-admin-line pt-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-admin-ink">重置示例数据</p>
            <p className="mt-1 max-w-md text-xs leading-5 text-admin-ink-muted">
              恢复 {INITIAL_PROJECTS.length} 个示例项目与 {INITIAL_ACTIVITY_ITEMS.length}{' '}
              条示例动态，并清空待撤销项；当前会话中的修改会丢失。
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setResetOpen(true)}
            className="text-admin-danger hover:bg-admin-danger-soft"
          >
            <RotateCcw aria-hidden className="size-4" />
            重置示例数据
          </Button>
        </div>
      </div>
    </div>
  )

  const aboutContent = (
    <div className="space-y-4">
      <dl className="divide-y divide-admin-line border-y border-admin-line text-xs">
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-admin-ink-muted">版本</dt>
          <dd className="font-mono tabular-nums text-admin-ink">v{SITE.version}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-admin-ink-muted">表面</dt>
          <dd className="text-right text-admin-ink">Portal / Admin 两套独立令牌层</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-admin-ink-muted">工作台主题</dt>
          <dd className="text-right text-admin-ink">{THEMES.length} 套 · 各含浅色与暗色</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-admin-ink-muted">构建校验</dt>
          <dd className="text-right font-mono text-admin-ink">
            check:themes · check:ui · tsc · vite build
          </dd>
        </div>
      </dl>
      <p className="max-w-prose text-xs leading-5 text-admin-ink-muted">
        这个骨架同时包含门户页与工作台：两端共享基础原语与无障碍行为，颜色、字体、圆角与动效节奏由各自表面的令牌决定。
      </p>
    </div>
  )

  const sections: SectionedDialogSection[] = [
    {
      id: 'appearance',
      label: '外观',
      icon: <Palette aria-hidden className="size-4" />,
      description: '主题与明暗，右侧实时预览。',
      content: appearanceContent,
    },
    {
      id: 'motion',
      label: '动效',
      icon: <Sparkles aria-hidden className="size-4" />,
      description: '控制位移、过渡与揭示的节奏。',
      content: motionContent,
    },
    {
      id: 'data',
      label: '数据',
      icon: <Database aria-hidden className="size-4" />,
      description: '当前会话的示例数据与重置。',
      content: dataContent,
    },
    {
      id: 'about',
      label: '关于',
      icon: <Info aria-hidden className="size-4" />,
      description: '版本、表面边界与构建校验。',
      content: aboutContent,
    },
  ]

  return (
    <>
      <SectionedDialog
        open={open}
        onOpenChange={onOpenChange}
        title="设置"
        size="lg"
        sections={sections}
      />

      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="重置示例数据？"
        description="当前会话中的项目修改、新增与删除记录都会被丢弃，且无法撤销。"
        details={[
          `恢复 ${INITIAL_PROJECTS.length} 个示例项目与 ${INITIAL_ACTIVITY_ITEMS.length} 条示例动态`,
          '清空待撤销的删除记录、当前筛选与选中状态',
          '外观与动效偏好不受影响',
        ]}
        confirmLabel="重置示例数据"
        onConfirm={() => {
          onReset()
          setResetOpen(false)
        }}
      />
    </>
  )
}
