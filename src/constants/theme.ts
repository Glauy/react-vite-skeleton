import type { MotionPreference, ThemeId, ThemeMode } from '@/types/theme'

export const DEFAULT_THEME: ThemeId = 'studio-slate'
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
  inset: string
  accent: string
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
    inset: '#edf0f4',
    accent: '#1a376f',
    line: '#dde2e9',
  },
  dark: {
    canvas: '#0d1016',
    surface: '#141922',
    inset: '#1b212c',
    accent: '#9bb8ed',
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
    id: 'studio-slate',
    label: '晨曦石板',
    hint: '建筑冷白 / 炭黑单色',
    preview: {
      light: {
        canvas: '#fafbfc',
        surface: '#ffffff',
        inset: '#f1f4f8',
        accent: '#0d1117',
        line: '#e5e9ef',
      },
      dark: {
        canvas: '#080a0e',
        surface: '#0f1319',
        inset: '#0c1015',
        accent: '#eef2f6',
        line: '#1e2530',
      },
    },
  },
  {
    id: 'warm-editorial',
    label: '暖绒典藏',
    hint: '象牙画廊白，朱砂',
    preview: {
      light: {
        canvas: '#fcfbf8',
        surface: '#fefdfa',
        inset: '#f3efe7',
        accent: '#9d2d16',
        line: '#e6e0d6',
      },
      dark: {
        canvas: '#0d0a08',
        surface: '#16120f',
        inset: '#110d0b',
        accent: '#f08261',
        line: '#26201b',
      },
    },
  },
  {
    id: 'nordic-emerald',
    label: '北欧松墨',
    hint: '晨露纸白，森林翡翠',
    preview: {
      light: {
        canvas: '#fafbf9',
        surface: '#fdfefd',
        inset: '#eff3ee',
        accent: '#18543c',
        line: '#e2e7e1',
      },
      dark: {
        canvas: '#080f0c',
        surface: '#101a15',
        inset: '#0b1410',
        accent: '#6bc69b',
        line: '#1d2c24',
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
