#!/usr/bin/env node
/**
 * 从 .agents/skills/ux-ui-craft/references/cards-index.json 与 design-points/*.md
 * 解析全部 222 张真实设计点卡片，生成前端只读数据模块 src/pages/admin/designPointsCatalog.ts。
 * 零外部依赖，可重复运行：node scripts/generate-design-points.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const skillRoot = path.join(root, '.agents/skills/ux-ui-craft')
const indexPath = path.join(skillRoot, 'references/cards-index.json')
const outPath = path.join(root, 'src/pages/admin/designPointsCatalog.ts')

const indexData = JSON.parse(readFileSync(indexPath, 'utf8'))

const DIMENSION_META = [
  { id: 'hero', label: '首屏舞台', shortLabel: '首屏', count: indexData.stats.byDimension.hero || 0 },
  { id: 'nav', label: '导航与检索', shortLabel: '导航', count: indexData.stats.byDimension.nav || 0 },
  { id: 'showcase', label: '陈列与卡片', shortLabel: '陈列', count: indexData.stats.byDimension.showcase || 0 },
  { id: 'value', label: '价值与转化', shortLabel: '转化', count: indexData.stats.byDimension.value || 0 },
  { id: 'interactive', label: '交互流程', shortLabel: '交互', count: indexData.stats.byDimension.interactive || 0 },
  { id: 'narrative', label: '叙事与页脚', shortLabel: '叙事', count: indexData.stats.byDimension.narrative || 0 },
  { id: 'operate-element', label: '工作台与元件', shortLabel: '元件', count: indexData.stats.byDimension['operate-element'] || 0 },
]

function parsePromptSections(prompt) {
  const layoutIdx = prompt.indexOf('构图与层次：')
  const interIdx = prompt.indexOf('交互与动态手感：')
  const avoidIdx = prompt.indexOf('必须避免：')
  const tailIdx = prompt.indexOf('沿用目标项目自身的')

  const head = layoutIdx >= 0 ? prompt.slice(0, layoutIdx).trim() : prompt.trim()
  const core = head
    .replace(/^为\s*\{\{target\}\}\s*设计一个采用「[^」]+」体验模式的「[^」]+」(区域|组件|元素|模块)?。?/, '')
    .trim()

  const layout =
    layoutIdx >= 0
      ? prompt.slice(layoutIdx + '构图与层次：'.length, interIdx >= 0 ? interIdx : avoidIdx >= 0 ? avoidIdx : prompt.length).trim()
      : ''

  const interaction =
    interIdx >= 0
      ? prompt.slice(interIdx + '交互与动态手感：'.length, avoidIdx >= 0 ? avoidIdx : tailIdx >= 0 ? tailIdx : prompt.length).trim()
      : ''

  const avoid =
    avoidIdx >= 0
      ? prompt.slice(avoidIdx + '必须避免：'.length, tailIdx >= 0 ? tailIdx : prompt.length).trim()
      : ''

  return { core, layout, interaction, avoid }
}

function extractRatioHint(card, prompt) {
  const hay = `${card.title} ${prompt}`
  const m =
    hay.match(/(\d+(?:\.\d+)?\s*[:/×]\s*\d+(?:\.\d+)?)/) ||
    hay.match(/(\[\d+\.\.\d+\])/) ||
    hay.match(/(\d+\s*°)/) ||
    hay.match(/(\d+\s*列)/) ||
    hay.match(/(\d+\s*屏)/) ||
    hay.match(/(\d+\s*小时)/) ||
    hay.match(/(\d+\s*瓣)/)
  return m ? m[1].replace(/\s+/g, '') : ''
}

/**
 * 精准结构分类器（杜绝“参数/目录/矩阵/列”宽泛关键词吞没迥异设计点）：
 * 优先识别每张卡独有的具象视觉母题（挂绳相纸、棋盘分栏、S形游径、24h拨盘、缩略图尺、半圆拱切、
 * 纸夹步骤、折角卡、点阵地球仪、等轴测叠栈、扇贝云浪、十字准线、对角传送带等），再落入细分结构族。
 */
