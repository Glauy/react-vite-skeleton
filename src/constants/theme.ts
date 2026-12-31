import type { MotionPreference, ThemeId, ThemeMode } from '@/types/theme'

export const DEFAULT_THEME: ThemeId = 'sandstone'
export const DEFAULT_MODE: ThemeMode = 'system'
export const DEFAULT_MOTION: MotionPreference = 'system'

/* 存储 key 与 index.html 防闪烁脚本保持一致 */
export const THEME_STORAGE_KEY = 'ui-theme'
export const MODE_STORAGE_KEY = 'ui-mode'
export const MOTION_STORAGE_KEY = 'ui-motion'

/** 缩略预览色板：取值与 portal.css / admin.css / docs/reference/themes.md 同源 */
export interface ThemePreviewPalette {
  canvas: string
  surface: string
  well: string
  primary: string
  line: string
}

/** Portal 门户唯一固定品牌预览色板（不随 Admin 主题切换而变化） */
export const PORTAL_BRAND_PREVIEW: {
  light: ThemePreviewPalette
  dark: ThemePreviewPalette
} = {
  light: {
    canvas: '#f7f8fa',
    surface: '#fffefe',
    well: '#edf0f4',
    primary: '#1a376f',
    line: '#dde2e9',
  },
  dark: {
    canvas: '#0d1016',
    surface: '#141922',
    well: '#1b212c',
    primary: '#9bb8ed',
    line: '#252d3b',
  },
}

export interface ThemeMeta {
  id: ThemeId
  label: string
  hint: string
  /** Admin 工作台三套主题各自的浅 / 暗预览色板 */
  preview: {
    light: ThemePreviewPalette
    dark: ThemePreviewPalette
  }
}

export const THEMES: readonly ThemeMeta[] = [
  {
    id: 'sandstone',
    label: '砂岩晨曦',
    hint: '暖砂岩纸 / 靛蓝主色',
    preview: {
      light: {
        canvas: '#FDFAF6',
        surface: '#FEFDFC',
        well: '#EBE6DF',
        primary: '#17357E',
        line: '#D6D1CB',
      },
      dark: {
        canvas: '#0D0905',
        surface: '#14100B',
        well: '#060402',
        primary: '#95B7FB',
        line: '#36312C',
      },
    },
  },
  {
    id: 'ivory',
    label: '象牙典藏',
    hint: '象牙暖白 / 朱红主色',
    preview: {
      light: {
        canvas: '#FCFBF9',
        surface: '#FEFEFD',
        well: '#ECEBE7',
        primary: '#913900',
        line: '#D5D4D1',
      },
      dark: {
        canvas: '#0D0C0A',
        surface: '#141411',
        well: '#080705',
        primary: '#F18D61',
        line: '#343331',
      },
    },
  },
  {
    id: 'nordic-mist',
    label: '北欧雾灰',
    hint: '雾灰冷纸 / 翡翠主色',
    preview: {
      light: {
        canvas: '#F8FBFE',
        surface: '#FDFEFF',
        well: '#E3E8EE',
        primary: '#00502D',
        line: '#CDD3D9',
      },
      dark: {
        canvas: '#080B0F',
        surface: '#0F1216',
        well: '#030508',
        primary: '#6DC69E',
        line: '#2F3337',
      },
    },
  },
]

export const MODES: readonly { value: ThemeMode; label: string }[] = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '跟随系统' },
]

export const MOTION_OPTIONS: readonly { value: MotionPreference; label: string }[] = [
  { value: 'system', label: '跟随系统' },
  { value: 'reduced', label: '减弱' },
]

const THEME_IDS = THEMES.map((theme) => theme.id)
const THEME_MODES = MODES.map((mode) => mode.value)
const MOTION_VALUES = MOTION_OPTIONS.map((option) => option.value)

export function isThemeId(value: string): value is ThemeId {
  return THEME_IDS.includes(value as ThemeId)
}

export function isThemeMode(value: string): value is ThemeMode {
  return THEME_MODES.includes(value as ThemeMode)
}

export function isMotionPreference(value: string): value is MotionPreference {
  return MOTION_VALUES.includes(value as MotionPreference)
}
