#!/usr/bin/env node
/**
 * State-triggered retrieval CLI for ux-ui-craft (zero dependencies).
 *
 * Instead of forcing an AI to load 644 KB of markdown, this tool takes the
 * Region Profile (Surface + Content Kind + User Task + Motion/Style constraints)
 * and returns 3-5 ranked form cards with automatic sanitization warnings for
 * literal color words and looping animations.
 *
 * Examples:
 *   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --surface persuade --content spec --limit 4
 *   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --surface operate --content filter --no-loop --no-collage
 *   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --slug heron-banchi-pattern-audit
 *   node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --stats
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SKILL_ROOT = path.resolve(__dirname, '..')
const INDEX_FILE = path.join(SKILL_ROOT, 'references', 'cards-index.json')
const ARCHETYPES_FILE = path.join(SKILL_ROOT, 'references', 'page-archetypes.json')
const RECIPES_FILE = path.join(SKILL_ROOT, 'references', 'design-recipes.json')

const CONTENT_ALIASES = {
  spec: 'spec-rules',
  rules: 'spec-rules',
  rule: 'spec-rules',
  policy: 'spec-rules',
  checklist: 'spec-rules',
  table: 'data-table',
  ledger: 'data-table',
  list: 'data-table',
  form: 'form-settings',
  settings: 'form-settings',
  config: 'form-settings',
  docs: 'docs-faq',
  doc: 'docs-faq',
  faq: 'docs-faq',
  help: 'docs-faq',
  nav: 'nav-filter',
  filter: 'nav-filter',
  search: 'nav-filter',
  catalog: 'nav-filter',
  account: 'account-billing',
  billing: 'account-billing',
  activity: 'activity-collab',
  comments: 'activity-collab',
  reviews: 'activity-collab',
  analytics: 'analytics-metrics',
  metrics: 'analytics-metrics',
  dashboard: 'analytics-metrics',
  chart: 'analytics-metrics',
  steps: 'guide-steps',
  guide: 'guide-steps',
  process: 'guide-steps',
  onboarding: 'guide-steps',
  pricing: 'pricing-compare',
  compare: 'pricing-compare',
  value: 'pricing-compare',
  gallery: 'media-gallery',
  media: 'media-gallery',
  showcase: 'media-gallery',
  cards: 'media-gallery',
  timeline: 'timeline-roadmap',
  roadmap: 'timeline-roadmap',
  changelog: 'timeline-roadmap',
  footer: 'footer',
  colophon: 'footer',
  finale: 'footer',
  manifesto: 'manifesto',
  testimonial: 'testimonial',
  testimonials: 'testimonial',
  reviews: 'testimonial',
  quotes: 'testimonial',
  header: 'header',
  topbar: 'header',
  navbar: 'header',
  'before-after': 'before-after',
  comparator: 'before-after',
  accordion: 'accordion',
  inspector: 'inspector',
  empty: 'empty',
  error: 'error',
  skeleton: 'skeleton',
  loading: 'skeleton',
  confirm: 'confirm',
  dialog: 'confirm',
  toast: 'toast',
  undo: 'undo',
  badge: 'badge',
  segmented: 'segmented',
  tabs: 'segmented',
  command: 'command',
  batch: 'batch',
  permission: 'permission',
  permissions: 'permission',
  kpi: 'kpi',
  toolbar: 'toolbar',
  offline: 'offline',
  savebar: 'savebar',
  cta: 'manifesto-footer',
}

function parseArgs(argv) {
  const opts = {
    surface: null,
    scope: null,
    content: null,
    task: null,
    structure: null,
    interaction: null,
    style: null,
    excludeStyle: [],
    keyword: null,
    slug: null,
    archetype: null,
    listArchetypes: false,
    noLoop: false,
    noCollage: false,
    full: false,
    json: false,
    stats: false,
    limit: 5,
  }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    const next = () => argv[++i]
    switch (arg) {
      case '--surface':
      case '-s':
        opts.surface = next()?.toLowerCase() ?? null
        break
      case '--scope':
        opts.scope = next()?.toLowerCase() ?? null
        break
      case '--content':
      case '-c': {
        const raw = next()?.toLowerCase() ?? null
        opts.content = raw ? (CONTENT_ALIASES[raw] ?? raw) : null
        break
      }
      case '--task':
      case '-t':
        opts.task = next()?.toLowerCase() ?? null
        break
      case '--structure':
        opts.structure = next()?.toLowerCase() ?? null
        break
      case '--interaction':
        opts.interaction = next()?.toLowerCase() ?? null
        break
      case '--style':
        opts.style = next()?.toLowerCase() ?? null
        break
      case '--exclude-style': {
        const val = next()?.toLowerCase()
        if (val) opts.excludeStyle.push(...val.split(','))
        break
      }
      case '--keyword':
      case '-k':
        opts.keyword = next()?.toLowerCase() ?? null
        break
      case '--slug':
        opts.slug = next() ?? null
        break
      case '--archetype':
        opts.archetype = next() ?? null
        break
      case '--archetypes':
        opts.listArchetypes = true
        break
      case '--no-loop':
        opts.noLoop = true
        break
      case '--no-collage':
        opts.noCollage = true
        break
      case '--full':
        opts.full = true
        break
      case '--json':
        opts.json = true
        break
      case '--stats':
        opts.stats = true
        break
      case '--limit':
      case '-n':
        opts.limit = Math.max(1, Math.min(20, Number.parseInt(next() ?? '5', 10) || 5))
        break
      case '--help':
      case '-h':
        printHelp()
        process.exit(0)
        break
      default:
        break
    }
  }
  if (opts.noCollage && !opts.excludeStyle.includes('craft-collage')) {
    opts.excludeStyle.push('craft-collage')
  }
  return opts
}

function printHelp() {
  console.log(`ux-ui-craft card query CLI

Usage:
  node .agents/skills/ux-ui-craft/scripts/query-cards.mjs [options]

Options:
  --surface, -s     persuade | experience | operate | read | utility
  --scope           region | element
  --content, -c     spec | table | form | status | docs | filter | account |
                    activity | analytics | steps | pricing | gallery |
                    timeline | hero | footer | manifesto | testimonial |
                    header | before-after | accordion | inspector |
                    empty | error | skeleton | confirm | toast | undo |
                    badge | segmented | command | batch | permission |
                    kpi | toolbar | offline | savebar
  --task, -t        orient | locate | compare | verify | operate | read | decide | browse
  --structure       stack | steps | index | matrix | timeline | grid | split |
                    tree | canvas | bento | dock | band
  --interaction     read | select | expand | filter | drag | edit | adopt |
                    simulate | scroll-choreography
  --style           editorial | architectural | system-clean | craft-collage |
                    atmospheric | interactive-tool
  --exclude-style   Comma-separated style registers to exclude
  --keyword, -k     Keyword search across slug, title, keywords, summary
  --slug            Fetch full recipe + sanitization warnings for one card
  --archetypes      List full-page composition archetypes (optional --surface filter)
  --archetype <id>  Show reference archetype blueprint, slot sequence & prompt seed (non-binding)
  --no-loop         Exclude cards containing continuous marquee/loop animation
  --no-collage      Exclude craft-collage style cards (alias for --exclude-style craft-collage)
  --full            Include full prompt text for matched cards
  --limit, -n       Max results (default: 5)
  --json            Emit machine-readable JSON
  --stats           Show index coverage summary`)
}

function extractFullPrompt(card) {
  const filePath = path.join(SKILL_ROOT, card.dimensionFile)
  const lines = readFileSync(filePath, 'utf8').split(/\r?\n/)
  return lines.slice(card.lineStart - 1, card.lineEnd).join('\n').trim()
}

function warningsFor(card) {
  const w = []
  if (card.hasLiteralColor) {
    w.push(`[TOKEN_REMAP] Contains literal color words (${card.literalColors.slice(0, 6).join(', ')}) — map ALL colors to target semantic tokens.`)
  }
  if (card.hasLoop) {
    w.push('[LOOP_GUARD] Contains continuous loop/marquee motion — max 1 per page, pause on hover/click, static grid under reduced-motion.')
  }
  if (card.styleRegister === 'craft-collage') {
    w.push('[SURFACE_GUARD] Craft-collage register — use on Persuade/Experience only; borrow structure slot only if used on Operate.')
  }
  if (card.heavyPropMetaphor) {
    w.push('[PROP_ABSTRACT] Contains physical prop metaphor — keep the structural/interactive invariant, replace or drop the literal prop if it clashes with brand.')
  }
  if (card.volumeHint !== 'any') {
    w.push(`[VOLUME] Requires ${card.volumeHint} real items/sets — degrade gracefully if data is sparse.`)
  }
  return w
}

function scoreCard(card, opts) {
  // Hard exclusions
  if (opts.noLoop && card.hasLoop) return -1
  if (opts.excludeStyle.includes(card.styleRegister)) return -1
  if (opts.scope && opts.scope !== 'all' && card.scope !== opts.scope) return -1
  if (opts.surface && !card.surfaces.includes(opts.surface)) return -1
  if (opts.style && card.styleRegister !== opts.style) return -1

  let score = 0
  const matched = []

  if (opts.surface) {
    score += 2
    matched.push(`surface:${opts.surface}`)
  }
  if (opts.content) {
    if (card.subKinds?.includes(opts.content)) {
      score += 10
      matched.push(`sub:${opts.content}`)
    } else if (card.primaryKind === opts.content) {
      score += 8
      matched.push(`primary:${card.primaryKind}`)
    } else if (card.contentKinds.includes(opts.content)) {
      score += 4
      matched.push(`content:${opts.content}`)
    } else if (card.dimension === opts.content) {
      score += 4
      matched.push(`dim:${card.dimension}`)
    } else {
      return -1
    }
  }
  if (opts.task) {
    if (card.userTasks.includes(opts.task)) {
      score += 3
      matched.push(`task:${opts.task}`)
    } else {
      score -= 1
    }
  }
  if (opts.structure) {
    if (card.structures.includes(opts.structure)) {
      score += 3
      matched.push(`structure:${opts.structure}`)
    } else {
      return -1
    }
  }
  if (opts.interaction) {
    if (card.interactions.includes(opts.interaction)) {
      score += 3
      matched.push(`interaction:${opts.interaction}`)
    } else {
      return -1
    }
  }
  if (opts.keyword) {
    const titleLow = card.title.toLowerCase()
    const kwLow = card.keywords.join(' ').toLowerCase()
    const sumLow = `${card.slug} ${card.summary}`.toLowerCase()
    const terms = opts.keyword.split(/\s+/).filter(Boolean)
    let kwScore = 0
    for (const t of terms) {
      if (titleLow.includes(t)) kwScore += 10
      else if (kwLow.includes(t)) kwScore += 6
      else if (sumLow.includes(t)) kwScore += 2
    }
    if (kwScore === 0) return -1
    score += kwScore
    matched.push(`kw:${terms.join('+')}(+${kwScore})`)
  }

  // Quality & safety preferences
  if (card.featured) score += 1.5
  if (!card.hasLiteralColor) score += 0.5
  if (opts.surface === 'operate') {
    if (['interactive-tool', 'system-clean', 'architectural'].includes(card.styleRegister)) score += 1.5
    if (card.hasLoop) score -= 2
  }
  if (opts.surface === 'read' && card.motionBudget === 'static') score += 1

  return { score, matched }
}

const index = JSON.parse(readFileSync(INDEX_FILE, 'utf8'))
const opts = parseArgs(process.argv.slice(2))

if (opts.stats) {
  console.log(JSON.stringify(index.stats, null, 2))
  process.exit(0)
}

if (opts.listArchetypes || opts.archetype) {
  const archData = JSON.parse(readFileSync(ARCHETYPES_FILE, 'utf8'))
  const recipesData = JSON.parse(readFileSync(RECIPES_FILE, 'utf8'))
  const bySlug = new Map(index.cards.map((c) => [c.slug, c]))
  const byRecipe = new Map(recipesData.recipes.map((r) => [r.id, r]))
  if (opts.listArchetypes) {
    let list = archData.archetypes
    if (opts.surface) list = list.filter((a) => a.surfaces.includes(opts.surface))
    if (opts.json) {
      console.log(JSON.stringify(list, null, 2))
    } else {
      console.log(`Page Archetypes (${list.length}):\n`)
      for (const a of list) {
        console.log(`- \`${a.id}\` · ${a.name}`)
        console.log(`  surfaces: ${a.surfaces.join(', ')} | recipe: ${a.recommendedRecipe} | photo: ${a.photoDirection?.mode ?? 'unspecified'}`)
        console.log(`  rhythm:   ${a.polarityRhythm}`)
        console.log(`  slots:    ${a.slots.length} (${a.slots.map((s) => s.cardSlug).join(' → ')})`)
        console.log(`  fetch:    node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --archetype ${a.id}\n`)
      }
    }
    process.exit(0)
  }
  const arch = archData.archetypes.find((a) => a.id === opts.archetype)
  if (!arch) {
    console.error(`Archetype not found: ${opts.archetype}`)
    process.exit(1)
  }
  const recipe = byRecipe.get(arch.recommendedRecipe) ?? null
  if (opts.json) {
    console.log(JSON.stringify({ ...arch, recipe, assemblyLaws: archData.assemblyLaws }, null, 2))
  } else {
    console.log(`## ${arch.name} (\`${arch.id}\`)`)
    console.log(`Surfaces: ${arch.surfaces.join(', ')} | Recipe: ${arch.recommendedRecipe}`)
    console.log(`Mood: ${arch.mood}`)
    console.log(`Polarity Rhythm: ${arch.polarityRhythm}`)
    console.log(`Motion Budget: authored<=${arch.motionBudget.authoredMax}, loop<=${arch.motionBudget.continuousLoopMax} (${arch.motionBudget.signature})`)
    if (arch.personalityAxes) {
      const p = arch.personalityAxes
      console.log('\n### Visual Direction & 5-Axis Personality')
      console.log(`- Polarity: ${p.polarity} | Density: ${p.density}/5 | Variance: ${p.variance}/5`)
      console.log(`- Radius:   ${p.radius} | Accent: ${p.accent}`)
    }
    if (recipe) {
      console.log(`- Fonts:    display=${recipe.fonts.display} | body=${recipe.fonts.body} | mono=${recipe.fonts.mono}`)
      console.log(`- Scale:    display=${recipe.typeScale.display} | h2=${recipe.typeScale.h2} | body=${recipe.typeScale.body}`)
      console.log(`- Anti-Default: ${recipe.antiDefault}`)
      if (recipe.materialLanguage) {
        const m = recipe.materialLanguage
        console.log('\n### Material Language (Surface, Edge, Elevation & Tactile Physics)')
        console.log(`- Finish:    ${m.finish}`)
        console.log(`- Edge:      ${m.edge}`)
        console.log(`- Elevation: ${m.elevation}`)
        console.log(`- Tactile:   ${m.tactile}`)
      }
    }
    if (arch.colorDirection) {
      const cd = arch.colorDirection
      console.log('\n### Color Direction (Zero Hardcoded Hex — Remap to Host Tokens)')
      console.log(`- Canvas:   ${cd.canvas}`)
      console.log(`- Ink:      ${cd.ink}`)
      console.log(`- Accent:   ${cd.accent}`)
      console.log(`- Status:   ${cd.statusPresentation} | Soft-Mix Ceiling: ${cd.softMixCeiling}`)
    }
    if (arch.photoDirection) {
      const pd = arch.photoDirection
      console.log('\n### Photography Art Direction')
      console.log(`- Mode:     ${pd.mode} (${pd.register})`)
      console.log(`- Optics:   ${pd.optics}`)
      console.log(`- Lighting: ${pd.lighting}`)
      console.log(`- Lock:     ${pd.polarityLock}`)
      console.log(`- Avoid:    ${pd.avoid}`)
    }
    console.log('\n### Composition Rules')
    for (const r of arch.compositionRules) console.log(`- ${r}`)
    console.log('\n### Reference Slot Sequence (可按原则增删、调序或省略)')
    for (const [i, s] of arch.slots.entries()) {
      const card = bySlug.get(s.cardSlug)
      const warns = card ? warningsFor(card) : ['[MISSING_CARD] Slug not found in cards-index.json']
      console.log(`${i + 1}. [${s.stage}] \`${s.cardSlug}\`${card ? ` · ${card.title} (${card.styleRegister}, ${card.motionBudget})` : ''}`)
      console.log(`   why:      ${s.whyHere}`)
      console.log(`   volume:   ${s.volumeGate} | fallback: ${s.fallback}`)
      if (warns.length > 0) console.log(`   warnings: ${warns.join(' | ')}`)
    }
    console.log('\n### Anti-Clash Rules')
    for (const c of arch.antiClash) console.log(`- ${c}`)
    if (Array.isArray(arch.verificationChecklist) && arch.verificationChecklist.length > 0) {
      console.log('\n### Gate B2 Acceptance Checklist')
      for (const v of arch.verificationChecklist) console.log(`- [ ] ${v}`)
    }
    console.log(`\n### Reference Prompt Seed (需经核心原则与宿主 Token 校准后使用)\n${arch.assemblyPromptTemplate}`)
  }
  process.exit(0)
}

if (opts.slug) {
  const card = index.cards.find((c) => c.slug === opts.slug)
  if (!card) {
    console.error(`Card not found: ${opts.slug}`)
    process.exit(1)
  }
  const full = extractFullPrompt(card)
  const warnings = warningsFor(card)
  if (opts.json) {
    console.log(JSON.stringify({ ...card, warnings, full }, null, 2))
  } else {
    console.log(`### ${card.slug} · ${card.title}${card.featured ? ' ★' : ''}`)
    console.log(`Source: ${card.dimensionFile}:${card.lineStart}-${card.lineEnd}`)
    console.log(`Surfaces: ${card.surfaces.join(', ')} | Content: ${card.contentKinds.join(', ')} | Tasks: ${card.userTasks.join(', ')}`)
    console.log(`Form: structure=[${card.structures.join(', ')}] × interaction=[${card.interactions.join(', ')}] | style=${card.styleRegister} | motion=${card.motionBudget}`)
    if (warnings.length > 0) {
      console.log('Warnings:')
      for (const w of warnings) console.log(`  - ${w}`)
    }
    console.log('\nReference Card (可只借部分槽位；与核心原则 P1–P10 或项目 Token 冲突的局部直接按原则改写):\n' + full)
  }
  process.exit(0)
}

const ranked = []
for (const card of index.cards) {
  const res = scoreCard(card, opts)
  if (res === -1) continue
  ranked.push({ card, score: res.score, matched: res.matched })
}

// Sort by score descending, then featured, then fewer warnings, then slug for stability
ranked.sort((a, b) => {
  if (b.score !== a.score) return b.score - a.score
  if (a.card.featured !== b.card.featured) return a.card.featured ? -1 : 1
  if (a.card.hasLiteralColor !== b.card.hasLiteralColor) return a.card.hasLiteralColor ? 1 : -1
  return a.card.slug.localeCompare(b.card.slug)
})

// Diversity pass: avoid returning 5 cards with identical style + structure combo
const picked = []
const seenCombos = new Map()
for (const item of ranked) {
  const key = `${item.card.dimension}:${item.card.styleRegister}:${item.card.structures[0]}`
  const count = seenCombos.get(key) ?? 0
  if (count >= 2 && ranked.length > opts.limit) continue
  seenCombos.set(key, count + 1)
  picked.push(item)
  if (picked.length >= opts.limit) break
}

if (opts.json) {
  console.log(
    JSON.stringify(
      picked.map(({ card, score, matched }) => ({
        ...card,
        score,
        matched,
        warnings: warningsFor(card),
        ...(opts.full ? { full: extractFullPrompt(card) } : {}),
      })),
      null,
      2,
    ),
  )
  process.exit(0)
}

if (picked.length === 0) {
  console.log('No exact card matched those filters.')
  console.log('Normal path: no card needed. Derive directly from core principles + data topology (references/design-model.md §8 and principles/core-design-principles.md §11), or relax --content / --style / --no-collage to look for inspiration.')
  process.exit(0)
}

console.log(`Found ${ranked.length} matches (showing top ${picked.length} diverse hits):\n`)
for (const [idx, { card, matched }] of picked.entries()) {
  console.log(`${idx + 1}. \`${card.slug}\` · ${card.title}${card.featured ? ' ★' : ''}`)
  console.log(`   match: ${matched.join(' · ') || 'default'} | style: ${card.styleRegister} | motion: ${card.motionBudget} | volume: ${card.volumeHint}`)
  console.log(`   form:  structure=[${card.structures.join(', ')}] × interaction=[${card.interactions.join(', ')}]`)
  console.log(`   idea:  ${card.summary}`)
  const warnings = warningsFor(card)
  if (warnings.length > 0) console.log(`   warn:  ${warnings.join(' | ')}`)
  if (opts.full) console.log(`\n${extractFullPrompt(card)}\n`)
  else console.log(`   fetch: node .agents/skills/ux-ui-craft/scripts/query-cards.mjs --slug ${card.slug}`)
  console.log('')
}
