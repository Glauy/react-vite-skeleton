import { hasFeaturedSpecimen } from './FeaturedSpecimens'
import type { DesignDimensionId, DesignPointCard } from './designPointsCatalog'

/**
 * 预览保真度：卡片预览不是「每张卡都 1:1 还原」，而是三种不同可信度。
 * 页面必须把这件事显式说出来，否则同族共用示意会被误读成「重复的卡片」。
 */
export type PreviewFidelity = 'specimen' | 'blueprint' | 'schematic'

export const FIDELITY_ORDER: Record<PreviewFidelity, number> = {
  specimen: 0,
  blueprint: 1,
  schematic: 2,
}

export const FIDELITY_META: Record<
  PreviewFidelity,
  { label: string; short: string; description: string }
> = {
  specimen: {
    label: '实机标本',
    short: '实机',
    description: '1:1 可操作组件，直接点击、输入、切换视口验收',
  },
  blueprint: {
    label: '专属结构蓝图',
    short: '蓝图',
    description: '按该卡结构手绘的示意图，非像素级终稿',
  },
  schematic: {
    label: '通用示意',
    short: '示意',
    description: '自动归入结构族，同族多张卡共用一张示意，不代表本卡独有构图',
  },
}

/**
 * 生成器 classifyPreview() 只按 slug + title 正则归类：
 * 实机标本（featured）→ 专属蓝图（bp-*）→ 其余都是同族共用的通用示意。
 * 这里如实区分，页面据此决定「给图卡」还是「给结构条目」。
 */
export function getPreviewFidelity(card: DesignPointCard): PreviewFidelity {
  if (hasFeaturedSpecimen(card.slug)) return 'specimen'
  if (card.previewKind.startsWith('bp-')) return 'blueprint'
  return 'schematic'
}

export const DIMENSION_DESCRIPTIONS: Record<DesignDimensionId, string> = {
  hero: '第一印象、定位、主行动与核心视觉锚点',
  nav: '分类、搜索、筛选、目录与发现路径',
  showcase: '作品、商品、案例与亮点的陈列节奏',
  value: '价值证明、对比、定价与转化收口',
  interactive: '流程步骤、查看器、配置器与可操作检视',
  narrative: '宣言、证言、口碑与页脚收束',
  'operate-element': '工作台区域与通用界面元件的状态纪律',
}
