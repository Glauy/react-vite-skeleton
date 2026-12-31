import { Monitor, Moon, Palette, Sun, type LucideIcon } from 'lucide-react'
import { ThemePicker } from '@/components/common/ThemePicker'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { MODES, MOTION_OPTIONS } from '@/constants/theme'
import { useMotion } from '@/hooks/useMotion'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import type { SurfaceId, ThemeMode } from '@/types/theme'

const MOTION_ITEMS = MOTION_OPTIONS.map((item) => ({ id: item.value, label: item.label }))

const MODE_ICONS: Record<ThemeMode, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const MODE_OPTIONS = MODES.map((item) => {
  const Icon = MODE_ICONS[item.value]
  return {
    id: item.value,
    label: item.label,
    // sm 以下只留文字，保证 320px 下三段等分不溢出
    icon: (
      <span className="hidden sm:inline-flex">
        <Icon aria-hidden className="size-4" />
      </span>
    ),
  }
})

/**
 * 工作台主题切换器：主题（色温 / 主色）与明暗（亮度方向）两个独立维度。
 * 主题网格复用 ThemePicker，与顶栏外观浮层、设置窗口保持同一套卡片与选中态。
 */
export function ThemeSwitcher({ className }: { surface?: SurfaceId; className?: string }) {
  const { mode, setMode } = useTheme()
  const { motion, setMotion } = useMotion()

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <fieldset>
        <legend className="flex items-center gap-2 text-sm font-medium text-ink">
          <Palette aria-hidden className="size-4 text-ink-muted" />
          主题
          <span className="font-normal text-ink-muted">（中性色温与主色）</span>
        </legend>
        <ThemePicker className="mt-3" />
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-ink">明暗</legend>
        <SegmentedControl
          ariaLabel="明暗模式"
          options={MODE_OPTIONS}
          value={mode}
          onChange={setMode}
          className="mt-3 w-full sm:w-auto"
          optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-3"
        />
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-ink">动效</legend>
        <p className="mt-1 text-xs leading-5 text-ink-muted">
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
    </div>
  )
}
