#!/usr/bin/env node
/**
 * 设计系统护栏（零依赖，build 前置执行）：
 * 1) 对比度：分别扫描 admin.css（3 套主题 × 浅/暗）与 portal.css（固定品牌 × 浅/暗）的允许配对。
 * 2) 表面隔离：两个表面的契约绑定完整且同名（--primary: var(--admin-primary) / var(--portal-primary)，禁止同义词翻译）、
 *    词表不混用（词表唯一来源见 scripts/token-registry.mjs）、取值确实分叉（品牌色 / 纸面 / 圆角 / 标题字体 / 软底比例），
 *    且 portal.css 禁止出现 [data-theme=]。
 * 3) 源码守卫：禁止裸色值、局部 --token、按主题 id 分支、!important 越界、未登记任意值、重复原语，
 *    以及跨表面误用令牌（Portal 文件不得出现 admin- 令牌或契约颜色类，Admin 文件不得出现 portal- 令牌，共享原语不得写表面专属令牌）。
 *
 * 例外登记在下方白名单中，并与 docs/reference/design-system.md「样式护栏与例外」保持一致。
 */
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import {
  CONTRACT_ROLES,
  CONTRACT_TOKENS,
  SURFACE_MOTION_ROLES,
  THEME_IDS,
  surfaceTokens,
} from './token-registry.mjs'

const root = process.cwd()
const errors = []
const fail = (message) => errors.push(message)

/* ---------- CSS 解析 ---------- */
function parseCssBlocks(source) {
  const blocks = []
  for (const match of source.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim().replace(/\s+/g, ' ')
    const decls = {}
    for (const part of match[2].split(';')) {
      const index = part.indexOf(':')
      if (index < 0) continue
      const rawKey = part.slice(0, index).trim().toLowerCase()
      if (!rawKey.startsWith('--')) continue
      decls[rawKey.slice(2)] = part.slice(index + 1).trim().replace(/\s+/g, ' ')
    }
    if (Object.keys(decls).length > 0) blocks.push({ selector, decls })
  }
  return blocks
}

const adminCss = readFileSync(path.join(root, 'src/styles/admin.css'), 'utf8')
const portalCss = readFileSync(path.join(root, 'src/styles/portal.css'), 'utf8')
const foundationCss = readFileSync(path.join(root, 'src/styles/foundation.css'), 'utf8')
const adminBlocks = parseCssBlocks(adminCss)
const portalBlocks = parseCssBlocks(portalCss)

/* ---------- 令牌词表（唯一来源：scripts/token-registry.mjs） ---------- */
const ADMIN_TOKENS = surfaceTokens('admin')
const PORTAL_TOKENS = surfaceTokens('portal')

function blocksForTheme(blocks, id, mode) {
  return blocks.filter((block) => {
    if (!block.selector.includes(`[data-theme='${id}']`)) return false
    const isDark = /\.dark/.test(block.selector)
    return mode === 'dark' ? isDark : !isDark
  })
}

function readSurfaceTokens(blocks, sourceName, id, mode, expectedKeys) {
  const matched = blocksForTheme(blocks, id, mode)
  if (matched.length === 0) {
    fail(`${sourceName}: 缺少 ${id} × ${mode} 块`)
    return {}
  }
  const decls = Object.assign({}, ...matched.map((block) => block.decls))
  for (const token of expectedKeys) {
    if (!(token in decls)) fail(`${sourceName}: ${id} × ${mode} 缺少 --${token}`)
  }
  for (const key of Object.keys(decls)) {
    if (!expectedKeys.includes(key)) fail(`${sourceName}: ${id} × ${mode} 多出 --${key}（两个表面的词表不得混用）`)
  }
  return decls
}

