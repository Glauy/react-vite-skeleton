import type { MouseEvent } from 'react'

/*
 * 浮层共享外观：Dialog / Sheet / SectionedDialog / CommandPalette 共用同一套扁平化面板语言——
 * 同平面头部（无分隔线、无图标块）、1px 发丝边框 + 浮层阴影、独立滚动的主体与底部操作区。
 * 只消费契约角色（raised / ink / line / selected / scrim / shadow-float），在 Portal 与 Admin 下自动换肤。
 */
export const overlayPanelClass =
  'flex flex-col overflow-hidden rounded-xl border border-line bg-raised text-ink shadow-float'

export const overlayHeaderClass = 'flex shrink-0 items-start justify-between gap-4 px-5 pt-5 sm:px-6 sm:pt-6'

export const overlayTitleClass =
  'font-display text-base leading-6 font-semibold tracking-tight text-ink'

export const overlayDescriptionClass = 'mt-1 text-sm leading-5 text-ink-muted'

export const overlayBodyClass =
  'min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6'

export const overlayFooterClass =
  'flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3.5 sm:px-6'

/*
 * 关闭控件：发丝描边的药丸键，左侧 X、右侧 Esc 键帽（窄屏隐藏键帽），
 * 把「可点」与「可按 Esc」合成一个现代浮层退出入口，替代裸露的角落 X。
 * 以 Button ghost 为底，仅覆盖几何与边框 / 文字色，保留按压与焦点环行为。
 */
export const overlayCloseButtonClass =
  'h-7 w-auto shrink-0 gap-1.5 rounded-full border-line px-2 text-ink-muted hover:border-line-strong hover:bg-selected hover:text-ink'

export const overlayCloseKeyClass = 'hidden font-mono text-xs leading-none font-normal sm:inline'

/**
 * 遮罩按下关闭：仅当按下目标就是遮罩本身且为鼠标左键时触发；
 * 阻止浏览器把焦点移到 body，关闭后的焦点归还才能回到原触发元素。
 */
export function handleBackdropMouseDown(
  event: MouseEvent<HTMLDivElement>,
  closeOnBackdrop: boolean,
  onDismiss: () => void,
) {
  if (event.button !== 0 || event.target !== event.currentTarget) return
  event.preventDefault()
  if (closeOnBackdrop) onDismiss()
}