function classifyPreview(card) {
  const primary = `${card.slug} ${card.title}`.toLowerCase()
  const full = `${primary} ${(card.keywords || []).join(' ')}`.toLowerCase()

  // 1. 强具象跨维度母题（以 slug + title 精确匹配，避免被正文噪音词误吞）
  if (/clothesline|挂绳|夹子相纸/.test(primary)) return 'bp-clothesline-polaroids'
  if (/checkerboard|棋盘格/.test(primary)) return 'bp-checkerboard-splits'
  if (/scurve|s\s*形.*游径|s-curve/.test(primary)) return 'bp-scurve-trail'
  if (/radial-time-rail|24\s*小时.*拨盘|同心圆轨道拨盘/.test(primary)) return 'bp-radial-dial'
  if (/filmstrip|底部缩略图尺/.test(primary)) return 'bp-filmstrip-inspector'
  if (/mini-ruler-plate|极窄缩略图尺|材质色卡单幅/.test(primary)) return 'bp-ruler-plate-viewer'
  if (/floorplan-cad|平面矢量图形红标/.test(primary)) return 'bp-floorplan-cad'
  if (/z-fan-deck|z-stack|透视扇形步骤/.test(primary)) return 'bp-z-fan-deck'
  if (/stacked-folders|外凸.*彩色顶标/.test(primary)) return 'bp-stacked-folders'
  if (/paperclip|回形针/.test(primary)) return 'bp-paperclip-steps'
  if (/bridge-stub|锯齿清单存根/.test(primary)) return 'bp-ticket-stub-steps'
  if (/chapter-snap|整屏分镜吸附/.test(primary)) return 'bp-chapter-snap-rail'
  if (/hover-loupe|显微预览视窗/.test(primary)) return 'bp-inline-loupe'
  if (/prism-dispersion|棱镜色散/.test(primary)) return 'bp-prism-dispersion'
  if (/sheet-strip-morph|长卷形变/.test(primary)) return 'bp-sheet-strip-morph'
  if (/proof-sheet-matrix|编号缩略图矩阵/.test(primary)) return 'bp-proof-sheet'
  if (/flanked-phone|居中手机样机/.test(primary)) return 'bp-flanked-phone'
  if (/arch-case|正反半圆弧大裁切/.test(primary)) return 'bp-arch-cutout-bento'
  if (/tactile-workflow-split|三色粉彩交互画布卡/.test(primary)) return 'bp-pastel-workflow-split'
  if (/chromatic-exhibition|色相漫变展台/.test(primary)) return 'bp-chromatic-exhibition'
  if (/wireframe-ledger|发丝列表|发丝折叠列表/.test(primary)) return 'bp-wireframe-ledger'
  if (/curled-paper|折角卡/.test(primary)) return 'bp-curled-paper'
  if (/wipe-slider-bento|扇形波浪徽章.*年份/.test(primary)) return 'bp-wipe-badge-bento'
  if (/raw-grade-bento|垂直滚动引述\s*bento/.test(primary)) return 'bp-wipe-quote-bento'
  if (/wipe-comparator|线性遮罩拖拭/.test(primary)) return 'showcase-split-compare'
  if (/diagonal-conveyor|对角.*传送带/.test(primary)) return 'bp-diagonal-conveyor'
  if (/dotted-globe|点阵地球仪|斐波那契/.test(primary)) return 'bp-dotted-globe'
  if (/compass-wheel|制图罗盘/.test(primary)) return 'bp-compass-wheel'
  if (/barcode-rail|条码导航柱/.test(primary)) return 'bp-barcode-rail'
  if (/drafting-hero|blueprint-hero|格纸首屏|十字坐标标尺/.test(primary)) return 'bp-drafting-grid'
  if (/crosshair-hero|十字准线四象限/.test(primary)) return 'bp-crosshair-quad'
  if (/awning-hero|扇贝雨篷/.test(primary)) return 'bp-awning-hero'
  if (/wax-binder|活页相片|火漆/.test(primary)) return 'bp-wax-binder'
  if (/medallion-archive|五联纯圆/.test(primary)) return 'bp-medallion-row'
  if (/scalloped-tracks|扇贝云浪分隔带/.test(primary)) return 'bp-scalloped-tracks'
  if (/19-frame-prototype|19\s*屏/.test(primary)) return 'bp-canvas-screens'
  if (/cmf-token-switcher|圆角令牌实时切换台/.test(primary)) return 'bp-token-ruler-switcher'
  if (/biomarker-sample|audit-report-quiz|四条.*进度条/.test(primary)) return 'bp-progress-bars-stack'
  if (/isometric-layer-deck|等轴测/.test(primary)) return 'bp-isometric-stack'
  if (/safezone-specimen|中央保护安全区/.test(primary)) return 'bp-safezone-quad'
  if (/corner-cutout-proofs|反凹切角/.test(primary)) return 'bp-corner-cutout-proof'
  if (/tilted-ribbon|斜向宣言滚字丝带/.test(primary)) return 'bp-tilted-ribbon'
  if (/pricing-cascade|递减阶梯四栏/.test(primary)) return 'bp-pricing-ladder'
  if (/dual-unit-gallery|glass-amenities|磨砂玻璃清单卡/.test(primary)) return 'bp-dark-glass-trio'
  if (/circadian-amber|昼夜极性反转/.test(primary)) return 'bp-circadian-dimmer'
  if (/pipeline-bridge|多阶段工具串联桥/.test(primary)) return 'bp-pipeline-bridge'
  if (/color-block-passes|四列撞色卡片/.test(primary)) return 'bp-color-block-four'
  if (/sticky-bubbles|倾斜硬阴影气泡/.test(primary)) return 'bp-sticky-bubbles'
  if (/missed-arrow|右下独立白圆右箭/.test(primary)) return 'bp-missed-arrow-cards'
  if (/pine-footer|网格订阅表单框/.test(primary)) return 'bp-grid-footer-form'
  if (/faq-modal|手风琴展开问答/.test(primary)) return 'value-faq-accordion'
  if (/spotlight-deck|焦点海报.*叠层切换/.test(primary)) return 'bp-spotlight-deck'
  if (/3d-sculpt|镜面液态雕塑/.test(primary)) return 'bp-liquid-sculpt'
  if (/aura-bento-pad|6\s*键实时测试台/.test(primary)) return 'bp-keypad-bento'
  if (/asymmetric-mosaic|1\s*\+\s*3\s*非对称/.test(primary)) return 'bp-asymmetric-mosaic'
  if (/bento-pass|订阅方案横幅/.test(primary)) return 'value-pricing-tiers'
  if (/dashed-paper-bento|虚线发丝不规则/.test(primary)) return 'bp-dashed-paper-bento'
  if (/dense-chroma-bento|高饱和撞色不规则/.test(primary)) return 'bp-chroma-bento'
  if (/caret-board|协作者光标徽章/.test(primary)) return 'bp-collab-caret-board'
  if (/drag-lookbook|水平拖拽卡片滑道/.test(primary)) return 'showcase-horizontal-rail'
  if (/daylight-ripple|圆波明暗切换/.test(primary)) return 'bp-radial-ripple'
  if (/serif-stat-hero|四栏数据指标首屏/.test(primary)) return 'bp-stat-strip-hero'
  if (/tally-masthead|16:9\s*媒体先导框/.test(primary)) return 'bp-masthead-video-hero'
  if (/midnight-white-contrast|深浅双极剧场/.test(primary)) return 'bp-bipolar-hero'
  if (/dotted-scenario|点阵笔记纸底纹/.test(primary)) return 'bp-dotted-notes-switch'
  if (/emerald-shader|玻璃噪点画布/.test(primary)) return 'bp-shader-dock'
  if (/tilted-grid-cta|10°\s*越界/.test(primary)) return 'bp-tilted-wall-cta'
  if (/staggered-zine|非对称高宽交错瀑布墙/.test(primary)) return 'showcase-masonry'
  if (/seal-club|圆形微标评价切换/.test(primary)) return 'bp-seal-testimonials'
  if (/fanned-deck-areas|倾角引语卡夹峙/.test(primary)) return 'bp-fanned-quotes-map'
  if (/sticky-capabilities|4\s*行去框能力/.test(primary)) return 'bp-sticky-rows'
  if (/ivory-bindery|套准跑马灯/.test(primary)) return 'bp-bindery-ledger'
  if (/pass-ledger-stub|条码存根/.test(primary)) return 'bp-barcode-stub'
  if (/flip-roll-trigger|垂直翻牌/.test(primary)) return 'bp-flip-roll-card'
  if (/circle-overlap-steps|方圆叠加展示舞台/.test(primary)) return 'bp-circle-overlap-steps'
  if (/season-rates|seasonal-rates|算价器|四季明码/.test(primary)) return 'bp-rate-timeline'
  if (/sticky-step-deck|clinical-step-compare|粘性堆叠/.test(primary)) return 'bp-stacked-step-deck'
  if (/category-chip-stage|カウント|计数方块纯白分类名片/.test(primary)) return 'bp-chip-stage'
  if (/sky-case-deck|毛玻璃数据卡/.test(primary)) return 'bp-glass-case-deck'
  if (/plans-areas-quote|三档方案.*芯片/.test(primary)) return 'value-pricing-tiers'
  if (/steps-bento-areas|亮蓝波浪带/.test(primary)) return 'bp-wave-steps-bento'
  if (/process-deck|三步叠卡联动/.test(primary)) return 'bp-process-deck'
  if (/staggered-steps-guarantees|交错微倾\s*01\/02\/03/.test(primary)) return 'bp-staggered-pills'

  // 2. 分维度精细结构分类（只看 slug + title 优先，避免无关关键词污染）
  if (card.dimension === 'hero') {
    if (/opposing|对向|瀑布流|marquee|4\s*列|无限巡展/.test(primary)) return 'hero-opposing-gallery'
    if (/radial|放射|轮盘|18\s*辐|半圆环|白拱/.test(primary)) return 'hero-radial-dome'
    if (/四分坐标|四元坐标|四栏坐标|dome|天穹|巨幕|coord|坐标参数/.test(primary)) return 'hero-dome-coords'
    if (/circle-cutout|圆弧|圆章|rotating|旋转/.test(primary)) return 'hero-circle-cutout'
    if (/aurora|极光|halo|融白|晕染/.test(primary)) return 'hero-aurora-center'
    if (/逐词|逐短语/.test(primary)) return 'hero-scroll-pillars'
    if (/sticky|粘性|交错|pillars|双列/.test(primary)) return 'hero-sticky-pillars'
    if (/mosaic|2×2|拼贴|sticker|贴纸|collage/.test(primary)) return 'hero-mosaic-collage'
    if (/deck|card-stack|叠卡|扇形|hand|牌/.test(primary)) return 'hero-card-stack'
    if (/dashboard|工作台|workbench|preview|终端|editor|mac|mockup|窗/.test(primary)) return 'hero-product-stage'
    if (/search|搜索|prompt|输入框/.test(primary)) return 'hero-search-center'
    if (/split|分栏|左文右图|右图|asymmetric|非对称|对半/.test(primary)) return 'hero-split-editorial'
    if (/type|衬线|wave|高亮|划|mark|poster|海报|超大|镂空|字标/.test(primary)) return 'hero-typographic-wave'
    return 'hero-centered-frame'
  }

  if (card.dimension === 'nav') {
    if (/sidebar|侧栏|rail|导轨|collapse|折叠/.test(primary)) return 'nav-sidebar-rail'
    if (/command|cmd|搜索|spotlight|filter|筛选|toolbar|工具条/.test(primary)) return 'nav-command-toolbar'
    if (/pill|胶囊|island|浮岛|floating|悬浮/.test(primary)) return 'nav-floating-island'
    if (/mega|下拉|drawer|抽屉|menu|展开|幕帘/.test(primary)) return 'nav-mega-dropdown'
    if (/tab|分段|segmented|indicator|滑块|anchor|锚/.test(primary)) return 'nav-tabs-indicator'
    if (/breadcrumb|面包屑|tree|目录|toc/.test(primary)) return 'nav-breadcrumb-toc'
    if (/marquee|跑马灯|滚/.test(primary)) return 'showcase-horizontal-rail'
    if (/grid|矩阵|方卡|画廊/.test(primary)) return 'showcase-editorial-grid'
    return 'nav-three-segment'
  }

  if (card.dimension === 'showcase') {
    if (/compare|对比|擦除|wipe|before|after/.test(primary)) return 'showcase-split-compare'
    if (/carousel|rail|横滑|strip|长廊|loop|marquee|跑马灯/.test(primary)) return 'showcase-horizontal-rail'
    if (/stack|叠层|deck|layer|翻页|fan/.test(primary)) return 'showcase-layered-deck'
    if (/masonry|瀑布|gallery|图墙|collage|贴纸|mosaic/.test(primary)) return 'showcase-masonry'
    if (/bento|便当|错落/.test(primary)) return 'showcase-bento'
    if (/table|ledger|清单|index|明细/.test(primary)) return 'showcase-spec-matrix'
    return 'showcase-editorial-grid'
  }

  if (card.dimension === 'value') {
    if (/pricing|价格|套餐|plan|tier|订阅|计费|方案/.test(primary)) return 'value-pricing-tiers'
    if (/metric|kpi|数字|统计|counter|growth|roi|数据|指标/.test(primary)) return 'value-kpi-band'
    if (/quote|证言|评价|testimonial|review|客户/.test(primary)) return 'value-testimonial'
    if (/faq|问答|accordion|折叠/.test(primary)) return 'value-faq-accordion'
    if (/cta|收尾|closing|banner|横幅|反白|黑底/.test(primary)) return 'value-closing-cta'
    if (/matrix|无框|三栏/.test(primary)) return 'bp-borderless-trio'
    return 'value-proof-split'
  }

  if (card.dimension === 'interactive') {
    if (/compare|drag|拖拽|slider|滑块|wipe|擦除/.test(primary)) return 'interactive-split-wipe'
    if (/toggle|switch|tab|切换|segmented|模式|实验/.test(primary)) return 'interactive-live-toggle'
    if (/form|input|配置|config|calc|计算|editor/.test(primary)) return 'interactive-configurator'
    if (/step|wizard|步骤|向导|timeline|时间轴|流程|flow/.test(full)) return 'interactive-step-flow'
    return 'interactive-sandbox'
  }

  if (card.dimension === 'narrative') {
    if (/footer|页脚|sitemap|底栏|收束/.test(primary)) return 'narrative-footer-map'
    if (/scroll|reveal|逐词|点亮|引言|quote|宣言/.test(primary)) return 'narrative-scroll-quote'
    if (/highlight|高亮|wave|波浪|下划|typo|字|排印/.test(primary)) return 'narrative-accent-copy'
    if (/timeline|chapter|章节|索引|目录|list|编号/.test(primary)) return 'narrative-chapter-list'
    return 'narrative-story-split'
  }

  // operate-element
  if (/master-detail|主从分栏|检视台/.test(primary)) return 'operate-master-detail'
  if (/settings-preview|分组设置|实时预览双栏/.test(primary)) return 'operate-settings-split'
  if (/filter-saved-view|筛选工具条|saved-view/.test(primary)) return 'operate-filter-toolbar'
  if (/command-palette|命令面板|快速跳转/.test(primary)) return 'nav-command-toolbar'
  if (/batch-action-dock|批量操作|多选\s*dock/.test(primary)) return 'operate-batch-dock'
  if (/activity-grouped-feed|活动流|时间分组/.test(primary)) return 'operate-activity-feed'
  if (/onboarding-progress-checklist|任务清单|新手引导/.test(primary)) return 'operate-checklist'
  if (/permission-gate-matrix|权限矩阵/.test(primary)) return 'showcase-spec-matrix'
  if (/skeleton-layout-match|骨架屏/.test(primary)) return 'operate-skeleton-match'
  if (/error-recovery-banner|offline-stale-ribbon|错误横幅|离线提示/.test(primary)) return 'operate-alert-banner'
  if (/undo-toast|撤销提示|toast/.test(primary)) return 'operate-undo-toast'
  if (/segmented-mode-switch|分段模式切换|分段控件/.test(primary)) return 'nav-tabs-indicator'
  if (/destructive-confirm-dialog|破坏性确认|弹窗|drawer|抽屉|popover/.test(primary)) return 'operate-modal-popover'
  if (/empty-state|空状态|行动型空态/.test(primary)) return 'operate-empty-state'
  if (/status-badge|状态标签|badge/.test(primary)) return 'operate-status-badges'
  if (/kpi-benchmark|numeric-kpi-cell|指标带|数值与比较/.test(primary)) return 'operate-kpi-strip'
  if (/form-dirty-save|脏表单|保存条|表单字段/.test(primary)) return 'operate-form-field'
  if (/inline-edit-ledger|数据表|台账|table/.test(primary)) return 'operate-data-table'
  return 'operate-workbench-card'
}

