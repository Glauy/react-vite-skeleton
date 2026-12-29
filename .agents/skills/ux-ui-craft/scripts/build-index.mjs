#!/usr/bin/env node
/**
 * Builds .agents/skills/ux-ui-craft/references/cards-index.json directly from
 * the 7 canonical markdown files in references/design-points/ (222 cards).
 *
 * Single source of truth: card prose stays in design-points/*.md; this script
 * extracts deterministic retrieval metadata (Surface, Content Kind, User Task,
 * Form Grammar slots, style register, motion budget, literal color warnings,
 * and line offsets) so query-cards.mjs can return 2-5 exact hits instead of
 * forcing an AI to load 644 KB of markdown into context.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SKILL_ROOT = path.resolve(__dirname, '..')
const DP_DIR = path.join(SKILL_ROOT, 'references', 'design-points')
const OUT_FILE = path.join(SKILL_ROOT, 'references', 'cards-index.json')

const DIM_MAP = {
  '01-hero-stage.md': 'hero',
  '02-nav-discovery.md': 'nav',
  '03-showcase-cards.md': 'showcase',
  '04-value-conversion.md': 'value',
  '05-interactive-flow.md': 'interactive',
  '06-narrative-footer.md': 'narrative',
  '07-operate-and-elements.md': 'operate-element',
}

const LITERAL_COLOR_TERMS = [
  '纯色深绿',
  '亮蓝',
  '高亮紫',
  '浅黄绿',
  '暖粉',
  '冷紫',
  '暖黄',
  '亮红',
  '暖红',
  '深绿',
  '深青黑',
  '深青',
  '暖橙',
  '深蓝',
  '浅绿',
  '紫雾',
  '紫色',
  '黄色',
  '浅木色',
  '暖金',
  '亮绿',
  '朱红',
  '陶土',
  '奶油',
  '柔粉',
  '暗夜',
  '暖米色',
  '暖白',
  '米白',
  '纯白',
  '深黑',
  '墨黑',
  '草绿',
  '粉彩',
  '暖棕',
  '钴蓝',
  '天蓝',
  '琥珀',
  '玫瑰',
  '薄荷',
  '青绿',
  '青色',
  '橙色',
  '蓝色',
  '绿色',
  '红色',
  '粉色',
  '金色',
  '银色',
]

const LOOP_TERMS = ['无限', '持续自转', '跑马灯', '循环', '匀速轮播', '不断旋转', '自动轮播', '常驻旋转', '连续旋转', '连续传送带']

const COLLAGE_TERMS = [
  '贴纸',
  '回形针',
  '火漆',
  '锯齿',
  '扇贝',
  '折角',
  '手绘',
  '便利贴',
  '涂鸦',
  '蜡封',
  '拍立得',
  '晒衣绳',
  '拼贴',
  '纸飞机',
  '波浪带',
  '花边',
  '星爆',
  '雨篷',
  '活页',
  '螺旋本',
  '票据',
  '倾斜',
  '微倾',
  '相纸',
  '挂绳',
  '夹子',
]

const PROP_METAPHOR_TERMS = [
  '回形针',
  '火漆',
  '蜡封',
  '晒衣绳',
  '拍立得',
  '胶片',
  '锯齿',
  '扇贝',
  '雨篷',
  '活页',
  '螺旋本',
  '贴纸',
  '便利贴',
  '星爆',
  '涂鸦',
  '手绘',
  '瓶身',
  '花边',
  '相纸',
]

// High-precision overrides for flagship cross-domain cards referenced across
// design-model.md, content-type-routing.md, and skeleton docs.
const CURATED_OVERRIDES = {
  'heron-banchi-pattern-audit': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['spec-rules', 'guide-steps', 'status'],
    userTasks: ['verify', 'operate', 'compare'],
    structures: ['split', 'index', 'canvas'],
    interactions: ['adopt', 'select'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'teepin-portapu-stack-promises': {
    surfaces: ['persuade', 'experience'],
    contentKinds: ['spec-rules', 'analytics-metrics'],
    userTasks: ['locate', 'verify', 'compare'],
    structures: ['stack', 'split', 'index'],
    interactions: ['select'],
    styleRegister: 'architectural',
    motionBudget: 'subtle',
  },
  'longeva-clinical-step-compare': {
    surfaces: ['persuade', 'operate', 'read'],
    contentKinds: ['spec-rules', 'pricing-compare', 'guide-steps'],
    userTasks: ['compare', 'verify', 'decide'],
    structures: ['steps', 'matrix'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'crevo-qiongtong-cobalt-wireframe-ledger': {
    surfaces: ['persuade', 'operate', 'read'],
    contentKinds: ['spec-rules', 'data-table', 'docs-faq'],
    userTasks: ['locate', 'verify', 'read'],
    structures: ['index', 'split'],
    interactions: ['read', 'select'],
    styleRegister: 'architectural',
    motionBudget: 'static',
  },
  'goodgarms-borderless-value-matrix': {
    surfaces: ['persuade', 'operate', 'read'],
    contentKinds: ['pricing-compare', 'data-table', 'spec-rules'],
    userTasks: ['compare', 'decide', 'locate'],
    structures: ['matrix', 'grid'],
    interactions: ['read'],
    styleRegister: 'system-clean',
    motionBudget: 'static',
  },
  'heron-gongdu-budget-ledger': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['data-table', 'pricing-compare', 'account-billing'],
    userTasks: ['compare', 'verify', 'decide'],
    structures: ['matrix', 'index'],
    interactions: ['select', 'edit'],
    styleRegister: 'system-clean',
    motionBudget: 'static',
  },
  'freshfold-pricing-ledger': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['pricing-compare', 'account-billing'],
    userTasks: ['compare', 'decide', 'verify'],
    structures: ['matrix', 'index'],
    interactions: ['select'],
    styleRegister: 'editorial',
    motionBudget: 'subtle',
  },
  'northeasttomato-sku-catalog-grid': {
    surfaces: ['persuade', 'experience', 'operate'],
    contentKinds: ['nav-filter', 'media-gallery'],
    userTasks: ['browse', 'locate', 'operate'],
    structures: ['grid'],
    interactions: ['filter', 'select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'ui8-dark-asset-filter-grid': {
    surfaces: ['operate', 'experience', 'persuade'],
    contentKinds: ['nav-filter', 'media-gallery'],
    userTasks: ['filter', 'locate', 'browse'],
    structures: ['grid', 'index'],
    interactions: ['filter', 'select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'goodgarms-typographic-cloud': {
    surfaces: ['persuade', 'experience', 'read'],
    contentKinds: ['nav-filter', 'docs-faq'],
    userTasks: ['browse', 'locate'],
    structures: ['index'],
    interactions: ['filter', 'select'],
    styleRegister: 'editorial',
    motionBudget: 'subtle',
  },
  'notion-hero-live-workspace': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['hero', 'form-settings', 'data-table'],
    userTasks: ['orient', 'operate'],
    structures: ['split', 'canvas'],
    interactions: ['select', 'edit'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'notion-cineboard-crew-hero': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['hero', 'activity-collab'],
    userTasks: ['orient', 'operate'],
    structures: ['canvas', 'grid'],
    interactions: ['select', 'edit'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'filip-yinjian-filmstrip-inspector': {
    surfaces: ['operate', 'experience'],
    contentKinds: ['media-gallery', 'spec-rules', 'form-settings'],
    userTasks: ['verify', 'operate', 'compare'],
    structures: ['split', 'dock'],
    interactions: ['select', 'edit'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'filip-yinjian-proof-sheet-matrix': {
    surfaces: ['experience', 'operate', 'persuade'],
    contentKinds: ['media-gallery', 'data-table'],
    userTasks: ['browse', 'compare', 'locate'],
    structures: ['matrix', 'grid'],
    interactions: ['select', 'filter'],
    styleRegister: 'editorial',
    motionBudget: 'subtle',
  },
  'filip-qixu-sheet-strip-morph': {
    surfaces: ['experience', 'persuade'],
    contentKinds: ['media-gallery'],
    userTasks: ['browse', 'compare'],
    structures: ['matrix', 'grid'],
    interactions: ['select'],
    styleRegister: 'editorial',
    motionBudget: 'authored',
  },
  'standalone-chapter-snap-deck': {
    surfaces: ['persuade', 'experience'],
    contentKinds: ['guide-steps', 'timeline-roadmap', 'manifesto-footer'],
    userTasks: ['read', 'orient'],
    structures: ['steps', 'index'],
    interactions: ['scroll-choreography', 'select'],
    styleRegister: 'architectural',
    motionBudget: 'authored',
  },
  'markfolio-yanzhi-process-deck': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['guide-steps', 'spec-rules'],
    userTasks: ['orient', 'verify', 'locate'],
    structures: ['split', 'stack', 'steps'],
    interactions: ['select', 'scroll-choreography'],
    styleRegister: 'architectural',
    motionBudget: 'subtle',
  },
  'heron-gongdu-floorplan-cad': {
    surfaces: ['operate', 'persuade'],
    contentKinds: ['spec-rules', 'analytics-metrics', 'form-settings'],
    userTasks: ['verify', 'operate', 'compare'],
    structures: ['split', 'canvas'],
    interactions: ['adopt', 'filter', 'select'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'longeva-biomarker-sample-card': {
    surfaces: ['persuade', 'operate'],
    contentKinds: ['analytics-metrics', 'spec-rules'],
    userTasks: ['verify', 'compare', 'locate'],
    structures: ['grid', 'index'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'static',
  },
  'oven-zhuoyi-split-timeline': {
    surfaces: ['persuade', 'experience', 'read'],
    contentKinds: ['timeline-roadmap', 'docs-faq'],
    userTasks: ['locate', 'read', 'orient'],
    structures: ['split', 'timeline'],
    interactions: ['select', 'scroll-choreography'],
    styleRegister: 'editorial',
    motionBudget: 'subtle',
  },
  'northeasttomato-cannery-faq-modal': {
    surfaces: ['persuade', 'read', 'utility'],
    contentKinds: ['docs-faq'],
    userTasks: ['read', 'locate'],
    structures: ['index'],
    interactions: ['expand'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'crevo-jizhen-chat-bubbles-quotes': {
    surfaces: ['persuade', 'experience', 'operate'],
    contentKinds: ['activity-collab', 'manifesto-footer'],
    userTasks: ['read', 'browse'],
    structures: ['timeline', 'index'],
    interactions: ['read'],
    styleRegister: 'editorial',
    motionBudget: 'subtle',
  },
  'daylight-interrupted-manifesto': {
    surfaces: ['persuade', 'experience', 'read'],
    contentKinds: ['manifesto-footer', 'docs-faq'],
    userTasks: ['read', 'orient'],
    structures: ['band', 'split'],
    interactions: ['read'],
    styleRegister: 'editorial',
    motionBudget: 'static',
  },
  'provence-serif-editorial-hero': {
    surfaces: ['persuade', 'experience'],
    contentKinds: ['hero'],
    userTasks: ['orient'],
    structures: ['split', 'band'],
    interactions: ['read'],
    styleRegister: 'editorial',
    motionBudget: 'static',
  },
  'goodgarms-centered-opposing-hero': {
    surfaces: ['persuade', 'experience'],
    contentKinds: ['hero', 'media-gallery'],
    userTasks: ['orient', 'browse'],
    structures: ['band', 'grid'],
    interactions: ['read'],
    styleRegister: 'editorial',
    motionBudget: 'continuous-loop',
  },
  'daylight-glare-wipe-comparator': {
    surfaces: ['persuade', 'experience', 'operate'],
    contentKinds: ['pricing-compare', 'media-gallery', 'spec-rules'],
    userTasks: ['compare', 'verify'],
    structures: ['split', 'canvas'],
    interactions: ['drag'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'vonder-radial-time-rail-dial': {
    surfaces: ['persuade', 'experience', 'operate'],
    contentKinds: ['guide-steps', 'timeline-roadmap'],
    userTasks: ['orient', 'browse', 'compare'],
    structures: ['split', 'timeline'],
    interactions: ['select', 'drag'],
    styleRegister: 'architectural',
    motionBudget: 'subtle',
  },
  'brightpath-timbre-two-tone-serif': {
    surfaces: ['persuade', 'experience', 'read'],
    contentKinds: ['manifesto-footer'],
    userTasks: ['read', 'orient'],
    structures: ['band'],
    interactions: ['read'],
    styleRegister: 'editorial',
    motionBudget: 'static',
  },
  // === 07-operate-and-elements.md (20 curated Operate / State / Element cards) ===
  'op-master-detail-inspector': {
    scope: 'region',
    surfaces: ['operate'],
    contentKinds: ['data-table', 'spec-rules', 'inspector'],
    subKinds: ['inspector'],
    userTasks: ['locate', 'verify', 'operate'],
    structures: ['split', 'index'],
    interactions: ['select'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'op-filter-saved-view-toolbar': {
    scope: 'region',
    surfaces: ['operate', 'utility', 'read'],
    contentKinds: ['nav-filter', 'toolbar'],
    subKinds: ['toolbar', 'header'],
    userTasks: ['locate', 'browse', 'operate'],
    structures: ['band', 'index'],
    interactions: ['filter', 'select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-inline-edit-ledger': {
    scope: 'region',
    surfaces: ['operate'],
    contentKinds: ['data-table', 'spec-rules'],
    subKinds: [],
    userTasks: ['operate', 'verify', 'compare'],
    structures: ['matrix', 'index'],
    interactions: ['edit', 'select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-batch-action-dock': {
    scope: 'region',
    surfaces: ['operate'],
    contentKinds: ['data-table', 'status', 'batch'],
    subKinds: ['batch'],
    userTasks: ['operate'],
    structures: ['dock'],
    interactions: ['adopt', 'select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-settings-preview-split': {
    scope: 'region',
    surfaces: ['operate', 'utility'],
    contentKinds: ['form-settings', 'settings'],
    subKinds: ['settings'],
    userTasks: ['operate', 'verify'],
    structures: ['split', 'index'],
    interactions: ['edit', 'simulate'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-kpi-benchmark-strip': {
    scope: 'region',
    surfaces: ['operate', 'persuade'],
    contentKinds: ['analytics-metrics', 'kpi'],
    subKinds: ['kpi'],
    userTasks: ['compare', 'verify', 'orient'],
    structures: ['band', 'matrix'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-activity-grouped-feed': {
    scope: 'region',
    surfaces: ['operate'],
    contentKinds: ['activity-collab', 'timeline-roadmap'],
    subKinds: [],
    userTasks: ['read', 'locate', 'operate'],
    structures: ['timeline', 'index'],
    interactions: ['select', 'filter'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-onboarding-progress-checklist': {
    scope: 'region',
    surfaces: ['operate', 'persuade'],
    contentKinds: ['guide-steps', 'status'],
    subKinds: [],
    userTasks: ['orient', 'operate'],
    structures: ['steps', 'index'],
    interactions: ['adopt', 'expand'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-permission-gate-matrix': {
    scope: 'region',
    surfaces: ['operate'],
    contentKinds: ['account-billing', 'data-table', 'permission'],
    subKinds: ['permission'],
    userTasks: ['verify', 'operate', 'compare'],
    structures: ['matrix'],
    interactions: ['edit', 'filter'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'op-command-palette-jump': {
    scope: 'element',
    surfaces: ['operate', 'read', 'utility'],
    contentKinds: ['nav-filter', 'command'],
    subKinds: ['command'],
    userTasks: ['locate', 'operate'],
    structures: ['index'],
    interactions: ['filter', 'select'],
    styleRegister: 'interactive-tool',
    motionBudget: 'subtle',
  },
  'el-empty-state-action': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'read', 'utility'],
    contentKinds: ['status', 'empty'],
    subKinds: ['empty'],
    userTasks: ['orient', 'operate'],
    structures: ['band'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'static',
  },
  'el-error-recovery-banner': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'read', 'utility'],
    contentKinds: ['status', 'form-settings', 'error'],
    subKinds: ['error'],
    userTasks: ['verify', 'operate'],
    structures: ['band'],
    interactions: ['select', 'edit'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-skeleton-layout-match': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'experience', 'read'],
    contentKinds: ['status', 'skeleton'],
    subKinds: ['skeleton'],
    userTasks: ['orient'],
    structures: ['grid', 'index'],
    interactions: ['read'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-destructive-confirm-dialog': {
    scope: 'element',
    surfaces: ['operate', 'utility', 'persuade'],
    contentKinds: ['status', 'form-settings', 'confirm'],
    subKinds: ['confirm'],
    userTasks: ['decide', 'operate'],
    structures: ['band'],
    interactions: ['edit', 'select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-undo-toast-notice': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'read', 'utility'],
    contentKinds: ['status', 'toast', 'undo'],
    subKinds: ['toast', 'undo'],
    userTasks: ['verify', 'operate'],
    structures: ['dock'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-status-badge-pair': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'read', 'utility'],
    contentKinds: ['status', 'badge'],
    subKinds: ['badge'],
    userTasks: ['verify', 'locate'],
    structures: ['index'],
    interactions: ['read'],
    styleRegister: 'system-clean',
    motionBudget: 'static',
  },
  'el-segmented-mode-switch': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'experience', 'read', 'utility'],
    contentKinds: ['nav-filter', 'segmented'],
    subKinds: ['segmented'],
    userTasks: ['select', 'operate'].filter((t) => t !== 'select').concat('locate'),
    structures: ['dock'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-form-dirty-save-bar': {
    scope: 'element',
    surfaces: ['operate', 'utility'],
    contentKinds: ['form-settings', 'status', 'savebar'],
    subKinds: ['savebar'],
    userTasks: ['operate', 'decide'],
    structures: ['dock'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-offline-stale-ribbon': {
    scope: 'element',
    surfaces: ['operate', 'read', 'utility'],
    contentKinds: ['status', 'offline'],
    subKinds: ['offline'],
    userTasks: ['verify', 'operate'],
    structures: ['band'],
    interactions: ['select'],
    styleRegister: 'system-clean',
    motionBudget: 'subtle',
  },
  'el-numeric-kpi-cell': {
    scope: 'element',
    surfaces: ['operate', 'persuade', 'read'],
    contentKinds: ['data-table', 'analytics-metrics', 'kpi'],
    subKinds: ['kpi'],
    userTasks: ['compare', 'verify'],
    structures: ['matrix'],
    interactions: ['read'],
    styleRegister: 'system-clean',
    motionBudget: 'static',
  },
}

const uniq = (arr) => [...new Set(arr)]
const hasAny = (text, terms) => terms.some((t) => text.includes(t))

function detectLiteralColors(text) {
  const found = []
  for (const term of LITERAL_COLOR_TERMS) {
    if (text.includes(term)) found.push(term)
  }
  return uniq(found)
}

function inferStructures(dim, text) {
  const s = []
  if (hasAny(text, ['叠栈', '叠卡', '层叠', '堆叠', 'Z-Stack', 'Z 轴', '扇形牌叠', '三层'])) s.push('stack')
  if (hasAny(text, ['步骤', '步进', '01/02/03', '流程', '阶段', '四步', '三步'])) s.push('steps')
  if (hasAny(text, ['编号', '索引', '目录', '词云', '列表', '清单', '台账', '发丝'])) s.push('index')
  if (hasAny(text, ['矩阵', '对照', '对比', '双列', '三栏', '账本', '表'])) s.push('matrix')
  if (hasAny(text, ['时间轴', '时间线', 'S 形', '游径', '里程碑', '时间节点', '编年'])) s.push('timeline')
  if (hasAny(text, ['网格', '货架', '图版墙', '2×2', '4 列', '瀑布流', '马赛克', '拼贴'])) s.push('grid')
  if (hasAny(text, ['分栏', '分屏', '双栏', '50/50', '左右', '左粘性', '左控'])) s.push('split')
  if (hasAny(text, ['目录树', '层级树', '树形', '折叠目录', '导航仪', '罗盘'])) s.push('tree')
  if (hasAny(text, ['画布', '编辑器', '工作台', '平面图', '矢量', '检视台', '透视', '视窗', '地球'])) s.push('canvas')
  if (hasAny(text, ['Bento', 'bento', '便当', '非对称'])) s.push('bento')
  if (hasAny(text, ['Dock', 'dock', '缩略图尺', '底栏', '导轨'])) s.push('dock')
  if (hasAny(text, ['横带', '满幅', '通栏', '波浪带', '居中', '宣言'])) s.push('band')
  if (s.length === 0) {
    s.push(dim === 'hero' ? 'band' : dim === 'nav' ? 'index' : dim === 'showcase' ? 'grid' : dim === 'value' ? 'matrix' : dim === 'interactive' ? 'split' : 'band')
  }
  return uniq(s)
}

function inferInteractions(dim, text) {
  const i = []
  if (hasAny(text, ['采纳', '批注', '修正', '红标', '勾选'])) i.push('adopt')
  if (hasAny(text, ['拖拽', '拖动', '拖曳', '滑动', '擦拭', '滑块'])) i.push('drag')
  if (hasAny(text, ['筛选', '过滤', '搜索', '检索', 'chips', '分类'])) i.push('filter')
  if (hasAny(text, ['展开', '手风琴', '折叠', 'FAQ', '弹窗', '查看器', '抽屉'])) i.push('expand')
  if (hasAny(text, ['实时', '输入', '编辑', '计算', '重算', '算价', '配置'])) i.push('edit')
  if (hasAny(text, ['模拟', '播放', '预览', '切换视图', '透视', '调试'])) i.push('simulate')
  if (hasAny(text, ['随滚', '滚轮', '滚动', '粘性', '粘滞', '吸附', '分镜', 'scroll'])) i.push('scroll-choreography')
  if (hasAny(text, ['点击', '点选', '切换', '高亮', '联动', '轮转', '同步', 'Tab', '选中', '切帧'])) i.push('select')
  if (i.length === 0 || (dim === 'narrative' && !i.includes('select'))) i.push('read')
  return uniq(i)
}

function inferContentKinds(dim, title, keywords, prompt) {
  const head = `${title} ${keywords.join(' ')}`
  const k = []
  let primaryKind = 'media-gallery'

  // 1) Dimension gives the honest primary role (prevents hero cards masquerading as form/status!)
  if (dim === 'hero') primaryKind = 'hero'
  else if (dim === 'nav') primaryKind = 'nav-filter'
  else if (dim === 'showcase') primaryKind = 'media-gallery'
  else if (dim === 'narrative') primaryKind = 'manifesto-footer'
  else if (dim === 'value') {
    if (hasAny(head, ['定价', '套餐', '档位', '报价', '算价', '订阅', '账本'])) primaryKind = 'pricing-compare'
    else if (hasAny(head, ['对话', '评论', '评价', '证言', '口碑'])) primaryKind = 'activity-collab'
    else if (hasAny(head, ['指标', '统计', '图表', '数值', '数据'])) primaryKind = 'analytics-metrics'
    else if (hasAny(head, ['台账', '明细', '表格', '账本'])) primaryKind = 'data-table'
    else if (hasAny(head, ['规范', '参数', '检视', '批注', '清单', '核对'])) primaryKind = 'spec-rules'
    else primaryKind = 'pricing-compare'
  } else if (dim === 'interactive') {
    if (hasAny(head, ['检视台', '批注', '平面图', '矢量', '采纳', '外框', 'CAD'])) primaryKind = 'spec-rules'
    else if (hasAny(head, ['时间', '游径', '路线', 'S 形'])) primaryKind = 'timeline-roadmap'
    else primaryKind = 'guide-steps'
  }

  k.push(primaryKind)

  // 2) Secondary kinds ONLY from title/keywords (never noisy incidental prompt words)
  if (hasAny(head, ['规范', '参数', '检视', '批注', '清单', '准则', '规则', '发丝列表', '存根', '校核'])) k.push('spec-rules')
  if (hasAny(head, ['台账', '明细', '账本', '报表', '数据表', '表格', '行内'])) k.push('data-table')
  if (dim !== 'hero' && hasAny(head, ['配置器', '设置', '表单', '外框模拟', '算价器', '调参'])) k.push('form-settings')
  if (dim !== 'hero' && hasAny(head, ['红绿状态', '批注', '采纳', '完成比例', '进度', '余量状态', '校验'])) k.push('status')
  if (hasAny(head, ['FAQ', '问答', '文档', '指南', '档案', '刊物', '期刊', '往期', '目录', '词云'])) k.push('docs-faq')
  if (hasAny(head, ['价格', '定价', '套餐', '档位', '费用', '预约', '预订', '报价', '算价', '订阅'])) k.push('account-billing')
  if (hasAny(head, ['对话', '气泡', '评论', '评价', '证言', '口碑', '协同'])) k.push('activity-collab')
  if (hasAny(head, ['指标', '数值', '统计', '图表', '柱状', '环形', '累计', '数据阵'])) k.push('analytics-metrics')
  if (hasAny(head, ['步骤', '流程', '阶段', '步进', '01/02/03', '引导', '四步', '三步', '分镜'])) k.push('guide-steps')
  if (hasAny(head, ['对比', '对照', '矩阵', '价值', '套餐', '定价', '档位', '前后'])) k.push('pricing-compare')
  if (hasAny(head, ['图版', '画廊', '作品墙', '胶片', '缩略图尺', 'SKU', '货架', '瀑布流', '相册'])) k.push('media-gallery')
  if (hasAny(head, ['时间轴', '时间线', '时间圆点', '里程碑', '游径', '编年', '年份'])) k.push('timeline-roadmap')
  if (hasAny(head, ['页脚', '收尾', '收束', '宣言', '署名', 'colophon', '尾声'])) k.push('manifesto-footer')

  // 3) Fine-grained sub-kinds to stop footer/manifesto/testimonial/header/before-after collisions!
  const subKinds = []
  if (hasAny(head, ['页脚', '收尾', '收束', 'colophon', '署名', '尾声']) || /-(?:footer|colophon|finale)$/.test(prompt ? head : '')) subKinds.push('footer')
  if (hasAny(head, ['宣言', '陈述段', '陈述'])) subKinds.push('manifesto')
  if (hasAny(head, ['证言', '评价', '评语', '引语', '口碑', '聊天气泡', '对话气泡'])) subKinds.push('testimonial')
  if (hasAny(head, ['顶栏', '导航条', '导航栏', '工具条', 'masthead', '导览条'])) subKinds.push('header')
  if (hasAny(head, ['拖拭对比', '前后对比', '对比滑块', '擦拭对比', '对比台'])) subKinds.push('before-after')
  if (hasAny(head, ['手风琴', 'FAQ', '问答', '折叠列表'])) subKinds.push('accordion')
  if (hasAny(head, ['检视台', '检视器', '审样', '透视'])) subKinds.push('inspector')

  // Allow prompt-level override only for genuinely interactive tool heroes
  if (dim === 'hero' && hasAny(prompt, ['可操作应用视窗', '可操作项目协同视窗', '三层深色玻璃参数透视与一键复制'])) {
    k.push('form-settings')
  }

  return { primaryKind, contentKinds: uniq([...k, ...subKinds]), subKinds: uniq(subKinds) }
}

function inferUserTasks(contentKinds, interactions, dim) {
  const t = []
  if (dim === 'hero') t.push('orient')
  if (contentKinds.includes('nav-filter') || interactions.includes('filter')) t.push('locate', 'browse')
  if (contentKinds.includes('pricing-compare') || contentKinds.includes('data-table')) t.push('compare', 'decide')
  if (contentKinds.includes('spec-rules') || interactions.includes('adopt')) t.push('verify', 'locate')
  if (contentKinds.includes('form-settings') || interactions.includes('edit')) t.push('operate')
  if (contentKinds.includes('docs-faq') || contentKinds.includes('manifesto-footer') || dim === 'narrative') t.push('read')
  if (contentKinds.includes('media-gallery')) t.push('browse')
  if (contentKinds.includes('guide-steps') || contentKinds.includes('timeline-roadmap')) t.push('orient', 'read')
  if (t.length === 0) t.push('orient')
  return uniq(t)
}

function inferStyleRegister(text, hasCollage) {
  if (hasCollage) return 'craft-collage'
  if (hasAny(text, ['工作台', '检视台', '编辑器', 'CAD', '矢量', '图层', '应用视窗', '缩略图尺', '罗盘'])) return 'interactive-tool'
  if (hasAny(text, ['极光', '光斑', '羽化', '雾', '玻璃', '磨砂', '弧光', '透视', '流体', '暗幕', '星'])) return 'atmospheric'
  if (hasAny(text, ['格纸', '发丝', '线框', '等轴测', '建筑', '十字', '坐标', '尺', '标尺', '分镜', '粘滞'])) return 'architectural'
  if (hasAny(text, ['衬线', '宣言', '刊物', '编辑', '出版', '画廊', '印样', '杂志', '摄影', '肖像', '手写', '留白', '静奢'])) return 'editorial'
  return 'system-clean'
}

function inferSurfaces(dim, contentKinds, styleRegister, text) {
  const s = ['persuade']
  if (dim === 'hero' || dim === 'showcase' || dim === 'narrative' || styleRegister === 'editorial' || styleRegister === 'atmospheric' || styleRegister === 'craft-collage') {
    s.push('experience')
  }
  const loudMarketing = hasAny(text, ['粉彩', '撞色', '高饱和', '四色', '彩柱', '极光', '光斑', '圆拱', '主题徽章', '多色渐变'])
  const operateFriendly =
    !loudMarketing &&
    (styleRegister === 'interactive-tool' ||
      styleRegister === 'system-clean' ||
      styleRegister === 'architectural' ||
      hasAny(text, ['筛选', '过滤', '表格', '账本', '检视', '批注', '工作台', '编辑器', '清单', '配置', '图层', '缩略图', '键盘', '台账'])) &&
    contentKinds.some((k) => ['data-table', 'spec-rules', 'form-settings', 'nav-filter', 'analytics-metrics', 'status'].includes(k))
  if (operateFriendly && styleRegister !== 'craft-collage') s.push('operate')

  const readFriendly =
    styleRegister !== 'craft-collage' &&
    styleRegister !== 'atmospheric' &&
    contentKinds.some((k) => ['docs-faq', 'timeline-roadmap', 'spec-rules', 'manifesto-footer'].includes(k))
  if (readFriendly) s.push('read')

  if (contentKinds.includes('docs-faq') && hasAny(text, ['FAQ', '弹窗', '查询', '筛选'])) s.push('utility')
  return uniq(s)
}

function inferVolumeHint(text) {
  if (hasAny(text, ['前后对比', '两组素材', '对比滑块', '擦拭'])) return '2-set'
  if (hasAny(text, ['4 列', '四列', '4 张', '四栏', '四项', '四步', '2×2', '四色', '四分'])) return '4+'
  if (hasAny(text, ['3 档', '三档', '三栏', '三步', '三张', '3 列', '01/02/03'])) return '3+'
  return 'any'
}

function detectLoop(text) {
  // Strip negated or prohibition phrases (e.g. "不强制自动轮转", "严禁无限跑马灯") before matching loop terms.
  const sanitized = text.replace(/(?:不强制|禁止|严禁|避免|拒绝|无|零|非|不要|切勿|绝不)[^。；，\n]{0,12}/g, '')
  return hasAny(sanitized, LOOP_TERMS)
}

function inferMotionBudget(hasLoop, text) {
  if (hasLoop) return 'continuous-loop'
  if (hasAny(text, ['随滚', '滚轮', '分镜吸附', '形变', '3D', '视差', '透视推进', '羽化', '波浪', '流体'])) return 'authored'
  if (hasAny(text, ['点击', '切换', '悬停', '展开', '拖拽', '高亮', '微动', '联动', '轮转', '实时'])) return 'subtle'
  return 'static'
}

function distillSummary(prompt) {
  const cleaned = prompt
    .replace(/^为\s*\{\{target\}\}\s*设计一个采用「[^」]+」体验模式的「[^」]+」区域。\s*/, '')
    .replace(/沿用目标项目自身的技术栈[\s\S]*$/, '')
    .replace(/\s+/g, ' ')
    .trim()
  const firstPart = cleaned.split(/构图与层次[:：]/)[0]?.trim() || cleaned
  return firstPart.length > 96 ? `${firstPart.slice(0, 95)}…` : firstPart
}

