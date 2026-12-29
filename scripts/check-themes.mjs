#!/usr/bin/env node
/**
 * 主题与表面令牌一致性校验：以 src/styles/admin.css 与 src/styles/portal.css 为源，
 * 核对 docs/reference/themes.md、src/constants/theme.ts（按表面的 THEMES[].preview）
 * 以及 index.html 防闪烁脚本是否同步。
 *
 * 不引入生成步骤，但让手工维护的多处副本可以被一条命令证伪；npm run build 会先执行本脚本。
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const read = (rel) => readFileSync(path.join(root, rel), 'utf8')
const errors = []
const fail = (message) => errors.push(message)
const norm = (value) => value.toLowerCase().replace(/\s+/g, ' ').trim()
const hex = (value) => value.toLowerCase()

const THEME_IDS = ['studio-slate', 'warm-editorial', 'nordic-emerald']
const SURFACES = ['portal', 'admin']

const ADMIN_TOKENS = [
  'admin-canvas', 'admin-surface', 'admin-raised', 'admin-field', 'admin-well', 'admin-subtle', 'admin-selected', 'admin-sidebar',
  'admin-ink', 'admin-ink-muted', 'admin-on-accent', 'admin-on-danger',
  'admin-line', 'admin-line-strong', 'admin-focus',
  'admin-accent', 'admin-accent-hover', 'admin-accent-text',
  'admin-success', 'admin-warning', 'admin-danger', 'admin-danger-hover', 'admin-info',
  'admin-chart-1', 'admin-chart-2', 'admin-chart-3', 'admin-chart-4', 'admin-chart-5',
  'admin-scrim', 'admin-soft-mix', 'admin-elevation-card', 'admin-elevation-float', 'admin-elevation-top',
]
const PORTAL_TOKENS = [
  'portal-paper', 'portal-card', 'portal-inset', 'portal-wash', 'portal-inverse',
  'portal-ink', 'portal-ink-soft', 'portal-on-brand', 'portal-on-inverse', 'portal-on-inverse-soft',
  'portal-rule', 'portal-rule-strong', 'portal-inverse-rule', 'portal-focus',
  'portal-brand', 'portal-brand-hover', 'portal-brand-ink', 'portal-highlight',
  'portal-success', 'portal-warning', 'portal-danger', 'portal-danger-hover', 'portal-info', 'portal-on-danger',
  'portal-scrim', 'portal-soft-mix', 'portal-elevation-card', 'portal-elevation-float', 'portal-elevation-top',
]
const TOKENS = { portal: PORTAL_TOKENS, admin: ADMIN_TOKENS }
const STRUCT_TOKENS = ['scrim', 'soft-mix', 'elevation-card', 'elevation-float', 'elevation-top']
const colorTokens = (surface) => TOKENS[surface].filter((token) => !STRUCT_TOKENS.some((key) => token.endsWith(`-${key}`)))
const PREVIEW_TOKENS = {
  portal: {
    canvas: 'portal-paper',
    surface: 'portal-card',
    inset: 'portal-inset',
    accent: 'portal-brand-ink',
    line: 'portal-rule',
  },
  admin: {
    canvas: 'admin-canvas',
    surface: 'admin-surface',
    inset: 'admin-well',
    accent: 'admin-accent-text',
    line: 'admin-line',
  },
}
const PREVIEW_KEYS = ['canvas', 'surface', 'inset', 'accent', 'line']

const css = {
  portal: read('src/styles/portal.css'),
  admin: read('src/styles/admin.css'),
}
const docs = read('docs/reference/themes.md')
const themeTs = read('src/constants/theme.ts')
const indexHtml = read('index.html')

const stripCssComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '')

function parseCssBlocks(source) {
  const blocks = []
  for (const match of stripCssComments(source).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim().replace(/\s+/g, ' ')
    const decls = {}
    for (const part of match[2].split(';')) {
      const index = part.indexOf(':')
      if (index < 0) continue
      const key = part.slice(0, index).trim().toLowerCase()
      if (!key.startsWith('--')) continue
      decls[key.slice(2)] = part.slice(index + 1).trim().replace(/\s+/g, ' ')
    }
    if (Object.keys(decls).length > 0) blocks.push({ selector, decls })
  }
  return blocks
}

const cssBlocks = {
  portal: parseCssBlocks(css.portal),
  admin: parseCssBlocks(css.admin),
}

/* ---------- 1. Portal 固定品牌（浅/暗） + Admin 3 套主题 × 浅/暗 ---------- */
if (/\[data-theme\s*=/.test(css.portal)) {
  fail('portal.css: Portal 门户必须守住单一品牌体系，禁止声明 [data-theme=...] 主题分支')
}

const PORTAL_CONTRACT_AND_MOTION_KEYS = new Set([
  'canvas', 'surface', 'raised', 'field', 'well', 'subtle', 'selected', 'sidebar',
  'ink', 'ink-muted', 'on-accent', 'on-danger',
  'line', 'line-strong', 'focus',
  'accent', 'accent-hover', 'accent-text',
  'success', 'warning', 'danger', 'danger-hover', 'info',
  'scrim', 'soft-mix', 'elevation-card', 'elevation-float', 'elevation-top',
  'surface-display-font', 'surface-radius-sm', 'surface-radius-md', 'surface-radius-lg', 'surface-radius-xl',
  'portal-motion-fast', 'portal-motion-base', 'portal-motion-slow', 'portal-motion-reveal', 'portal-motion-stagger', 'portal-motion-distance',
  'duration-fast', 'duration-base', 'duration-slow', 'duration-reveal', 'stagger', 'motion-distance', 'ease-enter', 'ease-exit',
])

function readDeclGroup(blocks, sourceName, groupLabel, matched, expectedKeys, ignoredKeys = null) {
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
    if (!expectedKeys.includes(key)) fail(`${sourceName}: ${groupLabel} 多出 --${key}`)
  }
  return decls
}