const fileCache = new Map()
const readLines = (relFile) => {
  if (!fileCache.has(relFile)) {
    const abs = path.join(skillRoot, relFile)
    fileCache.set(relFile, readFileSync(abs, 'utf8').split(/\r?\n/))
  }
  return fileCache.get(relFile)
}

const cards = indexData.cards.map((card) => {
  const lines = readLines(card.dimensionFile)
  const block = lines.slice(card.lineStart - 1, card.lineEnd).join('\n')
  const promptMatch = block.match(/\*\*提示词\*\*：(.+)/)
  const prompt = promptMatch ? promptMatch[1].trim() : card.summary || ''
  const parsed = parsePromptSections(prompt)

  return {
    slug: card.slug,
    title: card.title,
    dimension: card.dimension,
    scope: card.scope,
    role: card.role,
    featured: Boolean(card.featured),
    keywords: card.keywords || [],
    surfaces: card.surfaces || [],
    styleRegister: card.styleRegister || 'system-clean',
    motionBudget: card.motionBudget || 'subtle-transition',
    hasLoop: Boolean(card.hasLoop),
    hasLiteralColor: Boolean(card.hasLiteralColor),
    literalColors: card.literalColors || [],
    heavyPropMetaphor: Boolean(card.heavyPropMetaphor),
    sourceRef: `${card.dimensionFile}:${card.lineStart}-${card.lineEnd}`,
    previewKind: classifyPreview(card),
    ratioHint: extractRatioHint(card, prompt),
    summary: parsed.core || card.summary || '',
    layoutSpec: parsed.layout,
    interactionSpec: parsed.interaction,
    avoidSpec: parsed.avoid,
    prompt,
  }
})