function collectPreviouslyIndexedSlugs() {
  const files = [
    path.join(SKILL_ROOT, 'references', 'content-type-routing.md'),
    path.join(SKILL_ROOT, 'references', 'core-design-points.md'),
    path.join(SKILL_ROOT, 'references', 'design-points', 'overview.md'),
  ]
  const map = new Map()
  for (const file of files) {
    const label = path.basename(file)
    const content = readFileSync(file, 'utf8')
    map.set(label, content)
  }
  return map
}

const refTexts = collectPreviouslyIndexedSlugs()
const cards = []

const files = readdirSync(DP_DIR)
  .filter((f) => /^0\d-.*\.md$/.test(f))
  .sort()

for (const file of files) {
  const fullPath = path.join(DP_DIR, file)
  const raw = readFileSync(fullPath, 'utf8')
  const lines = raw.split(/\r?\n/)
  const dim = DIM_MAP[file]

  const starts = []
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(/^### `([^`]+)` · (.+?)(?:\s*(★))?\s*$/)
    if (m) starts.push({ line: i, slug: m[1], title: m[2].trim(), featured: Boolean(m[3]) })
  }

  for (let idx = 0; idx < starts.length; idx += 1) {
    const start = starts[idx]
    const endLine = idx + 1 < starts.length ? starts[idx + 1].line : lines.length
    const blockLines = lines.slice(start.line, endLine)
    const block = blockLines.join('\n').trim()

    const roleMatch = block.match(/\*\*角色\*\*[:：]\s*([^｜|]+)[｜|]\s*\*\*关键词\*\*[:：]\s*(.+)/)
    const role = roleMatch ? roleMatch[1].trim() : dim
    const keywords = roleMatch
      ? roleMatch[2]
          .split('/')
          .map((k) => k.trim())
          .filter(Boolean)
      : []

    const promptMatch = block.match(/\*\*提示词\*\*[:：]\s*([\s\S]+)$/)
    const prompt = promptMatch ? promptMatch[1].trim() : ''

    const combinedText = `${start.title} ${keywords.join(' ')} ${prompt}`
    const literalColors = detectLiteralColors(combinedText)
    const hasLoop = detectLoop(combinedText)
    const hasCollage = hasAny(combinedText, COLLAGE_TERMS)

    const inferred = inferContentKinds(dim, start.title, keywords, prompt)
    const override = CURATED_OVERRIDES[start.slug] || {}
    const scope = override.scope ?? (start.slug.startsWith('el-') ? 'element' : 'region')
    const primaryKind = override.contentKinds?.[0] ?? inferred.primaryKind
    const subKinds = override.subKinds ?? inferred.subKinds
    if (/-(?:footer|colophon|finale)$/.test(start.slug) && !subKinds.includes('footer')) subKinds.push('footer')
    const contentKinds = override.contentKinds ? uniq([...override.contentKinds, ...subKinds]) : uniq([...inferred.contentKinds, ...subKinds])
    const heavyPropMetaphor = override.scope ? false : hasAny(`${start.title} ${keywords.join(' ')}`, PROP_METAPHOR_TERMS)
    const isExtension = dim === 'operate-element'
    const interactions = override.interactions ?? inferInteractions(dim, combinedText)
    const structures = override.structures ?? inferStructures(dim, combinedText)
    const userTasks = override.userTasks ?? inferUserTasks(contentKinds, interactions, dim)
    const styleRegister = override.styleRegister ?? inferStyleRegister(combinedText, hasCollage)
    const surfaces = override.surfaces ?? inferSurfaces(dim, contentKinds, styleRegister, combinedText)
    const motionBudget = override.motionBudget ?? inferMotionBudget(hasLoop, combinedText)
    const volumeHint = isExtension ? 'any' : inferVolumeHint(combinedText)

    const indexedIn = []
    for (const [label, content] of refTexts.entries()) {
      if (content.includes(start.slug)) indexedIn.push(label)
    }

    cards.push({
      slug: start.slug,
      title: start.title,
      featured: start.featured,
      dimension: dim,
      scope,
      primaryKind,
      subKinds,
      role,
      dimensionFile: `references/design-points/${file}`,
      lineStart: start.line + 1,
      lineEnd: endLine,
      keywords,
      surfaces,
      contentKinds,
      userTasks,
      structures,
      interactions,
      styleRegister,
      motionBudget,
      volumeHint,
      hasLoop: isExtension ? false : override.motionBudget ? override.motionBudget === 'continuous-loop' : hasLoop,
      hasLiteralColor: isExtension ? false : literalColors.length > 0,
      literalColors: isExtension ? [] : literalColors,
      heavyPropMetaphor,
      summary: distillSummary(prompt),
      indexedInDocs: indexedIn,
    })
  }
}