const source = { portal: {}, admin: {} }
for (const mode of ['light', 'dark']) {
  const matched = cssBlocks.portal.filter((block) => {
    if (!block.selector.includes("[data-surface='portal']")) return false
    const isDark = /\.dark/.test(block.selector)
    return mode === 'dark' ? isDark : !isDark
  })
  const decls = readDeclGroup(
    matched,
    'portal.css',
    `brand × ${mode}`,
    matched,
    TOKENS.portal,
    mode === 'light' ? PORTAL_CONTRACT_AND_MOTION_KEYS : null,
  )
  source.portal[mode] = decls
}

for (const id of THEME_IDS) {
  source.admin[id] = {}
  for (const mode of ['light', 'dark']) {
    const matched = cssBlocks.admin.filter((block) => {
      if (!block.selector.includes(`[data-theme='${id}']`)) return false
      const isDark = /\.dark/.test(block.selector)
      return mode === 'dark' ? isDark : !isDark
    })
    source.admin[id][mode] = readDeclGroup(matched, 'admin.css', `${id} × ${mode}`, matched, TOKENS.admin)
  }
}

/* ---------- 2. docs/reference/themes.md ---------- */
function markdownSection(sourceText, heading) {
  const start = sourceText.indexOf(heading)
  if (start < 0) return ''
  const rest = sourceText.slice(start + heading.length)
  const next = rest.search(/\r?\n## /)
  return next < 0 ? rest : rest.slice(0, next)
}

function findTable(sectionText, headerMatches) {
  const lines = sectionText.split(/\r?\n/).map((line) => line.trim())
  const tables = []
  let current = []
  for (const line of lines) {
    if (line.startsWith('|') && line.endsWith('|')) current.push(line)
    else if (current.length > 0) {
      tables.push(current)
      current = []
    }
  }
  if (current.length > 0) tables.push(current)
  const splitRow = (line) => line.slice(1, -1).split('|').map((cell) => cell.trim())
  for (const table of tables) {
    const header = splitRow(table[0])
    if (!headerMatches(header)) continue
    const rows = table.slice(2).map((line) => {
      const cells = splitRow(line)
      return { cells, at: (name) => cells[header.indexOf(name)] ?? '' }
    })
    return { header, rows }
  }
  return null
}

const extractHex = (cell) => [...cell.matchAll(/#[0-9a-fA-F]{6}/g)].map((match) => match[0].toLowerCase())
const plain = (cell) => cell.replace(/`/g, '').trim()

// §4–§5 Portal 品牌浅/暗值（单品牌体系，不按主题分支）
for (const [label, mode, sectionNo] of [['浅色', 'light', 4], ['暗色', 'dark', 5]]) {
  const heading = `## ${sectionNo} · Portal ${label}值`
  const section = markdownSection(docs, heading)
  const table = findTable(section, (header) => header[0] === '令牌')
  if (!table) {
    fail(`docs/reference/themes.md: 未找到「${heading}」令牌表`)
    continue
  }
  const brandIndex = table.header.indexOf('品牌值')
  if (brandIndex < 0) {
    fail(`docs/reference/themes.md「${heading}」: 缺少列 品牌值`)
    continue
  }
  const seen = new Set()
  for (const row of table.rows) {
    const token = plain(row.cells[0]).replace(/^--/, '')
    if (!colorTokens('portal').includes(token)) {
      fail(`docs/reference/themes.md「${heading}」: 未知令牌 ${token}`)
      continue
    }
    seen.add(token)
    const docValue = extractHex(row.cells[brandIndex])[0]
    const sourceValue = hex(source.portal[mode][token] ?? '')
    if (docValue !== sourceValue) {
      fail(`docs/reference/themes.md「${heading}」: ${token} 为 ${docValue ?? '缺失'}，portal.css 为 ${sourceValue}`)
    }
  }
  for (const token of colorTokens('portal')) {
    if (!seen.has(token)) fail(`docs/reference/themes.md「${heading}」: 缺少令牌行 ${token}`)
  }
}

// §6–§7 Admin 浅/暗值（三套工作台主题）
for (const [label, mode, sectionNo] of [['浅色', 'light', 6], ['暗色', 'dark', 7]]) {
  const heading = `## ${sectionNo} · Admin ${label}值`
  const section = markdownSection(docs, heading)
  const table = findTable(section, (header) => header[0] === '令牌')
  if (!table) {
    fail(`docs/reference/themes.md: 未找到「${heading}」令牌表`)
    continue
  }
  const seen = new Set()
  for (const row of table.rows) {
    const token = plain(row.cells[0]).replace(/^--/, '')
    if (!colorTokens('admin').includes(token)) {
      fail(`docs/reference/themes.md「${heading}」: 未知令牌 ${token}`)
      continue
    }
    seen.add(token)
    for (const id of THEME_IDS) {
      const index = table.header.indexOf(id)
      if (index < 0) {
        fail(`docs/reference/themes.md「${heading}」: 缺少主题列 ${id}`)
        continue
      }
      const docValue = extractHex(row.cells[index])[0]
      const sourceValue = hex(source.admin[id][mode][token] ?? '')
      if (docValue !== sourceValue) {
        fail(`docs/reference/themes.md「${heading}」: ${id} ${token} 为 ${docValue ?? '缺失'}，admin.css 为 ${sourceValue}`)
      }
    }
  }
  for (const token of colorTokens('admin')) {
    if (!seen.has(token)) fail(`docs/reference/themes.md「${heading}」: 缺少令牌行 ${token}`)
  }
}

// §8 结构令牌表（scrim / soft-mix / elevation）
{
  const section = markdownSection(docs, '## 8 · 结构令牌')
  const table = findTable(section, (header) => header[0] === '表面' && header[1] === '明暗' && header[2] === '主题')
  if (!table) {
    fail('docs/reference/themes.md: 未找到 §8 结构令牌表')
  } else {
    const groups = [
      ...['浅色', '暗色'].map((label, i) => ({
        surface: 'portal',
        label,
        id: 'brand',
        decls: source.portal[i === 0 ? 'light' : 'dark'],
      })),
      ...['浅色', '暗色'].flatMap((label, i) =>
        THEME_IDS.map((id) => ({
          surface: 'admin',
          label,
          id,
          decls: source.admin[id][i === 0 ? 'light' : 'dark'],
        })),
      ),
    ]
    for (const { surface, label, id, decls } of groups) {
      const row = table.rows.find(
        (entry) => plain(entry.cells[0]) === surface && entry.cells[1] === label && plain(entry.cells[2]) === id,
      )
      if (!row) {
        fail(`docs/reference/themes.md §8: 缺少 ${surface} × ${label} × ${id} 行`)
        continue
      }
      for (const token of STRUCT_TOKENS) {
        const index = table.header.indexOf(token)
        if (index < 0) {
          fail(`docs/reference/themes.md §8: 缺少列 ${token}`)
          continue
        }
        const docValue = norm(plain(row.cells[index]))
        const sourceValue = norm(decls[`${surface}-${token}`] ?? '')
        if (docValue !== sourceValue) {
          fail(`docs/reference/themes.md §8: ${surface} × ${label} × ${id} ${token} 为 ${docValue}，应为 ${sourceValue}`)
        }
      }
    }
  }
}

// §9 切换器预览色板
{
  const section = markdownSection(docs, '## 9 · 切换器预览色板')
  const table = findTable(section, (header) => header[0] === '表面' && header[1] === '明暗')
  if (!table) {
    fail('docs/reference/themes.md: 未找到 §9 预览色板表')
  } else {
    const groups = [
      ...['浅色', '暗色'].map((label, i) => ({
        surface: 'portal',
        label,
        id: 'brand',
        decls: source.portal[i === 0 ? 'light' : 'dark'],
      })),
      ...['浅色', '暗色'].flatMap((label, i) =>
        THEME_IDS.map((id) => ({
          surface: 'admin',
          label,
          id,
          decls: source.admin[id][i === 0 ? 'light' : 'dark'],
        })),
      ),
    ]
    for (const { surface, label, id, decls } of groups) {
      const row = table.rows.find(
        (entry) => plain(entry.cells[0]) === surface && entry.cells[1] === label && plain(entry.cells[2]) === id,
      )
      if (!row) {
        fail(`docs/reference/themes.md §9: 缺少 ${surface} × ${label} × ${id} 行`)
        continue
      }
      PREVIEW_KEYS.forEach((key, index) => {
        const docValue = extractHex(row.cells[index + 3])[0]
        const sourceValue = hex(decls[PREVIEW_TOKENS[surface][key]] ?? '')
        if (docValue !== sourceValue) {
          fail(`docs/reference/themes.md §9: ${surface} × ${label} × ${id} ${key} 为 ${docValue ?? '缺失'}，应为 ${sourceValue}`)
        }
      })
    }
  }
}

/* ---------- 3. constants/theme.ts ---------- */
function balancedBlock(text, startMarker) {
  const start = startMarker instanceof RegExp ? (text.match(startMarker)?.index ?? -1) : text.indexOf(startMarker)
  if (start < 0) return ''
  const markerLen = startMarker instanceof RegExp ? text.match(startMarker)[0].length : startMarker.length
  const open = text.indexOf('{', start + markerLen - 1)
  if (open < 0) return ''
  let depth = 0
  for (let i = open; i < text.length; i += 1) {
    if (text[i] === '{') depth += 1
    else if (text[i] === '}') {
      depth -= 1
      if (depth === 0) return text.slice(open + 1, i)
    }
  }
  return ''
}

function validatePreviewMode(ownerLabel, modeBody, decls, surface) {
  const palette = Object.fromEntries(
    [...modeBody.matchAll(/(\w+): '(#[0-9a-fA-F]{6})'/g)].map((match) => [match[1], hex(match[2])]),
  )
  const keys = Object.keys(palette)
  if (keys.length !== PREVIEW_KEYS.length || PREVIEW_KEYS.some((key) => !keys.includes(key))) {
    fail(`constants/theme.ts: ${ownerLabel} 字段为 [${keys.join(', ')}]，应为 [${PREVIEW_KEYS.join(', ')}]`)
  }
  for (const key of PREVIEW_KEYS) {
    const expected = hex(decls[PREVIEW_TOKENS[surface][key]] ?? '')
    if (palette[key] !== expected) {
      fail(`constants/theme.ts: ${ownerLabel}.${key} 为 ${palette[key]}，应为 ${expected}`)
    }
  }
}

const portalBrandPreviewBlock = balancedBlock(themeTs, /export const PORTAL_BRAND_PREVIEW[\s\S]*?=\s*\{/)
if (!portalBrandPreviewBlock) {
  fail('constants/theme.ts: 未找到 PORTAL_BRAND_PREVIEW')
} else {
  for (const mode of ['light', 'dark']) {
    const modeBody = balancedBlock(portalBrandPreviewBlock, `${mode}: {`)
    if (!modeBody) fail(`constants/theme.ts: PORTAL_BRAND_PREVIEW 缺少 ${mode}`)
    else validatePreviewMode(`PORTAL_BRAND_PREVIEW.${mode}`, modeBody, source.portal[mode], 'portal')
  }
}

const themesBlock = themeTs.match(/export const THEMES[^=]*=\s*\[([\s\S]*?)\n\]/)?.[1] ?? ''
if (!themesBlock) fail('constants/theme.ts: 未找到 THEMES 数组')

const themeEntries = [...themesBlock.matchAll(/\n\s{2}\{\n\s{4}id: '([^']+)',/g)].map((match, index, all) => {
  const start = match.index
  const end = index + 1 < all.length ? all[index + 1].index : themesBlock.length
  return { id: match[1], body: themesBlock.slice(start, end) }
})
const tsThemeIds = themeEntries.map((entry) => entry.id)
if (tsThemeIds.join(',') !== THEME_IDS.join(',')) {
  fail(`constants/theme.ts: THEMES 主题顺序为 [${tsThemeIds.join(', ')}]，应为 [${THEME_IDS.join(', ')}]`)
}

for (const { id, body } of themeEntries) {
  if (!THEME_IDS.includes(id)) {
    fail(`constants/theme.ts: 未知主题 ${id}`)
    continue
  }
  const previewBody = balancedBlock(body, 'preview: {')
  if (!previewBody) {
    fail(`constants/theme.ts: ${id} 缺少 preview`)
    continue
  }
  for (const mode of ['light', 'dark']) {
    const modeBody = balancedBlock(previewBody, `${mode}: {`)
    if (!modeBody) {
      fail(`constants/theme.ts: ${id} preview 缺少 ${mode}`)
      continue
    }
    validatePreviewMode(`${id}.preview.${mode}`, modeBody, source.admin[id][mode], 'admin')
  }
}

const themeKey = themeTs.match(/export const THEME_STORAGE_KEY = '([^']+)'/)?.[1]
const modeKey = themeTs.match(/export const MODE_STORAGE_KEY = '([^']+)'/)?.[1]
for (const [label, key] of [['THEME_STORAGE_KEY', themeKey], ['MODE_STORAGE_KEY', modeKey]]) {
  if (!key) {
    fail(`constants/theme.ts: 缺少 ${label}`)
  } else if (!indexHtml.includes(`localStorage.getItem('${key}')`)) {
    fail(`index.html: 防闪烁脚本未读取 ${label}（${key}）`)
  }
}

/* ---------- 4. index.html 防闪烁主题白名单 ---------- */
{
  const validBlock = indexHtml.match(/var validThemes = \[([^\]]+)\]/)?.[1]
  if (!validBlock) {
    fail('index.html: 未找到 validThemes 白名单')
  } else {
    const validIds = [...validBlock.matchAll(/'([^']+)'/g)].map((match) => match[1])
    if (validIds.join(',') !== THEME_IDS.join(',')) {
      fail(`index.html: validThemes 为 [${validIds.join(', ')}]，应为 [${THEME_IDS.join(', ')}]`)
    }
  }
}

/* ---------- 汇总 ---------- */
if (errors.length > 0) {
  console.error(`主题一致性检查失败（${errors.length} 项）：`)
  for (const message of errors) console.error(`  - ${message}`)
  process.exit(1)
}

console.log(
  `主题一致性检查通过：Portal 固定品牌 × 浅/暗（2 组）+ Admin ${THEME_IDS.length} 套主题 × 浅/暗（${THEME_IDS.length * 2} 组）= ${2 + THEME_IDS.length * 2} 组；` +
    'admin.css / portal.css / docs/reference/themes.md / PORTAL_BRAND_PREVIEW / THEMES.preview / index.html 全部一致',
)