if (/\[data-theme\s*=/.test(portalCss)) {
  fail('portal.css: Portal 门户必须守住单一品牌体系，禁止声明 [data-theme=...] 主题分支')
}

const PORTAL_MOTION_KEYS = SURFACE_MOTION_ROLES.map((role) => `portal-${role}`)

function readDeclGroup(matched, sourceName, groupLabel, expectedKeys, ignoredKeys = null) {
  if (matched.length === 0) {
    fail(`${sourceName}: 缺少 ${groupLabel} 块`)
    return {}
  }
  const decls = Object.assign({}, ...matched.map((block) => block.decls))
  for (const token of expectedKeys) {
    if (!(token in decls)) fail(`${sourceName}: ${groupLabel} 缺少 --${token}`)
  }
  for (const key of Object.keys(decls)) {
    if (ignoredKeys?.has(key)) continue
    if (!expectedKeys.includes(key)) fail(`${sourceName}: ${groupLabel} 多出 --${key}（两个表面的词表不得混用）`)
  }
  return decls
}

const admin = {}
for (const id of THEME_IDS) {
  admin[id] = {
    light: readDeclGroup(blocksForTheme(adminBlocks, id, 'light'), 'admin.css', `${id} × light`, ADMIN_TOKENS),
    dark: readDeclGroup(blocksForTheme(adminBlocks, id, 'dark'), 'admin.css', `${id} × dark`, ADMIN_TOKENS),
  }
}

const portalLightIgnored = new Set([...CONTRACT_TOKENS, ...PORTAL_MOTION_KEYS])
const portal = {
  light: readDeclGroup(
    portalBlocks.filter((block) => block.selector.includes("[data-surface='portal']") && !/\.dark/.test(block.selector)),
    'portal.css',
    'brand × light',
    PORTAL_TOKENS,
    portalLightIgnored,
  ),
  dark: readDeclGroup(
    portalBlocks.filter((block) => block.selector.includes("[data-surface='portal']") && /\.dark/.test(block.selector)),
    'portal.css',
    'brand × dark',
    PORTAL_TOKENS,
  ),
}

/* ---------- 契约绑定检查 ---------- */
function contractBlock(blocks, selector) {
  return Object.assign({}, ...blocks.filter((block) => block.selector === selector).map((block) => block.decls))
}
const adminContract = contractBlock(adminBlocks, ':root')
const portalContract = contractBlock(portalBlocks, "[data-surface='portal']")
for (const token of CONTRACT_TOKENS) {
  if (!(token in adminContract)) fail(`admin.css: :root 契约绑定缺少 --${token}`)
  if (!(token in portalContract)) fail(`portal.css: [data-surface='portal'] 契约绑定缺少 --${token}`)
}
for (const [key, value] of Object.entries(adminContract)) {
  if (key.startsWith('admin-')) continue
  if (
    !value.startsWith('var(--admin-') &&
    !value.startsWith('var(--stack-') &&
    !value.startsWith('var(--ease-') &&
    !/^\d+px$/.test(value)
  ) {
    fail(`admin.css: 契约 --${key} 绑定值 ${value} 必须引用 Admin 令牌、地基原语（字体 / 缓动）或像素值`)
  }
}
for (const [key, value] of Object.entries(portalContract)) {
  if (key.startsWith('portal-')) continue
  if (
    !value.startsWith('var(--portal-') &&
    !value.startsWith('var(--stack-') &&
    !value.startsWith('var(--ease-') &&
    !/^\d+px$/.test(value)
  ) {
    fail(`portal.css: 契约 --${key} 绑定值 ${value} 必须引用 Portal 令牌、地基原语（字体 / 缓动）或像素值`)
  }
}
// 同名绑定：契约角色只能绑定到同名的表面令牌，禁止同义词翻译（例如 --primary: var(--portal-brand)）
for (const role of CONTRACT_ROLES) {
  for (const [surface, contract] of [['admin', adminContract], ['portal', portalContract]]) {
    const expected = `var(--${surface}-${role})`
    if (contract[role] !== expected) {
      fail(`${surface}.css: 契约 --${role} 必须同名绑定 ${expected}（当前：${contract[role] ?? '缺失'}）`)
    }
  }
}

/* ---------- 对比度 ---------- */
function luminance(hex) {
  const channels = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}
function contrast(a, b) {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}
// 把半透明的 *-soft 叠在给定表面上的等效色（sRGB 近似；真实渲染另由浏览器验证兜底）
function composite(base, overlay, alpha) {
  const toRgb = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
  const rgb = toRgb(base).map((value, i) => Math.round(value * (1 - alpha) + toRgb(overlay)[i] * alpha))
  return `#${rgb.map((value) => value.toString(16).padStart(2, '0')).join('')}`
}

const TEXT_MIN = 4.5
const NON_TEXT_MIN = 3
const CONTRAST_CHECKS = []

function checkPair(label, decls, fg, bg, min) {
  const fgHex = decls[fg]
  const bgHex = decls[bg]
  if (!fgHex || !bgHex) {
    fail(`${label} 缺少 ${fg} 或 ${bg}`)
    return
  }
  const value = contrast(fgHex, bgHex)
  CONTRAST_CHECKS.push(value)
  if (value < min) {
    fail(`对比度不足: ${label} ${fg} on ${bg} = ${value.toFixed(2)}:1（要求 ≥ ${min}:1）`)
  }
}
function checkSoft(label, decls, fg, surface, alpha) {
  const soft = composite(decls[surface], decls[fg], alpha)
  const value = contrast(decls[fg], soft)
  CONTRAST_CHECKS.push(value)
  if (value < TEXT_MIN) {
    fail(`对比度不足: ${label} ${fg} on ${fg}-soft / ${surface} = ${value.toFixed(2)}:1（要求 ≥ ${TEXT_MIN}:1）`)
  }
}

/* Admin：沿用工作台允许配对矩阵 */
const ADMIN_SURFACES = ['admin-canvas', 'admin-surface', 'admin-raised', 'admin-field', 'admin-well', 'admin-subtle', 'admin-selected', 'admin-sidebar']
const ADMIN_SOFT_SURFACES = ['admin-surface', 'admin-canvas', 'admin-raised', 'admin-field', 'admin-well', 'admin-subtle']
const ADMIN_TEXT_FG = ['admin-ink', 'admin-ink-muted', 'admin-ink-subtle', 'admin-primary-text', 'admin-success', 'admin-warning', 'admin-danger', 'admin-info']
const ADMIN_SOFT_FG = ['admin-primary-text', 'admin-success', 'admin-warning', 'admin-danger', 'admin-info']

for (const id of THEME_IDS) {
  for (const mode of ['light', 'dark']) {
    const decls = admin[id][mode]
    const label = `admin × ${id} × ${mode}`
    const alpha = Number.parseFloat(decls['admin-soft-mix']) / 100
    for (const surface of ADMIN_SURFACES) {
      for (const fg of ADMIN_TEXT_FG) checkPair(label, decls, fg, surface, TEXT_MIN)
    }
    for (const bg of ['admin-primary', 'admin-primary-hover']) checkPair(label, decls, 'admin-on-primary', bg, TEXT_MIN)
    for (const bg of ['admin-danger', 'admin-danger-hover']) checkPair(label, decls, 'admin-on-danger', bg, TEXT_MIN)
    for (const fg of ADMIN_SOFT_FG) {
      for (const surface of ADMIN_SOFT_SURFACES) checkSoft(label, decls, fg, surface, alpha)
    }
    for (const bg of ['admin-canvas', 'admin-surface']) checkPair(label, decls, 'admin-focus', bg, NON_TEXT_MIN)
    for (const bg of ['admin-canvas', 'admin-surface', 'admin-raised', 'admin-field', 'admin-well']) {
      checkPair(label, decls, 'admin-line-strong', bg, NON_TEXT_MIN)
    }
  }
}

/* Portal：编辑式表面允许配对矩阵 */
const PORTAL_SURFACES = ['portal-canvas', 'portal-surface', 'portal-well', 'portal-selected', 'portal-primary-container', 'portal-tertiary-container']
const PORTAL_TEXT_FG = [
  'portal-ink', 'portal-ink-muted', 'portal-ink-subtle', 'portal-primary-text', 'portal-tertiary',
  'portal-success', 'portal-warning', 'portal-danger', 'portal-info',
]
const PORTAL_SOFT_FG = ['portal-primary-text', 'portal-tertiary', 'portal-success', 'portal-warning', 'portal-danger', 'portal-info']
const PORTAL_SOFT_SURFACES = ['portal-canvas', 'portal-surface']

for (const mode of ['light', 'dark']) {
  const decls = portal[mode]
  const label = `portal × brand × ${mode}`
  const alpha = Number.parseFloat(decls['portal-soft-mix']) / 100
  for (const surface of PORTAL_SURFACES) {
    for (const fg of PORTAL_TEXT_FG) checkPair(label, decls, fg, surface, TEXT_MIN)
  }
  for (const bg of ['portal-primary', 'portal-primary-hover']) checkPair(label, decls, 'portal-on-primary', bg, TEXT_MIN)
  checkPair(label, decls, 'portal-on-primary-container', 'portal-primary-container', TEXT_MIN)
  checkPair(label, decls, 'portal-on-tertiary-container', 'portal-tertiary-container', TEXT_MIN)
  for (const bg of ['portal-danger', 'portal-danger-hover']) checkPair(label, decls, 'portal-on-danger', bg, TEXT_MIN)
  for (const bg of ['portal-canvas', 'portal-surface']) {
    checkPair(label, decls, 'portal-focus', bg, NON_TEXT_MIN)
    checkPair(label, decls, 'portal-line-strong', bg, NON_TEXT_MIN)
  }
  checkPair(label, decls, 'portal-line-strong', 'portal-well', NON_TEXT_MIN)
  for (const fg of ['portal-on-inverse', 'portal-on-inverse-soft']) {
    checkPair(label, decls, fg, 'portal-inverse-surface', TEXT_MIN)
  }
  for (const fg of PORTAL_SOFT_FG) {
    for (const surface of PORTAL_SOFT_SURFACES) checkSoft(label, decls, fg, surface, alpha)
  }
}

/* ---------- 表面分叉检查：两套令牌不能只是改个前缀 ---------- */
const DIVERGENCE_RULES = [
  ['主色（admin primary vs portal primary）', 'admin-primary', 'portal-primary'],
  ['主色文字（admin primary-text vs portal primary-text）', 'admin-primary-text', 'portal-primary-text'],
  ['页面底色（admin canvas vs portal canvas）', 'admin-canvas', 'portal-canvas'],
  ['卡片表面（admin surface vs portal surface）', 'admin-surface', 'portal-surface'],
  ['软底混合比例（admin soft-mix vs portal soft-mix）', 'admin-soft-mix', 'portal-soft-mix'],
]
for (const id of THEME_IDS) {
  for (const mode of ['light', 'dark']) {
    for (const [label, adminKey, portalKey] of DIVERGENCE_RULES) {
      const a = (admin[id][mode][adminKey] ?? '').toLowerCase()
      const p = (portal[mode][portalKey] ?? '').toLowerCase()
      if (a === p) fail(`表面未分叉: ${id} × ${mode} ${label} 取值相同（${a}）`)
    }
  }
}
if (adminContract['surface-radius-md'] === portalContract['surface-radius-md']) {
  fail('表面未分叉: Admin 与 Portal 的圆角档位相同（rounded-md 必须解析为不同值）')
}
if (adminContract['surface-display-font'] === portalContract['surface-display-font']) {
  fail('表面未分叉: Admin 与 Portal 的标题字体相同（font-display 必须解析为不同字体）')
}
// 动效契约同样按表面分叉：同一共享原语在两边节奏不同、行为一致
if (adminContract['duration-base'] === portalContract['duration-base']) {
  fail('表面未分叉: Admin 与 Portal 的动效基础时长相同（--duration-base 必须解析为不同值）')
}
if (adminContract['ease-enter'] === portalContract['ease-enter']) {
  fail('表面未分叉: Admin 与 Portal 的入场缓动相同（--ease-enter 必须解析为不同值）')
}
// foundation.css 不得出现语义颜色值（只放原语与契约映射）
if (/--(?:admin|portal)-[a-z-]+\s*:\s*#/.test(foundationCss)) {
  fail('foundation.css: 语义颜色令牌必须留在 admin.css / portal.css，不得写进共享地基')
}
// 表面专属工具类由各自表面文件注册：foundation.css 只注册契约角色
if (/--(?:color-(?:admin|portal)-|text-portal-)[a-z0-9-]*\s*:|--font-editorial\s*:/.test(foundationCss)) {
  fail('foundation.css: 不得注册表面专属工具类（admin-* / portal-* / text-portal-* / font-editorial 各自放在 admin.css / portal.css）')
}
if (!/--color-admin-canvas\s*:/.test(adminCss) || !/--color-portal-canvas\s*:/.test(portalCss)) {
  fail('表面工具类注册缺失: admin.css 必须注册 --color-admin-*，portal.css 必须注册 --color-portal-*')
}
// 动画令牌含 var(--duration-* / --ease-*) 引用，必须 inline 才能在元素所在表面求值；时长一律取契约而非写死毫秒
const animationsRaw = readFileSync(path.join(root, 'src/styles/animations.css'), 'utf8')
const animationsClean = animationsRaw.replace(/\/\*[\s\S]*?\*\//g, '')
for (const block of animationsClean.matchAll(/(@theme\s+(?:inline\s+)?)\{([^{}]*)\}/g)) {
  if (!block[2].includes('--animate-')) continue
  if (!block[1].includes('inline')) {
    fail('animations.css: --animate-* 必须声明在 @theme inline 中（普通 @theme 会在 :root 把时长 / 缓动求值成 Admin 的值）')
  }
  for (const decl of block[2].matchAll(/--animate-([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    if (!decl[2].includes('var(--duration-')) {
      fail(`animations.css: --animate-${decl[1]} 时长必须引用契约 var(--duration-*)，不得写死毫秒（当前：${decl[2].trim()}）`)
    }
  }
}

/* ---------- 色彩方向下限护栏（防发闷画布 / 胶囊汤软底 / 模板默认色回流） ---------- */
function hslLightness(hex) {
  const channels = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
  return ((Math.max(...channels) + Math.min(...channels)) / 2) * 100
}
const STARTER_CLICHE_HEX = ['#2563eb', '#f8fafc', '#f1f5f9', '#e2e8f0', '#334155']
for (const [name, source] of [['admin.css', adminCss], ['portal.css', portalCss]]) {
  const hits = STARTER_CLICHE_HEX.filter((hex) => source.toLowerCase().includes(hex))
  if (hits.length >= 2) {
    fail(`模板默认色回流: ${name} 同时出现默认 Tailwind 色值 ${hits.join(', ')}`)
  }
}
for (const id of THEME_IDS) {
  const adminLightL = hslLightness(admin[id].light['admin-canvas'])
  if (adminLightL < 97.5) {
    fail(`画布发闷: admin × ${id} × light 画布亮度为 ${adminLightL.toFixed(1)}%（要求 ≥ 97.5%）`)
  }
  for (const [mode, cap] of [['light', 10], ['dark', 15]]) {
    const value = Number.parseFloat(admin[id][mode]['admin-soft-mix'])
    if (value > cap) {
      fail(`软底过重: admin × ${id} × ${mode} --admin-soft-mix = ${value}%（要求 ≤ ${cap}%）`)
    }
  }
}
{
  const portalLightL = hslLightness(portal.light['portal-canvas'])
  if (portalLightL < 95.5) {
    fail(`纸面发闷: portal × brand × light 纸面亮度为 ${portalLightL.toFixed(1)}%（要求 ≥ 95.5%）`)
  }
  for (const [mode, cap] of [['light', 12], ['dark', 18]]) {
    const value = Number.parseFloat(portal[mode]['portal-soft-mix'])
    if (value > cap) {
      fail(`软底过重: portal × brand × ${mode} --portal-soft-mix = ${value}%（要求 ≤ ${cap}%）`)
    }
  }
}

/* ---------- 工作台配色结构护栏（主题必须是真主题：材质可分、主色成形、台阶可读、三级文字不塌） ---------- */
function hexToOklch(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const hue = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360
  return { L: L * 100, C: Math.hypot(A, B), h: hue, a: A * 100, b: B * 100 }
}
function hueDistance(a, b) {
  const d = Math.abs(a - b) % 360
  return d > 180 ? 360 - d : d
}
function neutralDeltaE(a, b) {
  const A = hexToOklch(a)
  const B = hexToOklch(b)
  return Math.hypot(A.L - B.L, A.a - B.a, A.b - B.b)
}
// 中性面彩度上限：大面积表面读作中性纸白（well / line 允许略高一点温度，暗色表面允许略高一点材质色）
const NEUTRAL_CHROMA_CAPS = {
  light: {
    'admin-canvas': 0.008,
    'admin-surface': 0.004,
    'admin-field': 0.008,
    'admin-subtle': 0.012,
    'admin-sidebar': 0.012,
    'admin-well': 0.015,
    'admin-line': 0.015,
  },
  dark: {
    'admin-canvas': 0.014,
    'admin-surface': 0.014,
    'admin-field': 0.014,
    'admin-subtle': 0.014,
    'admin-sidebar': 0.014,
    'admin-well': 0.016,
    'admin-line': 0.016,
  },
}
for (const id of THEME_IDS) {
  for (const mode of ['light', 'dark']) {
    const decls = admin[id][mode]
    const label = `admin × ${id} × ${mode}`
    const primary = hexToOklch(decls['admin-primary'])
    const ink = hexToOklch(decls['admin-ink'])
    if (primary.C < 0.09) fail(`主色发灰: ${label} admin-primary 彩度 C = ${primary.C.toFixed(3)}（要求 ≥ 0.09）`)
    if (primary.C - ink.C < 0.07) {
      fail(`主色与墨色未拉开: ${label} 主色彩度 ${primary.C.toFixed(3)} − 墨色彩度 ${ink.C.toFixed(3)} < 0.07`)
    }
    for (const status of ['success', 'warning', 'danger', 'info']) {
      const diff = hueDistance(primary.h, hexToOklch(decls[`admin-${status}`]).h)
      if (diff < 30) fail(`主色 / 状态撞色: ${label} admin-primary 与 admin-${status} 色相差 ${diff.toFixed(0)}°（要求 ≥ 30°）`)
    }
    // 状态色彼此可分：色相拉开 ≥ 40°，或明度差 ≥ 15（防「橄榄绿 success 与琥珀 warning 同为土色深」这类近色深）
    const statusColors = ['success', 'warning', 'danger', 'info'].map((name) => ({
      name,
      ...hexToOklch(decls[`admin-${name}`]),
    }))
    for (let i = 0; i < statusColors.length; i += 1) {
      for (let j = i + 1; j < statusColors.length; j += 1) {
        const a = statusColors[i]
        const b = statusColors[j]
        const gap = hueDistance(a.h, b.h)
        const lightGap = Math.abs(a.L - b.L)
        if (gap < 40 && lightGap < 15) {
          fail(`状态色彼此难辨: ${label} ${a.name} 与 ${b.name} 色相差 ${gap.toFixed(0)}°（< 40°）且明度差 ${lightGap.toFixed(1)}（< 15）`)
        }
      }
    }
    const textGap = Math.abs(hexToOklch(decls['admin-ink-muted']).L - hexToOklch(decls['admin-ink-subtle']).L)
    if (textGap < 6) fail(`文字三级塌缩: ${label} ink-muted 与 ink-subtle 明度差 ${textGap.toFixed(1)}（要求 ≥ 6）`)
    const lineContrast = contrast(decls['admin-line'], decls['admin-surface'])
    const minLine = mode === 'light' ? 1.4 : 1.35
    if (lineContrast < minLine) {
      fail(`边线过弱: ${label} admin-line / admin-surface = ${lineContrast.toFixed(2)}:1（要求 ≥ ${minLine}:1）`)
    }
    const lineRaised = contrast(decls['admin-line'], decls['admin-raised'])
    if (lineRaised < 1.3) fail(`浮层边线过弱: ${label} admin-line / admin-raised = ${lineRaised.toFixed(2)}:1（要求 ≥ 1.3:1）`)
    const lineWell = contrast(decls['admin-line'], decls['admin-well'])
    if (lineWell < 1.2) fail(`凹槽内边线过弱: ${label} admin-line / admin-well = ${lineWell.toFixed(2)}:1（要求 ≥ 1.2:1）`)
    for (const [token, cap] of Object.entries(NEUTRAL_CHROMA_CAPS[mode])) {
      const chroma = hexToOklch(decls[token]).C
      if (chroma > cap) {
        fail(`材质过彩: ${label} ${token} 彩度 C = ${chroma.toFixed(3)}（要求 ≤ ${cap}，大面积中性面不得变成彩色面板）`)
      }
    }
    const wellChroma = hexToOklch(decls['admin-well']).C
    if (wellChroma < 0.004) {
      fail(`材质失温: ${label} admin-well 彩度 C = ${wellChroma.toFixed(3)}（要求 ≥ 0.004，纸面必须保留温度而不是纯灰）`)
    }
    const subtleGap = Math.abs(hexToOklch(decls['admin-subtle']).L - hexToOklch(decls['admin-surface']).L)
    if (subtleGap < 4) fail(`悬停档不可辨: ${label} subtle 与 surface 明度差 ${subtleGap.toFixed(1)}（要求 ≥ 4）`)
    const subtleRaisedGap = Math.abs(hexToOklch(decls['admin-subtle']).L - hexToOklch(decls['admin-raised']).L)
    if (subtleRaisedGap < 2.5) {
      fail(`浮层内悬停档不可辨: ${label} subtle 与 raised 明度差 ${subtleRaisedGap.toFixed(1)}（要求 ≥ 2.5）`)
    }
  }
}
for (const mode of ['light', 'dark']) {
  for (let i = 0; i < THEME_IDS.length; i += 1) {
    for (let j = i + 1; j < THEME_IDS.length; j += 1) {
      const distance = neutralDeltaE(admin[THEME_IDS[i]][mode]['admin-well'], admin[THEME_IDS[j]][mode]['admin-well'])
      if (distance < 1.2) {
        fail(
          `主题材质不可分: ${mode} ${THEME_IDS[i]} vs ${THEME_IDS[j]} admin-well 色差 ΔE ${distance.toFixed(2)}（要求 ≥ 1.2）`,
        )
      }
    }
  }
}
// 三套主题必须覆盖暖 / 冷两端（well 色相最大跨度 ≥ 120°），否则只是同一张纸换主色
const wellHues = THEME_IDS.map((id) => hexToOklch(admin[id].light['admin-well']).h)
let wellHueSpan = 0
for (let i = 0; i < wellHues.length; i += 1) {
  for (let j = i + 1; j < wellHues.length; j += 1) {
    wellHueSpan = Math.max(wellHueSpan, hueDistance(wellHues[i], wellHues[j]))
  }
}
if (wellHueSpan < 120) {
  fail(`主题温度单一: 三套主题 admin-well 色相最大跨度 ${wellHueSpan.toFixed(0)}°（要求 ≥ 120°，主题必须覆盖暖纸与冷纸）`)
}
// 主色是主题辨识的主载体：三套主色色相两两相距 ≥ 45°
for (let i = 0; i < THEME_IDS.length; i += 1) {
  for (let j = i + 1; j < THEME_IDS.length; j += 1) {
    const gap = hueDistance(
      hexToOklch(admin[THEME_IDS[i]].light['admin-primary']).h,
      hexToOklch(admin[THEME_IDS[j]].light['admin-primary']).h,
    )
    if (gap < 45) {
      fail(`主色不可分: ${THEME_IDS[i]} vs ${THEME_IDS[j]} admin-primary 色相差 ${gap.toFixed(0)}°（要求 ≥ 45°）`)
    }
  }
}

/* ---------- 源码守卫 ---------- */
function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

const sourceFiles = walk(path.join(root, 'src')).filter((file) => /\.(tsx?|css)$/.test(file))
const rel = (file) => path.relative(root, file).replace(/\\/g, '/')

// 动效令牌不得是死令牌：animations.css 注册的 @theme 动画必须在源码里被使用
const animationsCss = readFileSync(path.join(root, 'src/styles/animations.css'), 'utf8')
const tsxSources = sourceFiles
  .filter((file) => /\.tsx?$/.test(file))
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n')
for (const match of animationsCss.matchAll(/--animate-([a-z0-9-]+)\s*:/g)) {
  const name = match[1]
  if (!new RegExp(`animate-${name}(?![\\w-])`).test(tsxSources)) {
    fail(`死令牌: animations.css 注册了 --animate-${name}，但源码里没有任何 animate-${name} 使用`)
  }
}
// 三级文字必须真实消费：注册了 ink-subtle 却没人用，等于三级文字塌回两级
const adminPageSources = sourceFiles
  .filter((file) => {
    const relative = rel(file)
    return relative === 'src/pages/AdminPage.tsx' || relative.startsWith('src/pages/admin/')
  })
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n')
if (!/\btext-admin-ink-subtle\b/.test(adminPageSources)) {
  fail('三级文字未使用: Admin 源码没有任何 text-admin-ink-subtle（ink-subtle 必须承担时间 / 计数 / 序号等第三级信息）')
}

// 业务状态只消费状态色家族或中性色：主色（primary）只给行动与选中，不得借作状态 tone
{
  const adminDataSource = readFileSync(path.join(root, 'src/pages/admin/adminData.tsx'), 'utf8')
  const metaStart = adminDataSource.indexOf('export const STATUS_META')
  const metaAssign = metaStart >= 0 ? adminDataSource.indexOf('=', metaStart) : -1
  const metaOpen = metaAssign >= 0 ? adminDataSource.indexOf('{', metaAssign) : -1
  let metaEnd = -1
  let depth = 0
  for (let i = metaOpen; i >= 0 && i < adminDataSource.length; i += 1) {
    if (adminDataSource[i] === '{') depth += 1
    else if (adminDataSource[i] === '}') {
      depth -= 1
      if (depth === 0) {
        metaEnd = i
        break
      }
    }
  }
  if (metaStart < 0 || metaEnd < 0) {
    fail('状态映射守卫: 未找到 adminData.tsx 中的 STATUS_META 定义')
  } else {
    const metaBody = adminDataSource.slice(metaOpen, metaEnd + 1)
    const allowedTones = new Set(['success', 'warning', 'danger', 'info', 'neutral'])
    for (const match of metaBody.matchAll(/tone:\s*'([a-z]+)'/g)) {
      if (!allowedTones.has(match[1])) {
        fail(`状态色误用: STATUS_META 使用了 tone '${match[1]}'（业务状态只能用 success / warning / danger / info 或 neutral，主色只给行动与选中）`)
      }
    }
  }
}

// 减弱动效必须同时有 CSS 规则与运行时写入者（MotionProvider 写 html[data-motion]）
if (!animationsCss.includes("html[data-motion='reduced']")) {
  fail("减弱动效缺失: animations.css 必须提供 html[data-motion='reduced'] 规则")
}
if (!tsxSources.includes('dataset.motion')) {
  fail('减弱动效缺失: 源码里没有写入 html[data-motion] 的运行时（MotionProvider）')
}

// 已登记的任意 Tailwind 值例外（key 为相对路径）。新增前先查例外协议并同步 docs。
const ARBITRARY_ALLOWLIST = {
  'src/components/ui/Button.tsx': ['active:scale-[0.98]'],
  'src/components/ui/Dialog.tsx': ['max-h-[min(86dvh,52rem)]'],
  'src/components/ui/CommandPalette.tsx': ['max-h-[min(68dvh,30rem)]'],
  'src/components/ui/SectionedDialog.tsx': ['max-h-[min(88dvh,40rem)]'],
  'src/components/ui/DropdownMenu.tsx': ['[&_svg]:size-4'],
  'src/components/ui/fieldStyles.ts': [
    'focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--focus)_20%,transparent)]',
    'focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--danger)_var(--soft-mix),transparent)]',
  ],
  'src/components/ui/SearchField.tsx': ['[&::-webkit-search-cancel-button]:appearance-none'],
}

const COLOR_ALLOW = new Set(['src/constants/theme.ts'])
const THEME_ID_ALLOW = new Set(['src/constants/theme.ts', 'src/types/theme.ts'])
const IMPORTANT_ALLOW = new Set(['src/styles/animations.css'])
const SURFACE_ATTR_ALLOW = new Set([
  'src/app/router.tsx',
  'src/pages/PortalPage.tsx',
  'src/components/layouts/AppShell.tsx',
])
const PRIMITIVE_FILES = new Set([
  'Button.tsx',
  'Input.tsx',
  'Textarea.tsx',
  'Select.tsx',
  'SearchField.tsx',
  'Badge.tsx',
  'Dialog.tsx',
  'ConfirmDialog.tsx',
  'Sheet.tsx',
  'SectionedDialog.tsx',
  'CommandPalette.tsx',
  'DropdownMenu.tsx',
  'SegmentedControl.tsx',
  'Accordion.tsx',
  'fieldStyles.ts',
])
const ARBITRARY_RE =
  /(?:^|[\s'"`])((?:[a-z][a-z0-9-]*:)*!?-?(?:[a-z][a-z0-9-]*-\[[^\]\s]+\][a-z0-9:_/.-]*|\[[^\]\s]+\][a-z0-9:_/.-]*))/g

const CONTRACT_UTILITY_RE = new RegExp(
  `(?<![\\w-])(?:(?:[a-z-]+):)*(?:bg|text|border|divide|ring|outline|fill|stroke|from|via|to|decoration|placeholder|caret|accent)-(${[
    'canvas', 'surface', 'raised', 'field', 'well', 'subtle', 'selected',
    'ink-subtle', 'ink-muted', 'ink', 'on-primary', 'on-danger',
    'line-strong', 'line', 'focus',
    'primary-hover', 'primary-text', 'primary-soft', 'primary',
    'success-soft', 'success', 'warning-soft', 'warning', 'danger-hover', 'danger-soft', 'danger', 'info-soft', 'info',
    'scrim',
  ].join('|')})(?![\\w-])|(?<![\\w-])(?:(?:[a-z-]+):)*shadow-(?:card|float|top)(?![\\w-])`,
  'g',
)
const SURFACE_UTILITY_RE = /(?<![\w-])(?:(?:[a-z-]+):)*(?:bg|text|border|divide|ring|outline|fill|stroke|from|via|to|decoration|placeholder|caret|accent|shadow|font|rounded)-(portal|admin)-[a-z0-9-]+/g

function ownership(relative) {
  if (
    relative === 'src/pages/PortalPage.tsx' ||
    relative.startsWith('src/pages/portal/') ||
    relative === 'src/pages/ModelPage.tsx' ||
    relative.startsWith('src/pages/model/')
  ) {
    return 'portal'
  }
  if (
    relative === 'src/pages/AdminPage.tsx' ||
    relative.startsWith('src/pages/admin/') ||
    relative.startsWith('src/components/layouts/')
  ) {
    return 'admin'
  }
  if (relative.startsWith('src/components/ui/') || relative.startsWith('src/components/common/')) return 'shared'
  return null
}

for (const file of sourceFiles) {
  const relative = rel(file)
  const text = readFileSync(file, 'utf8')
  const base = path.basename(file)
  const isStyle = relative.startsWith('src/styles/')
  const isThemeMeta = COLOR_ALLOW.has(relative)

  if (!isStyle && !isThemeMeta) {
    for (const match of text.matchAll(/(?:#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\()/g)) {
      fail(`裸色值: ${relative} 出现 ${match[0]}`)
    }
  }

  if (!IMPORTANT_ALLOW.has(relative)) {
    const count = text.match(/!important/g)?.length ?? 0
    if (count > 0) fail(`!important 越界: ${relative} 出现 ${count} 处（仅允许 animations.css 的减弱动效覆盖）`)
  }

  if (!isStyle) {
    if (/<style[\s>]/.test(text)) fail(`局部样式块: ${relative} 不允许写 <style>`)
    for (const match of text.matchAll(/['"]--[a-z][\w-]*['"]\s*\]?\s*:|(?<![-\w])--[a-z][\w-]*\s*:/g)) {
      fail(`局部 CSS 变量: ${relative} 出现 ${match[0]}（令牌只在 src/styles/ 维护）`)
    }
    if (!THEME_ID_ALLOW.has(relative)) {
      for (const match of text.matchAll(
        /['"`](?:sandstone|ivory|nordic-mist)['"`]|(?:theme|preset|dataset\.theme)\s*===?\s*['"](?:sandstone|ivory|nordic-mist)['"]/g,
      )) {
        fail(`按主题 id 写分支: ${relative} 出现 ${match[0]}（改用语义令牌或 THEMES 元数据）`)
      }
    }
    if (/data-surface=/.test(text) && !SURFACE_ATTR_ALLOW.has(relative)) {
      fail(`表面作用域越界: ${relative} 声明了 data-surface（只允许 router / PortalPage / AppShell 设置）`)
    }
  }

  if (!relative.startsWith('src/styles/') && /\.tsx?$/.test(file)) {
    const allowed = new Set(ARBITRARY_ALLOWLIST[relative] ?? [])
    const found = new Set()
    for (const match of text.matchAll(ARBITRARY_RE)) {
      const token = match[1]
      // [attr]:not(...) / [role=...] 是选择器或 TS 代码，不是 Tailwind 任意值；
      // [padding:13px] 这类括号内含冒号的任意属性必须保留并拦截
      const bracketEnd = token.startsWith('[') ? token.indexOf(']') : -1
      const insideBracket = bracketEnd > 0 ? token.slice(1, bracketEnd) : ''
      if (
        token.startsWith('[') &&
        !token.startsWith('[&') &&
        !token.startsWith('[@') &&
        !insideBracket.includes(':')
      ) {
        continue
      }
      found.add(token)
    }
    for (const token of found) {
      if (!allowed.has(token)) fail(`未登记的任意值: ${relative} 出现 ${token}（改用标准尺度，或登记例外）`)
    }

    /* 表面命名空间守卫 */
    const owner = ownership(relative)
    if (owner) {
      for (const match of text.matchAll(SURFACE_UTILITY_RE)) {
        const target = match[1]
        if (owner === 'portal' && target === 'admin') {
          fail(`跨表面误用: ${relative} 出现 Admin 令牌类 ${match[0]}（Portal 文件只能使用 portal-* 或共享原语）`)
        }
        if (owner === 'admin' && target === 'portal') {
          fail(`跨表面误用: ${relative} 出现 Portal 令牌类 ${match[0]}（Admin 文件只能使用 admin-* 或共享原语）`)
        }
        if (owner === 'shared') {
          fail(`共享原语越界: ${relative} 出现表面专属令牌类 ${match[0]}（共享原语只能消费契约角色）`)
        }
      }
      if (owner !== 'shared') {
        for (const match of text.matchAll(CONTRACT_UTILITY_RE)) {
          fail(
            `契约类越界: ${relative} 出现契约颜色/阴影类 ${match[0]}（页面必须使用 ${owner}-* 表面令牌；契约角色只给共享原语）`,
          )
        }
      }
      if (owner === 'shared' && /font-editorial|text-portal-|duration-reveal|portal-halo/.test(text)) {
        fail(`共享原语越界: ${relative} 使用了 Portal 专属工具类（编辑体 / 展示字号 / 揭示动效 / 纸面光晕）`)
      }
    }
  }
}

for (const file of sourceFiles) {
  const relative = rel(file)
  if (PRIMITIVE_FILES.has(path.basename(file)) && !relative.startsWith('src/components/ui/')) {
    fail(`重复原语: ${relative} 与 components/ui 共享原语同名；请复用或重命名，禁止 fork`)
  }
}

// 表单字号 ≥16px（防 iOS / iPadOS Safari 聚焦自动放大）是 Hard Floor，固化为回归守卫
const fieldStyles = readFileSync(path.join(root, 'src/components/ui/fieldStyles.ts'), 'utf8')
if (!fieldStyles.includes('text-base') || /\btext-sm\b/.test(fieldStyles)) {
  fail('表单字号回归: fieldStyles.ts 必须使用 text-base（≥16px），不得回退到 text-sm')
}

/* ---------- 汇总 ---------- */
if (errors.length > 0) {
  console.error(`设计系统护栏未通过（${errors.length} 项）：`)
  for (const message of errors) console.error(`  - ${message}`)
  process.exit(1)
}

console.log(
  `设计系统护栏通过：Portal 固定品牌 × 浅/暗 + Admin ${THEME_IDS.length} 套主题 × 浅/暗，${CONTRAST_CHECKS.length} 组对比度全部达标；` +
    '表面令牌已分叉、契约绑定完整；源码无裸色值 / 局部令牌 / 主题分支 / 跨表面误用 / 越界 !important / 未登记任意值 / 重复原语',
)
