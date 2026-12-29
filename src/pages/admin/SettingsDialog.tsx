import { RotateCcw, Settings2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { SITE } from '@/constants/site'
import { MODES, MOTION_OPTIONS, THEMES } from '@/constants/theme'
import { useMotion } from '@/hooks/useMotion'
import { useTheme } from '@/hooks/useTheme'

const MOTION_ITEMS = MOTION_OPTIONS.map((item) => ({ id: item.value, label: item.label }))

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  projectCount: number
  activityCount: number
  onReset: () => void
}

/**
 * 工作台设置对话框：从侧栏底部「设置」打开。
 * 集中管理动效偏好、当前会话示例数据重置与骨架信息；主题与夜间模式由顶栏统一小面板就近调节。
 */
export function SettingsDialog({
  open,
  onOpenChange,
  projectCount,
  activityCount,
  onReset,
}: SettingsDialogProps) {
  const { theme, mode } = useTheme()
  const { motion, setMotion } = useMotion()
  const currentTheme = THEMES.find((item) => item.id === theme) ?? THEMES[0]
  const modeLabel = MODES.find((item) => item.value === mode)?.label ?? mode

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="设置"
      description="工作台交互偏好、示例数据与骨架信息。"
      icon={<Settings2 aria-hidden className="size-4" />}
      size="md"
      footer={<Button onClick={() => onOpenChange(false)}>完成</Button>}
    >
      <div className="space-y-6">
        <section aria-labelledby="settings-motion-title">
          <h3
            id="settings-motion-title"
            className="font-display text-sm font-semibold tracking-tight text-admin-ink"
          >
            动效偏好
          </h3>
          <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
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
          <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-admin-line bg-admin-well px-3 py-2 text-xs">
            <span className="text-admin-ink-muted">当前外观（顶栏右上角可随时切换）</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-admin-ink">
              <span aria-hidden className="size-2 rounded-full bg-admin-accent" />
              {currentTheme.label} · {modeLabel}
            </span>
          </div>
        </section>

        <section aria-labelledby="settings-data-title" className="border-t border-admin-line pt-5">
          <div className="flex items-center justify-between gap-3">
            <h3
              id="settings-data-title"
              className="font-display text-sm font-semibold tracking-tight text-admin-ink"
            >
              示例数据
            </h3>
            <span className="text-xs text-admin-ink-muted">仅保存在当前会话</span>
          </div>
          <p className="mt-1.5 text-xs leading-5 text-admin-ink-muted">
            重置将恢复 5 个示例项目与 5 条示例动态，并清空待撤销项。
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <dl className="flex items-center gap-6">
              <div>
                <dt className="text-xs text-admin-ink-muted">当前项目</dt>
                <dd className="mt-0.5 font-display text-base font-medium tabular-nums text-admin-ink">
                  {projectCount}
                </dd>
              </div>
              <div className="border-l border-admin-line pl-6">
                <dt className="text-xs text-admin-ink-muted">当前活动</dt>
                <dd className="mt-0.5 font-display text-base font-medium tabular-nums text-admin-ink">
                  {activityCount}
                </dd>
              </div>
            </dl>
            <Button variant="outline" size="sm" onClick={onReset}>
              <RotateCcw aria-hidden className="size-4" />
              重置示例数据
            </Button>
          </div>
        </section>

        <section aria-labelledby="settings-about-title" className="border-t border-admin-line pt-5">
          <h3
            id="settings-about-title"
            className="font-display text-sm font-semibold tracking-tight text-admin-ink"
          >
            关于这个骨架
          </h3>
          <dl className="mt-3 divide-y divide-admin-line border-y border-admin-line text-xs">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-admin-ink-muted">版本</dt>
              <dd className="font-mono tabular-nums text-admin-ink">v{SITE.version}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-admin-ink-muted">表面</dt>
              <dd className="text-admin-ink">Portal / Admin 两套独立令牌层</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-admin-ink-muted">构建校验</dt>
              <dd className="text-right font-mono text-admin-ink">
                check:themes · check:ui · tsc · vite build
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </Dialog>
  )
}
