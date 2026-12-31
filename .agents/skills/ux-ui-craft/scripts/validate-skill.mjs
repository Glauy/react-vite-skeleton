#!/usr/bin/env node
/**
 * Health check for .agents/skills/ux-ui-craft:
 * - Zero broken relative markdown links
 * - SKILL.md size budget (keeps router lean <= 18 KB)
 * - Frontmatter description <= 200 chars
 * - Version alignment across canonical entry files
 * - Core principles handbook exists, covers P1-P10, and is linked from SKILL.md
 * - All 222 cards present in cards-index.json with zero duplicates or dead slugs
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SKILL_ROOT = path.resolve(__dirname, '..')
const EXPECTED_VERSION = '4.6.0'
const EXPECTED_CARDS = 222
const MAX_SKILL_MD_BYTES = 18 * 1024

const errors = []
const fail = (msg) => errors.push(msg)

function walkMd(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMd(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out.sort()
}

// 1. SKILL.md size & frontmatter
const skillPath = path.join(SKILL_ROOT, 'SKILL.md')
const skillSize = statSync(skillPath).size
if (skillSize > MAX_SKILL_MD_BYTES) {
  fail(`SKILL.md exceeds lean router budget: ${skillSize} bytes > ${MAX_SKILL_MD_BYTES} bytes`)
}
const skillText = readFileSync(skillPath, 'utf8')
const descMatch = skillText.match(/description:\s*"([^"]+)"/)
if (!descMatch) fail('SKILL.md missing quoted description in frontmatter')
else if (descMatch[1].length > 200) fail(`SKILL.md description too long: ${descMatch[1].length} > 200 chars`)
if (!skillText.includes(`version: "${EXPECTED_VERSION}"`)) {
  fail(`SKILL.md frontmatter version != ${EXPECTED_VERSION}`)
}

// 2. Version alignment across canonical docs
for (const rel of [
  'references/overview.md',
  'references/design-model.md',
  'references/content-type-routing.md',
  'references/anti-cheapness-critique.md',
  'references/visual-direction-and-materiality.md',
]) {
  const text = readFileSync(path.join(SKILL_ROOT, rel), 'utf8')
  if (!text.includes(EXPECTED_VERSION)) fail(`${rel} missing version ${EXPECTED_VERSION}`)
}

// 2.5 Core principles layer guard (prevents regression back to card-first routing)
const principlesRel = 'references/principles/core-design-principles.md'
if (!existsSync(path.join(SKILL_ROOT, principlesRel))) {
  fail('Missing core principles handbook: ' + principlesRel)
} else {
  const pText = readFileSync(path.join(SKILL_ROOT, principlesRel), 'utf8')
  for (let i = 1; i <= 10; i += 1) {
    if (!pText.includes('P' + i + ' ·')) fail(principlesRel + ' missing principle P' + i)
  }
}
if (!skillText.includes('references/principles/core-design-principles.md')) {
  fail('SKILL.md must link to references/principles/core-design-principles.md')
}

// 3. Zero broken relative markdown links
const mdFiles = walkMd(SKILL_ROOT)
for (const file of mdFiles) {
  const rel = path.relative(SKILL_ROOT, file)
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = m[1].trim()
    if (/^(https?:|#|mailto:)/.test(target)) continue
    const clean = target.split('#')[0]
    if (!clean) continue
    const resolved = path.resolve(path.dirname(file), clean)
    if (!existsSync(resolved)) {
      fail(`Broken link in ${rel} -> ${target}`)
    }
  }
}

// 4. Index integrity (all 222 cards, no duplicate slugs, live source files)
const indexPath = path.join(SKILL_ROOT, 'references', 'cards-index.json')
if (!existsSync(indexPath)) {
  fail('Missing references/cards-index.json (run node scripts/build-index.mjs)')
} else {
  const index = JSON.parse(readFileSync(indexPath, 'utf8'))
  if (index.version !== EXPECTED_VERSION) fail(`cards-index.json version ${index.version} != ${EXPECTED_VERSION}`)
  if (index.cards.length !== EXPECTED_CARDS) fail(`cards-index.json expected ${EXPECTED_CARDS} cards, got ${index.cards.length}`)
  const slugs = new Set()
  for (const card of index.cards) {
    if (slugs.has(card.slug)) fail(`Duplicate slug in index: ${card.slug}`)
    slugs.add(card.slug)
    const src = path.join(SKILL_ROOT, card.dimensionFile)
    if (!existsSync(src)) fail(`Card ${card.slug} points to missing file ${card.dimensionFile}`)
  }

  // 5. All slug references in routing docs must exist in cards-index.json
  for (const rel of [
    'references/design-model.md',
    'references/content-type-routing.md',
    'references/design-points/overview.md',
  ]) {
    const text = readFileSync(path.join(SKILL_ROOT, rel), 'utf8')
    const backticked = [...text.matchAll(/`([a-z0-9]+-[a-z0-9]+(?:-[a-z0-9]+)+)`/g)].map((m) => m[1])
    for (const token of new Set(backticked)) {
      if (
        token.includes('/') ||
        token.startsWith('data-') ||
        token.startsWith('prefers-') ||
        token.startsWith('plain-') ||
        token.startsWith('grid-') ||
        token.startsWith('scroll-') ||
        token.startsWith('view-') ||
        token.startsWith('text-') ||
        token.startsWith('bg-') ||
        token.startsWith('border-') ||
        token.startsWith('shadow-') ||
        [
          'ux-ui-craft',
          'design-model',
          'content-type-routing',
          'core-design-points',
          'design-system-and-tokens',
          'ux-architecture-playbook',
          'surface-component-playbook',
          'optimization-playbook',
          'modern-craft-floor',
          'motion-and-choreography',
          'interactive-tool',
          'system-clean',
          'craft-collage',
          'continuous-loop',
          'spec-rules',
          'data-table',
          'form-settings',
          'docs-faq',
          'nav-filter',
          'account-billing',
          'activity-collab',
          'analytics-metrics',
          'guide-steps',
          'pricing-compare',
          'media-gallery',
          'timeline-roadmap',
          'manifesto-footer',
        ].includes(token)
      ) {
        continue
      }
      if (!slugs.has(token)) fail(`Unknown slug in ${rel}: ${token}`)
    }
  }
}

// 6. Validate design-recipes.json
const recipesPath = path.join(SKILL_ROOT, 'references', 'design-recipes.json')
const recipeIds = new Set()
if (!existsSync(recipesPath)) fail('Missing references/design-recipes.json')
else {
  const recipes = JSON.parse(readFileSync(recipesPath, 'utf8'))
  if (!Array.isArray(recipes.recipes) || recipes.recipes.length < 8) {
    fail(`design-recipes.json must contain >=8 recipes (got ${recipes.recipes?.length ?? 0})`)
  }
  for (const r of recipes.recipes || []) {
    recipeIds.add(r.id)
    if (!r.materialLanguage || !r.materialLanguage.finish || !r.materialLanguage.edge || !r.materialLanguage.elevation) {
      fail(`Recipe ${r.id} missing complete materialLanguage`)
    }
  }
}

// 7. Validate page-archetypes.json closed-loop integrity & image-art-direction.md
const archPath = path.join(SKILL_ROOT, 'references', 'page-archetypes.json')
let archCount = 0
const STRICT_NON_COLLAGE_RECIPES = new Set([
  'swiss-architectural',
  'mineral-calm-neutral',
  'precision-dark-instrument',
  'calm-operational-workbench',
])
if (!existsSync(archPath)) {
  fail('Missing references/page-archetypes.json')
} else {
  const arch = JSON.parse(readFileSync(archPath, 'utf8'))
  if (arch.version !== EXPECTED_VERSION) fail(`page-archetypes.json version ${arch.version} != ${EXPECTED_VERSION}`)
  if (!Array.isArray(arch.archetypes) || arch.archetypes.length < 8) {
    fail('page-archetypes.json must contain >=8 archetypes')
  } else {
    archCount = arch.archetypes.length
    const idxBySlug = existsSync(indexPath)
      ? new Map(JSON.parse(readFileSync(indexPath, 'utf8')).cards.map((c) => [c.slug, c]))
      : new Map()
    const seenArch = new Set()
    for (const a of arch.archetypes) {
      if (seenArch.has(a.id)) fail(`Duplicate archetype id: ${a.id}`)
      seenArch.add(a.id)
      if (recipeIds.size > 0 && !recipeIds.has(a.recommendedRecipe)) {
        fail(`Archetype ${a.id} references unknown recipe: ${a.recommendedRecipe}`)
      }
      if (!a.colorDirection || !a.colorDirection.canvas || !a.colorDirection.accent) {
        fail(`Archetype ${a.id} missing complete colorDirection`)
      }
      if (!a.photoDirection || !a.photoDirection.mode) {
        fail(`Archetype ${a.id} missing photoDirection`)
      }
      if (!Array.isArray(a.verificationChecklist) || a.verificationChecklist.length < 3) {
        fail(`Archetype ${a.id} must define >=3 verificationChecklist items`)
      }
      let loopSlots = 0
      for (const s of a.slots || []) {
        const card = idxBySlug.get(s.cardSlug)
        if (!card) {
          fail(`Archetype ${a.id} references unknown cardSlug: ${s.cardSlug}`)
          continue
        }
        if (card.hasLoop) loopSlots += 1
        if (STRICT_NON_COLLAGE_RECIPES.has(a.recommendedRecipe) && card.styleRegister === 'craft-collage') {
          fail(`Archetype ${a.id} (${a.recommendedRecipe}) clashes with craft-collage card: ${s.cardSlug}`)
        }
      }
      const maxLoop = a.motionBudget?.continuousLoopMax ?? 0
      if (loopSlots > maxLoop) {
        fail(`Archetype ${a.id} declares continuousLoopMax=${maxLoop} but includes ${loopSlots} looping card(s)`)
      }
    }
  }
}
for (const requiredRef of [
  'references/image-art-direction.md',
  'references/anti-cheapness-critique.md',
  'references/visual-direction-and-materiality.md',
]) {
  if (!existsSync(path.join(SKILL_ROOT, requiredRef))) {
    fail(`Missing ${requiredRef}`)
  }
}

if (errors.length > 0) {
  console.error(`ux-ui-craft validation failed (${errors.length}):`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

console.log(
  `ux-ui-craft v${EXPECTED_VERSION} validation passed: SKILL.md=${skillSize}B, ${mdFiles.length} markdown files, 0 broken links, ${EXPECTED_CARDS}/${EXPECTED_CARDS} cards indexed, ${recipeIds.size} recipes, ${archCount} page archetypes (closed-loop checks OK).`,
)
