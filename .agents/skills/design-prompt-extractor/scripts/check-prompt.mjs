#!/usr/bin/env node
/**
 * 轻量提示词与 Skill 体检脚本（零外部依赖）：
 *   1) 检查提炼出的提示词文件：裸色值 / 代码泄漏 / 字面色相词 / 循环与道具风险 / 必填结构
 *      用法：node .agents/skills/design-prompt-extractor/scripts/check-prompt.mjs <file.md>
 *   2) 自检 Skill 自身链接完整与 SKILL.md 体积预算：
 *      用法：node .agents/skills/design-prompt-extractor/scripts/check-prompt.mjs --validate-skill
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SKILL_ROOT = path.resolve(__dirname, '..')
const MAX_SKILL_MD_BYTES = 18 * 1024

const LITERAL_COLOR_TERMS = [
  '纯色深绿', '亮蓝', '高亮紫', '浅黄绿', '暖粉', '冷紫', '暖黄', '亮红', '暖红',
  '深绿', '深青黑', '深青', '暖橙', '深蓝', '浅绿', '紫雾', '电钴', '朱红', '陶土',
  '奶油', '柔粉', '暖米色', '暖白', '米白', '纯白', '深黑', '墨黑', '草绿', '粉彩',
  '暖棕', '钴蓝', '天蓝', '琥珀', '玫瑰', '薄荷', '青绿',
]

const LOOP_TERMS = ['无限', '持续自转', '跑马灯', '匀速轮播', '不断旋转', '自动轮播', '常驻旋转', '连续旋转', '连续传送带']
const PROP_TERMS = ['回形针', '火漆', '蜡封', '晒衣绳', '拍立得', '螺旋本', '雨篷', '票据存根']

const CODE_LEAK_RE = [
  { name: 'hex color', re: /#[0-9a-fA-F]{3,8}\b/g },
  { name: 'rgb/hsl function', re: /\b(?:rgba?|hsla?|oklch)\s*\(/gi },
  { name: 'CSS property', re: /\b(?:padding|margin|backdrop-filter|border-radius|z-index|font-family)\s*:/gi },
  { name: 'Tailwind/React token', re: /\b(?:className|useState|useEffect|flex-col|grid-cols-\d+|bg-[a-z]+-\d{2,3}|px-\d+|rounded-[a-z]+)\b/g },
]

function walkMd(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMd(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out.sort()
}

function validateSkill() {
  const errors = []
  const skillPath = path.join(SKILL_ROOT, 'SKILL.md')
  if (!existsSync(skillPath)) {
    console.error('Missing SKILL.md')
    process.exit(1)
  }
  const size = statSync(skillPath).size
  if (size > MAX_SKILL_MD_BYTES) {
    errors.push(`SKILL.md exceeds budget: ${size} > ${MAX_SKILL_MD_BYTES} bytes`)
  }
  const text = readFileSync(skillPath, 'utf8')
  const descMatch = text.match(/description:\s*"([^"]+)"/)
  if (!descMatch) errors.push('SKILL.md missing quoted description in frontmatter')
  else if (descMatch[1].length > 200) errors.push(`description too long: ${descMatch[1].length} > 200 chars`)

  for (const file of walkMd(SKILL_ROOT)) {
    const rel = path.relative(SKILL_ROOT, file)
    const content = readFileSync(file, 'utf8')
    for (const m of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = m[1].trim()
      if (/^(https?:|#|mailto:)/.test(target)) continue
      const clean = target.split('#')[0]
      if (!clean) continue
      const resolved = path.resolve(path.dirname(file), clean)
      if (!existsSync(resolved)) errors.push(`Broken link in ${rel} -> ${target}`)
    }
  }

  if (errors.length > 0) {
    console.error('Skill validation failed:\n- ' + errors.join('\n- '))
    process.exit(1)
  }
  console.log(`design-prompt-extractor self-check passed (${walkMd(SKILL_ROOT).length} md files, SKILL.md ${size} bytes, 0 broken links)`)
}

function checkPromptFile(targetPath) {
  if (!existsSync(targetPath)) {
    console.error(`File not found: ${targetPath}`)
    process.exit(1)
  }
  const raw = readFileSync(targetPath, 'utf8')
  const errors = []
  const warnings = []

  // Strip fenced code blocks only when inspecting structural headers? No: prompts must not leak code/colors anywhere.
  for (const { name, re } of CODE_LEAK_RE) {
    const hits = [...new Set([...raw.matchAll(re)].map((m) => m[0]))]
    if (hits.length > 0) errors.push(`Leak (${name}): ${hits.slice(0, 8).join(', ')}`)
  }

  const colorHits = LITERAL_COLOR_TERMS.filter((t) => raw.includes(t))
  if (colorHits.length > 0) {
    warnings.push(`[TOKEN_REMAP] Literal color words found: ${colorHits.join('、')}`)
  }

  const loopHits = LOOP_TERMS.filter((t) => raw.includes(t))
  if (loopHits.length > 0 && !/暂停|减弱动|reduced-motion/.test(raw)) {
    errors.push(`[LOOP_GUARD] Loop terms (${loopHits.join('、')}) missing pause/reduced-motion fallback`)
  } else if (loopHits.length > 0) {
    warnings.push(`[LOOP_GUARD] Contains loop (${loopHits.join('、')}) — ensure page budget <= 1`)
  }

  const propHits = PROP_TERMS.filter((t) => raw.includes(t))
  if (propHits.length > 0) {
    warnings.push(`[PROP_ABSTRACT] Strong prop metaphors found: ${propHits.join('、')}`)
  }

  if (raw.includes('### `') && raw.includes('**提示词**：')) {
    if (!raw.includes('**角色**：')) errors.push('Format C missing **角色**：')
    if (!raw.includes('**关键词**：')) errors.push('Format C missing **关键词**：')
    if (!raw.includes('必须避免')) errors.push('Format C missing 必须避免 guardrail')
    if (!raw.includes('{{target}}')) warnings.push('Consider using {{target}} placeholder in Format C prompt')
  } else if (raw.trim().length < 80) {
    errors.push(`Prompt too short (${raw.trim().length} chars); likely missing ratio, interaction, or guardrail`)
  }

  if (warnings.length > 0) console.log('Warnings:\n- ' + warnings.join('\n- '))
  if (errors.length > 0) {
    console.error('Errors:\n- ' + errors.join('\n- '))
    process.exit(1)
  }
  console.log(`Prompt check passed: ${targetPath} (${errors.length} errors, ${warnings.length} warnings)`)
}

const arg = process.argv[2]
if (arg === '--validate-skill') validateSkill()
else if (arg) checkPromptFile(arg)
else {
  console.log('Usage:\n  node scripts/check-prompt.mjs <prompt-file.md>\n  node scripts/check-prompt.mjs --validate-skill')
  process.exit(1)
}