const previewCounts = {}
for (const c of cards) previewCounts[c.previewKind] = (previewCounts[c.previewKind] || 0) + 1
const topBuckets = Object.entries(previewCounts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8)
  .map(([k, v]) => `${k}:${v}`)
  .join(', ')

const header = `/* eslint-disable */
/**
 * 自动生成文件 —— 请勿手工编辑。
 * 数据来源：.agents/skills/ux-ui-craft/references/cards-index.json 与 design-points/*.md
 * 重新生成：node scripts/generate-design-points.mjs
 */

export type DesignDimensionId =
  | 'hero'
  | 'nav'
  | 'showcase'
  | 'value'
  | 'interactive'
  | 'narrative'
  | 'operate-element'

export interface DesignDimensionMeta {
  id: DesignDimensionId
  label: string
  shortLabel: string
  count: number
}

export interface DesignPointCard {
  slug: string
  title: string
  dimension: DesignDimensionId
  scope: 'region' | 'element'
  role: string
  featured: boolean
  keywords: readonly string[]
  surfaces: readonly string[]
  styleRegister: string
  motionBudget: string
  hasLoop: boolean
  hasLiteralColor: boolean
  literalColors: readonly string[]
  heavyPropMetaphor: boolean
  sourceRef: string
  previewKind: string
  ratioHint: string
  summary: string
  layoutSpec: string
  interactionSpec: string
  avoidSpec: string
  prompt: string
}

export const DESIGN_POINTS_VERSION = ${JSON.stringify(indexData.version)}
export const DESIGN_POINTS_TOTAL = ${cards.length}

export const DESIGN_DIMENSIONS: readonly DesignDimensionMeta[] = ${JSON.stringify(DIMENSION_META, null, 2)}

export const DESIGN_STYLE_LABELS: Record<string, string> = {
  editorial: '编辑叙事',
  'interactive-tool': '交互工具',
  atmospheric: '氛围感官',
  'system-clean': '系统克制',
  architectural: '建筑秩序',
  'craft-collage': '手作拼贴',
}

export const DESIGN_SURFACE_LABELS: Record<string, string> = {
  persuade: '说服门户',
  experience: '体验展示',
  operate: '工作台',
  read: '长文阅读',
  utility: '工具元件',
}

export const DESIGN_POINT_CARDS: readonly DesignPointCard[] = ${JSON.stringify(cards, null, 2)}
`

writeFileSync(outPath, header, 'utf8')
console.log(`Generated ${cards.length} real design point cards -> ${path.relative(root, outPath)}`)
console.log(`Distinct preview kinds: ${Object.keys(previewCounts).length}`)
console.log(`Top buckets: ${topBuckets}`)