const byDimension = {}
const bySurface = {}
const byStyle = {}
const byScope = {}
for (const c of cards) {
  byDimension[c.dimension] = (byDimension[c.dimension] ?? 0) + 1
  byStyle[c.styleRegister] = (byStyle[c.styleRegister] ?? 0) + 1
  byScope[c.scope] = (byScope[c.scope] ?? 0) + 1
  for (const s of c.surfaces) bySurface[s] = (bySurface[s] ?? 0) + 1
}

const payload = {
  version: '4.5.0',
  totalCards: cards.length,
  stats: {
    byDimension,
    byScope,
    bySurface,
    byStyle,
    featured: cards.filter((c) => c.featured).length,
    withLoop: cards.filter((c) => c.hasLoop).length,
    withLiteralColor: cards.filter((c) => c.hasLiteralColor).length,
    withPropMetaphor: cards.filter((c) => c.heavyPropMetaphor).length,
  },
  cards,
}

writeFileSync(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
console.log(`Built ${path.relative(process.cwd(), OUT_FILE)}: ${cards.length} cards`)
console.log('By dimension:', byDimension)
console.log('By surface:', bySurface)
console.log('By style:', byStyle)
console.log(`Featured: ${payload.stats.featured} | Loop: ${payload.stats.withLoop} | LiteralColor: ${payload.stats.withLiteralColor}`)
