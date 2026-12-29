#!/usr/bin/env node
/**
 * Portable UI craft & accessibility static detector (zero dependencies).
 * Inspired by Impeccable's deterministic detectors & Vercel Web Design Guidelines.
 *
 * Scans TSX/JSX/CSS inside a target directory (default: src/) and reports
 * objective slop/regression findings grouped by severity (ERROR / WARN).
 *
 * Usage:
 *   node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs [dir]
 *   node .agents/skills/ux-ui-craft/scripts/audit-ui.mjs src --json
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const jsonMode = args.includes('--json')
const targetArg = args.find((a) => !a.startsWith('-')) || 'src'
const targetDir = path.resolve(process.cwd(), targetArg)

if (!existsSync(targetDir)) {
  console.error(`Target directory not found: ${targetDir}`)
  process.exit(1)
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.git', '.next'].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (/\.(tsx|jsx|ts|js|css)$/.test(entry.name)) out.push(full)
  }
  return out.sort()
}

const files = walk(targetDir)
const findings = []
const add = (severity, rule, file, line, message) => {
  findings.push({ severity, rule, file: path.relative(process.cwd(), file), line, message })
}
const ctxLineOrFile = (lines, idx, rel) => `${rel} ${lines.slice(Math.max(0, idx - 2), Math.min(lines.length, idx + 3)).join(' ')}`

let hasAnyAnimation = false
let hasReducedMotion = false

const PALETTE_RE = /\b(?:bg|text|border|ring|from|via|to)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)\b/g
const HEX_COLOR_RE = /#[0-9a-fA-F]{3,8}\b/g

for (const file of files) {
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/')
  const raw = readFileSync(file, 'utf8')
  const lines = raw.split(/\r?\n/)
  const isCss = file.endsWith('.css')
  const isThemeMeta = /constants\/theme\.ts$|tokens?\.(ts|js|json)$/.test(rel)
  const isStyleLayer = isCss && /styles\//.test(rel)

  if (/prefers-reduced-motion|data-motion=['"]reduced['"]/.test(raw)) hasReducedMotion = true
  if (/@keyframes|animate-[a-z-]+|animation\s*:/.test(raw)) hasAnyAnimation = true

  lines.forEach((line, idx) => {
    const ln = idx + 1
    const trimmed = line.trim()
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return

    // 1. Hardcoded Tailwind palette colors (outside theme metadata)
    if (!isThemeMeta) {
      const paletteMatches = line.match(PALETTE_RE)
      if (paletteMatches) {
        add('WARN', 'raw-palette-class', file, ln, `Use semantic tokens instead of Tailwind palette class: ${paletteMatches.slice(0, 3).join(', ')}`)
      }
    }

    // 2. Literal hex colors in components/TSX (outside CSS token files & theme metadata)
    if (!isStyleLayer && !isThemeMeta && /\.(tsx|jsx|ts|js)$/.test(file)) {
      const hexMatches = line.match(HEX_COLOR_RE)
      if (hexMatches) {
        add('ERROR', 'hardcoded-hex', file, ln, `Literal hex color outside token layer: ${hexMatches.slice(0, 3).join(', ')}`)
      }
    }

    // 3. transition-all (layout thrash / unchoreographed motion)
    if (/\btransition-all\b/.test(line)) {
      add('WARN', 'transition-all', file, ln, 'Avoid transition-all; animate explicit properties (transform, opacity, color, clip-path).')
    }

    // 4. Decorative bounce / ping / pulse loops
    if (/\banimate-(?:bounce|ping)\b/.test(line)) {
      add('WARN', 'decorative-loop', file, ln, 'Decorative bounce/ping loop detected — reserve motion for feedback or continuity.')
    }

    // 5. Inline color style leak
    if (/style=\{\{[^}]*(?:color|background|borderColor)\s*:/.test(line)) {
      add('WARN', 'inline-color-style', file, ln, 'Inline style sets color/background — prefer semantic token classes.')
    }

    // 6. Small input font size (<16px triggers iOS Safari auto-zoom)
    if (/<(?:input|select|textarea)\b/.test(line) && /\btext-(?:xs|sm)\b/.test(line)) {
      add('ERROR', 'ios-input-zoom', file, ln, 'Form control uses text-xs/text-sm (<16px), causing iOS Safari focus zoom. Use text-base (16px).')
    }

    // 7. outline-none without focus-visible replacement in surrounding JSX context
    if (/\boutline-none\b/.test(line)) {
      const ctx = lines.slice(Math.max(0, idx - 12), Math.min(lines.length, idx + 4)).join(' ')
      const isStructuralSkipTarget =
        /\btabIndex=\{?-1\}?/.test(ctx) &&
        /<(?:main|section|article|aside|header|footer|nav|h[1-6]|div)\b/.test(ctx) &&
        !/<(?:button|a|input|select|textarea)\b[^>]*\boutline-none\b|role=['"](?:menuitem|tab|option|switch|checkbox|radio|link|button)['"][^>]*\boutline-none\b/.test(
          lines.slice(Math.max(0, idx - 12), Math.min(lines.length, idx + 4)).join(' '),
        )
      if (!isStructuralSkipTarget && !/focus-visible:|focus:ring|focus:border|focus:shadow|focus-within:/.test(ctx)) {
        add('WARN', 'missing-focus-ring', file, ln, 'outline-none without visible focus-visible/ring/border/shadow replacement.')
      }
    }

    // 8. Pure CSS important outside reduced-motion overrides
    if (isCss && /!important/.test(line) && !/animations\.css$/.test(rel)) {
      add('WARN', 'important-override', file, ln, '!important outside animations.css reduced-motion block indicates specificity debt.')
    }

    // 9. Cross-surface token boundary leak (portal-* vs admin-* vs shared primitives)
    if (/\.(tsx|jsx|ts|js)$/.test(file)) {
      const isPortal = /(?:^|\/)pages\/(?:portal\/|PortalPage\.tsx$|model\/|ModelPage\.tsx$)/.test(rel)
      const isAdmin = /(?:^|\/)pages\/(?:admin\/|AdminPage\.tsx$)|(?:^|\/)components\/layouts\//.test(rel)
      const isShared = /(?:^|\/)components\/(?:ui|common)\//.test(rel)
      if (isPortal && /\b(?:bg|text|border|ring|divide|shadow)-admin-[a-z0-9-]+/.test(line)) {
        add('ERROR', 'surface-token-leak', file, ln, 'Portal file references admin-* token — keep surface token vocabularies strictly isolated.')
      }
      if (isAdmin && /\b(?:bg|text|border|ring|divide|shadow)-portal-[a-z0-9-]+/.test(line)) {
        add('ERROR', 'surface-token-leak', file, ln, 'Admin file references portal-* token — keep surface token vocabularies strictly isolated.')
      }
      if (isShared && /\b(?:bg|text|border|ring|divide|shadow)-(?:admin|portal)-[a-z0-9-]+/.test(line)) {
        add('ERROR', 'surface-token-leak', file, ln, 'Shared primitive references surface-specific token — consume abstract contract roles only.')
      }

      // 9.5 Anti-cheapness visual craft smells (warnings for Stage 5 critique)
      if (/(?<![-\w])italic(?![-\w])/.test(line) && /[\u4e00-\u9fff]/.test(line)) {
        add('WARN', 'cjk-pseudo-italic', file, ln, 'Avoid applying italic to CJK text — use theme accent or weight contrast instead of pseudo-oblique strokes.')
      }
      if (/\bshadow-(?:xl|2xl)\b/.test(line) && !/(?:Dialog|Modal|Popover|Dropdown|Drawer|Tooltip|Toast)/i.test(rel)) {
        add('WARN', 'heavy-drop-shadow', file, ln, 'Heavy shadow-xl/2xl on non-overlay surface makes cards look muddy — prefer 1px hairline + subtle elevation.')
      }
      if (/\b(?:lorem\s+ipsum|placeholder\s+text|coming\s+soon)\b/i.test(line)) {
        add('WARN', 'placeholder-filler', file, ln, 'Placeholder/filler copy detected — replace with real domain copy or honest absent-asset labeling.')
      }
      if (/\banimate-pulse\b/.test(line) && !/(?:skeleton|loading|placeholder)/i.test(ctxLineOrFile(lines, idx, rel))) {
        add('WARN', 'decorative-loop', file, ln, 'animate-pulse outside loading skeleton — static status badges must stay still.')
      }
      if (
        /\bh-(?:1|1\.5|2)\b/.test(line) &&
        /\brounded-full\b/.test(line) &&
        /\bw-(?:1\/2|1\/3|2\/3|3\/4|4\/5|full|6|10|12|16)\b/.test(line) &&
        !/(?:skeleton|loading)/i.test(ctxLineOrFile(lines, idx, rel))
      ) {
        add('WARN', 'wireframe-placeholder', file, ln, 'Tiny rounded-full wireframe bar detected outside loading skeleton — render real miniature typography/UI instead of grey placeholder bars.')
      }
      if (/\bh-1[12]\b/.test(line) && /\brounded-(?:xl|full)\b/.test(line) && /(?:buttonClassName|<Link\b|<button\b|<a\b)/i.test(ctxLineOrFile(lines, idx, rel))) {
        add('WARN', 'pill-cta-bloat', file, ln, 'Primary CTA combines tall height (h-11/h-12) with capsule radius (rounded-xl/full) — prefer architectural 8-10px radius (rounded-md).')
      }
      if (isAdmin && /<pattern\b/.test(line)) {
        add('WARN', 'operate-decorative-grid', file, ln, 'CAD <pattern> graph-paper wallpaper inside Operate/Admin view adds cheap visual noise — strip to flat admin-surface with hairline dividers.')
      }
    }
  })

  // 10. Anti-default-palette, soft-mix restraint & CJK serif fallback check on CSS token files
  if (isStyleLayer) {
    const starterHits = ['#2563eb', '#f8fafc', '#f1f5f9', '#e2e8f0', '#334155'].filter((hex) =>
      raw.toLowerCase().includes(hex),
    )
    if (starterHits.length >= 2) {
      add(
        'WARN',
        'default-tailwind-palette',
        file,
        1,
        `Token layer reuses ${starterHits.length} Tailwind starter defaults (${starterHits.join(', ')}) — refine ink/neutral/accent to avoid a generic template look.`,
      )
    }
    const fontDecls = raw.matchAll(/(?:--stack-[a-z0-9-]+|font-family)\s*:[^;]+;/g)
    for (const match of fontDecls) {
      const decl = match[0]
      if (/,\s*serif\s*;/.test(decl) && !/(?:Noto Serif SC|Source Han Serif|Songti|STSong)/i.test(decl)) {
        const lineNum = raw.slice(0, match.index ?? 0).split(/\r?\n/).length
        add(
          'WARN',
          'cjk-serif-fallback',
          file,
          lineNum,
          'Display serif font stack ends in bare "serif" without a CJK serif font — CJK headings will fall back to bitmap Unifont on Linux/headless Chrome.',
        )
      }
    }
    lines.forEach((line, idx) => {
      const mix = line.match(/--(?:admin|portal)-soft-mix\s*:\s*([0-9.]+)%/)
      if (mix && Number.parseFloat(mix[1]) > 18) {
        add('WARN', 'loud-soft-mix', file, idx + 1, `soft-mix of ${mix[1]}% creates loud pill soup — keep light <= 10-12% and dark <= 15-18%.`)
      }
      if (/portal\.css$/i.test(rel) && /\[data-theme\s*=/.test(line)) {
        add('WARN', 'portal-theme-coupling', file, idx + 1, 'Portal stylesheet defines [data-theme=] overrides — Portal surfaces should lock a single brand palette unless explicitly showcasing themes.')
      }
    })
  }
}

if (hasAnyAnimation && !hasReducedMotion) {
  add('ERROR', 'missing-reduced-motion', targetDir, 1, 'Animations detected, but no prefers-reduced-motion or data-motion="reduced" safeguard found.')
}

const errorCount = findings.filter((f) => f.severity === 'ERROR').length
const warnCount = findings.filter((f) => f.severity === 'WARN').length

if (jsonMode) {
  console.log(JSON.stringify({ scannedFiles: files.length, errorCount, warnCount, findings }, null, 2))
  process.exit(errorCount > 0 ? 1 : 0)
}

console.log(`ux-ui-craft UI Audit scanned ${files.length} files: ${errorCount} errors, ${warnCount} warnings\n`)
if (findings.length === 0) {
  console.log('Clean! Zero static craft/a11y/token regressions detected.')
  process.exit(0)
}

const grouped = new Map()
for (const f of findings) {
  const arr = grouped.get(f.rule) ?? []
  arr.push(f)
  grouped.set(f.rule, arr)
}

for (const [rule, list] of grouped.entries()) {
  console.log(`[${list[0].severity}] ${rule} (${list.length})`)
  for (const item of list.slice(0, 5)) {
    console.log(`  - ${item.file}:${item.line} — ${item.message}`)
  }
  if (list.length > 5) console.log(`  ... and ${list.length - 5} more`)
}
process.exit(errorCount > 0 ? 1 : 0)
