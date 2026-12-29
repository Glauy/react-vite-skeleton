/* eslint-disable */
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

export const DESIGN_POINTS_VERSION = "4.5.0"
export const DESIGN_POINTS_TOTAL = 222

export const DESIGN_DIMENSIONS: readonly DesignDimensionMeta[] = [
  {
    "id": "hero",
    "label": "首屏舞台",
    "shortLabel": "首屏",
    "count": 50
  },
  {
    "id": "nav",
    "label": "导航与检索",
    "shortLabel": "导航",
    "count": 41
  },
  {
    "id": "showcase",
    "label": "陈列与卡片",
    "shortLabel": "陈列",
    "count": 43
  },
  {
    "id": "value",
    "label": "价值与转化",
    "shortLabel": "转化",
    "count": 25
  },
  {
    "id": "interactive",
    "label": "交互流程",
    "shortLabel": "交互",
    "count": 14
  },
  {
    "id": "narrative",
    "label": "叙事与页脚",
    "shortLabel": "叙事",
    "count": 29
  },
  {
    "id": "operate-element",
    "label": "工作台与元件",
    "shortLabel": "元件",
    "count": 20
  }
]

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

export const DESIGN_POINT_CARDS: readonly DesignPointCard[] = [
  {
    "slug": "goodgarms-centered-opposing-hero",
    "title": "居中超大字排印 + 全宽 4 列竖版对向瀑布流首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": true,
    "keywords": [
      "居中上下构图",
      "零顶部小引题药丸",
      "全宽 4 列对向循环",
      "4.6× 字体尺度比"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:57-62",
    "previewKind": "hero-opposing-gallery",
    "ratioHint": "3:4",
    "summary": "上下两段式居中大气场：上方纯文字居中排印（严禁额外圆角小徽章），超大衬线标题仅在句尾标点局部做镂空描边；下方紧接横跨整屏的 4 列 3:4 作品竖幅对向无限巡展（偶数列上行、奇数列下行，悬停即停）。",
    "layoutSpec": "首屏头部最大宽度约 820 像素严格水平居中；禁止塌缩为左右分栏首屏；下方图片长廊撑满视口宽度 4 等分（移动端降级为 2 列），上下边缘配渐变遮罩。",
    "interactionSpec": "线性匀速上下对向轮播（26 秒/周期），鼠标悬停舞台任意区域或点击控制条立即平稳暂停；支持减弱动态偏好静态网格降级。",
    "avoidSpec": "严禁在主标题上方加圆角小药丸标签；严禁将 4 列长廊塞进右侧窄圆角盒子里。",
    "prompt": "为 {{target}} 设计一个采用「居中超大字排印 + 全宽 4 列竖版对向瀑布流首屏」体验模式的「首屏舞台」区域。上下两段式居中大气场：上方纯文字居中排印（严禁额外圆角小徽章），超大衬线标题仅在句尾标点局部做镂空描边；下方紧接横跨整屏的 4 列 3:4 作品竖幅对向无限巡展（偶数列上行、奇数列下行，悬停即停）。构图与层次：首屏头部最大宽度约 820 像素严格水平居中；禁止塌缩为左右分栏首屏；下方图片长廊撑满视口宽度 4 等分（移动端降级为 2 列），上下边缘配渐变遮罩。交互与动态手感：线性匀速上下对向轮播（26 秒/周期），鼠标悬停舞台任意区域或点击控制条立即平稳暂停；支持减弱动态偏好静态网格降级。必须避免：严禁在主标题上方加圆角小药丸标签；严禁将 4 列长廊塞进右侧窄圆角盒子里。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "bewellfed-chongxian-circle-cutout-hero",
    "title": "三段深绿顶栏 + 四分圆弧实拍首屏叠旋转虚线圆章",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "两端圆点导眉",
      "高亮底划衬线",
      "贴边半圆切图",
      "持续旋转虚线圆章"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "深绿"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:63-68",
    "previewKind": "hero-circle-cutout",
    "ratioHint": "0.94:1.06",
    "summary": "低饱和深绿底首屏构图：左四链接 / 中标识位 / 右双行说明文字三段顶栏，左栏配两端带点 • 导眉 •、零斜体直立衬线与高亮色底划字，右栏则是贴边大圆弧实拍特写图叠加缓慢旋转的虚线环绕圆章。",
    "layoutSpec": "左右 0.94:1.06 舒展比例，左侧保留 3 枚细线矢量图形信任徽章，右侧用大圆弧贴边并负定位约 122 像素旋转环章。",
    "interactionSpec": "圆章在支持动态偏好下平稳持续自转，并可实时点击切换主视觉焦点与强调色按钮高亮反馈。",
    "avoidSpec": "严禁给中文标题使用伪斜体或裁平右侧半圆弧大图。",
    "prompt": "为 {{target}} 设计一个采用「三段深绿顶栏 + 四分圆弧实拍首屏叠旋转虚线圆章」体验模式的「首屏舞台」区域。低饱和深绿底首屏构图：左四链接 / 中标识位 / 右双行说明文字三段顶栏，左栏配两端带点 • 导眉 •、零斜体直立衬线与高亮色底划字，右栏则是贴边大圆弧实拍特写图叠加缓慢旋转的虚线环绕圆章。构图与层次：左右 0.94:1.06 舒展比例，左侧保留 3 枚细线矢量图形信任徽章，右侧用大圆弧贴边并负定位约 122 像素旋转环章。交互与动态手感：圆章在支持动态偏好下平稳持续自转，并可实时点击切换主视觉焦点与强调色按钮高亮反馈。必须避免：严禁给中文标题使用伪斜体或裁平右侧半圆弧大图。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "blogger-xunwu-aurora-pale-hero",
    "title": "顶边镜像柔彩极光晕 + 低透明径向融白衬线首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "顶边极光边界晕",
      "低透明融白底图",
      "居中大衬线零徽章",
      "暗色胶囊按钮"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖粉",
      "冷紫",
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:69-74",
    "previewKind": "hero-aurora-center",
    "ratioHint": "",
    "summary": "不用实底导航栏切断纯白画布，而在页面最顶端施以模糊柔和的暖粉至冷紫柔彩极光晕，并将居中超大衬线标题直接悬浮于 22% 透明度且向四周平滑融白的自然纹理底图上方。",
    "layoutSpec": "极光晕只铺在顶部约 210 像素范围内；主标题严禁上方塞圆角顶部小引题；底图经遮罩向纯白自然羽化。",
    "interactionSpec": "包含底图褪白透明度实时调光滑块，可直观预览纯白与纹理底图间的呼吸比例。",
    "avoidSpec": "严禁把顶边扩散光晕改回通栏灰底或实底导航条；严禁加厚底图遮罩毁掉通透纸感。",
    "prompt": "为 {{target}} 设计一个采用「顶边镜像柔彩极光晕 + 低透明径向融白衬线首屏」体验模式的「首屏舞台」区域。不用实底导航栏切断纯白画布，而在页面最顶端施以模糊柔和的暖粉至冷紫柔彩极光晕，并将居中超大衬线标题直接悬浮于 22% 透明度且向四周平滑融白的自然纹理底图上方。构图与层次：极光晕只铺在顶部约 210 像素范围内；主标题严禁上方塞圆角顶部小引题；底图经遮罩向纯白自然羽化。交互与动态手感：包含底图褪白透明度实时调光滑块，可直观预览纯白与纹理底图间的呼吸比例。必须避免：严禁把顶边扩散光晕改回通栏灰底或实底导航条；严禁加厚底图遮罩毁掉通透纸感。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-baiya-sticky-pillars-hero",
    "title": "左粘性短文柱 + 右双列交错竖图柱首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "左粘性右交错双列",
      "暖白浅底",
      "节奏底栏",
      "零中文伪斜体"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:75-80",
    "previewKind": "hero-sticky-pillars",
    "ratioHint": "3:4",
    "summary": "保留原生非对称开场比例，左侧吸附屏幕左下角展示示例参数标签与两行克制大标题，右侧错落抬高约 46 像素的两竖列图柱，以主视觉实景图、局部特写与上下图组交代空间与材质层次。",
    "layoutSpec": "0.92 份吸附停留底部文案柱搭配 1.08 份双列交错竖向 3:4 / 4:3.4 图柱，右柱下移约 46 像素。",
    "interactionSpec": "点击「切换展示视图」可在主视觉外观图与 180° 弧形局部特写之间切换主图。",
    "avoidSpec": "严禁将右侧错落竖向双图柱拍扁为单张居中横幅。",
    "prompt": "为 {{target}} 设计一个采用「左粘性短文柱 + 右双列交错竖图柱首屏」体验模式的「首屏舞台」区域。保留原生非对称开场比例，左侧吸附屏幕左下角展示示例参数标签与两行克制大标题，右侧错落抬高约 46 像素的两竖列图柱，以主视觉实景图、局部特写与上下图组交代空间与材质层次。构图与层次：0.92 份吸附停留底部文案柱搭配 1.08 份双列交错竖向 3:4 / 4:3.4 图柱，右柱下移约 46 像素。交互与动态手感：点击「切换展示视图」可在主视觉外观图与 180° 弧形局部特写之间切换主图。必须避免：严禁将右侧错落竖向双图柱拍扁为单张居中横幅。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-pine-linen-hero",
    "title": "左粘性×右双列交错图柱分栏首屏 + 随滚逐词点亮叙事",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "左粘性右交错图柱",
      "逐短语滚动点亮",
      "雾灰深蓝×暖色强调",
      "暖色圆点坐标标记"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深蓝"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:81-86",
    "previewKind": "hero-scroll-pillars",
    "ratioHint": "",
    "summary": "两栏分屏节奏：左侧文字区在视口内保持粘性底部对齐，右侧并排交错排布竖构图主视觉摄影与双层上下图组，下方衔接随滚动进度逐短语点亮透明度的长引言。",
    "layoutSpec": "0.92 份粘性左栏 × 1.08 份双列垂直偏移图片柱 + 全宽灰阶滚屏短语带。",
    "interactionSpec": "右侧图柱自然滑过左侧粘性文字；滚入长引言区时各短语从 0.22 透明度平滑逐一亮起至 1.0。",
    "avoidSpec": "严禁退化为上面一行字下面一张横图的平庸上下结构，必须保持左右非对称粘性与交错双图柱。",
    "prompt": "为 {{target}} 设计一个采用「左粘性×右双列交错图柱分栏首屏 + 随滚逐词点亮叙事」体验模式的「首屏舞台」区域。两栏分屏节奏：左侧文字区在视口内保持粘性底部对齐，右侧并排交错排布竖构图主视觉摄影与双层上下图组，下方衔接随滚动进度逐短语点亮透明度的长引言。构图与层次：0.92 份粘性左栏 × 1.08 份双列垂直偏移图片柱 + 全宽灰阶滚屏短语带。交互与动态手感：右侧图柱自然滑过左侧粘性文字；滚入长引言区时各短语从 0.22 透明度平滑逐一亮起至 1.0。必须避免：严禁退化为上面一行字下面一张横图的平庸上下结构，必须保持左右非对称粘性与交错双图柱。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-qiongtong-cobalt-dome-hero",
    "title": "深蓝天穹四分坐标顶栏与滚动字标带首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "深蓝底+高对比浅字",
      "四栏坐标参数顶栏",
      "单字染色压底字标",
      "无缝滑行字标带"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深蓝"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:87-92",
    "previewKind": "hero-dome-coords",
    "ratioHint": "",
    "summary": "纯黑底 × 深蓝冷色强调视觉系统：顶部四栏分散陈列多组示例坐标与状态参数，右下嵌自动无缝滑动协作标识带，底部压置粗重字标。",
    "layoutSpec": "中右偏移声明区严格锁定列 2 起始并与右侧边距对齐；左下巨大字标贴底留白约 30 像素，右底标识条带做渐变遮罩裁切。",
    "interactionSpec": "支持点击实时轮换多组示例坐标与参数，并可切换主字标的高亮对比度。",
    "avoidSpec": "严禁将四散分布顶栏挤回普通居左单排导航条，严禁给中右标题套置实体不透明底盒。",
    "prompt": "为 {{target}} 设计一个采用「深蓝天穹四分坐标顶栏与滚动字标带首屏」体验模式的「首屏舞台」区域。纯黑底 × 深蓝冷色强调视觉系统：顶部四栏分散陈列多组示例坐标与状态参数，右下嵌自动无缝滑动协作标识带，底部压置粗重字标。构图与层次：中右偏移声明区严格锁定列 2 起始并与右侧边距对齐；左下巨大字标贴底留白约 30 像素，右底标识条带做渐变遮罩裁切。交互与动态手感：支持点击实时轮换多组示例坐标与参数，并可切换主字标的高亮对比度。必须避免：严禁将四散分布顶栏挤回普通居左单排导航条，严禁给中右标题套置实体不透明底盒。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-xuanqiong-basalt-hero",
    "title": "深灰岩面四元坐标顶栏 + 暖橙巨幕首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "冷灰底+暖橙点缀",
      "四元分散坐标顶栏",
      "全出血深灰雾感底图",
      "暖橙标点超宽字标"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红",
      "暖橙"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:93-98",
    "previewKind": "hero-dome-coords",
    "ratioHint": "",
    "summary": "以近黑矿石灰与单一高饱和暖橙构成冷灰 + 暖色强调体系：顶部四组示例坐标参数分散锁边，底缘以暖橙标点锁定超宽字标。",
    "layoutSpec": "全高视口首屏零卡片外框；底部字标占满视口安全宽度（自适应范围约 2.8 倍基准字号 → 约 9.5% 视口宽度），仅首字母标记以暖橙点亮。",
    "interactionSpec": "顶部提供「浅色数据态 / 深色沉浸态」一键视效切换，展示同一版式的明暗适配逻辑。",
    "avoidSpec": "严禁混入高饱和暖红或全暖色暗调，必须严守冷灰岩面 + 单一暖橙强调色体系。",
    "prompt": "为 {{target}} 设计一个采用「深灰岩面四元坐标顶栏 + 暖橙巨幕首屏」体验模式的「首屏舞台」区域。以近黑矿石灰与单一高饱和暖橙构成冷灰 + 暖色强调体系：顶部四组示例坐标参数分散锁边，底缘以暖橙标点锁定超宽字标。构图与层次：全高视口首屏零卡片外框；底部字标占满视口安全宽度（自适应范围约 2.8 倍基准字号 → 约 9.5% 视口宽度），仅首字母标记以暖橙点亮。交互与动态手感：顶部提供「浅色数据态 / 深色沉浸态」一键视效切换，展示同一版式的明暗适配逻辑。必须避免：严禁混入高饱和暖红或全暖色暗调，必须严守冷灰岩面 + 单一暖橙强调色体系。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cult-folia-stencil-masthead",
    "title": "巨幅镂空衬线字标首屏 × 双扉墨黑幕帘导航",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "镂空衬线字标",
      "双扉幕帘菜单",
      "颗粒质感",
      "大字标海报感首屏"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "墨黑"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:99-104",
    "previewKind": "hero-typographic-wave",
    "ratioHint": "",
    "summary": "以满幅暗调颗粒感摄影、细腻颗粒层与几何镂空矢量字标建立强烈大字标海报气场；四周仅保留克制竖排导航与细线滚动箭头；右上角呼出左右双扇闭合的墨黑幕帘全屏菜单。",
    "layoutSpec": "整屏高度满幅无边框画幅，底部两侧竖排锚点与居中约 42 像素细线滚动指示形成对称留白；幕帘菜单左右各 50.2% 无缝闭合，中央巨幅半透明水印衬托单列衬线导航。",
    "interactionSpec": "点击右上双横线触发双扇幕帘滑入，悬停导航链接触发平滑字距舒展，支持 ESC 键收起。",
    "avoidSpec": "严禁在首屏中央堆叠多枚常规圆角小标签、厚边框按钮组或遮挡画面的浅色卡片。",
    "prompt": "为 {{target}} 设计一个采用「巨幅镂空衬线字标首屏 × 双扉墨黑幕帘导航」体验模式的「首屏舞台」区域。以满幅暗调颗粒感摄影、细腻颗粒层与几何镂空矢量字标建立强烈大字标海报气场；四周仅保留克制竖排导航与细线滚动箭头；右上角呼出左右双扇闭合的墨黑幕帘全屏菜单。构图与层次：整屏高度满幅无边框画幅，底部两侧竖排锚点与居中约 42 像素细线滚动指示形成对称留白；幕帘菜单左右各 50.2% 无缝闭合，中央巨幅半透明水印衬托单列衬线导航。交互与动态手感：点击右上双横线触发双扇幕帘滑入，悬停导航链接触发平滑字距舒展，支持 ESC 键收起。必须避免：严禁在首屏中央堆叠多枚常规圆角小标签、厚边框按钮组或遮挡画面的浅色卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "daylight-inset-amber-hero",
    "title": "内缩圆角全出血摄影首屏 + 右下暖金视频浮窗舞台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "内缩圆角大画框",
      "对角悬浮胶囊栏",
      "右下暖金预告窗",
      "4.3× 超轻衬线比"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖金",
      "暖白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:105-110",
    "previewKind": "hero-product-stage",
    "ratioHint": "16:10",
    "summary": "外圈保留约 18 像素浅暖白边界留白，内嵌约 24 像素圆角自然光实景大图舞台；顶部左右对角放置微磨砂胶囊导航，左下承载超轻衬线大字与状态标签，右下叠放带 2 像素暖金强调色外框的 16:10 视频预告窗与发光主按钮。",
    "layoutSpec": "整屏；主视觉框四周留出浅色边界并倒圆约 24 像素；顶栏绝不拉满横向全宽，右下视频卡固定 326:204 比例并紧贴底部行动按钮。",
    "interactionSpec": "悬停视频卡与主按钮触发约 24 像素扩散暖金光晕（柔和投影短暂）；点击预告窗可在原地切换实景帧或呼出说明层。",
    "avoidSpec": "严禁将首屏塌缩为左边文字+右边小图的常规左右分栏首屏；严禁拉成传统占满 100% 顶宽的实底导航条。",
    "prompt": "为 {{target}} 设计一个采用「内缩圆角全出血摄影首屏 + 右下暖金视频浮窗舞台」体验模式的「首屏舞台」区域。外圈保留约 18 像素浅暖白边界留白，内嵌约 24 像素圆角自然光实景大图舞台；顶部左右对角放置微磨砂胶囊导航，左下承载超轻衬线大字与状态标签，右下叠放带 2 像素暖金强调色外框的 16:10 视频预告窗与发光主按钮。构图与层次：整屏；主视觉框四周留出浅色边界并倒圆约 24 像素；顶栏绝不拉满横向全宽，右下视频卡固定 326:204 比例并紧贴底部行动按钮。交互与动态手感：悬停视频卡与主按钮触发约 24 像素扩散暖金光晕（柔和投影短暂）；点击预告窗可在原地切换实景帧或呼出说明层。必须避免：严禁将首屏塌缩为左边文字+右边小图的常规左右分栏首屏；严禁拉成传统占满 100% 顶宽的实底导航条。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dermato-suyou-radial-dome-hero",
    "title": "8 枚放射倾角胶囊图卡半圆环 + 居中白拱穹顶首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "放射弧线胶囊阵",
      "居中半圆白拱穹顶",
      "暖中性色无压留白",
      "局部特写图组"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:111-116",
    "previewKind": "hero-radial-dome",
    "ratioHint": "38°",
    "summary": "极具识别度的放射弧线首屏：上方 8 张竖版胶囊图组（产品实拍与材质局部特写）沿着同一圆心半径辐射排布（含精准倾角 ±38°），中央下方浮起半圆纯白穹顶面板，稳稳托起主标与主要行动按钮。",
    "layoutSpec": "外环半径按容器中心底缘定锚；8 枚胶囊宽约 108 像素 × 高约 156 像素，白拱顶部半径 50% 无硬边切角。",
    "interactionSpec": "支持切换不同弧角呼吸动态，点击任意外环胶囊可点亮对应的材质与编号说明条。",
    "avoidSpec": "严禁把外圈放射图改回横向普通轮播或整齐三列矩形拼图。",
    "prompt": "为 {{target}} 设计一个采用「8 枚放射倾角胶囊图卡半圆环 + 居中白拱穹顶首屏」体验模式的「首屏舞台」区域。极具识别度的放射弧线首屏：上方 8 张竖版胶囊图组（产品实拍与材质局部特写）沿着同一圆心半径辐射排布（含精准倾角 ±38°），中央下方浮起半圆纯白穹顶面板，稳稳托起主标与主要行动按钮。构图与层次：外环半径按容器中心底缘定锚；8 枚胶囊宽约 108 像素 × 高约 156 像素，白拱顶部半径 50% 无硬边切角。交互与动态手感：支持切换不同弧角呼吸动态，点击任意外环胶囊可点亮对应的材质与编号说明条。必须避免：严禁把外圈放射图改回横向普通轮播或整齐三列矩形拼图。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dermato-yingmu-radial-lens-hero",
    "title": "18 辐连续旋转玻璃囊轮盘 + 贴底纯纸白拱穹顶首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "深青黑底",
      "18 辐 360° 轮转弧阵",
      "融底半圆白拱穹顶",
      "悬停暂停+参数切换"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "深青黑",
      "深青"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:117-122",
    "previewKind": "hero-radial-dome",
    "ratioHint": "20°",
    "summary": "在深青黑全出血人物肖像幕布底部，嵌入隐匿圆心于底拱之下的 18 辐（20° 等距）持续 360° 公转毛玻璃肖像轮盘，环绕一枚与画布底色无缝融为一体的白拱半圆按钮。",
    "layoutSpec": "外层容器底部留白为 0 令半圆白拱与下方页面白底完美接壤；680×约 680 像素隐藏圆盘按 20° 间隔布置 18 枚胶囊，只露出顶部扇形半圆且严格避让居中主标题/副标题区。",
    "interactionSpec": "轮盘持续做 76 秒匀速缓慢公转并在悬停时丝滑暂停；点击任意旋转胶囊触发微升高亮态并实时更新示例参数提示条。",
    "avoidSpec": "严禁将白拱门拆成普通悬浮圆角矩形按钮，或将 18 辐连续轮转轮盘降级为静止横排标签。",
    "prompt": "为 {{target}} 设计一个采用「18 辐连续旋转玻璃囊轮盘 + 贴底纯纸白拱穹顶首屏」体验模式的「首屏舞台」区域。在深青黑全出血人物肖像幕布底部，嵌入隐匿圆心于底拱之下的 18 辐（20° 等距）持续 360° 公转毛玻璃肖像轮盘，环绕一枚与画布底色无缝融为一体的白拱半圆按钮。构图与层次：外层容器底部留白为 0 令半圆白拱与下方页面白底完美接壤；680×约 680 像素隐藏圆盘按 20° 间隔布置 18 枚胶囊，只露出顶部扇形半圆且严格避让居中主标题/副标题区。交互与动态手感：轮盘持续做 76 秒匀速缓慢公转并在悬停时丝滑暂停；点击任意旋转胶囊触发微升高亮态并实时更新示例参数提示条。必须避免：严禁将白拱门拆成普通悬浮圆角矩形按钮，或将 18 辐连续轮转轮盘降级为静止横排标签。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "draftr-mozhu-atmospheric-triptych-hero",
    "title": "垂直紫雾洗底 + 1.78 : 0.92 非对称双端桌面编辑器首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "垂直紫雾洗底",
      "非对称双视窗",
      "实时协同光标",
      "浮动对齐工具坞"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "紫雾"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:123-128",
    "previewKind": "hero-split-editorial",
    "ratioHint": "1.78:0.92",
    "summary": "摒弃传统三卡片平铺，保持首屏呼吸感构图：垂直浅紫柔雾渐变贯穿至标识条带；下方非对称并置左侧宽幅桌面排版编辑器（左工具轨、两枚实时协同光标、跨页画布）与右侧页面样张卡，配居中深色字距对齐浮动坞。",
    "layoutSpec": "1.78 : 0.92 等分比例非对称双视窗网格，左窗含约 48 像素垂直工具轨，右窗底部配居中深色对齐浮动条。",
    "interactionSpec": "点击左工具轨按钮切换当前排印模式提示；点击右窗底部对齐工具按钮即时改变对页标题排齐基准。",
    "avoidSpec": "严禁去掉垂直紫雾洗底或用三张静态摄影卡片替代可交互双工作台视窗。",
    "prompt": "为 {{target}} 设计一个采用「垂直紫雾洗底 + 1.78 : 0.92 非对称双端桌面编辑器首屏」体验模式的「首屏舞台」区域。摒弃传统三卡片平铺，保持首屏呼吸感构图：垂直浅紫柔雾渐变贯穿至标识条带；下方非对称并置左侧宽幅桌面排版编辑器（左工具轨、两枚实时协同光标、跨页画布）与右侧页面样张卡，配居中深色字距对齐浮动坞。构图与层次：1.78 : 0.92 等分比例非对称双视窗网格，左窗含约 48 像素垂直工具轨，右窗底部配居中深色对齐浮动条。交互与动态手感：点击左工具轨按钮切换当前排印模式提示；点击右窗底部对齐工具按钮即时改变对页标题排齐基准。必须避免：严禁去掉垂直紫雾洗底或用三张静态摄影卡片替代可交互双工作台视窗。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ecomission-chaosheng-split-mint-hero",
    "title": "50/50 深青切分首屏 + 贴边植物剪影与底沿高亮浅绿滚动条",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "50",
      "50 精确对半分屏",
      "高亮浅绿底带",
      "贴底矢量植物剪影",
      "跨区悬浮导航条"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深青",
      "浅绿",
      "青绿"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:129-134",
    "previewKind": "hero-split-editorial",
    "ratioHint": "50/50",
    "summary": "半屏深青绿底承载核心标题、深色胶囊按钮及右下贴边矢量植物剪影，右半屏直出全出血航拍感实景大图，底部横穿高亮浅绿持续走马灯。",
    "layoutSpec": "左右两栏等宽直落至浅绿滚动带顶部交接线，强调色剪影严格紧贴带顶沿呈有机生长态势。",
    "interactionSpec": "支持即时切换右半幅实景视角及启停底部走马灯运动。",
    "avoidSpec": "严禁将 50/50 对半硬切变为全屏背景铺满，或省略紧贴底沿的纯色高亮浅绿走马灯。",
    "prompt": "为 {{target}} 设计一个采用「50/50 深青切分首屏 + 贴边植物剪影与底沿高亮浅绿滚动条」体验模式的「首屏舞台」区域。半屏深青绿底承载核心标题、深色胶囊按钮及右下贴边矢量植物剪影，右半屏直出全出血航拍感实景大图，底部横穿高亮浅绿持续走马灯。构图与层次：左右两栏等宽直落至浅绿滚动带顶部交接线，强调色剪影严格紧贴带顶沿呈有机生长态势。交互与动态手感：支持即时切换右半幅实景视角及启停底部走马灯运动。必须避免：严禁将 50/50 对半硬切变为全屏背景铺满，或省略紧贴底沿的纯色高亮浅绿走马灯。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-qixu-infinite-xray-sheet",
    "title": "无限二维拖拽图版墙 × 悬停色块透视",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "无限二维拖拽",
      "悬停色块透视",
      "去边框画布",
      "高亮编号锚点"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:135-140",
    "previewKind": "hero-centered-frame",
    "ratioHint": "2:3",
    "summary": "去边框整屏高度无限二维回绕画布（惯性滑行 + 双轴滚轮）：悬停任意一幅影像时，其余所有图版瞬间退化为各自提取的主色调实色块，兼顾单帧聚焦与全局色谱呼吸感校验。",
    "layoutSpec": "桌面端 6 列错落垂直偏移（移动端 3 列），保持原生 2:3 / 3:4 / 3:2 / 4:3 比例与广阔浅灰肌理留白；图版下方仅保留等宽编号与短标题。",
    "interactionSpec": "全域抓取手势拖拽并带阻尼惯性滑行，取模无缝回绕无尽边界；支持悬停单帧隔离与 X 键全局色谱透视切换。",
    "avoidSpec": "切勿将二维无限漫游画布降级为普通竖向滚动卡片墙，也不要给图片叠加白底阴影卡片或圆角外框。",
    "prompt": "为 {{target}} 设计一个采用「无限二维拖拽图版墙 × 悬停色块透视」体验模式的「首屏舞台」区域。去边框整屏高度无限二维回绕画布（惯性滑行 + 双轴滚轮）：悬停任意一幅影像时，其余所有图版瞬间退化为各自提取的主色调实色块，兼顾单帧聚焦与全局色谱呼吸感校验。构图与层次：桌面端 6 列错落垂直偏移（移动端 3 列），保持原生 2:3 / 3:4 / 3:2 / 4:3 比例与广阔浅灰肌理留白；图版下方仅保留等宽编号与短标题。交互与动态手感：全域抓取手势拖拽并带阻尼惯性滑行，取模无缝回绕无尽边界；支持悬停单帧隔离与 X 键全局色谱透视切换。必须避免：切勿将二维无限漫游画布降级为普通竖向滚动卡片墙，也不要给图片叠加白底阴影卡片或圆角外框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "flexora-zhengshi-lframe-oval-hero",
    "title": "固定偏移 L 形暖红框线 + -3° 倾角椭圆行动按钮非对称首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "L 形固定双边暖红线框",
      "3° 倾斜椭圆按钮",
      "竖排旋转入口边栏",
      "暖纸感高对比排版"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:141-146",
    "previewKind": "hero-split-editorial",
    "ratioHint": "3°",
    "summary": "温润暖纸感底配合全页面低饱和暖红分割框线，左上错落双线菜单框与左侧底部逆时针竖排入口文字构成极高识别度 L 形结构，配以倾斜大椭圆按钮。",
    "layoutSpec": "顶栏左下角正好垂直对齐左固定竖栏宽度，形成连贯直角网格；右侧主视觉实拍紧贴暖红框线裁切无边距。",
    "interactionSpec": "悬停椭圆描边按钮时从 -3° 平滑摆正为 0° 并反转填充暖红强调色；点击左上双线菜单可切换画布纸张底色明度。",
    "avoidSpec": "严禁去掉固定左侧竖栏或把椭圆框改成通用矩形胶囊按钮。",
    "prompt": "为 {{target}} 设计一个采用「固定偏移 L 形暖红框线 + -3° 倾角椭圆行动按钮非对称首屏」体验模式的「首屏舞台」区域。温润暖纸感底配合全页面低饱和暖红分割框线，左上错落双线菜单框与左侧底部逆时针竖排入口文字构成极高识别度 L 形结构，配以倾斜大椭圆按钮。构图与层次：顶栏左下角正好垂直对齐左固定竖栏宽度，形成连贯直角网格；右侧主视觉实拍紧贴暖红框线裁切无边距。交互与动态手感：悬停椭圆描边按钮时从 -3° 平滑摆正为 0° 并反转填充暖红强调色；点击左上双线菜单可切换画布纸张底色明度。必须避免：严禁去掉固定左侧竖栏或把椭圆框改成通用矩形胶囊按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "freshfold-hero-floating-cards",
    "title": "云浪曲线日光首屏 + 16 瓣花边贴纸与花瓣钮实景卡",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "云浪收边矢量图形",
      "16 瓣花边徽章",
      "3 头像暖色浮卡",
      "旋转花瓣行动钮"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "冷紫"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:147-152",
    "previewKind": "hero-mosaic-collage",
    "ratioHint": "4:3",
    "summary": "核心视觉识别：自然光大图首屏底边升起云浪状曲线矢量图形过渡至画布，右上角叠加低饱和暖色 3 头像浮卡与 16 瓣花边徽章，下配带实景顶图与旋转低饱和冷紫花瓣箭头的行动卡。",
    "layoutSpec": "浅冷中性底色托起约 28 像素圆角通透自然光大图，下缘嵌满幅波浪矢量图形，底部搭配 4:3 实景顶图内容卡。",
    "interactionSpec": "点击 16 瓣冷蓝徽章可切换两组示例周期标签；悬停内容卡右下冷紫花瓣钮轻旋 24°。",
    "avoidSpec": "严禁去掉首屏底端云浪曲线矢量图形或把带实景顶图的内容卡降级为纯文本方盒。",
    "prompt": "为 {{target}} 设计一个采用「云浪曲线日光首屏 + 16 瓣花边贴纸与花瓣钮实景卡」体验模式的「首屏舞台」区域。核心视觉识别：自然光大图首屏底边升起云浪状曲线矢量图形过渡至画布，右上角叠加低饱和暖色 3 头像浮卡与 16 瓣花边徽章，下配带实景顶图与旋转低饱和冷紫花瓣箭头的行动卡。构图与层次：浅冷中性底色托起约 28 像素圆角通透自然光大图，下缘嵌满幅波浪矢量图形，底部搭配 4:3 实景顶图内容卡。交互与动态手感：点击 16 瓣冷蓝徽章可切换两组示例周期标签；悬停内容卡右下冷紫花瓣钮轻旋 24°。必须避免：严禁去掉首屏底端云浪曲线矢量图形或把带实景顶图的内容卡降级为纯文本方盒。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "goodgarms-liangwu-opposing-shelf-hero",
    "title": "浅字重波浪划线主标 + 浅暖色托盘 4 列对向竖排卡片架首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "深暖褐与深青灰",
      "约 74 像素 400 轻字重衬线",
      "手绘矢量波浪底划",
      "4 列对向轨道巡展"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深青"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:153-158",
    "previewKind": "hero-opposing-gallery",
    "ratioHint": "3:4",
    "summary": "首屏高辨识上下两段结构并注入深暖褐与深青灰中性色：顶部无药丸标签的居中 400 字重衬线标题叠加手绘矢量波浪线；下方在浅暖中性色圆角托盘内运行 4 列 3:4 产品实拍对向无限巡展（奇数列下行、偶数列上行），悬停即可暂停细读标题与标签。",
    "layoutSpec": "标题区居中；下方浅暖色托盘约 24 像素圆角、内嵌 4 等分 3:4 垂直轨道，上下渐隐遮罩避免硬切。",
    "interactionSpec": "4 轨分别以 24 秒–30 秒线性反向匀速巡展，悬停舞台或单项立即平稳暂停；支持一键切换启停演示与点击任意卡片查看附加摘要。",
    "avoidSpec": "严禁给大字衬线标题强行加粗至 700 或塞入顶栏小药丸，严禁把 4 列轨道压缩为右侧小分栏。",
    "prompt": "为 {{target}} 设计一个采用「浅字重波浪划线主标 + 浅暖色托盘 4 列对向竖排卡片架首屏」体验模式的「首屏舞台」区域。首屏高辨识上下两段结构并注入深暖褐与深青灰中性色：顶部无药丸标签的居中 400 字重衬线标题叠加手绘矢量波浪线；下方在浅暖中性色圆角托盘内运行 4 列 3:4 产品实拍对向无限巡展（奇数列下行、偶数列上行），悬停即可暂停细读标题与标签。构图与层次：标题区居中；下方浅暖色托盘约 24 像素圆角、内嵌 4 等分 3:4 垂直轨道，上下渐隐遮罩避免硬切。交互与动态手感：4 轨分别以 24 秒–30 秒线性反向匀速巡展，悬停舞台或单项立即平稳暂停；支持一键切换启停演示与点击任意卡片查看附加摘要。必须避免：严禁给大字衬线标题强行加粗至 700 或塞入顶栏小药丸，严禁把 4 列轨道压缩为右侧小分栏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "growth-haus-yeshi-orbit-hero",
    "title": "浅黄绿网格巨字首屏 + 圆拱头像叠丝带与波浪矢量滚带桥",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "浅黄绿方格底纹",
      "圆拱头像叠字",
      "硬阴影贴纸气泡",
      "动态矢量波浪桥"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "浅黄绿"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:159-164",
    "previewKind": "hero-centered-frame",
    "ratioHint": "",
    "summary": "最具辨识度的活力拼贴海报开场：巨幅硬朗字体压住中心圆拱切角人物肖像并叠压丝带词条，周身环绕倾斜硬阴影贴纸与气泡，底部由一条起伏流动的深色矢量路径文字波浪带顺滑过渡至数据指标区。",
    "layoutSpec": "白色药丸顶栏悬浮于方格首屏顶部，中间 1 份 / 约 370 像素 / 1 份三分平衡左引导与右头像证明标签。",
    "interactionSpec": "点按周身倾斜贴纸动态显示多组数据指标拆解；主按钮带物理按压阴影回弹。",
    "avoidSpec": "严禁退化为左右分栏平铺或用普通直线分隔带替代动态起伏矢量路径文字波浪桥。",
    "prompt": "为 {{target}} 设计一个采用「浅黄绿网格巨字首屏 + 圆拱头像叠丝带与波浪矢量滚带桥」体验模式的「首屏舞台」区域。最具辨识度的活力拼贴海报开场：巨幅硬朗字体压住中心圆拱切角人物肖像并叠压丝带词条，周身环绕倾斜硬阴影贴纸与气泡，底部由一条起伏流动的深色矢量路径文字波浪带顺滑过渡至数据指标区。构图与层次：白色药丸顶栏悬浮于方格首屏顶部，中间 1 份 / 约 370 像素 / 1 份三分平衡左引导与右头像证明标签。交互与动态手感：点按周身倾斜贴纸动态显示多组数据指标拆解；主按钮带物理按压阴影回弹。必须避免：严禁退化为左右分栏平铺或用普通直线分隔带替代动态起伏矢量路径文字波浪桥。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "hazel-chenmo-barcode-rail-portrait",
    "title": "左上固定条码导航柱 + 动感肖像咬合深色跑马灯",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "左上固定条码轨",
      "安全沟槽零重叠",
      "0 像素直角动感肖像",
      "肖像底边深色跑马灯"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:165-170",
    "previewKind": "bp-barcode-rail",
    "ratioHint": "",
    "summary": "左侧常驻单线连字、堆叠大写链接与矢量条形码；主区配置 0 像素锐利直角黑白双曝光动感人物肖像，且底边毫不留隙地拼接一根约 36 像素深色横滚信息条（无衬线 × 斜体衬线交替）。",
    "layoutSpec": "桌面端主体设置左安全边距（约 220 像素）隔离固定导航柱；肖像容器完全 0 像素圆角，底边深色条与画像同宽零边距拼接。",
    "interactionSpec": "深色跑马灯支持悬停即停细读，无衬线全大写与斜体衬线交替出现制造强对比排版节奏。",
    "avoidSpec": "严禁给肖像加上圆角边框或将深色标签条改成漂浮在画像中间的半透明药丸徽章。",
    "prompt": "为 {{target}} 设计一个采用「左上固定条码导航柱 + 动感肖像咬合深色跑马灯」体验模式的「首屏舞台」区域。左侧常驻单线连字、堆叠大写链接与矢量条形码；主区配置 0 像素锐利直角黑白双曝光动感人物肖像，且底边毫不留隙地拼接一根约 36 像素深色横滚信息条（无衬线 × 斜体衬线交替）。构图与层次：桌面端主体设置左安全边距（约 220 像素）隔离固定导航柱；肖像容器完全 0 像素圆角，底边深色条与画像同宽零边距拼接。交互与动态手感：深色跑马灯支持悬停即停细读，无衬线全大写与斜体衬线交替出现制造强对比排版节奏。必须避免：严禁给肖像加上圆角边框或将深色标签条改成漂浮在画像中间的半透明药丸徽章。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "heron-banchi-drafting-hero",
    "title": "米白格纸首屏 × 实时十字坐标标尺轻量化状态提示",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "格纸背景",
      "光标十字准线",
      "定位角标图框",
      "单色暖红点缀"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红",
      "米白",
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:171-176",
    "previewKind": "bp-drafting-grid",
    "ratioHint": "",
    "summary": "以双层发丝格纸代替纯白背景，配合四角定位刻度图框与随指针滑动的暖红强调色十字坐标线，在零重度装饰下建立精准可靠的精密结构感。",
    "layoutSpec": "约 32 像素 / 约 160 像素双层低透明度网格；左栏主标题与导语保持 ≤34 字行宽，右栏图框约 10 像素内衬配四角 L 型刻度标。",
    "interactionSpec": "桌面端移动鼠标实时驱动 X/Y 十字细线与底部 mm 坐标轻量化状态提示；窄屏端自动隐藏准线与浮条保障阅读纯净。",
    "avoidSpec": "严禁把格纸线条加重超过 0.12 不透明度或给十字准线加上遮挡正文的高饱和实体色。",
    "prompt": "为 {{target}} 设计一个采用「米白格纸首屏 × 实时十字坐标标尺轻量化状态提示」体验模式的「首屏舞台」区域。以双层发丝格纸代替纯白背景，配合四角定位刻度图框与随指针滑动的暖红强调色十字坐标线，在零重度装饰下建立精准可靠的精密结构感。构图与层次：约 32 像素 / 约 160 像素双层低透明度网格；左栏主标题与导语保持 ≤34 字行宽，右栏图框约 10 像素内衬配四角 L 型刻度标。交互与动态手感：桌面端移动鼠标实时驱动 X/Y 十字细线与底部 mm 坐标轻量化状态提示；窄屏端自动隐藏准线与浮条保障阅读纯净。必须避免：严禁把格纸线条加重超过 0.12 不透明度或给十字准线加上遮挡正文的高饱和实体色。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "heron-gongdu-blueprint-hero",
    "title": "满幅融纸格纸底首屏 × 浮动暖红标状态卡片",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "满幅融纸",
      "无框大标题",
      "浮动暖红标状态卡",
      "底部说明条"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红",
      "暖白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:177-182",
    "previewKind": "bp-drafting-grid",
    "ratioHint": "",
    "summary": "用左向渐变将满幅俯拍格纸桌面实拍无缝融入暖白底色，彻底去掉笨重卡片框，同时右侧叠加可点击的脉冲暖红标状态卡与底部 4 格等宽说明条。",
    "layoutSpec": "左 38% 保持 0.90+ 不透明度保障正文清晰锐利；右侧露出格纸、标尺与材质样本，窄屏自动改为上下纵渐变并隐藏浮动角标。",
    "interactionSpec": "鼠标移入驱动十字准线与 mm 坐标轻量化状态提示；点击脉冲状态卡可模拟切换「待处理 / 已核验」语义状态。",
    "avoidSpec": "严禁给实拍底图加粗糙毛玻璃黑框或让渐变遮盖过右导致主体完全发白。",
    "prompt": "为 {{target}} 设计一个采用「满幅融纸格纸底首屏 × 浮动暖红标状态卡片」体验模式的「首屏舞台」区域。用左向渐变将满幅俯拍格纸桌面实拍无缝融入暖白底色，彻底去掉笨重卡片框，同时右侧叠加可点击的脉冲暖红标状态卡与底部 4 格等宽说明条。构图与层次：左 38% 保持 0.90+ 不透明度保障正文清晰锐利；右侧露出格纸、标尺与材质样本，窄屏自动改为上下纵渐变并隐藏浮动角标。交互与动态手感：鼠标移入驱动十字准线与 mm 坐标轻量化状态提示；点击脉冲状态卡可模拟切换「待处理 / 已核验」语义状态。必须避免：严禁给实拍底图加粗糙毛玻璃黑框或让渐变遮盖过右导致主体完全发白。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "illustrious-celestia-blueprint-inspector",
    "title": "扫掠冷蓝弧光 × 三层深色玻璃参数透视与一键复制台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "纯黑冷蓝弧光",
      "三层毛玻璃参数栈",
      "预览图轮播透视",
      "一键复制文本"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:183-188",
    "previewKind": "hero-centered-frame",
    "ratioHint": "0.95:1.05",
    "summary": "纯黑底冷蓝弧光参数展示台：左侧高清本地预览图稳定加载并随轮播淡入淡出，右侧三层等宽毛玻璃框分别呈现标题说明、限制项与示例参数，底部一键复制完整文本。",
    "layoutSpec": "左图右文 0.95 : 1.05 等分比例双栏居中排布，三层参数框间距约 14 像素，移动端自动堆叠。",
    "interactionSpec": "点击左右按钮切换预览图与参数文本；点击主按钮复制完整文本并显示轻量提示。",
    "avoidSpec": "严禁退化为无背景氛围的普通白卡信息框或出现破图占位。",
    "prompt": "为 {{target}} 设计一个采用「扫掠冷蓝弧光 × 三层深色玻璃参数透视与一键复制台」体验模式的「首屏舞台」区域。纯黑底冷蓝弧光参数展示台：左侧高清本地预览图稳定加载并随轮播淡入淡出，右侧三层等宽毛玻璃框分别呈现标题说明、限制项与示例参数，底部一键复制完整文本。构图与层次：左图右文 0.95 : 1.05 等分比例双栏居中排布，三层参数框间距约 14 像素，移动端自动堆叠。交互与动态手感：点击左右按钮切换预览图与参数文本；点击主按钮复制完整文本并显示轻量提示。必须避免：严禁退化为无背景氛围的普通白卡信息框或出现破图占位。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "leafline-hero-ticker",
    "title": "纯色深绿居中大字首屏（虚线圆章）× 跑马灯",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "纯色深绿约 44 像素首屏",
      "居中大字首屏",
      "虚线圆形状态章",
      "✺ 连续滚动条"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "architectural",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "纯色深绿",
      "深绿"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:189-194",
    "previewKind": "hero-circle-cutout",
    "ratioHint": "1:0.9",
    "summary": "真正极具辨识度的纯色深绿约 44 像素首屏容器：放弃整幅暗化实景大图，以柔和线描纹理铺底，顶部居中放置状态胶囊与大字标题，底部三栏呈现介绍双钮、中央带细高亮线框主视觉图及左上角虚线状态印章、右侧近期内容缩略图切换。",
    "layoutSpec": "暖中性色外边距嵌入圆角容器，下区为 1 : 0.9 等分比例 / 0.95 份底部对齐三栏布局，紧接底边 ✺ 跑马灯。",
    "interactionSpec": "点击右侧双行缩略图或「切换主图」按钮可实时切换中央主视觉框内容。",
    "avoidSpec": "严禁退化成全幅深色背景大图横幅 + 左下大字右悬浮卡模板。",
    "prompt": "为 {{target}} 设计一个采用「纯色深绿居中大字首屏（虚线圆章）× 跑马灯」体验模式的「首屏舞台」区域。真正极具辨识度的纯色深绿约 44 像素首屏容器：放弃整幅暗化实景大图，以柔和线描纹理铺底，顶部居中放置状态胶囊与大字标题，底部三栏呈现介绍双钮、中央带细高亮线框主视觉图及左上角虚线状态印章、右侧近期内容缩略图切换。构图与层次：暖中性色外边距嵌入圆角容器，下区为 1 : 0.9 等分比例 / 0.95 份底部对齐三栏布局，紧接底边 ✺ 跑马灯。交互与动态手感：点击右侧双行缩略图或「切换主图」按钮可实时切换中央主视觉框内容。必须避免：严禁退化成全幅深色背景大图横幅 + 左下大字右悬浮卡模板。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "longeva-hengdu-editorial-hero-about",
    "title": "静奢衬线两行宣言首屏 + 贴边肖像卡与 4 栏无框原则带",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "两行克制首屏",
      "零斜体中文衬线",
      "贴边人物肖像拼卡",
      "4 栏无框圆标"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:195-200",
    "previewKind": "hero-product-stage",
    "ratioHint": "16:9",
    "summary": "针对中文首屏折行悬孤字与生硬斜体的问题：坚持两行稳健断句与标准字重（非斜体）、细箭头轻量胶囊按钮、1 像素竖线分隔四栏数据指标，并紧接上卡贴边人物肖像与下排 4 栏无框圆标要点。",
    "layoutSpec": "上区居中两行大标题搭配无边框大圆角 16:9 主视觉图；下区 0.82 份贴边人物肖像与 1.18 份长引言成框，底排 4 柱开放排版。",
    "interactionSpec": "内置「摘要视角 / 数据指标模式」即时切换，并验证紧凑箭头按钮尺寸规范。",
    "avoidSpec": "严禁给汉字叠加伪斜体产生倾斜畸变，严禁在标题第三行遗留单字句尾，严禁给底层四柱套卡片边框。",
    "prompt": "为 {{target}} 设计一个采用「静奢衬线两行宣言首屏 + 贴边肖像卡与 4 栏无框原则带」体验模式的「首屏舞台」区域。针对中文首屏折行悬孤字与生硬斜体的问题：坚持两行稳健断句与标准字重（非斜体）、细箭头轻量胶囊按钮、1 像素竖线分隔四栏数据指标，并紧接上卡贴边人物肖像与下排 4 栏无框圆标要点。构图与层次：上区居中两行大标题搭配无边框大圆角 16:9 主视觉图；下区 0.82 份贴边人物肖像与 1.18 份长引言成框，底排 4 柱开放排版。交互与动态手感：内置「摘要视角 / 数据指标模式」即时切换，并验证紧凑箭头按钮尺寸规范。必须避免：严禁给汉字叠加伪斜体产生倾斜畸变，严禁在标题第三行遗留单字句尾，严禁给底层四柱套卡片边框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "longeva-serif-stat-hero",
    "title": "细窄通告条 + 毛玻璃顶栏 + 竖线分割四栏数据指标首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "约 38 像素通告+毛玻璃顶栏",
      "圆形箭头胶囊钮",
      "1 像素竖线四栏指标",
      "浅底×暖红强调"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:201-206",
    "previewKind": "bp-stat-strip-hero",
    "ratioHint": "",
    "summary": "约 38 像素深色通告条下方紧贴毛玻璃悬浮导航与圆形箭头胶囊钮，居中大字主标配高对比暖红点缀、宽幅主视觉实拍，以及由 1 像素竖线分隔的四栏核心数据指标（多组示例数值）。",
    "layoutSpec": "通告条 + 粘性毛玻璃导航 + 居中声明与圆形箭头钮 + 宽幅主图 + 1 份 1 像素 1 份 1 像素 1 份 1 像素 1 份四栏竖线统计栏。",
    "interactionSpec": "胶囊按钮悬停时内嵌圆形箭头向右轻移 2 像素；指标栏在移动端无缝折叠为双列布局。",
    "avoidSpec": "严禁去掉顶栏毛玻璃与按钮内置圆箭头，也严禁把四栏垂直竖线指标改成四个带边框白底方框。",
    "prompt": "为 {{target}} 设计一个采用「细窄通告条 + 毛玻璃顶栏 + 竖线分割四栏数据指标首屏」体验模式的「首屏舞台」区域。约 38 像素深色通告条下方紧贴毛玻璃悬浮导航与圆形箭头胶囊钮，居中大字主标配高对比暖红点缀、宽幅主视觉实拍，以及由 1 像素竖线分隔的四栏核心数据指标（多组示例数值）。构图与层次：通告条 + 粘性毛玻璃导航 + 居中声明与圆形箭头钮 + 宽幅主图 + 1 份 1 像素 1 份 1 像素 1 份 1 像素 1 份四栏竖线统计栏。交互与动态手感：胶囊按钮悬停时内嵌圆形箭头向右轻移 2 像素；指标栏在移动端无缝折叠为双列布局。必须避免：严禁去掉顶栏毛玻璃与按钮内置圆箭头，也严禁把四栏垂直竖线指标改成四个带边框白底方框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "lxl-nightbreeze-split-hero",
    "title": "分屏出血人物肖像 × 跨缝双色巨型字标首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "分屏出血",
      "跨缝巨型字标",
      "深暖褐暗调",
      "双语标语"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红",
      "深蓝"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:207-212",
    "previewKind": "hero-split-editorial",
    "ratioHint": "49/51",
    "summary": "左侧 49% 圆角满幅人物实拍，右侧 51% 深暖褐暗调留白承接三行紧凑标语，底部用巨大高对比暖红手写徽记与浅暖色无衬线字标横跨照片与画布接缝。",
    "layoutSpec": "桌面端 49/51 双列并置，右侧内容居中留足底部约 150 像素避让字标；移动端改为竖向堆叠且字标回归文档流。",
    "interactionSpec": "内置一键极性切换演示，支持在深暖褐暗调与深蓝夜色配色间平滑过渡。",
    "avoidSpec": "切勿在右侧留白堆砌多行常规信息卡片或缩小跨缝字标失去视觉张力。",
    "prompt": "为 {{target}} 设计一个采用「分屏出血人物肖像 × 跨缝双色巨型字标首屏」体验模式的「首屏舞台」区域。左侧 49% 圆角满幅人物实拍，右侧 51% 深暖褐暗调留白承接三行紧凑标语，底部用巨大高对比暖红手写徽记与浅暖色无衬线字标横跨照片与画布接缝。构图与层次：桌面端 49/51 双列并置，右侧内容居中留足底部约 150 像素避让字标；移动端改为竖向堆叠且字标回归文档流。交互与动态手感：内置一键极性切换演示，支持在深暖褐暗调与深蓝夜色配色间平滑过渡。必须避免：切勿在右侧留白堆砌多行常规信息卡片或缩小跨缝字标失去视觉张力。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "margaux-hart-wenyu-polaroid-hero",
    "title": "深青黑底大字标首屏 + 居中白边相纸肖像与倾斜手写体叠压",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "深青黑底调",
      "通栏大号衬线巨标",
      "居中白边相纸肖像",
      "倾斜手写体跨框叠加"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深青黑",
      "深青"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:213-218",
    "previewKind": "hero-typographic-wave",
    "ratioHint": "",
    "summary": "大字标人物主页的剧场气质：深青黑底色托起通栏巨幅高对比衬线字标，紧邻条码状态标与坐标参数标签，下方合压白框相纸人物肖像并交叉扫过倾斜暖色手写体批注。",
    "layoutSpec": "1 份 / 约 290 像素 / 1 份三列锚定底部，中心相纸肖像微借负边距与上层字体形成精密呼吸叠加。",
    "interactionSpec": "顶部双层细框按钮支持点击即时轮换三组手写体短宣言。",
    "avoidSpec": "严禁强行对中文衬线体使用伪斜体制造锯齿畸变，必须靠手写体叠层承载节奏对照。",
    "prompt": "为 {{target}} 设计一个采用「深青黑底大字标首屏 + 居中白边相纸肖像与倾斜手写体叠压」体验模式的「首屏舞台」区域。大字标人物主页的剧场气质：深青黑底色托起通栏巨幅高对比衬线字标，紧邻条码状态标与坐标参数标签，下方合压白框相纸人物肖像并交叉扫过倾斜暖色手写体批注。构图与层次：1 份 / 约 290 像素 / 1 份三列锚定底部，中心相纸肖像微借负边距与上层字体形成精密呼吸叠加。交互与动态手感：顶部双层细框按钮支持点击即时轮换三组手写体短宣言。必须避免：严禁强行对中文衬线体使用伪斜体制造锯齿畸变，必须靠手写体叠层承载节奏对照。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "markfolio-keygrid-sticky-recede-stack",
    "title": "点阵句内胶囊首屏 + 连续粘滞缩放退隐叠卡与指针瞄准圆环",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "粘滞连续缩放退隐",
      "指针瞄准圆环",
      "句内实拍胶囊",
      "正反斜倾胶囊组"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:219-224",
    "previewKind": "hero-sticky-pillars",
    "ratioHint": "118×58",
    "summary": "微点阵背底承载嵌入 118×58 实拍胶囊的大字标题与高对比暖色连接的对向微倾胶囊；下方粘滞案例帧随后续卡推入连续缩放并渐隐，同时媒体区内触发跟随光标移动的圆形瞄准环。",
    "layoutSpec": "父容器严格保护；仅最顶屏标题内嵌 1 枚胶囊，禁止卡片内再嵌套多层冗余边框。",
    "interactionSpec": "滚动页面前卡持续缩放淡出被后卡覆压；鼠标滑入 16:9 案例区时中心准星平滑贴随鼠标坐标。",
    "avoidSpec": "严禁退化为普通静态堆叠或仅贴死右下角的静止箭头按钮。",
    "prompt": "为 {{target}} 设计一个采用「点阵句内胶囊首屏 + 连续粘滞缩放退隐叠卡与指针瞄准圆环」体验模式的「首屏舞台」区域。微点阵背底承载嵌入 118×58 实拍胶囊的大字标题与高对比暖色连接的对向微倾胶囊；下方粘滞案例帧随后续卡推入连续缩放并渐隐，同时媒体区内触发跟随光标移动的圆形瞄准环。构图与层次：父容器严格保护；仅最顶屏标题内嵌 1 枚胶囊，禁止卡片内再嵌套多层冗余边框。交互与动态手感：滚动页面前卡持续缩放淡出被后卡覆压；鼠标滑入 16:9 案例区时中心准星平滑贴随鼠标坐标。必须避免：严禁退化为普通静态堆叠或仅贴死右下角的静止箭头按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "markfolio-yanzhi-floating-dock",
    "title": "句内嵌界面胶囊首屏 + 微倾双角色标签与移动安全悬浮 Dock",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "句内嵌界面胶囊",
      "正反微倾双角色标",
      "底部毛玻璃 Dock",
      "约 390 像素无遮挡紧凑态"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:225-230",
    "previewKind": "hero-typographic-wave",
    "ratioHint": "",
    "summary": "居中双色调大标题中直接嵌入 134×约 68 像素实景界面胶囊并衔接正反微倾标签药丸，搭配底部全站跟随半透明毛玻璃悬浮 Dock（并解决在约 390 像素窄屏的遮挡与折行问题）。",
    "layoutSpec": "居中单柱大字，正文字色提亮；底部固定悬浮栏预留足够内边距及图标+单钮收口断点。",
    "interactionSpec": "点击悬浮 Dock 栏不同图标切换状态焦点并高亮指示条，移动视口下文字安全收起确保永不溢出折行。",
    "avoidSpec": "严禁删掉句内嵌界面胶囊或让底部悬浮 Dock 在手机端出现两行挤爆情况。",
    "prompt": "为 {{target}} 设计一个采用「句内嵌界面胶囊首屏 + 微倾双角色标签与移动安全悬浮 Dock」体验模式的「首屏舞台」区域。居中双色调大标题中直接嵌入 134×约 68 像素实景界面胶囊并衔接正反微倾标签药丸，搭配底部全站跟随半透明毛玻璃悬浮 Dock（并解决在约 390 像素窄屏的遮挡与折行问题）。构图与层次：居中单柱大字，正文字色提亮；底部固定悬浮栏预留足够内边距及图标+单钮收口断点。交互与动态手感：点击悬浮 Dock 栏不同图标切换状态焦点并高亮指示条，移动视口下文字安全收起确保永不溢出折行。必须避免：严禁删掉句内嵌界面胶囊或让底部悬浮 Dock 在手机端出现两行挤爆情况。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "mivora-senhuo-concave-case-hero",
    "title": "贴顶下切导航标签条 + 全景暗幕右下角反凹弧线关键指标首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "下切贴顶导览条",
      "左右反凹弧线卡",
      "双指标竖线分隔",
      "数据指标一键切换"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "青绿"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:231-236",
    "previewKind": "hero-centered-frame",
    "ratioHint": "",
    "summary": "高保真还原极富几何切边感的首屏构造：顶部浅色下切圆角导航标签条，左下大字宣言贴合全出血暗调背景，右下角浅色双关键指标卡片两侧施以约 20 像素反凹弧线与底部浅色表面无缝咬合。",
    "layoutSpec": "首屏右下指标卡限宽约 390 像素，上圆角约 24 像素底部直角并通过左下/右下各约 20 像素反凹圆弧嵌入浅色边。",
    "interactionSpec": "点击右上高饱和青绿强调按钮实时切换两组示例数据指标。",
    "avoidSpec": "严禁将右下角反凹卡改成普通悬浮四周圆角卡片，否则会丧失几何切边识别度。",
    "prompt": "为 {{target}} 设计一个采用「贴顶下切导航标签条 + 全景暗幕右下角反凹弧线关键指标首屏」体验模式的「首屏舞台」区域。高保真还原极富几何切边感的首屏构造：顶部浅色下切圆角导航标签条，左下大字宣言贴合全出血暗调背景，右下角浅色双关键指标卡片两侧施以约 20 像素反凹弧线与底部浅色表面无缝咬合。构图与层次：首屏右下指标卡限宽约 390 像素，上圆角约 24 像素底部直角并通过左下/右下各约 20 像素反凹圆弧嵌入浅色边。交互与动态手感：点击右上高饱和青绿强调按钮实时切换两组示例数据指标。必须避免：严禁将右下角反凹卡改成普通悬浮四周圆角卡片，否则会丧失几何切边识别度。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "northeasttomato-condensed-hero-marquee",
    "title": "双层翻转导航 + 斜倾产品实拍夹峙首屏与连续信任标识跑马灯",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "双层垂直翻字导航",
      "左右夹峙摄影舞台",
      "无限信任标识跑马灯",
      "暖白纸感底"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红",
      "暖白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:237-242",
    "previewKind": "hero-opposing-gallery",
    "ratioHint": "3:4",
    "summary": "暖白纸感首屏结构：顶栏字符悬停时垂直翻转露出高对比暖红底层链接；下方由左右微倾摄影夹峙居中超粗窄体标题与圆点标签，底部无缝接驳深色中性信任标识跑马灯。",
    "layoutSpec": "整屏高度零滚动首屏：约 200 像素 : 1 份 : 约 200 像素三栏对峙舞台，两侧 ±3° 斜倾 3:4 照片箱体，底部接通宽深色滚带。",
    "interactionSpec": "悬停顶栏文字触发轻量位移翻转；悬停或点击控制钮可随时暂停跑马灯阅读信任说明。",
    "avoidSpec": "严禁去掉左右夹峙小照退化成单调纯居中横幅，严禁把双层翻转导航改成普通变色文本。",
    "prompt": "为 {{target}} 设计一个采用「双层翻转导航 + 斜倾产品实拍夹峙首屏与连续信任标识跑马灯」体验模式的「首屏舞台」区域。暖白纸感首屏结构：顶栏字符悬停时垂直翻转露出高对比暖红底层链接；下方由左右微倾摄影夹峙居中超粗窄体标题与圆点标签，底部无缝接驳深色中性信任标识跑马灯。构图与层次：整屏高度零滚动首屏：约 200 像素 : 1 份 : 约 200 像素三栏对峙舞台，两侧 ±3° 斜倾 3:4 照片箱体，底部接通宽深色滚带。交互与动态手感：悬停顶栏文字触发轻量位移翻转；悬停或点击控制钮可随时暂停跑马灯阅读信任说明。必须避免：严禁去掉左右夹峙小照退化成单调纯居中横幅，严禁把双层翻转导航改成普通变色文本。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "notion-cineboard-crew-hero",
    "title": "纯白紧排大字直插可操作项目协同视窗",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "内容协同界面",
      "内嵌真实应用窗",
      "侧栏切页联动",
      "整屏高度零滚动"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白",
      "深黑"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:243-248",
    "previewKind": "hero-product-stage",
    "ratioHint": "",
    "summary": "在纯白紧字距标题下方无缝衔接 16 像素圆角可操作应用框，支持侧栏实时切换多个内容页签并直接勾选清单。",
    "layoutSpec": "整屏高度单屏零滚动条舞台，居中约 780 像素排印配下方约 1040 像素细描边双栏窗口。",
    "interactionSpec": "点击左侧栏页面或上方快速切换按钮实时刷新文档图文与复选任务进度计数器。",
    "avoidSpec": "严禁用死图片截图糊弄；严禁跑偏成复杂后台面板或深黑背景。",
    "prompt": "为 {{target}} 设计一个采用「纯白紧排大字直插可操作项目协同视窗」体验模式的「首屏舞台」区域。在纯白紧字距标题下方无缝衔接 16 像素圆角可操作应用框，支持侧栏实时切换多个内容页签并直接勾选清单。构图与层次：整屏高度单屏零滚动条舞台，居中约 780 像素排印配下方约 1040 像素细描边双栏窗口。交互与动态手感：点击左侧栏页面或上方快速切换按钮实时刷新文档图文与复选任务进度计数器。必须避免：严禁用死图片截图糊弄；严禁跑偏成复杂后台面板或深黑背景。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "notion-hero-live-workspace",
    "title": "紧排大字首屏直插 16 像素圆角可操作应用视窗",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "纯白极简首屏",
      "内嵌真实应用窗",
      "侧栏切页联动",
      "实时任务复选"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白",
      "深黑"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:249-254",
    "previewKind": "hero-product-stage",
    "ratioHint": "",
    "summary": "纯白首屏构图：居中紧字距主标题与双按钮下方直接嵌入约 16 像素圆角交互式应用窗口，访客无需向下滚动即可切换侧栏页面、查看图文内容并实时勾选任务清单。",
    "layoutSpec": "整屏高度单屏零滚动舞台，居中约 780 像素文案区配下方约 1040 像素细描边双栏窗口（约 230 像素侧栏 + 主体文档网格）。",
    "interactionSpec": "点击左侧栏「概览页 / 内容页 / 汇总页」或上方切换钮即时更新面包屑、图文调用区与任务完成计数，右侧复选框支持勾选与划掉状态。",
    "avoidSpec": "严禁用死图片假截图替代可交互应用窗；严禁反转成深黑科技风首屏。",
    "prompt": "为 {{target}} 设计一个采用「紧排大字首屏直插 16 像素圆角可操作应用视窗」体验模式的「首屏舞台」区域。纯白首屏构图：居中紧字距主标题与双按钮下方直接嵌入约 16 像素圆角交互式应用窗口，访客无需向下滚动即可切换侧栏页面、查看图文内容并实时勾选任务清单。构图与层次：整屏高度单屏零滚动舞台，居中约 780 像素文案区配下方约 1040 像素细描边双栏窗口（约 230 像素侧栏 + 主体文档网格）。交互与动态手感：点击左侧栏「概览页 / 内容页 / 汇总页」或上方切换钮即时更新面包屑、图文调用区与任务完成计数，右侧复选框支持勾选与划掉状态。必须避免：严禁用死图片假截图替代可交互应用窗；严禁反转成深黑科技风首屏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-chuyin-press-masthead-hero",
    "title": "清晰三栏对齐顶栏 × 16:9 媒体窗口与贴底衬线巨标首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "去角标防撞车顶栏",
      "16:9 媒体播放窗",
      "贴底巨幅衬线字标",
      "本地实时时钟"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:255-260",
    "previewKind": "hero-product-stage",
    "ratioHint": "16:9",
    "summary": "主动剔除易被裁切、在移动端撞车的斜角跑马灯角标，改为清晰三栏对齐顶栏与双按钮；左侧承托 16:9 媒体播放窗配本地实时时钟，右侧竖排大标题配低视觉噪音按钮，底缘由全宽衬线巨标稳稳钉住首屏底线。",
    "layoutSpec": "整屏高度深炭色首屏无嵌套滚动条，左右 1.05 : 0.95 等分比例非对称排版，底部大字字标优雅裁切视口底缘。",
    "interactionSpec": "点击 16:9 媒体卡、顶栏或次级按钮展开规格说明弹窗，支持一键切换双语标题。",
    "avoidSpec": "严禁塞回易被裁切的右上倾斜跑马灯小圆钮或给中文大标题套用伪斜体。",
    "prompt": "为 {{target}} 设计一个采用「清晰三栏对齐顶栏 × 16:9 媒体窗口与贴底衬线巨标首屏」体验模式的「首屏舞台」区域。主动剔除易被裁切、在移动端撞车的斜角跑马灯角标，改为清晰三栏对齐顶栏与双按钮；左侧承托 16:9 媒体播放窗配本地实时时钟，右侧竖排大标题配低视觉噪音按钮，底缘由全宽衬线巨标稳稳钉住首屏底线。构图与层次：整屏高度深炭色首屏无嵌套滚动条，左右 1.05 : 0.95 等分比例非对称排版，底部大字字标优雅裁切视口底缘。交互与动态手感：点击 16:9 媒体卡、顶栏或次级按钮展开规格说明弹窗，支持一键切换双语标题。必须避免：严禁塞回易被裁切的右上倾斜跑马灯小圆钮或给中文大标题套用伪斜体。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-yingjie-tally-masthead-hero",
    "title": "流体平流动态画布暗幕透视 × 16:9 媒体先导框 × 底缘巨标首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "动态画布流体平流",
      "噪声阈值切边",
      "16:9 媒体先导框",
      "贴底巨幅词标"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:261-266",
    "previewKind": "bp-masthead-video-hero",
    "ratioHint": "16:9",
    "summary": "首屏实时动态画布采用流体平流遮罩（速度场散度/涡旋卷曲 + 压力迭代 + 噪声硬切阈值，无灰黑脏雾遮挡）：指针停驻处保持呼吸式液态溶洞，轨迹尾迹沿速度矢量拉出卷曲液滴并在 3.5 秒内从边缘自然收缩。",
    "layoutSpec": "整屏高度底部压舱布局保留上部约 42% 纯黑呼吸留白；动态画布铺满底层，巨幅字标与 16:9 媒体先导窗居中叠放。",
    "interactionSpec": "鼠标停驻点持续注入密度场保持常驻呼吸溶洞；滑过轨迹生成带涡旋卷曲与液滴分叉的锐利透视窗口并在 3.5 秒渐缩消融。",
    "avoidSpec": "严禁退化为半透明模糊圆形贴片或灰暗径向渐变叠层。",
    "prompt": "为 {{target}} 设计一个采用「流体平流动态画布暗幕透视 × 16:9 媒体先导框 × 底缘巨标首屏」体验模式的「首屏舞台」区域。首屏实时动态画布采用流体平流遮罩（速度场散度/涡旋卷曲 + 压力迭代 + 噪声硬切阈值，无灰黑脏雾遮挡）：指针停驻处保持呼吸式液态溶洞，轨迹尾迹沿速度矢量拉出卷曲液滴并在 3.5 秒内从边缘自然收缩。构图与层次：整屏高度底部压舱布局保留上部约 42% 纯黑呼吸留白；动态画布铺满底层，巨幅字标与 16:9 媒体先导窗居中叠放。交互与动态手感：鼠标停驻点持续注入密度场保持常驻呼吸溶洞；滑过轨迹生成带涡旋卷曲与液滴分叉的锐利透视窗口并在 3.5 秒渐缩消融。必须避免：严禁退化为半透明模糊圆形贴片或灰暗径向渐变叠层。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "pluto-jiwei-crosshair-hero",
    "title": "十字准线四象限暗夜首屏 + 左下动态帧控 → 右下磨砂精选卡",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "四象限发丝准线",
      "毛玻璃精选浮卡",
      "帧流暂停控制",
      "等宽说明导语"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暗夜"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:267-272",
    "previewKind": "bp-crosshair-quad",
    "ratioHint": "2×2",
    "summary": "两条 1 像素浅暖色发丝线把整屏高度暗调背景划分为精准四象限，左上置超重字标配等宽说明导语，左下放置可控 [II 暂停动态] 胶囊，右下悬浮高斯磨砂精选项目卡。",
    "layoutSpec": "1 份 1 份双列网格配合，确保四个角落各自承接标识、导览、动态控钮与精选项目。",
    "interactionSpec": "点击左下 [II 暂停动态] 实时定格背景微缩放动效并切换按钮图标状态，点击右下精选卡展开案例详情摘要。",
    "avoidSpec": "严禁去掉 2×2 十字分割线或把磨砂精选卡退化为普通纯深色矩形块。",
    "prompt": "为 {{target}} 设计一个采用「十字准线四象限暗夜首屏 + 左下动态帧控 → 右下磨砂精选卡」体验模式的「首屏舞台」区域。两条 1 像素浅暖色发丝线把整屏高度暗调背景划分为精准四象限，左上置超重字标配等宽说明导语，左下放置可控 [II 暂停动态] 胶囊，右下悬浮高斯磨砂精选项目卡。构图与层次：1 份 1 份双列网格配合，确保四个角落各自承接标识、导览、动态控钮与精选项目。交互与动态手感：点击左下 [II 暂停动态] 实时定格背景微缩放动效并切换按钮图标状态，点击右下精选卡展开案例详情摘要。必须避免：严禁去掉 2×2 十字分割线或把磨砂精选卡退化为普通纯深色矩形块。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "provence-serif-editorial-hero",
    "title": "暖白纸感宁静衬线居中宣言 + 全宽自然光空间摄影舞台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "暖白纸感宁静开场",
      "零角标纯净衬线",
      "全宽空间摄影舞台",
      "慢节奏缩放动效"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:273-278",
    "previewKind": "hero-product-stage",
    "ratioHint": "16:9",
    "summary": "静谧开场节奏：暖白纸感画布上先以居中过渡衬线字体呈现标题宣言（绝无多余花哨胶囊徽章），下方自然铺开大比例自然光空间实景画面。",
    "layoutSpec": "整屏高度零溢出居中编排：上方留足天地呼吸感，中间 16:9 主视觉摄影框，底边仅留单行低调注释。",
    "interactionSpec": "悬停主摄影框触发长达 1.2 秒的柔缓微缩进呼吸感；遵守减弱动态偏好。",
    "avoidSpec": "严禁在衬线标题上方硬加各种圆角小药丸标签或破坏安静的留白比例。",
    "prompt": "为 {{target}} 设计一个采用「暖白纸感宁静衬线居中宣言 + 全宽自然光空间摄影舞台」体验模式的「首屏舞台」区域。静谧开场节奏：暖白纸感画布上先以居中过渡衬线字体呈现标题宣言（绝无多余花哨胶囊徽章），下方自然铺开大比例自然光空间实景画面。构图与层次：整屏高度零溢出居中编排：上方留足天地呼吸感，中间 16:9 主视觉摄影框，底边仅留单行低调注释。交互与动态手感：悬停主摄影框触发长达 1.2 秒的柔缓微缩进呼吸感；遵守减弱动态偏好。必须避免：严禁在衬线标题上方硬加各种圆角小药丸标签或破坏安静的留白比例。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "saucy-rig-juqi-awning-hero",
    "title": "高饱和暗纹壁纸首屏 + 底部扇贝雨篷导航与星爆视觉",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "雨篷扇贝深色导栏",
      "暗纹壁纸底",
      "三词重描边字",
      "锯齿星爆角章"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "亮绿"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:279-284",
    "previewKind": "bp-awning-hero",
    "ratioHint": "",
    "summary": "高识别符号开场：外部留白包边框架内嵌入底部自带半圆连续雨篷齿痕的深色导航，下方高饱和冷蓝暗纹壁纸叠压三行厚描边字与圆角主视觉实拍，右上角扣一枚高饱和亮绿星爆印章。",
    "layoutSpec": "导航通过绘制约 22 像素周期下垂半圆齿痕；标题负边距轻微切入圆角主图上沿。",
    "interactionSpec": "提供「切换壁纸基调」与「切换状态标签」交互按键，即时切换冷蓝/亮绿底纹与示例参数文案。",
    "avoidSpec": "严禁去掉深色导栏下缘半圆雨篷锯齿及大字下压主视觉图的叠层关系。",
    "prompt": "为 {{target}} 设计一个采用「高饱和暗纹壁纸首屏 + 底部扇贝雨篷导航与星爆视觉」体验模式的「首屏舞台」区域。高识别符号开场：外部留白包边框架内嵌入底部自带半圆连续雨篷齿痕的深色导航，下方高饱和冷蓝暗纹壁纸叠压三行厚描边字与圆角主视觉实拍，右上角扣一枚高饱和亮绿星爆印章。构图与层次：导航通过绘制约 22 像素周期下垂半圆齿痕；标题负边距轻微切入圆角主图上沿。交互与动态手感：提供「切换壁纸基调」与「切换状态标签」交互按键，即时切换冷蓝/亮绿底纹与示例参数文案。必须避免：严禁去掉深色导栏下缘半圆雨篷锯齿及大字下压主视觉图的叠层关系。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "statehouse-shixia-wax-binder-hero",
    "title": "棉纸光斑画布 + 打孔活页相片、3D 火漆封章与可点击清单小条",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "打孔活页图页",
      "3D 火漆章",
      "倾斜可点选项条",
      "棉纸虚线页边距"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:285-290",
    "previewKind": "bp-wax-binder",
    "ratioHint": "5°",
    "summary": "极具辨识度的拼贴桌面首屏：冷棉纸画布带树影明暗斑及两侧纵贯虚线标尺，右侧将打孔活页图片页、凸雕火漆章、略微倾斜虚线选项条与牛皮纸撕角贴叠放成实体文件拼贴桌面。",
    "layoutSpec": "页面全宽保留 ±56 像素虚线内框尺度，右侧多层次叠压倾斜角度各异（+3.5° / -4° / -7°），左主标题暖红强调局部改用正体非斜字形。",
    "interactionSpec": "点击倾斜选项小条中任意项目立即勾选激活态、切换提示条文案，并一键带入底部摘要提交表单弹窗。",
    "avoidSpec": "严禁给中文强调词套用伪斜体；严禁把右侧层次拼贴退化成单张平铺正方照片。",
    "prompt": "为 {{target}} 设计一个采用「棉纸光斑画布 + 打孔活页相片、3D 火漆封章与可点击清单小条」体验模式的「首屏舞台」区域。极具辨识度的拼贴桌面首屏：冷棉纸画布带树影明暗斑及两侧纵贯虚线标尺，右侧将打孔活页图片页、凸雕火漆章、略微倾斜虚线选项条与牛皮纸撕角贴叠放成实体文件拼贴桌面。构图与层次：页面全宽保留 ±56 像素虚线内框尺度，右侧多层次叠压倾斜角度各异（+3.5° / -4° / -7°），左主标题暖红强调局部改用正体非斜字形。交互与动态手感：点击倾斜选项小条中任意项目立即勾选激活态、切换提示条文案，并一键带入底部摘要提交表单弹窗。必须避免：严禁给中文强调词套用伪斜体；严禁把右侧层次拼贴退化成单张平铺正方照片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "studioloop-diagonal-conveyor",
    "title": "16° 对角产品实拍连续传送带 + 中心磨砂定锚舞台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "对角线斜向传送带",
      "三排往返错落",
      "悬停即停旋正",
      "材质陈列感"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:291-296",
    "previewKind": "bp-diagonal-conveyor",
    "ratioHint": "16°",
    "summary": "将产品实拍图以三排 -16 度倾斜轨道在背景持续往返流动，中央仅悬浮一块克制磨砂标题框承载主定位；悬停任意图卡立即暂停并轻微旋正放大，点击即可检视对应条目说明。",
    "layoutSpec": "外层容器全屏画框内干净裁切，内部轨道区整体倾斜 16° 并向外溢出 35%；中心信息卡独立浮层、宽度控制在约 440 像素。",
    "interactionSpec": "上下两排向左、中间排向右连续线性滚动（28 秒 / 32 秒）；悬停舞台即暂停，单张卡片悬停放大 1.06× 并旋正 2°；点击更新中心信息卡。",
    "avoidSpec": "不能退化为水平正交轮播图；中心标题牌保持克制单层，避免塞入多字段表单。",
    "prompt": "为 {{target}} 设计一个采用「16° 对角产品实拍连续传送带 + 中心磨砂定锚舞台」体验模式的「首屏舞台」区域。将产品实拍图以三排 -16 度倾斜轨道在背景持续往返流动，中央仅悬浮一块克制磨砂标题框承载主定位；悬停任意图卡立即暂停并轻微旋正放大，点击即可检视对应条目说明。构图与层次：外层容器全屏画框内干净裁切，内部轨道区整体倾斜 16° 并向外溢出 35%；中心信息卡独立浮层、宽度控制在约 440 像素。交互与动态手感：上下两排向左、中间排向右连续线性滚动（28 秒 / 32 秒）；悬停舞台即暂停，单张卡片悬停放大 1.06× 并旋正 2°；点击更新中心信息卡。必须避免：不能退化为水平正交轮播图；中心标题牌保持克制单层，避免塞入多字段表单。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-portapu-compass-orbital-nav",
    "title": "双联互通罗盘首屏 × 双栏精密交互导航仪",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "双栏精密导航仪",
      "72 刻度交互罗盘",
      "最短路径指针",
      "章节摘要目录"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:297-302",
    "previewKind": "hero-centered-frame",
    "ratioHint": "",
    "summary": "避免半裁切无意义圆环：采用居中对称的双栏精密导航台，左列展示带副标题与当前位置标记的章节目录，右列呈现完整 72 刻度交互罗盘，支持节点直点、最短路径指针旋转、进度弧与键盘切换。",
    "layoutSpec": "桌面端居中约 1120 像素双栏栅格（1.02 份目录 + 0.98 份完整未裁切圆盘），顶部标识栏与底部快捷键/行动按钮栏闭环收口；移动端转为顶部紧凑进度罗盘条 + 全宽触控章节栈。",
    "interactionSpec": "左右双通道联动：悬停或键盘 ↑↓ 切换目录项，或直接点击罗盘 01—06 节点时，暖红强调色游标指针按最短角度路径旋转指向目标刻度，中心仪表实时刷新序号、标题与核心指标，强调色弧线同步描边。",
    "avoidSpec": "严禁将圆环裁切出视口右侧或让序号脱离文字列表悬浮碰撞刻度线；严禁去掉罗盘真实刻度、指针指向与章节摘要信息。",
    "prompt": "为 {{target}} 设计一个采用「双联互通罗盘首屏 × 双栏精密交互导航仪」体验模式的「首屏舞台」区域。避免半裁切无意义圆环：采用居中对称的双栏精密导航台，左列展示带副标题与当前位置标记的章节目录，右列呈现完整 72 刻度交互罗盘，支持节点直点、最短路径指针旋转、进度弧与键盘切换。构图与层次：桌面端居中约 1120 像素双栏栅格（1.02 份目录 + 0.98 份完整未裁切圆盘），顶部标识栏与底部快捷键/行动按钮栏闭环收口；移动端转为顶部紧凑进度罗盘条 + 全宽触控章节栈。交互与动态手感：左右双通道联动：悬停或键盘 ↑↓ 切换目录项，或直接点击罗盘 01—06 节点时，暖红强调色游标指针按最短角度路径旋转指向目标刻度，中心仪表实时刷新序号、标题与核心指标，强调色弧线同步描边。必须避免：严禁将圆环裁切出视口右侧或让序号脱离文字列表悬浮碰撞刻度线；严禁去掉罗盘真实刻度、指针指向与章节摘要信息。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-xianying-aperture-hero-nav",
    "title": "景深圆环首屏 × 右侧避让文字旋转刻度环导航",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "景深圆环首屏",
      "斜切高对比行动按钮",
      "文字避让旋转刻度环",
      "L 形画面角标"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖红"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:303-308",
    "previewKind": "hero-circle-cutout",
    "ratioHint": "",
    "summary": "去除挡屏开屏动画与厚重装饰，改以同心圆环景深层次、四角 L 形画面角标和斜切暖红强调色行动钮承载核心首屏；右上角开启全屏毛玻璃背景后，左侧文字导航严格左移约 242 像素避让右侧同心旋转刻度环。",
    "layoutSpec": "整屏高度居中布局，四角画面线框锁定四边；导航遮罩内文字列表与最大刻度半径彻底隔离，移动端自适配竖向流式排布。",
    "interactionSpec": "点击右上角圆钮弹出毛玻璃抽屉，悬停或点击 5 个章节项即平滑转动刻度盘并同步更新左下参数状态。",
    "avoidSpec": "严禁让旋转刻度圆盘压盖导航中文文字，或将斜切角标按钮改回圆角塑料胶囊。",
    "prompt": "为 {{target}} 设计一个采用「景深圆环首屏 × 右侧避让文字旋转刻度环导航」体验模式的「首屏舞台」区域。去除挡屏开屏动画与厚重装饰，改以同心圆环景深层次、四角 L 形画面角标和斜切暖红强调色行动钮承载核心首屏；右上角开启全屏毛玻璃背景后，左侧文字导航严格左移约 242 像素避让右侧同心旋转刻度环。构图与层次：整屏高度居中布局，四角画面线框锁定四边；导航遮罩内文字列表与最大刻度半径彻底隔离，移动端自适配竖向流式排布。交互与动态手感：点击右上角圆钮弹出毛玻璃抽屉，悬停或点击 5 个章节项即平滑转动刻度盘并同步更新左下参数状态。必须避免：严禁让旋转刻度圆盘压盖导航中文文字，或将斜切角标按钮改回圆角塑料胶囊。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ugency-playwave-notch-hero-fanned-clips",
    "title": "吸顶黑舌导览条 + 高亮紫胶囊斜标首屏与倾斜四联切片扇区",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "外凸吸顶黑舌",
      "高饱和紫高光词块",
      "四联倾斜展示扇",
      "高饱和蓝数据卡"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "高亮紫"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:309-314",
    "previewKind": "hero-typographic-wave",
    "ratioHint": "4°",
    "summary": "完整提炼强第一眼冲击力组件：顶部正中央悬垂贴合视口上沿的纯黑圆角舌状菜单导览控件，下方超大黑体嵌入几何禁行标与高饱和紫胶囊词块，托起 4 张微倾 -4° / +2° / +4° 的产品实拍展示卡，其中第 3 列置入高饱和蓝底数据卡打破全图单调。",
    "layoutSpec": "顶部中央悬垂纯黑导览块；主展示带四卡分别倾转并在第 3 列置入高饱和蓝数据卡。",
    "interactionSpec": "点击顶部黑舌展开胶囊多页快捷浮窗，鼠标划过四张倾斜卡片自动扶正抬升并展示操作提示标签。",
    "avoidSpec": "严禁去掉顶中外凸黑舌或把 4 张斜角切片（含高饱和蓝数据卡）换成齐整无趣的 4 个矩形方框。",
    "prompt": "为 {{target}} 设计一个采用「吸顶黑舌导览条 + 高亮紫胶囊斜标首屏与倾斜四联切片扇区」体验模式的「首屏舞台」区域。完整提炼强第一眼冲击力组件：顶部正中央悬垂贴合视口上沿的纯黑圆角舌状菜单导览控件，下方超大黑体嵌入几何禁行标与高饱和紫胶囊词块，托起 4 张微倾 -4° / +2° / +4° 的产品实拍展示卡，其中第 3 列置入高饱和蓝底数据卡打破全图单调。构图与层次：顶部中央悬垂纯黑导览块；主展示带四卡分别倾转并在第 3 列置入高饱和蓝数据卡。交互与动态手感：点击顶部黑舌展开胶囊多页快捷浮窗，鼠标划过四张倾斜卡片自动扶正抬升并展示操作提示标签。必须避免：严禁去掉顶中外凸黑舌或把 4 张斜角切片（含高饱和蓝数据卡）换成齐整无趣的 4 个矩形方框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ui8-featured-mosaic-hero",
    "title": "暗夜非对称分栏首屏 + 错落 2×2 4:3 摄影拼贴舞台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "暗色高对比",
      "错落 2×2 拼贴",
      "4:3 纯图先导",
      "实时音频预览"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暗夜"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:315-320",
    "previewKind": "hero-mosaic-collage",
    "ratioHint": "2×2",
    "summary": "高对比暗色展示首屏秩序：左侧大字标题配三栏关键参数底座与焦点预览卡，右侧垂直错位约 18 像素的 2×2 4:3 高质感产品实拍网格点击即时联动预览。",
    "layoutSpec": "整屏高度零滚动条舞台，左右 1.02 : 0.98 黄金分栏，右列第二排强制纵向错位轻量位移打破呆板网格。",
    "interactionSpec": "点击右侧任意 4:3 暗调摄影砖块即切换左下焦点音频简介卡片，并播放对应音频预览。",
    "avoidSpec": "严禁翻转成白底常规首屏；严禁去掉右侧第二排错位高低差退化成普通四宫格。",
    "prompt": "为 {{target}} 设计一个采用「暗夜非对称分栏首屏 + 错落 2×2 4:3 摄影拼贴舞台」体验模式的「首屏舞台」区域。高对比暗色展示首屏秩序：左侧大字标题配三栏关键参数底座与焦点预览卡，右侧垂直错位约 18 像素的 2×2 4:3 高质感产品实拍网格点击即时联动预览。构图与层次：整屏高度零滚动条舞台，左右 1.02 : 0.98 黄金分栏，右列第二排强制纵向错位轻量位移打破呆板网格。交互与动态手感：点击右侧任意 4:3 暗调摄影砖块即切换左下焦点音频简介卡片，并播放对应音频预览。必须避免：严禁翻转成白底常规首屏；严禁去掉右侧第二排错位高低差退化成普通四宫格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ui8-typepress-mosaic-hero",
    "title": "暗夜高反差首屏 + 错落 2×2 字体样张与 3D 样机拼贴舞台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "暗色展示",
      "错落 2×2 拼贴",
      "字体样张与 3D 样机",
      "整屏高度零滚动"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暗夜"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:321-326",
    "previewKind": "hero-mosaic-collage",
    "ratioHint": "2×2",
    "summary": "高审美设计展示首屏：左侧大字标题与焦点作品规格卡，配右栏纵向错位约 18 像素的 2×2 4:3 字体样张与 3D 样机渲染拼贴。",
    "layoutSpec": "整屏高度零滚动双栏比例 1.02 : 0.98，右侧第二排纵移轻量位移打破呆板对齐感。",
    "interactionSpec": "点击右侧任意 4:3 设计成品卡即高亮边框并刷新左下角当前焦点字族或样机规格摘要。",
    "avoidSpec": "严禁倒退回单调产品参数页或变成白底常规首屏。",
    "prompt": "为 {{target}} 设计一个采用「暗夜高反差首屏 + 错落 2×2 字体样张与 3D 样机拼贴舞台」体验模式的「首屏舞台」区域。高审美设计展示首屏：左侧大字标题与焦点作品规格卡，配右栏纵向错位约 18 像素的 2×2 4:3 字体样张与 3D 样机渲染拼贴。构图与层次：整屏高度零滚动双栏比例 1.02 : 0.98，右侧第二排纵移轻量位移打破呆板对齐感。交互与动态手感：点击右侧任意 4:3 设计成品卡即高亮边框并刷新左下角当前焦点字族或样机规格摘要。必须避免：严禁倒退回单调产品参数页或变成白底常规首屏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "wrapped-cutting-mat-leather-hero",
    "title": "格线垫板日光树影桌台 + 缝线高饱和蓝封面首屏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "格线垫板桌面",
      "斑驳树叶日光影",
      "缝线高饱和蓝封面",
      "露角卡片贴纸"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深绿"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:327-332",
    "previewKind": "hero-centered-frame",
    "ratioHint": "3:4.2",
    "summary": "摒弃常见滚动长页首屏，以一整张深绿格线垫板配合柔和摇曳的树叶日光剪影作为桌面舞台，中央陈列带车缝虚线边、点阵几何徽标及探出卡片与贴纸边角的高饱和蓝封面。",
    "layoutSpec": "整屏高度静谧工作台视口舞台：绝对定位格子标尺框 + 居中 3:4.2 立体投影封面 + 顶部透明斜置露角纸片。",
    "interactionSpec": "鼠标悬停封面呈现轻盈上浮微倾质感；斑驳日光层在下自动转为静止投影。",
    "avoidSpec": "严禁退化为普通网页首屏大横幅或删掉外围斜置卡片与格线垫板标尺细节。",
    "prompt": "为 {{target}} 设计一个采用「格线垫板日光树影桌台 + 缝线高饱和蓝封面首屏」体验模式的「首屏舞台」区域。摒弃常见滚动长页首屏，以一整张深绿格线垫板配合柔和摇曳的树叶日光剪影作为桌面舞台，中央陈列带车缝虚线边、点阵几何徽标及探出卡片与贴纸边角的高饱和蓝封面。构图与层次：整屏高度静谧工作台视口舞台：绝对定位格子标尺框 + 居中 3:4.2 立体投影封面 + 顶部透明斜置露角纸片。交互与动态手感：鼠标悬停封面呈现轻盈上浮微倾质感；斑驳日光层在下自动转为静止投影。必须避免：严禁退化为普通网页首屏大横幅或删掉外围斜置卡片与格线垫板标尺细节。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ysabella-sticker-collage-hero",
    "title": "零顶栏三层倾斜贴纸拼贴首屏 + 悬停对话气泡与折角便利贴",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "零顶栏全屏舞台",
      "三层错落旋转角",
      "悬停对话气泡",
      "实体折角便利贴"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "暖粉"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/01-hero-stage.md:333-339",
    "previewKind": "hero-mosaic-collage",
    "ratioHint": "6°",
    "summary": "完全不设顶部导航栏，直接在画纸上错落叠放 -6° 柔和暖粉人物肖像卡（悬停弹出对话气泡）、+2° 高饱和蓝宣言板（内嵌翻转词）及 -8° 折角便利贴。",
    "layoutSpec": "整屏高度零溢出拼贴画布，通过负边距与倾斜咬合出真实桌面贴画景深。",
    "interactionSpec": "悬停或轻触肖像贴纸弹出气泡；悬停高亮词反色倾斜弹跳；点击右下高饱和暖亮色便利贴可循环翻阅内容动态。",
    "avoidSpec": "严禁强行在顶部加一条常规导航栏或把倾斜卡片扶正排版。",
    "prompt": "为 {{target}} 设计一个采用「零顶栏三层倾斜贴纸拼贴首屏 + 悬停对话气泡与折角便利贴」体验模式的「首屏舞台」区域。完全不设顶部导航栏，直接在画纸上错落叠放 -6° 柔和暖粉人物肖像卡（悬停弹出对话气泡）、+2° 高饱和蓝宣言板（内嵌翻转词）及 -8° 折角便利贴。构图与层次：整屏高度零溢出拼贴画布，通过负边距与倾斜咬合出真实桌面贴画景深。交互与动态手感：悬停或轻触肖像贴纸弹出气泡；悬停高亮词反色倾斜弹跳；点击右下高饱和暖亮色便利贴可循环翻阅内容动态。必须避免：严禁强行在顶部加一条常规导航栏或把倾斜卡片扶正排版。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "synthesia-midnight-white-contrast",
    "title": "深浅双极剧场首屏 + 画框内多态切换台",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "深浅极性反转",
      "剧场首屏",
      "画框内多态切换",
      "音画联动提示",
      "强视觉反差"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:340-345",
    "previewKind": "bp-bipolar-hero",
    "ratioHint": "16:9",
    "summary": "以极低明度反色深调构建聚光剧场首屏，紧接下一章切换为高明度极净浅底编辑区，用剧烈的明暗极性反转取代平庸的连续同色长页；首屏核心演示画框底部内嵌紧凑的多语种或场景模式切换条，点击即原地切换画框展示态与同步提示。",
    "layoutSpec": "首屏居中或略偏上展示主标题、简短副文案与唯一主行动钮，下方承接带细微高光描边的 16:9 演示画框；切换条紧贴画框内沿而不破坏外围留白；进入第二章时使用干脆的整段背景极性切换。",
    "interactionSpec": "切换画框状态时内容交叉淡入并同步刷新状态标签，避免整页跳闪；可选轻量音轨/播放提示须默认静音并提供显式开关；遵循减弱动效偏好切换为静态清晰态。",
    "avoidSpec": "严禁把深浅反差做成廉价模糊光球堆砌；严禁首屏画框内同时塞入超过 4 个竞争切换项或未静音自动发声。",
    "prompt": "为 {{target}} 设计一个采用「深浅双极剧场首屏 + 画框内多态切换台」体验模式的「首屏舞台」区域。以极低明度反色深调构建聚光剧场首屏，紧接下一章切换为高明度极净浅底编辑区，用剧烈的明暗极性反转取代平庸的连续同色长页；首屏核心演示画框底部内嵌紧凑的多语种或场景模式切换条，点击即原地切换画框展示态与同步提示。构图与层次：首屏居中或略偏上展示主标题、简短副文案与唯一主行动钮，下方承接带细微高光描边的 16:9 演示画框；切换条紧贴画框内沿而不破坏外围留白；进入第二章时使用干脆的整段背景极性切换。交互与动态手感：切换画框状态时内容交叉淡入并同步刷新状态标签，避免整页跳闪；可选轻量音轨/播放提示须默认静音并提供显式开关；遵循减弱动效偏好切换为静态清晰态。必须避免：严禁把深浅反差做成廉价模糊光球堆砌；严禁首屏画框内同时塞入超过 4 个竞争切换项或未静音自动发声。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "travelio-horizon-fade-search",
    "title": "视差地平线渐融首屏 + 居中实时检索栏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "视差地平线",
      "渐融过渡",
      "居中检索栏",
      "空间呼吸感",
      "首屏定位"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:346-351",
    "previewKind": "hero-search-center",
    "ratioHint": "4.5:1",
    "summary": "以开阔、低反差的远景氛围影像作为首屏背景，底部通过顺滑的垂直渐变无缝融接至正文画布底色，彻底消除生硬的横切截断线；画面视觉重心居中布置简洁大标题与一条宽敞的实时关键词检索入口，帮助探索型用户在 2 秒内直达目标条目。",
    "layoutSpec": "全宽首屏（高度克制在 78–92vh 内以露出下段内容线索），文字区叠加轻柔可读性遮罩确保 WCAG ≥4.5:1 对比度；检索栏由单输入框、即时建议下拉与唯一实心强调色确认钮组成。",
    "interactionSpec": "滚动时背景层以轻缓视差（≤0.3 倍速率）轻微沉降；输入关键词时实时筛选下拉建议并支持键盘上下键与 Enter 直达；减弱动效与移动端关闭视差位移，保持清晰静止构图。",
    "avoidSpec": "严禁让高饱和背景刺穿前景文字导致对比度失守；严禁在检索栏旁再堆叠多排复杂筛选标签塞满首屏。",
    "prompt": "为 {{target}} 设计一个采用「视差地平线渐融首屏 + 居中实时检索栏」体验模式的「首屏舞台」区域。以开阔、低反差的远景氛围影像作为首屏背景，底部通过顺滑的垂直渐变无缝融接至正文画布底色，彻底消除生硬的横切截断线；画面视觉重心居中布置简洁大标题与一条宽敞的实时关键词检索入口，帮助探索型用户在 2 秒内直达目标条目。构图与层次：全宽首屏（高度克制在 78–92vh 内以露出下段内容线索），文字区叠加轻柔可读性遮罩确保 WCAG ≥4.5:1 对比度；检索栏由单输入框、即时建议下拉与唯一实心强调色确认钮组成。交互与动态手感：滚动时背景层以轻缓视差（≤0.3 倍速率）轻微沉降；输入关键词时实时筛选下拉建议并支持键盘上下键与 Enter 直达；减弱动效与移动端关闭视差位移，保持清晰静止构图。必须避免：严禁让高饱和背景刺穿前景文字导致对比度失守；严禁在检索栏旁再堆叠多排复杂筛选标签塞满首屏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "portrait-inline-handle-claim",
    "title": "极简首屏短链占位即时校验栏",
    "dimension": "hero",
    "scope": "region",
    "role": "首屏舞台（hero）",
    "featured": false,
    "keywords": [
      "短链占位",
      "即时校验",
      "零摩擦转化",
      "极简首屏",
      "行内反馈"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/01-hero-stage.md:352-357",
    "previewKind": "hero-card-stack",
    "ratioHint": "",
    "summary": "把抽象的注册转化改为具象的「即时拥有感」体验：在克制的居中大标题与单句副文案下方，放置一条固定前缀 + 可编辑短标识（Handle/Slug）输入框 + 唯一主行动钮的一体化胶囊/矩形校验条，用户输入时即时反馈可用性状态。",
    "layoutSpec": "整体保持高留白单栏居中聚焦，前缀文字降低对比度与输入内容形成主次；校验结果以极简小圆点加 1–3 字短状态词紧贴输入框内侧或正下方呈现（可用 / 已被占用 / 格式提示），不弹阻断模态框。",
    "interactionSpec": "输入防抖后原地切换状态文字与图标，可用时主行动钮平滑激活并携带所选短标识进入下一步；非法字符即时过滤并给出非指责性提示；输入框字号 ≥16px 防止移动端自动缩放。",
    "avoidSpec": "严禁在校验条旁塞入长篇表单或多余推广横幅；严禁伪造随机“可用/不可用”动画误导用户。",
    "prompt": "为 {{target}} 设计一个采用「极简首屏短链占位即时校验栏」体验模式的「首屏舞台」区域。把抽象的注册转化改为具象的「即时拥有感」体验：在克制的居中大标题与单句副文案下方，放置一条固定前缀 + 可编辑短标识（Handle/Slug）输入框 + 唯一主行动钮的一体化胶囊/矩形校验条，用户输入时即时反馈可用性状态。构图与层次：整体保持高留白单栏居中聚焦，前缀文字降低对比度与输入内容形成主次；校验结果以极简小圆点加 1–3 字短状态词紧贴输入框内侧或正下方呈现（可用 / 已被占用 / 格式提示），不弹阻断模态框。交互与动态手感：输入防抖后原地切换状态文字与图标，可用时主行动钮平滑激活并携带所选短标识进入下一步；非法字符即时过滤并给出非指责性提示；输入框字号 ≥16px 防止移动端自动缩放。必须避免：严禁在校验条旁塞入长篇表单或多余推广横幅；严禁伪造随机“可用/不可用”动画误导用户。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "leafline-pastel-service-grid",
    "title": "四色粉彩方卡矩阵 × 统一底部信息线",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": true,
    "keywords": [
      "四色粉彩卡片",
      "约 30 像素大圆角",
      "统一底线信息",
      "悬停轻浮起"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白",
      "粉彩"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:49-54",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "",
    "summary": "四张并排约 30 像素圆角方卡以四组明度接近、色相区分的低饱和粉彩底色建立识别，统一左上角方标、简洁说明与底部虚线信息线。",
    "layoutSpec": "四等分网格每卡最小高度约 270 像素，低饱和高区分度色面保持轻盈不刺眼。",
    "interactionSpec": "悬停时轻微上浮；四卡等权并列，避免层级与状态混淆。",
    "avoidSpec": "严禁将四色色块压扁为单调纯白边框卡片。",
    "prompt": "为 {{target}} 设计一个采用「四色粉彩方卡矩阵 × 统一底部信息线」体验模式的「导航与筛选」区域。四张并排约 30 像素圆角方卡以四组明度接近、色相区分的低饱和粉彩底色建立识别，统一左上角方标、简洁说明与底部虚线信息线。构图与层次：四等分网格每卡最小高度约 270 像素，低饱和高区分度色面保持轻盈不刺眼。交互与动态手感：悬停时轻微上浮；四卡等权并列，避免层级与状态混淆。必须避免：严禁将四色色块压扁为单调纯白边框卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "blogger-xunwu-medallion-archive",
    "title": "五联纯圆主题徽章 + 跨列渐变专题混排归档",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "50% 纯圆图标钮",
      "2 份+1 份错位归档",
      "混色叠加专题卡",
      "图上字下无框卡片"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:55-60",
    "previewKind": "bp-medallion-row",
    "ratioHint": "1:1",
    "summary": "用五枚正圆主题图块钮取代普通药丸筛选器，下方归档在标准 3 列卡片间嵌入跨占两列的模糊多色渐变专题卡，制造强烈的阅读节奏顿挫。",
    "layoutSpec": "圆章 5 等分排布并保持 1:1 比例；下方归档列数设为 3 列，主推专题卡跨 2 栏并配约 22 像素圆角与渐变叠加。",
    "interactionSpec": "点击任意圆形主题徽章即实时过滤下方内容流，并以黑色描边高亮选中态。",
    "avoidSpec": "严禁将圆形专题改回带图标的小矩形卡片，或把所有条目压成毫无变化的均一 3×N 卡片。",
    "prompt": "为 {{target}} 设计一个采用「五联纯圆主题徽章 + 跨列渐变专题混排归档」体验模式的「导航与筛选」区域。用五枚正圆主题图块钮取代普通药丸筛选器，下方归档在标准 3 列卡片间嵌入跨占两列的模糊多色渐变专题卡，制造强烈的阅读节奏顿挫。构图与层次：圆章 5 等分排布并保持 1:1 比例；下方归档列数设为 3 列，主推专题卡跨 2 栏并配约 22 像素圆角与渐变叠加。交互与动态手感：点击任意圆形主题徽章即实时过滤下方内容流，并以黑色描边高亮选中态。必须避免：严禁将圆形专题改回带图标的小矩形卡片，或把所有条目压成毫无变化的均一 3×N 卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "brightpath-shiyue-scalloped-tracks",
    "title": "扇贝云浪分隔带 + 手绘双划线标题与四色粉彩路径卡",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "扇贝云浪边缘",
      "手绘双划线",
      "四色粉彩卡",
      "联动大纲详情"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白",
      "粉彩"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/02-nav-discovery.md:61-66",
    "previewKind": "bp-scalloped-tracks",
    "ratioHint": "16:10",
    "summary": "视觉语法：利用遮罩切出连续扇贝云浪过渡边，配微倾冷色强调词、手绘暖色双划线及放射短线，下方四枚低饱和粉彩路径卡联动实时大纲详情。",
    "layoutSpec": "顶部约 54 像素扇贝圆弧重复遮罩衔接下方浅暖底色 4 等分大圆角卡片，卡片内置方框文字徽标与底端 16:10 实拍图片。",
    "interactionSpec": "点击任一粉彩路径卡或右上角推荐轮换按钮，立即以深色描边选中并同步更新下方大纲详情条。",
    "avoidSpec": "严禁把四色柔和粉彩卡片涂回纯白通用格，丢失顶缘云浪过渡与微倾手绘下划线。",
    "prompt": "为 {{target}} 设计一个采用「扇贝云浪分隔带 + 手绘双划线标题与四色粉彩路径卡」体验模式的「导航与筛选」区域。视觉语法：利用遮罩切出连续扇贝云浪过渡边，配微倾冷色强调词、手绘暖色双划线及放射短线，下方四枚低饱和粉彩路径卡联动实时大纲详情。构图与层次：顶部约 54 像素扇贝圆弧重复遮罩衔接下方浅暖底色 4 等分大圆角卡片，卡片内置方框文字徽标与底端 16:10 实拍图片。交互与动态手感：点击任一粉彩路径卡或右上角推荐轮换按钮，立即以深色描边选中并同步更新下方大纲详情条。必须避免：严禁把四色柔和粉彩卡片涂回纯白通用格，丢失顶缘云浪过渡与微倾手绘下划线。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-seasonal-rates-daysout",
    "title": "四季明码数值表 + 多渠道提交条 + 垂直时间轴游径",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "四季明码数值表",
      "多渠道提交条",
      "垂直时间轴游径",
      "即时计算器"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:67-72",
    "previewKind": "bp-rate-timeline",
    "ratioHint": "",
    "summary": "一张四列表展示四季明码数值并内置预估计算器，下方附同款深底多渠道提交条（官网 / 社交平台 / 第三方平台），紧接以圆点标识的「10–25 分钟」垂直时间轴。",
    "layoutSpec": "浅色雾面卡片内嵌数值表、计算条与深色渠道条；下方以左侧竖线加圆点节点串联时间轴卡片。",
    "interactionSpec": "切换选项类型、季节、时长（自动校对最小选择数）与附加开关即时计算；点击任意渠道胶囊调起确认弹层。",
    "avoidSpec": "严禁隐藏数值信息或把带圆点导线的垂直时间轴改成平庸普通四方网格。",
    "prompt": "为 {{target}} 设计一个采用「四季明码数值表 + 多渠道提交条 + 垂直时间轴游径」体验模式的「导航与筛选」区域。一张四列表展示四季明码数值并内置预估计算器，下方附同款深底多渠道提交条（官网 / 社交平台 / 第三方平台），紧接以圆点标识的「10–25 分钟」垂直时间轴。构图与层次：浅色雾面卡片内嵌数值表、计算条与深色渠道条；下方以左侧竖线加圆点节点串联时间轴卡片。交互与动态手感：切换选项类型、季节、时长（自动校对最小选择数）与附加开关即时计算；点击任意渠道胶囊调起确认弹层。必须避免：严禁隐藏数值信息或把带圆点导线的垂直时间轴改成平庸普通四方网格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cospace-stoked-color-block-passes",
    "title": "四列撞色卡片矩阵 × 同色 4 像素图片边框",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "四色撞色矩阵",
      "同色图片边框",
      "零冗余套框",
      "实时选中反馈"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:73-78",
    "previewKind": "bp-color-block-four",
    "ratioHint": "2列",
    "summary": "摒弃统一白卡套框，采用深暖色、高饱和冷色、高明度中性色与高饱和暖色四组整块色域直接切分四类并列条目，并将上方图片以 4 像素同色边框无缝咬合。",
    "layoutSpec": "桌面端 4 等分约 18 像素间距，平板 2 列，手机单列；上下图片与信息块共用同一约 22 像素圆角。",
    "interactionSpec": "点击任意色块卡高亮外框并实时更新底部选定条目与摘要条。",
    "avoidSpec": "严禁退化为白底灰边卡片加彩色小圆点的平庸列表。",
    "prompt": "为 {{target}} 设计一个采用「四列撞色卡片矩阵 × 同色 4 像素图片边框」体验模式的「导航与筛选」区域。摒弃统一白卡套框，采用深暖色、高饱和冷色、高明度中性色与高饱和暖色四组整块色域直接切分四类并列条目，并将上方图片以 4 像素同色边框无缝咬合。构图与层次：桌面端 4 等分约 18 像素间距，平板 2 列，手机单列；上下图片与信息块共用同一约 22 像素圆角。交互与动态手感：点击任意色块卡高亮外框并实时更新底部选定条目与摘要条。必须避免：严禁退化为白底灰边卡片加彩色小圆点的平庸列表。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cospace-stoked-tilt-poster-marquee",
    "title": "交替微倾海报跑马灯 × 双色分段式行动按钮",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "无缝双轨跑马灯",
      "交替微倾海报",
      "分段式行动按钮",
      "暖色海报首屏"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:79-84",
    "previewKind": "nav-tabs-indicator",
    "ratioHint": "5°",
    "summary": "使用双份完全一致的轨道组实现无缝横向海报流，交替 ±2.5° 倾角并穿插纯排版高饱和暖色与深暖色色卡，配合右侧带 ↗ 图标副槽的双色行动按钮强化实体裁切式分段触感。",
    "layoutSpec": "轨道内卡片 236×约 210 像素固定节奏、约 20 像素间距，悬停即回正并暂停；按钮图标副槽 34×约 44 像素留白。",
    "interactionSpec": "支持鼠标悬停回正暂停及一键暂停/恢复开关，点击按钮触发反馈提示。",
    "avoidSpec": "必须保留两份完整相同的轨道以杜绝循环尾部留白断层。",
    "prompt": "为 {{target}} 设计一个采用「交替微倾海报跑马灯 × 双色分段式行动按钮」体验模式的「导航与筛选」区域。使用双份完全一致的轨道组实现无缝横向海报流，交替 ±2.5° 倾角并穿插纯排版高饱和暖色与深暖色色卡，配合右侧带 ↗ 图标副槽的双色行动按钮强化实体裁切式分段触感。构图与层次：轨道内卡片 236×约 210 像素固定节奏、约 20 像素间距，悬停即回正并暂停；按钮图标副槽 34×约 44 像素留白。交互与动态手感：支持鼠标悬停回正暂停及一键暂停/恢复开关，点击按钮触发反馈提示。必须避免：必须保留两份完整相同的轨道以杜绝循环尾部留白断层。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cult-folia-archive-subscription",
    "title": "错落双列内容索引 × 单线透明订阅明细表",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "错落双列索引",
      "底线主题筛选",
      "单线订阅明细表",
      "零卡片嵌套"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:85-90",
    "previewKind": "nav-three-segment",
    "ratioHint": "4:3",
    "summary": "摒弃乏味等高三列卡片墙，以奇偶上下错落偏移的 4:3 画幅索引搭配极简底划线主题筛选，下接纯发丝线分割的单次/周期订阅明细表，兼顾高审美阅读呼吸与清晰行动路径。",
    "layoutSpec": "偶数卡片下移约 48 像素形成自然错落节奏；下方订阅区用 1 像素顶线与细分隔线替代圆角阴影卡片，四栏水平对齐标题、内容、数值与行动钮。",
    "interactionSpec": "点击筛选标签即时显隐分类条目；订阅按钮提供清晰「已加入 ✓」状态反馈；移动端归零偏移恢复整洁单列。",
    "avoidSpec": "严禁给索引列表与订阅方案套上厚重圆角阴影白卡或抹除错落视觉节奏。",
    "prompt": "为 {{target}} 设计一个采用「错落双列内容索引 × 单线透明订阅明细表」体验模式的「导航与筛选」区域。摒弃乏味等高三列卡片墙，以奇偶上下错落偏移的 4:3 画幅索引搭配极简底划线主题筛选，下接纯发丝线分割的单次/周期订阅明细表，兼顾高审美阅读呼吸与清晰行动路径。构图与层次：偶数卡片下移约 48 像素形成自然错落节奏；下方订阅区用 1 像素顶线与细分隔线替代圆角阴影卡片，四栏水平对齐标题、内容、数值与行动钮。交互与动态手感：点击筛选标签即时显隐分类条目；订阅按钮提供清晰「已加入 ✓」状态反馈；移动端归零偏移恢复整洁单列。必须避免：严禁给索引列表与订阅方案套上厚重圆角阴影白卡或抹除错落视觉节奏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-qixu-radial-daylight-ripple",
    "title": "坐标原点圆波明暗切换 × 极轻浮点顶栏",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "圆波明暗切换",
      "零边框浮栏",
      "三轴文字切换",
      "View Transition"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:91-96",
    "previewKind": "bp-radial-ripple",
    "ratioHint": "",
    "summary": "摒弃厚重实底导航条与粗暴全屏闪黑：极轻透明顶栏直接浮于内容之上，点击触发点后以鼠标精确坐标为圆心，用 View Transition 圆形波纹柔和切换浅色灰泥质感 → 深色炭黑极性。",
    "layoutSpec": "顶栏三栏对称网格排布（标识 / 三轴极简文字 / 半圆明暗图标），仅以极弱底线标记当前激活项，零圆角胶囊与外框。",
    "interactionSpec": "点击右上角半圆按钮或空白处读取指针横坐标/纵坐标并计算至最远视口角的半径，执行短暂圆形几何轮廓裁切展开过渡。",
    "avoidSpec": "切勿为顶栏加厚实底白条与重阴影，也不应缺少减弱动态偏好与不支持 View Transition 时的平滑降级。",
    "prompt": "为 {{target}} 设计一个采用「坐标原点圆波明暗切换 × 极轻浮点顶栏」体验模式的「导航与筛选」区域。摒弃厚重实底导航条与粗暴全屏闪黑：极轻透明顶栏直接浮于内容之上，点击触发点后以鼠标精确坐标为圆心，用 View Transition 圆形波纹柔和切换浅色灰泥质感 → 深色炭黑极性。构图与层次：顶栏三栏对称网格排布（标识 / 三轴极简文字 / 半圆明暗图标），仅以极弱底线标记当前激活项，零圆角胶囊与外框。交互与动态手感：点击右上角半圆按钮或空白处读取指针横坐标/纵坐标并计算至最远视口角的半径，执行短暂圆形几何轮廓裁切展开过渡。必须避免：切勿为顶栏加厚实底白条与重阴影，也不应缺少减弱动态偏好与不支持 View Transition 时的平滑降级。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-yinjian-polarity-sheet-toolbar",
    "title": "极性纸面切换 × 内容筛选与密度条",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "双极性画布",
      "发丝线工具栏",
      "视图密度切换",
      "去胶囊化导航"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:97-102",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "4/6",
    "summary": "单行极简顶栏配合吸顶 1 像素上下发丝线工具栏：将「浅色纸面 / 深色底」明暗极性、分类下划线筛选、内容/列表视图与列数密度无缝收拢在约 58 像素轻量结构中，零臃肿胶囊堆砌。",
    "layoutSpec": "顶栏高约 58 像素毛玻璃吸顶，控制栏上下各 1 像素极细边线；分类激活仅用 1.5 像素底线标识，数字计数采用等宽字体。",
    "interactionSpec": "切换光线极性即刻翻转全局明暗变量并记住偏好；点击分类、内容/列表或 4/6 列实时刷新下方画廊布局与计数。",
    "avoidSpec": "切勿为每个筛选词套上圆角实心底色胶囊，也不要在控制栏上方堆叠厚重搜索大框。",
    "prompt": "为 {{target}} 设计一个采用「极性纸面切换 × 内容筛选与密度条」体验模式的「导航与筛选」区域。单行极简顶栏配合吸顶 1 像素上下发丝线工具栏：将「浅色纸面 / 深色底」明暗极性、分类下划线筛选、内容/列表视图与列数密度无缝收拢在约 58 像素轻量结构中，零臃肿胶囊堆砌。构图与层次：顶栏高约 58 像素毛玻璃吸顶，控制栏上下各 1 像素极细边线；分类激活仅用 1.5 像素底线标识，数字计数采用等宽字体。交互与动态手感：切换光线极性即刻翻转全局明暗变量并记住偏好；点击分类、内容/列表或 4/6 列实时刷新下方画廊布局与计数。必须避免：切勿为每个筛选词套上圆角实心底色胶囊，也不要在控制栏上方堆叠厚重搜索大框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "goodgarms-liangwu-category-chip-stage",
    "title": "深色全幅舞台上的齐高左图 + 高对比计数方块纯白分类名片阵",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "全幅深色舞台反转",
      "齐高左图贴边名片",
      "高对比件数小方块",
      "联动双图交叉过滤"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:103-108",
    "previewKind": "bp-chip-stage",
    "ratioHint": "3:4",
    "summary": "高辨识度的「按类筛选」深色反差舞台：在深暖褐全幅背板上排布纯白分类卡片，每枚左侧内嵌齐高贴边直角缩略图、右侧点缀高饱和暖色计数方块，联动实时筛选下方双图交叉显影内容墙。",
    "layoutSpec": "分类卡内左侧缩略图严格齐高撑满（内边距为零），右侧文字与正方形高对比计数块呈三段均衡布局，拒绝空心无图胶囊。",
    "interactionSpec": "点击分类名片即时以冷色选中态切换并过滤下方 3:4 内容卡；悬停任意卡片触发短暂副图细节平滑显影。",
    "avoidSpec": "严禁退化为白底空心圆角小标签，务必保留深色舞台上的齐高实拍缩略图与高对比计数方块结构。",
    "prompt": "为 {{target}} 设计一个采用「深色全幅舞台上的齐高左图 + 高对比计数方块纯白分类名片阵」体验模式的「导航与筛选」区域。高辨识度的「按类筛选」深色反差舞台：在深暖褐全幅背板上排布纯白分类卡片，每枚左侧内嵌齐高贴边直角缩略图、右侧点缀高饱和暖色计数方块，联动实时筛选下方双图交叉显影内容墙。构图与层次：分类卡内左侧缩略图严格齐高撑满（内边距为零），右侧文字与正方形高对比计数块呈三段均衡布局，拒绝空心无图胶囊。交互与动态手感：点击分类名片即时以冷色选中态切换并过滤下方 3:4 内容卡；悬停任意卡片触发短暂副图细节平滑显影。必须避免：严禁退化为白底空心圆角小标签，务必保留深色舞台上的齐高实拍缩略图与高对比计数方块结构。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "goodgarms-typographic-cloud",
    "title": "无框大字分类词云 + 4 槽位双图悬停交叉渐变卡",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "大字文字云筛选",
      "无药丸边框",
      "双图悬停渐变",
      "4 槽位上限"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:109-114",
    "previewKind": "nav-three-segment",
    "ratioHint": "3:4",
    "summary": "用超大号衬线字＋轻量化数字角标的开放式文字云取代生硬的圆角筛选药丸；下方内容卡严格遵守 4 槽位上限（3:4 图＋副标题＋标题＋数值），悬停或点击即可交叉显影第二张局部/细节图。",
    "layoutSpec": "筛选区为居中折行超大字排印，未选中呈低对比半透明、选中用下划线强调；卡片图片区禁止叠加角标标签、提示气泡或按钮浮层。",
    "interactionSpec": "点击词云即时过滤网格并切换下划线；悬停或点击卡片，透过短暂透明度过渡平滑覆显，同时微幅 1.03× 推进。",
    "avoidSpec": "严禁将分类字词包成带边框和底色的圆角胶囊按钮；严禁在图片四角贴额外的小标签。",
    "prompt": "为 {{target}} 设计一个采用「无框大字分类词云 + 4 槽位双图悬停交叉渐变卡」体验模式的「导航与筛选」区域。用超大号衬线字＋轻量化数字角标的开放式文字云取代生硬的圆角筛选药丸；下方内容卡严格遵守 4 槽位上限（3:4 图＋副标题＋标题＋数值），悬停或点击即可交叉显影第二张局部/细节图。构图与层次：筛选区为居中折行超大字排印，未选中呈低对比半透明、选中用下划线强调；卡片图片区禁止叠加角标标签、提示气泡或按钮浮层。交互与动态手感：点击词云即时过滤网格并切换下划线；悬停或点击卡片，透过短暂透明度过渡平滑覆显，同时微幅 1.03× 推进。必须避免：严禁将分类字词包成带边框和底色的圆角胶囊按钮；严禁在图片四角贴额外的小标签。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "growth-haus-yeshi-sky-case-deck",
    "title": "高饱和冷色交互数据卡：左侧倾角选单栈 × 右侧毛玻璃数据卡",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "冷色高饱和通栏",
      "倾角叠卡选单",
      "半透明磨砂玻璃卡",
      "高对比跃迁数值"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:115-120",
    "previewKind": "bp-glass-case-deck",
    "ratioHint": "",
    "summary": "在高饱和冷色画布上并置「左侧略带互逆倾斜角的选项栈」与「右侧通透半透明磨砂玻璃数据卡」，点击任意选项头像即时同步切换现场图、跃迁徽章与三栏数值指标。",
    "layoutSpec": "左侧约 260 像素叠卡选单配右侧自适应毛玻璃双栏（约 230 像素方图配引语与 3 指标栏）。",
    "interactionSpec": "点选任意选项或翻页箭头，右框图片、引语、跃迁徽章与三列数值同步刷新。",
    "avoidSpec": "严禁将三组案例拆分成冗长平铺文字墙，必须保留一左一右集中切换交互。",
    "prompt": "为 {{target}} 设计一个采用「高饱和冷色交互数据卡：左侧倾角选单栈 × 右侧毛玻璃数据卡」体验模式的「导航与筛选」区域。在高饱和冷色画布上并置「左侧略带互逆倾斜角的选项栈」与「右侧通透半透明磨砂玻璃数据卡」，点击任意选项头像即时同步切换现场图、跃迁徽章与三栏数值指标。构图与层次：左侧约 260 像素叠卡选单配右侧自适应毛玻璃双栏（约 230 像素方图配引语与 3 指标栏）。交互与动态手感：点选任意选项或翻页箭头，右框图片、引语、跃迁徽章与三列数值同步刷新。必须避免：严禁将三组案例拆分成冗长平铺文字墙，必须保留一左一右集中切换交互。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "illustrious-celestia-live-studio",
    "title": "标签增强芯片 × 动态画幅滑块实时工作台",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "实时工作台",
      "标签增强芯片",
      "动态画幅滑块",
      "去静态占位图"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:121-126",
    "previewKind": "nav-tabs-indicator",
    "ratioHint": "",
    "summary": "针对黑框卡顿的演示占位图，重构为可真实操作的深色工作台面板：点击增强芯片即时叠加文本标签、调整画面滤镜与评分，拖动宽高滑块实时重排中心预览框比例。",
    "layoutSpec": "顶栏路径 + 只读等宽标签框 + 增强芯片排 + 预览区与滑块控制台双栏分布。",
    "interactionSpec": "多选增强芯片实时改变画面色彩与张力评分；拖动宽高滑块按真实像素比缩放画框。",
    "avoidSpec": "严禁退回静态占位图或假按钮装饰。",
    "prompt": "为 {{target}} 设计一个采用「标签增强芯片 × 动态画幅滑块实时工作台」体验模式的「导航与筛选」区域。针对黑框卡顿的演示占位图，重构为可真实操作的深色工作台面板：点击增强芯片即时叠加文本标签、调整画面滤镜与评分，拖动宽高滑块实时重排中心预览框比例。构图与层次：顶栏路径 + 只读等宽标签框 + 增强芯片排 + 预览区与滑块控制台双栏分布。交互与动态手感：多选增强芯片实时改变画面色彩与张力评分；拖动宽高滑块按真实像素比缩放画框。必须避免：严禁退回静态占位图或假按钮装饰。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "illustrious-celestia-style-pillars-compare",
    "title": "四色渐变能力柱 × 同内容四分支高亮筛选对照",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "四色渐变柱",
      "同内容四格对比",
      "交互筛选联动",
      "暗色画廊反差"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖粉"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:127-132",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "3:4.2",
    "summary": "保留暖到冷、暖粉到冷绿、冷色与深紫四色渐变能力卡，并升级为可点击筛选器，实时高亮或暗化下方同一内容的四列分支输出。",
    "layoutSpec": "上方 4 列等宽渐变能力卡 + 下方 4 列 3:4.2 竖版对比卡，移动端收敛为 2×2。",
    "interactionSpec": "点击任意能力柱高亮匹配分支并轻度压暗无关列，重置按钮显示全部基准。",
    "avoidSpec": "严禁剥离渐变柱与对比图的联动关系或改成纯文本表格。",
    "prompt": "为 {{target}} 设计一个采用「四色渐变能力柱 × 同内容四分支高亮筛选对照」体验模式的「导航与筛选」区域。保留暖到冷、暖粉到冷绿、冷色与深紫四色渐变能力卡，并升级为可点击筛选器，实时高亮或暗化下方同一内容的四列分支输出。构图与层次：上方 4 列等宽渐变能力卡 + 下方 4 列 3:4.2 竖版对比卡，移动端收敛为 2×2。交互与动态手感：点击任意能力柱高亮匹配分支并轻度压暗无关列，重置按钮显示全部基准。必须避免：严禁剥离渐变柱与对比图的联动关系或改成纯文本表格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-canvas-19-frame-prototype",
    "title": "点阵画板 19 屏蓝框选区 × 一键可交互原型弹窗",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "19 屏阵列",
      "蓝框四角句柄",
      "原型试玩弹窗",
      "点阵画布"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "蓝色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:133-138",
    "previewKind": "bp-canvas-screens",
    "ratioHint": "10×2",
    "summary": "在点阵画布上用带四角白底控制点的蓝色选框包裹 19 个移动端线框，并把底部升级为真实可翻页试玩的原型预览弹窗。",
    "layoutSpec": "桌面端 10×2 紧凑矩阵，移动端自适应收敛为 5 列。",
    "interactionSpec": "点击任意线框或底部按钮均可打开 4 步可交互跳转流。",
    "avoidSpec": "严禁退化为不可点击的静态截图卡片，必须保留选框四角句柄与弹窗交互。",
    "prompt": "为 {{target}} 设计一个采用「点阵画板 19 屏蓝框选区 × 一键可交互原型弹窗」体验模式的「导航与筛选」区域。在点阵画布上用带四角白底控制点的蓝色选框包裹 19 个移动端线框，并把底部升级为真实可翻页试玩的原型预览弹窗。构图与层次：桌面端 10×2 紧凑矩阵，移动端自适应收敛为 5 列。交互与动态手感：点击任意线框或底部按钮均可打开 4 步可交互跳转流。必须避免：严禁退化为不可点击的静态截图卡片，必须保留选框四角句柄与弹窗交互。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-canvas-agent-selection-window",
    "title": "蓝色文本选区光标徽章 × 对话流与双画板工作台",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "文本选区高亮",
      "身份徽章",
      "对话流侧栏",
      "双画板联动"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "蓝色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:139-144",
    "previewKind": "nav-three-segment",
    "ratioHint": "0.8:1.35",
    "summary": "高辨识度的首屏语言：用蓝色文本选区高亮包裹标题词并在右上挂载身份徽章，右侧窗体整合窄工具轨、对话流侧栏及同步渲染的桌面/移动端双画板。",
    "layoutSpec": "桌面端 0.8 : 1.35 等分比例非对称分栏，窗体内部分割约 205 像素对话栏与点阵无限画布。",
    "interactionSpec": "焦点词与高亮色按 2.6 秒轮换，支持按钮手动触发与双画板实时呼吸游标。",
    "avoidSpec": "徽章必须锚定在选区右上留白区，严禁向下遮挡次行标题文字。",
    "prompt": "为 {{target}} 设计一个采用「蓝色文本选区光标徽章 × 对话流与双画板工作台」体验模式的「导航与筛选」区域。高辨识度的首屏语言：用蓝色文本选区高亮包裹标题词并在右上挂载身份徽章，右侧窗体整合窄工具轨、对话流侧栏及同步渲染的桌面/移动端双画板。构图与层次：桌面端 0.8 : 1.35 等分比例非对称分栏，窗体内部分割约 205 像素对话栏与点阵无限画布。交互与动态手感：焦点词与高亮色按 2.6 秒轮换，支持按钮手动触发与双画板实时呼吸游标。必须避免：徽章必须锚定在选区右上留白区，严禁向下遮挡次行标题文字。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-plotline-cmf-token-switcher",
    "title": "表面色与圆角令牌实时切换台 × 底部建筑刻度尺",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "实时令牌联动",
      "圆角规范预览",
      "建筑刻度尺",
      "十字准星"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:145-150",
    "previewKind": "bp-token-ruler-switcher",
    "ratioHint": "",
    "summary": "左侧令牌控制栏可一键切换浅色纸感、深色与暖色中性三种表面模式与约 0–24 像素倒角半径，右侧规格板、样图裁切与标记标签实时联动，并收束于建筑刻度尺与十字准星。",
    "layoutSpec": "左侧约 280 像素紧凑控制台 + 右侧自适应规格板，底边约 30 像素线性重复刻度条配等距准星。",
    "interactionSpec": "点击色板或圆角档位即时更新变量、标签数值与底部只读令牌清单。",
    "avoidSpec": "严禁退回静态对比图或断开控件与容器圆角/底色的真实联动。",
    "prompt": "为 {{target}} 设计一个采用「表面色与圆角令牌实时切换台 × 底部建筑刻度尺」体验模式的「导航与筛选」区域。左侧令牌控制栏可一键切换浅色纸感、深色与暖色中性三种表面模式与约 0–24 像素倒角半径，右侧规格板、样图裁切与标记标签实时联动，并收束于建筑刻度尺与十字准星。构图与层次：左侧约 280 像素紧凑控制台 + 右侧自适应规格板，底边约 30 像素线性重复刻度条配等距准星。交互与动态手感：点击色板或圆角档位即时更新变量、标签数值与底部只读令牌清单。必须避免：严禁退回静态对比图或断开控件与容器圆角/底色的真实联动。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-plotline-collab-cursors",
    "title": "低饱和暖色多人游标漂浮审样画廊 × 状态筛选降噪墙",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "低饱和暖色协同画布",
      "漂浮具名光标",
      "柔和降噪筛选",
      "轻质状态角标"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:151-156",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "",
    "summary": "以低饱和暖色画布承托三栏实拍图片，叠合三条平滑漂浮的具名协作光标模拟多人并发审样，并通过顶部筛选项柔化降噪非匹配状态卡片。",
    "layoutSpec": "三列等宽卡片网格外包半透明磨砂舞台边框，移动端自动隐藏次要游标收敛为单列。",
    "interactionSpec": "点击筛选按钮不重排跳动网格，仅通过灰度与透明度柔和退后非目标样张。",
    "avoidSpec": "严禁使用高饱和刺眼荧光色底色或破坏性的卡片闪跳隐藏。",
    "prompt": "为 {{target}} 设计一个采用「低饱和暖色多人游标漂浮审样画廊 × 状态筛选降噪墙」体验模式的「导航与筛选」区域。以低饱和暖色画布承托三栏实拍图片，叠合三条平滑漂浮的具名协作光标模拟多人并发审样，并通过顶部筛选项柔化降噪非匹配状态卡片。构图与层次：三列等宽卡片网格外包半透明磨砂舞台边框，移动端自动隐藏次要游标收敛为单列。交互与动态手感：点击筛选按钮不重排跳动网格，仅通过灰度与透明度柔和退后非目标样张。必须避免：严禁使用高饱和刺眼荧光色底色或破坏性的卡片闪跳隐藏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-plotline-hero-caret-board",
    "title": "内联轮换协作者光标徽章 × 三页签满幅样机工作台",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "内联协作者光标",
      "零碰撞折行",
      "三页签样机窗",
      "制图选框角标"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:157-162",
    "previewKind": "bp-collab-caret-board",
    "ratioHint": "0.88:1.12",
    "summary": "首屏最具辨识度的实时协作隐喻：以 2.5 像素竖线光标与漂浮身份徽章直接嵌入大标题呼吸间距内，并处理窄屏折行碰撞；右侧衔接三页签样机面板实时切换预览视图。",
    "layoutSpec": "桌面端 0.88 : 1.12 等分比例非对称首屏分栏，右侧窗口配点阵网格底与四角白底选框句柄。",
    "interactionSpec": "光标按 2.6 秒周期自动轮换身份色与标签，同时支持按钮手动切换与三页签样机内容切换。",
    "avoidSpec": "严禁将光标设为绝对定位浮层遮挡正文，移动端必须维持行内占位。",
    "prompt": "为 {{target}} 设计一个采用「内联轮换协作者光标徽章 × 三页签满幅样机工作台」体验模式的「导航与筛选」区域。首屏最具辨识度的实时协作隐喻：以 2.5 像素竖线光标与漂浮身份徽章直接嵌入大标题呼吸间距内，并处理窄屏折行碰撞；右侧衔接三页签样机面板实时切换预览视图。构图与层次：桌面端 0.88 : 1.12 等分比例非对称首屏分栏，右侧窗口配点阵网格底与四角白底选框句柄。交互与动态手感：光标按 2.6 秒周期自动轮换身份色与标签，同时支持按钮手动切换与三页签样机内容切换。必须避免：严禁将光标设为绝对定位浮层遮挡正文，移动端必须维持行内占位。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "leafline-plans-areas-quote",
    "title": "中心深底高亮三档方案 × 类型芯片与表单提交卡",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "中间卡片反转高亮",
      "类型选择芯片",
      "选定方案回填",
      "约 30 像素圆角表单"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:163-168",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "0.9:1.1",
    "summary": "三档并列方案卡将中间档反转为深色底配高明度强调色信息块，凸显推荐焦点；点击任一方案自动回填下方约 30 像素圆角表单。",
    "layoutSpec": "上区三列对称方案卡（中央深色反色）；下区 0.9 : 1.1 等分比例低饱和暖灰大圆角表单双栏容器。",
    "interactionSpec": "点选「选择此方案」将对应方案填入下方备注框，配合四类类型选择按钮提交表单。",
    "avoidSpec": "严禁删去类型选择芯片或丢失三档方案中央深色焦点反转。",
    "prompt": "为 {{target}} 设计一个采用「中心深底高亮三档方案 × 类型芯片与表单提交卡」体验模式的「导航与筛选」区域。三档并列方案卡将中间档反转为深色底配高明度强调色信息块，凸显推荐焦点；点击任一方案自动回填下方约 30 像素圆角表单。构图与层次：上区三列对称方案卡（中央深色反色）；下区 0.9 : 1.1 等分比例低饱和暖灰大圆角表单双栏容器。交互与动态手感：点选「选择此方案」将对应方案填入下方备注框，配合四类类型选择按钮提交表单。必须避免：严禁删去类型选择芯片或丢失三档方案中央深色焦点反转。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "longeva-hengdu-audit-report-quiz",
    "title": "四条动态进度条报告 + 头像栈 + 快速自测推荐带",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "四条并行动态轨",
      "双组样例切换",
      "重叠用户头像栈",
      "底部自测推荐条"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:169-174",
    "previewKind": "bp-progress-bars-stack",
    "ratioHint": "0.88:1.12",
    "summary": "左侧叠放用户圆头像群与说明文案，右侧卡片同步重绘四条水平指标条（四项抽象指标）及底部综合评分跃升槽；最下方贯通全宽「快速需求偏好自测」横幅，点选即给出对应阶段的行动建议。",
    "layoutSpec": "0.88 : 1.12 等分比例分栏容纳报告白卡（含四轨并行进度与深底综合跃升槽），下承 100% 宽度浅暖灰自测推荐横幅。",
    "interactionSpec": "在两组不同画像样例间切换即时触发四条横轨平滑动画与建议口径刷新。",
    "avoidSpec": "严禁拆散四条并行进度条为单一标量，或删去底部贯穿式快速自测横幅。",
    "prompt": "为 {{target}} 设计一个采用「四条动态进度条报告 + 头像栈 + 快速自测推荐带」体验模式的「导航与筛选」区域。左侧叠放用户圆头像群与说明文案，右侧卡片同步重绘四条水平指标条（四项抽象指标）及底部综合评分跃升槽；最下方贯通全宽「快速需求偏好自测」横幅，点选即给出对应阶段的行动建议。构图与层次：0.88 : 1.12 等分比例分栏容纳报告白卡（含四轨并行进度与深底综合跃升槽），下承 100% 宽度浅暖灰自测推荐横幅。交互与动态手感：在两组不同画像样例间切换即时触发四条横轨平滑动画与建议口径刷新。必须避免：严禁拆散四条并行进度条为单一标量，或删去底部贯穿式快速自测横幅。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "mivora-senhuo-skyline-tabs-stage",
    "title": "5 列底对齐高低天际线拼图 + 50 像素顶圆角选项台",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "5 列底对齐天际线",
      "约 50 像素顶圆角区块",
      "5 路水平切换标",
      "图文详情联动"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "墨黑"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:175-180",
    "previewKind": "nav-tabs-indicator",
    "ratioHint": "5列",
    "summary": "结合中前段最鲜明的两组视觉记忆点：上方采用 5 列高度错落并严格底对齐（底边对齐）的实拍图片拼出流动天际线；紧接一块顶部约 50 像素超大圆角浅灰台面，内置 5 项水平高饱和强调色指示选项卡联动下方图文细则。",
    "layoutSpec": "拼图 5 列高度呈 150 → 215 → 270 → 205 → 约 145 像素弧形峰脊；台面仅顶部左右设约 50 像素圆角与白底形成强几何反差。",
    "interactionSpec": "点击 5 个选项选项卡即时切换深墨黑高亮态与强调色圆点指示，同步更新下方图片与标题摘要。",
    "avoidSpec": "严禁将 5 张拼图改成等高整齐矩形，也严禁省略浅灰台面的顶部约 50 像素圆角弧面。",
    "prompt": "为 {{target}} 设计一个采用「5 列底对齐高低天际线拼图 + 50 像素顶圆角选项台」体验模式的「导航与筛选」区域。结合中前段最鲜明的两组视觉记忆点：上方采用 5 列高度错落并严格底对齐（底边对齐）的实拍图片拼出流动天际线；紧接一块顶部约 50 像素超大圆角浅灰台面，内置 5 项水平高饱和强调色指示选项卡联动下方图文细则。构图与层次：拼图 5 列高度呈 150 → 215 → 270 → 205 → 约 145 像素弧形峰脊；台面仅顶部左右设约 50 像素圆角与白底形成强几何反差。交互与动态手感：点击 5 个选项选项卡即时切换深墨黑高亮态与强调色圆点指示，同步更新下方图片与标题摘要。必须避免：严禁将 5 张拼图改成等高整齐矩形，也严禁省略浅灰台面的顶部约 50 像素圆角弧面。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "moremud-mudline-drag-lookbook",
    "title": "全轨抓握水平拖拽卡片滑道 × 悬停双图显影 × 高饱和蓝锯齿贴纸",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "全区抓握水平拖拽",
      "悬停双视角显影",
      "高饱和蓝锯齿矢量贴纸",
      "极简 4 槽位信息"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/02-nav-discovery.md:181-186",
    "previewKind": "showcase-horizontal-rail",
    "ratioHint": "100×80",
    "summary": "高还原度陈列区交互逻辑：支持直接按住鼠标左右抓握拖拽整个水平陈列轨道（不触发浏览器原生图片拖出干扰），卡片悬停即在短暂内交叉渐显第二视角（如局部特写或细节图），并在组合卡右上嵌入 100×80 矢量高饱和蓝锯齿强调贴纸。",
    "layoutSpec": "4:4.4 圆角卡片框横跨全幅溢出滚动条，按钮与指针状态严格区分点击查看与按住滑动。",
    "interactionSpec": "指针按下并横向拖动平稳滚动整列卡片；悬停卡面显露第二视图；点按深色胶囊按钮实时累加计数。",
    "avoidSpec": "严禁退化为只能点小箭头翻页的常规居中 4 列静态货架。",
    "prompt": "为 {{target}} 设计一个采用「全轨抓握水平拖拽卡片滑道 × 悬停双图显影 × 高饱和蓝锯齿贴纸」体验模式的「导航与筛选」区域。高还原度陈列区交互逻辑：支持直接按住鼠标左右抓握拖拽整个水平陈列轨道（不触发浏览器原生图片拖出干扰），卡片悬停即在短暂内交叉渐显第二视角（如局部特写或细节图），并在组合卡右上嵌入 100×80 矢量高饱和蓝锯齿强调贴纸。构图与层次：4:4.4 圆角卡片框横跨全幅溢出滚动条，按钮与指针状态严格区分点击查看与按住滑动。交互与动态手感：指针按下并横向拖动平稳滚动整列卡片；悬停卡面显露第二视图；点按深色胶囊按钮实时累加计数。必须避免：严禁退化为只能点小箭头翻页的常规居中 4 列静态货架。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "northeasttomato-sku-catalog-grid",
    "title": "规整编号卡片网格 + 规格参数实时检视条",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "统一色带图示卡",
      "零噪角标网格",
      "实时规格检视",
      "胶囊分类过滤"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:187-192",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "4列",
    "summary": "干净清爽的卡片阵列：以统一色带图示插画代替凌乱角标，支持按分类切换并在选中任意条目后实时展示二维参数配比与关联说明。",
    "layoutSpec": "顶部横向标题＋胶囊筛选栏，下方 4 列统一高宽图示陈列卡（织物纹理底配 1 像素棕色细框）。",
    "interactionSpec": "点击分类胶囊过滤条目；点击任意卡片切换边框与强调色圆点高亮并更新底部规格提示。",
    "avoidSpec": "严禁给干净卡片叠加营销角标、进度条或过多操作按钮。",
    "prompt": "为 {{target}} 设计一个采用「规整编号卡片网格 + 规格参数实时检视条」体验模式的「导航与筛选」区域。干净清爽的卡片阵列：以统一色带图示插画代替凌乱角标，支持按分类切换并在选中任意条目后实时展示二维参数配比与关联说明。构图与层次：顶部横向标题＋胶囊筛选栏，下方 4 列统一高宽图示陈列卡（织物纹理底配 1 像素棕色细框）。交互与动态手感：点击分类胶囊过滤条目；点击任意卡片切换边框与强调色圆点高亮并更新底部规格提示。必须避免：严禁给干净卡片叠加营销角标、进度条或过多操作按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "notion-cineboard-dept-ledger",
    "title": "无框四组职能选项卡联动双栏数据库视图",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "职能分组切换",
      "语义状态微胶囊",
      "双栏数据库视图",
      "零冗余噪声"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:193-198",
    "previewKind": "nav-three-segment",
    "ratioHint": "",
    "summary": "利用极简选项卡一行切换四组职能视图，同步重绘左侧文档页面树与右侧语义状态徽章表格。",
    "layoutSpec": "纯白底色上紧接胶囊切换项栏与约 16 像素圆角双栏窗口，行间仅使用细腻水平分割线。",
    "interactionSpec": "切换四组职能实时刷新文档列表、负责人与三色语义状态标记。",
    "avoidSpec": "严禁降级为普通三卡片营销列表。",
    "prompt": "为 {{target}} 设计一个采用「无框四组职能选项卡联动双栏数据库视图」体验模式的「导航与筛选」区域。利用极简选项卡一行切换四组职能视图，同步重绘左侧文档页面树与右侧语义状态徽章表格。构图与层次：纯白底色上紧接胶囊切换项栏与约 16 像素圆角双栏窗口，行间仅使用细腻水平分割线。交互与动态手感：切换四组职能实时刷新文档列表、负责人与三色语义状态标记。必须避免：严禁降级为普通三卡片营销列表。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "notion-teamspace-os-switcher",
    "title": "无框工作区切换项联动双栏目录与数据库台账",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "工作区切换项联动",
      "结构化数据库表",
      "语义微胶囊",
      "双栏视窗秩序"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:199-204",
    "previewKind": "nav-breadcrumb-toc",
    "ratioHint": "4列",
    "summary": "通过 4 枚干净的工作区选项卡一键切换不同分组的页面目录树与结构化进度数据库，呈现克制的三色语义状态胶囊。",
    "layoutSpec": "纯白底色上紧接单行切换项栏与约 16 像素圆角双栏窗口（约 230 像素页面树 + 4 列无边框分割线数据表）。",
    "interactionSpec": "切换四组工作区，左侧目录列表与右侧条目负责人、状态胶囊及数值指标同步刷新。",
    "avoidSpec": "严禁用 3 张独立营销卡片取代真实的双栏数据库视图。",
    "prompt": "为 {{target}} 设计一个采用「无框工作区切换项联动双栏目录与数据库台账」体验模式的「导航与筛选」区域。通过 4 枚干净的工作区选项卡一键切换不同分组的页面目录树与结构化进度数据库，呈现克制的三色语义状态胶囊。构图与层次：纯白底色上紧接单行切换项栏与约 16 像素圆角双栏窗口（约 230 像素页面树 + 4 列无边框分割线数据表）。交互与动态手感：切换四组工作区，左侧目录列表与右侧条目负责人、状态胶囊及数值指标同步刷新。必须避免：严禁用 3 张独立营销卡片取代真实的双栏数据库视图。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "provence-magazine-hours-ledger",
    "title": "内容索引 / 表单双态切换 + 每周时间表",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "双态切换表",
      "每周时间表",
      "浅色双栏对比",
      "访客登记表单"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:205-210",
    "previewKind": "nav-three-segment",
    "ratioHint": "",
    "summary": "左侧可一键切换「到访登记」与「资料索取」两种状态，右侧完整呈现星期一至星期日的开放时段排班表。",
    "layoutSpec": "对称双栏布局：左栏浅色质感表单卡，右栏无边框发丝线时间对照清单。",
    "interactionSpec": "切换模式实时改写按钮承诺文案与回执语；分时段排班清晰可读。",
    "avoidSpec": "严禁省略高识别度的每日时段排班表而换成空洞的联系邮箱一行文字。",
    "prompt": "为 {{target}} 设计一个采用「内容索引 / 表单双态切换 + 每周时间表」体验模式的「导航与筛选」区域。左侧可一键切换「到访登记」与「资料索取」两种状态，右侧完整呈现星期一至星期日的开放时段排班表。构图与层次：对称双栏布局：左栏浅色质感表单卡，右栏无边框发丝线时间对照清单。交互与动态手感：切换模式实时改写按钮承诺文案与回执语；分时段排班清晰可读。必须避免：严禁省略高识别度的每日时段排班表而换成空洞的联系邮箱一行文字。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "saucy-rig-juqi-scallop-menu",
    "title": "四色扇贝底边标签卡 + 虚线方框与斜贴数值标签",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "扇贝底边长卡",
      "虚线细框正方形图",
      "-9° 倾斜数值贴纸",
      "多色明快撞色"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖橙",
      "暖棕"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/02-nav-discovery.md:211-216",
    "previewKind": "nav-mega-dropdown",
    "ratioHint": "9°",
    "summary": "高触感纸品标签美学：四组长方卡片（高明度中性色、低饱和冷色、深暖棕与暖橙强调色）均在下沿生成连续扇贝小波浪，内部正方形实拍图外套虚线画框并斜贴旋转 -9° 的数值小标签。",
    "layoutSpec": "四栏均分网格，每栏悬停优雅上浮 6 像素，底部与卡片本体背景同色无缝延伸。",
    "interactionSpec": "轻点任意卡片顶部提示栏即刻更新展示基底说明与参数说明。",
    "avoidSpec": "严禁改回常规直边圆角卡片或删去图片内框虚线及倾斜贴纸数值标签。",
    "prompt": "为 {{target}} 设计一个采用「四色扇贝底边标签卡 + 虚线方框与斜贴数值标签」体验模式的「导航与筛选」区域。高触感纸品标签美学：四组长方卡片（高明度中性色、低饱和冷色、深暖棕与暖橙强调色）均在下沿生成连续扇贝小波浪，内部正方形实拍图外套虚线画框并斜贴旋转 -9° 的数值小标签。构图与层次：四栏均分网格，每栏悬停优雅上浮 6 像素，底部与卡片本体背景同色无缝延伸。交互与动态手感：轻点任意卡片顶部提示栏即刻更新展示基底说明与参数说明。必须避免：严禁改回常规直边圆角卡片或删去图片内框虚线及倾斜贴纸数值标签。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-portapu-lockin-ruler-suite",
    "title": "0.0 → 1.0 对比标尺 × 1+3 明细模块阵",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "分段对比光谱尺",
      "冷色斜线选中区",
      "实时数据预览卡",
      "1+3 模块明细表"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:217-222",
    "previewKind": "nav-three-segment",
    "ratioHint": "1.1:0.9",
    "summary": "上方将 0.0–1.0 对比光谱转译为可拖动的四分段滑尺（四档递进状态示例），下方结合实时数值预览卡与右侧配套模块清单一键切换对应记录。",
    "layoutSpec": "上段四格虚线对比区与滑块耦合浮标卡片；下段 1.1 : 0.9 等分比例排列实时数据预览卡片与纯发丝线分割模块清单。",
    "interactionSpec": "拖动底尺或点选任一区间实时移动标线与读数；点击右列模块行即时切换左侧内容路径与结构化数据示例。",
    "avoidSpec": "严禁删除冷色对角斜线纹理及联动竖线，或把右侧模块清单包进重边框厚卡片。",
    "prompt": "为 {{target}} 设计一个采用「0.0 → 1.0 对比标尺 × 1+3 明细模块阵」体验模式的「导航与筛选」区域。上方将 0.0–1.0 对比光谱转译为可拖动的四分段滑尺（四档递进状态示例），下方结合实时数值预览卡与右侧配套模块清单一键切换对应记录。构图与层次：上段四格虚线对比区与滑块耦合浮标卡片；下段 1.1 : 0.9 等分比例排列实时数据预览卡片与纯发丝线分割模块清单。交互与动态手感：拖动底尺或点选任一区间实时移动标线与读数；点击右列模块行即时切换左侧内容路径与结构化数据示例。必须避免：严禁删除冷色对角斜线纹理及联动竖线，或把右侧模块清单包进重边框厚卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-voltframe-compass-orbital-nav",
    "title": "分度罗盘图纸首屏 × 右侧旋转同心轨道导航",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "分度罗盘首屏",
      "斜切高饱和暖色行动按钮",
      "右侧旋转轨道导航",
      "图纸点阵纹理"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:223-228",
    "previewKind": "nav-three-segment",
    "ratioHint": "",
    "summary": "去除了阻塞式开屏动画，在浅暖纸感图纸点阵底面上展开精密同心分度罗盘与四角制图框线，搭配右缘全屏毛玻璃背景与可随章节切换顺滑转动的同心轨道圆环导航。",
    "layoutSpec": "整屏高度居中布局，四角 L 形制图角标锁定边界，同心圆直径响应式锁定约 90% 视口宽度以内防止移动端横向溢出；打开右侧抽屉时激活项按当前视口缩放至约 30–34 像素。",
    "interactionSpec": "点击右上角按钮弹出毛玻璃遮罩，悬停或点击 5 个章节名称即可实时旋转右侧同心矢量图形刻度环并同步锁定目标度数状态行。",
    "avoidSpec": "严禁改回拖沓挡屏的数秒启动闪屏动画，或把斜切切角高饱和暖色按钮替换成普通全圆角胶囊按钮。",
    "prompt": "为 {{target}} 设计一个采用「分度罗盘图纸首屏 × 右侧旋转同心轨道导航」体验模式的「导航与筛选」区域。去除了阻塞式开屏动画，在浅暖纸感图纸点阵底面上展开精密同心分度罗盘与四角制图框线，搭配右缘全屏毛玻璃背景与可随章节切换顺滑转动的同心轨道圆环导航。构图与层次：整屏高度居中布局，四角 L 形制图角标锁定边界，同心圆直径响应式锁定约 90% 视口宽度以内防止移动端横向溢出；打开右侧抽屉时激活项按当前视口缩放至约 30–34 像素。交互与动态手感：点击右上角按钮弹出毛玻璃遮罩，悬停或点击 5 个章节名称即可实时旋转右侧同心矢量图形刻度环并同步锁定目标度数状态行。必须避免：严禁改回拖沓挡屏的数秒启动闪屏动画，或把斜切切角高饱和暖色按钮替换成普通全圆角胶囊按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-voltframe-spectrum-ruler-matrix",
    "title": "0.0 → 1.0 可拖动光谱标尺 × 1+3 非对称模块阵",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "自由度标尺",
      "冷色对角斜线选中带",
      "实时数据终端",
      "1+3 发丝线阵列"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:229-234",
    "previewKind": "bp-asymmetric-mosaic",
    "ratioHint": "",
    "summary": "上方通过滑块或四分段斜线带实时定位 0.0 到 1.0 自由度落点并联动滑动细线浮标；下方采用 1+3 结构并列实时数据终端与右侧发丝线分割模块清单。",
    "layoutSpec": "上段四等分虚线分格搭配横跨全宽的无锯齿滑动标尺与限幅浮标卡；下段左终端外包十字准星角标并与右列 01 → 03 发丝分割行平齐。",
    "interactionSpec": "拖动底尺或点击任意分带即刻重算并平滑滑移上方引线与标注说明；点击右侧模块切换左终端波形。",
    "avoidSpec": "严禁去掉对角线冷色斜线纹理与跟随引线，或给右侧模块行强加厚重圆角边框盒。",
    "prompt": "为 {{target}} 设计一个采用「0.0 → 1.0 可拖动光谱标尺 × 1+3 非对称模块阵」体验模式的「导航与筛选」区域。上方通过滑块或四分段斜线带实时定位 0.0 到 1.0 自由度落点并联动滑动细线浮标；下方采用 1+3 结构并列实时数据终端与右侧发丝线分割模块清单。构图与层次：上段四等分虚线分格搭配横跨全宽的无锯齿滑动标尺与限幅浮标卡；下段左终端外包十字准星角标并与右列 01 → 03 发丝分割行平齐。交互与动态手感：拖动底尺或点击任意分带即刻重算并平滑滑移上方引线与标注说明；点击右侧模块切换左终端波形。必须避免：严禁去掉对角线冷色斜线纹理与跟随引线，或给右侧模块行强加厚重圆角边框盒。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-xianying-retouch-ruler-matrix",
    "title": "0.0 → 1.0 克制光谱尺 × 1+3 对照清单阵",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "克制程度光谱尺",
      "冷色斜线高亮",
      "对比图与灰阶参照卡",
      "1+3 数值对照目录"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read",
      "utility"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:235-240",
    "previewKind": "nav-three-segment",
    "ratioHint": "16:9",
    "summary": "上方将抽象程度光谱转为「处理强度 0.0 → 1.0 光谱尺」，滑块或分格点选即切换去修饰程度/滤镜/原始版本对照；下方用发丝线结构并列实拍示例图与明晰条目清单。",
    "layoutSpec": "上段四分格虚线底盘联动限幅浮标；下段左栏嵌入 16:9 实拍示例图与灰阶参照色块，右栏纯发丝线区隔对照条目与数值。",
    "interactionSpec": "拖动底尺或点选任一区间立即重算并平滑更新浮标读数；点击右列条目即可切换左卡规格与对照清单。",
    "avoidSpec": "严禁去掉对角冷色斜线底纹与跟随竖线，或把右侧极简发丝线列表行包成厚重边框卡片。",
    "prompt": "为 {{target}} 设计一个采用「0.0 → 1.0 克制光谱尺 × 1+3 对照清单阵」体验模式的「导航与筛选」区域。上方将抽象程度光谱转为「处理强度 0.0 → 1.0 光谱尺」，滑块或分格点选即切换去修饰程度/滤镜/原始版本对照；下方用发丝线结构并列实拍示例图与明晰条目清单。构图与层次：上段四分格虚线底盘联动限幅浮标；下段左栏嵌入 16:9 实拍示例图与灰阶参照色块，右栏纯发丝线区隔对照条目与数值。交互与动态手感：拖动底尺或点选任一区间立即重算并平滑更新浮标读数；点击右列条目即可切换左卡规格与对照清单。必须避免：严禁去掉对角冷色斜线底纹与跟随竖线，或把右侧极简发丝线列表行包成厚重边框卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ui8-dark-asset-filter-grid",
    "title": "多维筛选胶囊带 + 4 槽位纯图先导暗调卡片网格",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "多轴即时筛选",
      "4 槽位轻卡片",
      "1 像素暗边框秩序",
      "单项过滤开关"
    ],
    "surfaces": [
      "operate",
      "experience",
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:241-246",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "4:3",
    "summary": "高密度筛选网格区域语法：顶部集中收口分类胶囊、单项过滤开关与关键词检索；下方 3 列 4:3 卡片严格遵守少槽位秩序，图片四角保持呼吸感，只嵌入一颗交互式实时预览触发器。",
    "layoutSpec": "顶部 1 像素描边筛选条 + 下方 3 列 4:3 卡片，每张卡片仅保留「封面图+试听 / 标题 / 作者与格式 / 数值」四层，禁止角标贴纸泛滥。",
    "interactionSpec": "点击类别胶囊、单项过滤开关或输入关键字实时过滤列表，点击右下角试听按钮即时触发不同频率的合成音预览。",
    "avoidSpec": "严禁在卡片封面左上角和右上角贴满花哨营销角标。",
    "prompt": "为 {{target}} 设计一个采用「多维筛选胶囊带 + 4 槽位纯图先导暗调卡片网格」体验模式的「导航与筛选」区域。高密度筛选网格区域语法：顶部集中收口分类胶囊、单项过滤开关与关键词检索；下方 3 列 4:3 卡片严格遵守少槽位秩序，图片四角保持呼吸感，只嵌入一颗交互式实时预览触发器。构图与层次：顶部 1 像素描边筛选条 + 下方 3 列 4:3 卡片，每张卡片仅保留「封面图+试听 / 标题 / 作者与格式 / 数值」四层，禁止角标贴纸泛滥。交互与动态手感：点击类别胶囊、单项过滤开关或输入关键字实时过滤列表，点击右下角试听按钮即时触发不同频率的合成音预览。必须避免：严禁在卡片封面左上角和右上角贴满花哨营销角标。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ui8-typepress-filter-specimen-grid",
    "title": "多轴文字样式筛选栏 + 4 槽位卡片联动实时试排试字台",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "多轴即时筛选",
      "4 槽位纯图卡片",
      "实时文字试排",
      "条件开关"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:247-252",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "4:3",
    "summary": "核心视觉筛选流：顶部集成分类胶囊、条件开关与关键字检索；下方 4:3 纯图先导卡片零角标堆砌，点击「实时试排」即时向底部实时文字试字条推入示例。",
    "layoutSpec": "1 像素暗边框筛选胶囊条 + 3 列 4:3 视觉卡 + 底部高对比衬线实时试字输入条。",
    "interactionSpec": "既可筛选四类示例标签，也可点击任意卡片「实时试排」按钮或直接输入自定义文字查看效果。",
    "avoidSpec": "严禁给 4:3 视觉封面贴满遮挡画面的营销标签。",
    "prompt": "为 {{target}} 设计一个采用「多轴文字样式筛选栏 + 4 槽位卡片联动实时试排试字台」体验模式的「导航与筛选」区域。核心视觉筛选流：顶部集成分类胶囊、条件开关与关键字检索；下方 4:3 纯图先导卡片零角标堆砌，点击「实时试排」即时向底部实时文字试字条推入示例。构图与层次：1 像素暗边框筛选胶囊条 + 3 列 4:3 视觉卡 + 底部高对比衬线实时试字输入条。交互与动态手感：既可筛选四类示例标签，也可点击任意卡片「实时试排」按钮或直接输入自定义文字查看效果。必须避免：严禁给 4:3 视觉封面贴满遮挡画面的营销标签。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "visaro-crateway-live-clearance-ticket",
    "title": "非对称衬线首屏 × 竖向连续滚动锯齿回执卡",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "竖向无缝回执流",
      "锯齿打孔撕边",
      "暗景顶盖回执卡",
      "分类筛选与悬停暂停"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖白"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/02-nav-discovery.md:253-258",
    "previewKind": "showcase-horizontal-rail",
    "ratioHint": "1.06:0.94",
    "summary": "在暖白纸感底与直立衬线首屏右侧嵌入回执式实体卡片：上缘配微暗顶栏图片与核心数值摘要，中腰切出真实半圆孔洞与虚线撕痕，下半窗以内嵌渐变遮罩包裹双份无缝垂直滚屏回执流（悬停自动停顿细读）。",
    "layoutSpec": "1.06 : 0.94 等分比例首屏配比，右侧卡片限宽约 480 像素；双份组经轻量位移实现零跳动无限循环。",
    "interactionSpec": "顶部支持分类筛选与切换暂停滚动，悬停卡片自动停顿方便查看条目详情。",
    "avoidSpec": "严禁退化为静态写死两三行的普通列表卡片，必须保持双份无跳动竖向循环、半圆缺口与上下渐变淡出遮罩。",
    "prompt": "为 {{target}} 设计一个采用「非对称衬线首屏 × 竖向连续滚动锯齿回执卡」体验模式的「导航与筛选」区域。在暖白纸感底与直立衬线首屏右侧嵌入回执式实体卡片：上缘配微暗顶栏图片与核心数值摘要，中腰切出真实半圆孔洞与虚线撕痕，下半窗以内嵌渐变遮罩包裹双份无缝垂直滚屏回执流（悬停自动停顿细读）。构图与层次：1.06 : 0.94 等分比例首屏配比，右侧卡片限宽约 480 像素；双份组经轻量位移实现零跳动无限循环。交互与动态手感：顶部支持分类筛选与切换暂停滚动，悬停卡片自动停顿方便查看条目详情。必须避免：严禁退化为静态写死两三行的普通列表卡片，必须保持双份无跳动竖向循环、半圆缺口与上下渐变淡出遮罩。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "visaro-crateway-routes-continent-globe",
    "title": "多标签分类卡片 × 真实地理轮廓可拖拽 3D 点阵地球",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "真实地理轮廓经纬度点阵",
      "阻尼惯性拖拽 3D 球",
      "矢量圆形标识徽章",
      "多标签分类目录"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read",
      "utility"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:259-264",
    "previewKind": "nav-three-segment",
    "ratioHint": "1.05:0.95",
    "summary": "上方支持多标签切换分类卡片（内置高清晰矢量圆形徽章与双项抽象数值行）；下方深炭色收尾舞台搭载经纬度真实采样的地理轮廓 3D 点阵地球，支持按住拖拽惯性旋转及焦点锁定。",
    "layoutSpec": "上段三等分卡片配圆形矢量徽章与底部双项数据行；下段 1.05 : 0.95 等分比例深炭色大圆角横幅嵌约 310 像素高分屏画布。",
    "interactionSpec": "点击页签过滤卡片，点击任意卡片或底部快捷定位芯片均可使 3D 地球立即转至对应坐标，并支持全向手势拖转。",
    "avoidSpec": "严禁用均布随机点代替真实地理轮廓经纬度采样，或将交互地球仪降级为不可拖拽静态矢量图形。",
    "prompt": "为 {{target}} 设计一个采用「多标签分类卡片 × 真实地理轮廓可拖拽 3D 点阵地球」体验模式的「导航与筛选」区域。上方支持多标签切换分类卡片（内置高清晰矢量圆形徽章与双项抽象数值行）；下方深炭色收尾舞台搭载经纬度真实采样的地理轮廓 3D 点阵地球，支持按住拖拽惯性旋转及焦点锁定。构图与层次：上段三等分卡片配圆形矢量徽章与底部双项数据行；下段 1.05 : 0.95 等分比例深炭色大圆角横幅嵌约 310 像素高分屏画布。交互与动态手感：点击页签过滤卡片，点击任意卡片或底部快捷定位芯片均可使 3D 地球立即转至对应坐标，并支持全向手势拖转。必须避免：严禁用均布随机点代替真实地理轮廓经纬度采样，或将交互地球仪降级为不可拖拽静态矢量图形。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "visaro-suyi-perforated-ticket-hero",
    "title": "非对称直立衬线首屏 × 锯齿打孔动态状态存根",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "非对称首屏",
      "径向锯齿撕边",
      "实时状态存根",
      "直立衬线体"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖白"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/02-nav-discovery.md:265-270",
    "previewKind": "nav-three-segment",
    "ratioHint": "1.06:0.94",
    "summary": "用暖白纸感底与直立衬线建立高辨识度首屏，右侧嵌入含暗底渐层顶栏、径向锯齿打孔撕边与底层渐淡回执流的回执式实体卡片。",
    "layoutSpec": "1.06 : 0.94 等分比例宽松网格，右卡限宽约 470 像素，中部由约 24 像素步长 5 像素径向圆孔切出物理撕边感。",
    "interactionSpec": "左侧状态胶囊可实时切换三档状态标签，动态刷新顶部汇总数值与回执条目。",
    "avoidSpec": "严禁去掉径向锯齿孔洞或用生硬直角灰框替代上暗下白的渐变存根。",
    "prompt": "为 {{target}} 设计一个采用「非对称直立衬线首屏 × 锯齿打孔动态状态存根」体验模式的「导航与筛选」区域。用暖白纸感底与直立衬线建立高辨识度首屏，右侧嵌入含暗底渐层顶栏、径向锯齿打孔撕边与底层渐淡回执流的回执式实体卡片。构图与层次：1.06 : 0.94 等分比例宽松网格，右卡限宽约 470 像素，中部由约 24 像素步长 5 像素径向圆孔切出物理撕边感。交互与动态手感：左侧状态胶囊可实时切换三档状态标签，动态刷新顶部汇总数值与回执条目。必须避免：严禁去掉径向锯齿孔洞或用生硬直角灰框替代上暗下白的渐变存根。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "wrapped-custom-stamp-issuer",
    "title": "内页式实时生成器：动态编码与红圈重印反馈",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "内页式实时生成台",
      "编码实时计算",
      "红圈印章即时预览",
      "零违和纸面表单"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "红色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:271-276",
    "previewKind": "nav-three-segment",
    "ratioHint": "",
    "summary": "在对开纸感双页内填写若干字段，实时预览红圈结果章并同步生成标准格式编码条。",
    "layoutSpec": "左栏嵌于浅暖纸感底内的干净输入控件组，右栏低饱和暖色预览板托起高饱和冷色与红色圆形印章及底层编码条。",
    "interactionSpec": "输入任意字符与数字时零延迟触发编码串拼装、大写规范化截断与圆形印章重写。",
    "avoidSpec": "严禁把表单做成悬浮深色科技弹框，必须保持和实体纸页一致的温润纸品压印手感。",
    "prompt": "为 {{target}} 设计一个采用「内页式实时生成器：动态编码与红圈重印反馈」体验模式的「导航与筛选」区域。在对开纸感双页内填写若干字段，实时预览红圈结果章并同步生成标准格式编码条。构图与层次：左栏嵌于浅暖纸感底内的干净输入控件组，右栏低饱和暖色预览板托起高饱和冷色与红色圆形印章及底层编码条。交互与动态手感：输入任意字符与数字时零延迟触发编码串拼装、大写规范化截断与圆形印章重写。必须避免：严禁把表单做成悬浮深色科技弹框，必须保持和实体纸页一致的温润纸品压印手感。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ysabella-marquee-filter-ribbon",
    "title": "悬停即停的高饱和撞色无限滚动类别筛选跑马灯",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "悬停暂停跑马灯",
      "流式筛选导航",
      "高饱和撞色",
      "实时过滤联动"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:277-283",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "",
    "summary": "高巧思的动态分类导航条：高饱和横幅搭载连续流动的分类关键词与圆点分割，鼠标一移上去立即稳稳暂停方便点选，选中态立即点亮高对比胶囊并过滤网格。",
    "layoutSpec": "全宽丝带夹上下 2.5 像素粗墨线边界，内含无缝三倍重复分类串与间隔符。",
    "interactionSpec": "默认以舒适匀速线性左滑；鼠标进入条带瞬间触发立即暂停动态，点击词条同步高亮并筛除其余卡片。",
    "avoidSpec": "严禁把流动筛选丝带退化成静态一排灰底小按钮。",
    "prompt": "为 {{target}} 设计一个采用「悬停即停的高饱和撞色无限滚动类别筛选跑马灯」体验模式的「导航与筛选」区域。高巧思的动态分类导航条：高饱和横幅搭载连续流动的分类关键词与圆点分割，鼠标一移上去立即稳稳暂停方便点选，选中态立即点亮高对比胶囊并过滤网格。构图与层次：全宽丝带夹上下 2.5 像素粗墨线边界，内含无缝三倍重复分类串与间隔符。交互与动态手感：默认以舒适匀速线性左滑；鼠标进入条带瞬间触发立即暂停动态，点击词条同步高亮并筛除其余卡片。必须避免：严禁把流动筛选丝带退化成静态一排灰底小按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "zentry-corner-portal-switcher",
    "title": "四角悬浮传送门切换器与实时状态联动",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "四角锚点",
      "传送门切换",
      "全局状态联动",
      "空间定位",
      "场景切换"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:284-289",
    "previewKind": "nav-floating-island",
    "ratioHint": "",
    "summary": "适合拥有 3–4 个鲜明平行场景或章节的展示型舞台：将主视口作为共享舞台，在四角落或边缘低干扰锚点处布置紧凑的当前态/可切换态缩略标识，点击任意角标即平滑切换中央主视觉与配套的元数据参数栏。",
    "layoutSpec": "中央主视觉与主标题独占绝大部分呼吸空间，四角锚点严格控制在轻量小尺寸且彼此对称，不形成沉重边框盒；切换后同步更新等宽排印的编号、坐标或关键状态读数，强化系统一体化感。",
    "interactionSpec": "激活角标以细描边或实心指示点明示，其余角标略降透明度退让；切换采用 `transform + opacity` 交叉过渡与可中断状态；窄屏（≤768px）自动折叠为舞台下方单行分段切换条并完整支持键盘 Tab/方向键。",
    "avoidSpec": "严禁在信息密集的后台管理页或普通长文章中强塞四角浮动按钮遮挡正文；严禁超过 4 个场景导致边缘拥挤。",
    "prompt": "为 {{target}} 设计一个采用「四角悬浮传送门切换器与实时状态联动」体验模式的「场景切换导航」区域。适合拥有 3–4 个鲜明平行场景或章节的展示型舞台：将主视口作为共享舞台，在四角落或边缘低干扰锚点处布置紧凑的当前态/可切换态缩略标识，点击任意角标即平滑切换中央主视觉与配套的元数据参数栏。构图与层次：中央主视觉与主标题独占绝大部分呼吸空间，四角锚点严格控制在轻量小尺寸且彼此对称，不形成沉重边框盒；切换后同步更新等宽排印的编号、坐标或关键状态读数，强化系统一体化感。交互与动态手感：激活角标以细描边或实心指示点明示，其余角标略降透明度退让；切换采用 `transform + opacity` 交叉过渡与可中断状态；窄屏（≤768px）自动折叠为舞台下方单行分段切换条并完整支持键盘 Tab/方向键。必须避免：严禁在信息密集的后台管理页或普通长文章中强塞四角浮动按钮遮挡正文；严禁超过 4 个场景导致边缘拥挤。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "theneuron-live-newsletter-confirm",
    "title": "即输即校订阅栏与实时期数确认面板",
    "dimension": "nav",
    "scope": "region",
    "role": "导航与筛选（nav）",
    "featured": false,
    "keywords": [
      "即输即校",
      "订阅栏",
      "期数确认",
      "原地展开",
      "低摩擦留资"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/02-nav-discovery.md:290-295",
    "previewKind": "nav-three-segment",
    "ratioHint": "",
    "summary": "针对内容型刊物、更新简报或版本公告站，将传统跳页订阅简化为页内一体化操作：输入栏内实时校验邮箱格式，提交后原地丝滑切换为确认状态卡（清晰显示已登记邮箱、最新一期索引与一键展开往期速览），无需刷新或跳转感谢页。",
    "layoutSpec": "输入栏与唯一实心主行动钮严格等高对齐，外框用 1px 发丝边与微弱底色阶差区别于画布；下方可选一条安静的往期速览索引条，点击任意期次在页内轻量展开摘要而非强制打开新标签页。",
    "interactionSpec": "空提交或格式异常时原地给出清晰原因与修正提示（绝不弹系统警告框）；提交中按钮锁定防重复点击，成功后用简短文字 + 状态圆点确认并保留修改邮箱入口。",
    "avoidSpec": "严禁在用户尚未浏览内容时弹出全屏遮罩订阅框；严禁虚假倒计时或制造焦虑感的话术。",
    "prompt": "为 {{target}} 设计一个采用「即输即校订阅栏与实时期数确认面板」体验模式的「发现与订阅」区域。针对内容型刊物、更新简报或版本公告站，将传统跳页订阅简化为页内一体化操作：输入栏内实时校验邮箱格式，提交后原地丝滑切换为确认状态卡（清晰显示已登记邮箱、最新一期索引与一键展开往期速览），无需刷新或跳转感谢页。构图与层次：输入栏与唯一实心主行动钮严格等高对齐，外框用 1px 发丝边与微弱底色阶差区别于画布；下方可选一条安静的往期速览索引条，点击任意期次在页内轻量展开摘要而非强制打开新标签页。交互与动态手感：空提交或格式异常时原地给出清晰原因与修正提示（绝不弹系统警告框）；提交中按钮锁定防重复点击，成功后用简短文字 + 状态圆点确认并保留修改邮箱入口。必须避免：严禁在用户尚未浏览内容时弹出全屏遮罩订阅框；严禁虚假倒计时或制造焦虑感的话术。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "trevornoah-curled-paper-card",
    "title": "几何裁切动态纸张折角卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": true,
    "keywords": [
      "几何多边形折角",
      "纸质拟物触感",
      "深浅对比",
      "点击展开底层"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:50-55",
    "previewKind": "bp-curled-paper",
    "ratioHint": "",
    "summary": "不依赖厚重阴影或第三方画布，仅凭几何斜角裁切与同步放大的渐变折角三角，在深色背景上做出真实纸页手感；悬停微掀预告、点击卡片彻底掀起折角露出底层示例参数。",
    "layoutSpec": "暖调纸感卡片坐落于深色背景之上，右上角保留动态折边斜角（默认约 26 像素 → 悬停约 56 像素 → 展开约 78 像素），彻底避免普通圆角卡片的塑料感。",
    "interactionSpec": "短暂先快后慢、轻盈阻尼的平滑节奏同步过渡几何轮廓裁切与右上折角高光三角尺寸，点击切换展开底层参数区。",
    "avoidSpec": "严禁用普通圆角卡片加悬停垂直位移替代几何折角裁切。",
    "prompt": "为 {{target}} 设计一个采用「几何裁切动态纸张折角卡」体验模式的「陈列与卡片」区域。不依赖厚重阴影或第三方画布，仅凭几何斜角裁切与同步放大的渐变折角三角，在深色背景上做出真实纸页手感；悬停微掀预告、点击卡片彻底掀起折角露出底层示例参数。构图与层次：暖调纸感卡片坐落于深色背景之上，右上角保留动态折边斜角（默认约 26 像素 → 悬停约 56 像素 → 展开约 78 像素），彻底避免普通圆角卡片的塑料感。交互与动态手感：短暂先快后慢、轻盈阻尼的平滑节奏同步过渡几何轮廓裁切与右上折角高光三角尺寸，点击切换展开底层参数区。必须避免：严禁用普通圆角卡片加悬停垂直位移替代几何折角裁切。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "blogger-xunwu-missed-arrow-cards",
    "title": "双栏压暗专题大卡 + 右下独立白圆右箭跳转钉",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "双栏 16:10 大图",
      "底部深渐变托字",
      "右下纯白圆箭钮",
      "零冗余描述堆叠"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:56-61",
    "previewKind": "bp-missed-arrow-cards",
    "ratioHint": "16:10",
    "summary": "两张 16:10 宽幅主视觉卡片采用顶部极轻分类徽章 + 底部渐变暗角托起白字标题，唯独在卡片右下角钉入一枚纯白圆形右向箭头（→），视觉聚焦明确且零多余按钮噪声。",
    "layoutSpec": "卡片约 22 像素圆角；图片内部仅允许左上胶囊 + 左下日期与标题 + 右下约 46 像素白圆箭钮三个落点。",
    "interactionSpec": "悬停时图片缓慢推进 1.05×，白色圆形箭头按钮平稳向右位移 4 像素提供点击预示。",
    "avoidSpec": "严禁给大卡片塞入三四行摘要或把箭头钮拆放到卡片下方白色外框。",
    "prompt": "为 {{target}} 设计一个采用「双栏压暗专题大卡 + 右下独立白圆右箭跳转钉」体验模式的「陈列与卡片」区域。两张 16:10 宽幅主视觉卡片采用顶部极轻分类徽章 + 底部渐变暗角托起白字标题，唯独在卡片右下角钉入一枚纯白圆形右向箭头（→），视觉聚焦明确且零多余按钮噪声。构图与层次：卡片约 22 像素圆角；图片内部仅允许左上胶囊 + 左下日期与标题 + 右下约 46 像素白圆箭钮三个落点。交互与动态手感：悬停时图片缓慢推进 1.05×，白色圆形箭头按钮平稳向右位移 4 像素提供点击预示。必须避免：严禁给大卡片塞入三四行摘要或把箭头钮拆放到卡片下方白色外框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-dual-unit-gallery",
    "title": "整屏深色展陈舞台 + 同屏 3 张磨砂玻璃清单卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "全宽深色转场",
      "半透明玻璃清单卡",
      "编号图组 1",
      "4 切换",
      "强调色√核对符"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:62-67",
    "previewKind": "bp-dark-glass-trio",
    "ratioHint": "1/4",
    "summary": "中段视觉反转高潮：整屏切入深色背景，上半部分呈现场景胶囊与大图计数切换器（图组 1/4），下半部分在同一深底上直接嵌出 3 张半透明磨砂玻璃清单卡。",
    "layoutSpec": "1.35 : 0.65 等分比例实景切换区下方直接以细分割线隔开三列等高半透明磨砂玻璃卡片，共享同一个深色舞台。",
    "interactionSpec": "点击「01 示例条目 / 02 示例条目 / 03 示例条目 / 04 示例条目」或上一张/下一张按钮实时替换图文与计数器。",
    "avoidSpec": "严禁把磨砂玻璃清单拆进另一个浅色白底区或退化成普通白框。",
    "prompt": "为 {{target}} 设计一个采用「整屏深色展陈舞台 + 同屏 3 张磨砂玻璃清单卡」体验模式的「陈列与卡片」区域。中段视觉反转高潮：整屏切入深色背景，上半部分呈现场景胶囊与大图计数切换器（图组 1/4），下半部分在同一深底上直接嵌出 3 张半透明磨砂玻璃清单卡。构图与层次：1.35 : 0.65 等分比例实景切换区下方直接以细分割线隔开三列等高半透明磨砂玻璃卡片，共享同一个深色舞台。交互与动态手感：点击「01 示例条目 / 02 示例条目 / 03 示例条目 / 04 示例条目」或上一张/下一张按钮实时替换图文与计数器。必须避免：严禁把磨砂玻璃清单拆进另一个浅色白底区或退化成普通白框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-qingmo-checkerboard-splits",
    "title": "满幅 50/50 棋盘格双栏撞色分栏（非圆角白卡）",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "满幅 50",
      "50 棋盘格",
      "发丝线三行参数",
      "图内圆点切换",
      "深色撞暖色强调"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:68-73",
    "previewKind": "bp-checkerboard-splits",
    "ratioHint": "50/50",
    "summary": "两组主展示区的硬核容器纪律：零圆角、零外框阴影的满幅 50/50 左右平分切块，左图嵌入居中圆点切换条，右侧为实心深色底配发丝线三行参数与暖色主按钮。",
    "layoutSpec": "等宽双栏满幅对称切块，右侧内嵌信息胶囊、3 条发丝线参数与底部双排操作区。",
    "interactionSpec": "点击主图底部的横条圆点无缝淡入淡出切换不同视角图像。",
    "avoidSpec": "严禁退化为带外边距与圆角阴影的普通两列白色卡片。",
    "prompt": "为 {{target}} 设计一个采用「满幅 50/50 棋盘格双栏撞色分栏（非圆角白卡）」体验模式的「陈列与卡片」区域。两组主展示区的硬核容器纪律：零圆角、零外框阴影的满幅 50/50 左右平分切块，左图嵌入居中圆点切换条，右侧为实心深色底配发丝线三行参数与暖色主按钮。构图与层次：等宽双栏满幅对称切块，右侧内嵌信息胶囊、3 条发丝线参数与底部双排操作区。交互与动态手感：点击主图底部的横条圆点无缝淡入淡出切换不同视角图像。必须避免：严禁退化为带外边距与圆角阴影的普通两列白色卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-qingmo-clothesline-polaroids",
    "title": "可水平滑动弧形曲线挂绳 + 夹子相纸卡轮播",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "可滑动弧形挂绳",
      "夹子拟物锚点",
      "拖拽摆动惯性",
      "焦点景深缩放"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/03-showcase-cards.md:74-79",
    "previewKind": "bp-clothesline-polaroids",
    "ratioHint": "",
    "summary": "高度还原中段弧形挂绳轮播机制：跨屏二次贝塞尔细绳矢量图形上通过夹子挂接 7 张白边相纸卡，每张卡片实时计算曲线切线斜率与坐标，支持指针拖拽、触控板横滑与左右箭头平滑轮播；居中焦点全彩放大，两侧退后轻柔缩放。",
    "layoutSpec": "全宽隐藏溢出轨道叠加动态二次贝塞尔绳索矢量图形，夹子正中咬合绳体永不折行。",
    "interactionSpec": "支持鼠标拖拽、横向滚轮/触控板滑动、点击非焦点卡居中对齐、左右按钮与键盘方向键切换。",
    "avoidSpec": "严禁让相纸卡自动换行掉落第二行脱离挂绳，或省去水平滑动与曲线切线拟合。",
    "prompt": "为 {{target}} 设计一个采用「可水平滑动弧形曲线挂绳 + 夹子相纸卡轮播」体验模式的「陈列与卡片」区域。高度还原中段弧形挂绳轮播机制：跨屏二次贝塞尔细绳矢量图形上通过夹子挂接 7 张白边相纸卡，每张卡片实时计算曲线切线斜率与坐标，支持指针拖拽、触控板横滑与左右箭头平滑轮播；居中焦点全彩放大，两侧退后轻柔缩放。构图与层次：全宽隐藏溢出轨道叠加动态二次贝塞尔绳索矢量图形，夹子正中咬合绳体永不折行。交互与动态手感：支持鼠标拖拽、横向滚轮/触控板滑动、点击非焦点卡居中对齐、左右按钮与键盘方向键切换。必须避免：严禁让相纸卡自动换行掉落第二行脱离挂绳，或省去水平滑动与曲线切线拟合。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-qiongtong-cobalt-wireframe-ledger",
    "title": "巨字水印双色调宣言 + 强调色线框与 [01..05] 发丝列表",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "超大字水印",
      "可点亮双色调声明",
      "1.5 像素等线图标",
      "全宽发丝线手风琴"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:80-85",
    "previewKind": "bp-wireframe-ledger",
    "ratioHint": "[01..05]",
    "summary": "左侧副图缩略图与右侧巨字水印下可点亮灰阶宣言、等线图标矩阵及无卡片纯发丝分隔手风琴。",
    "layoutSpec": "宣言段落上亮下暗制造阅读阶梯，[01]..[05] 每行严守上下 1 像素细线，完全放弃矩形底纹与投影卡片。",
    "interactionSpec": "点击行动按钮一键点亮宣言灰阶后半句，手风琴支持点击展开示例指标详情抽屉。",
    "avoidSpec": "严禁给手风琴列表外包圆角浅灰小卡片，破坏极简冷峻比例。",
    "prompt": "为 {{target}} 设计一个采用「巨字水印双色调宣言 + 强调色线框与 [01..05] 发丝列表」体验模式的「陈列与卡片」区域。左侧副图缩略图与右侧巨字水印下可点亮灰阶宣言、等线图标矩阵及无卡片纯发丝分隔手风琴。构图与层次：宣言段落上亮下暗制造阅读阶梯，[01]..[05] 每行严守上下 1 像素细线，完全放弃矩形底纹与投影卡片。交互与动态手感：点击行动按钮一键点亮宣言灰阶后半句，手风琴支持点击展开示例指标详情抽屉。必须避免：严禁给手风琴列表外包圆角浅灰小卡片，破坏极简冷峻比例。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cult-folia-chromatic-exhibition",
    "title": "全屏色相漫变展台 × 竖排计数与无框数据栏",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "全屏色相漫变",
      "竖排编号计数",
      "无框悬空数据",
      "无边展台"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "architectural",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:86-91",
    "previewKind": "bp-chromatic-exhibition",
    "ratioHint": "3:4",
    "summary": "以无边框 3:4 主视觉画幅为核心，随着条目切换平滑漫变整屏背景色（浅粉调 / 浅冷调 / 纸感中性底），左挂 -90° 竖排编号、右悬发丝线分隔参数栏，告别千篇一律的卡片矩阵。",
    "layoutSpec": "桌面端采用约 64 像素竖排索引 + 0.96 份竖幅图 + 0.72 份文案 + 170 像素无框指标四列；移动端自动重排并保留图片下方三列水平细线指标带，避免指标隐藏丢失。",
    "interactionSpec": "点击顶部色点圆标或「切换下一项」平滑过渡整屏背景色与文案规格，按钮悬停拉长字距强化质感。",
    "avoidSpec": "严禁锁定虚拟滚动劫持滚轮，或在移动端直接隐藏关键数据指标。",
    "prompt": "为 {{target}} 设计一个采用「全屏色相漫变展台 × 竖排计数与无框数据栏」体验模式的「陈列与卡片」区域。以无边框 3:4 主视觉画幅为核心，随着条目切换平滑漫变整屏背景色（浅粉调 / 浅冷调 / 纸感中性底），左挂 -90° 竖排编号、右悬发丝线分隔参数栏，告别千篇一律的卡片矩阵。构图与层次：桌面端采用约 64 像素竖排索引 + 0.96 份竖幅图 + 0.72 份文案 + 170 像素无框指标四列；移动端自动重排并保留图片下方三列水平细线指标带，避免指标隐藏丢失。交互与动态手感：点击顶部色点圆标或「切换下一项」平滑过渡整屏背景色与文案规格，按钮悬停拉长字距强化质感。必须避免：严禁锁定虚拟滚动劫持滚轮，或在移动端直接隐藏关键数据指标。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "daylight-glare-wipe-comparator",
    "title": "线性遮罩拖拭对比台 + 严格无边框三栏支柱",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "线性遮罩擦拭",
      "拖拽指针直控",
      "严格无边框三栏",
      "零卡片底色阴影"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:92-97",
    "previewKind": "showcase-split-compare",
    "ratioHint": "16:9",
    "summary": "使用单一变量驱动遮罩层，实现零重绘的冷硬高光与暖调自然光两层画面的擦拭对比；紧随其下的三栏说明严格遵守零盒框、零背景板、零阴影纪律。",
    "layoutSpec": "上部对比窗为 16:9 约 20 像素圆角画框；下部 3 列网格只允许一条顶部 1 像素发丝分割线与间距节奏，子项留白/描边/底色全部清零。",
    "interactionSpec": "在对比窗任意水平位置按下指针即可左右滑动分界线，同步更新冷光层与暖光层的显露比例。",
    "avoidSpec": "严禁给下方 3 列技术文字套上 1 像素描边白底圆角卡片；严禁删除遮罩交互直接并排摆两张死图。",
    "prompt": "为 {{target}} 设计一个采用「线性遮罩拖拭对比台 + 严格无边框三栏支柱」体验模式的「陈列与卡片」区域。使用单一变量驱动遮罩层，实现零重绘的冷硬高光与暖调自然光两层画面的擦拭对比；紧随其下的三栏说明严格遵守零盒框、零背景板、零阴影纪律。构图与层次：上部对比窗为 16:9 约 20 像素圆角画框；下部 3 列网格只允许一条顶部 1 像素发丝分割线与间距节奏，子项留白/描边/底色全部清零。交互与动态手感：在对比窗任意水平位置按下指针即可左右滑动分界线，同步更新冷光层与暖光层的显露比例。必须避免：严禁给下方 3 列技术文字套上 1 像素描边白底圆角卡片；严禁删除遮罩交互直接并排摆两张死图。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dermato-suyou-wipe-slider-bento",
    "title": "推拉对比滑块 Bento + 扇形波浪徽章与水印年份块",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "指针拖拽左右对照",
      "扇形波浪徽章",
      "超大透明年份水印",
      "暖调六格拼图韵律"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:98-103",
    "previewKind": "bp-wipe-badge-bento",
    "ratioHint": "",
    "summary": "在暖调浅色六格不对称拼图内注入 3 个核心识别要素：可拖拽的前后对比高清对比窗、带锯齿扇形波浪边矢量图形徽章（内含示例角标文字）以及底部极大半透字号年份水印（示例年份）。",
    "layoutSpec": "对比框固定双图叠合通过几何轮廓动态裁切（0%–100%）；锯齿徽章由 16 齿连续圆弧路径生成。",
    "interactionSpec": "支持鼠标拖拽、触屏滑动及快捷百分比复位按钮，实时呈现对比前后的示例状态。",
    "avoidSpec": "严禁用两张并排静态截图替代交互裁切滑块，或删去锯齿波浪徽章换成圆角药丸标签。",
    "prompt": "为 {{target}} 设计一个采用「推拉对比滑块 Bento + 扇形波浪徽章与水印年份块」体验模式的「陈列与卡片」区域。在暖调浅色六格不对称拼图内注入 3 个核心识别要素：可拖拽的前后对比高清对比窗、带锯齿扇形波浪边矢量图形徽章（内含示例角标文字）以及底部极大半透字号年份水印（示例年份）。构图与层次：对比框固定双图叠合通过几何轮廓动态裁切（0%–100%）；锯齿徽章由 16 齿连续圆弧路径生成。交互与动态手感：支持鼠标拖拽、触屏滑动及快捷百分比复位按钮，实时呈现对比前后的示例状态。必须避免：严禁用两张并排静态截图替代交互裁切滑块，或删去锯齿波浪徽章换成圆角药丸标签。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dermato-yingmu-raw-grade-bento",
    "title": "前后对比滑块 + 全高垂直滚动引述 Bento",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "前后对比滑块",
      "16 瓣扇形矢量图形徽章",
      "巨字年份水印",
      "全高垂直滚动引述带"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:104-109",
    "previewKind": "bp-wipe-quote-bento",
    "ratioHint": "3:3.8",
    "summary": "三栏六格 Bento 阵中轴嵌入可实时左右拖拽的前后对比窗，两侧搭配扇形徽章装饰、水印年份与全高垂直无限柔边滚动评语带。",
    "layoutSpec": "左右各一竖向双格列与中列 3:3.8 高比对比肖像形成 3 栏严整对齐；滑块控制钮固定居中线，右下评语窗利用上下渐变羽化裁切。",
    "interactionSpec": "支持指针拖拽与点击任意横向坐标平滑滑动分割线，右下评语条持续向上无缝滚动并在悬停时暂停便于阅读。",
    "avoidSpec": "严禁用两张静态并列图替代可拖动滑块，或删去锯齿波浪矢量图形徽章、大字水印与垂直无级滚动列表。",
    "prompt": "为 {{target}} 设计一个采用「前后对比滑块 + 全高垂直滚动引述 Bento」体验模式的「陈列与卡片」区域。三栏六格 Bento 阵中轴嵌入可实时左右拖拽的前后对比窗，两侧搭配扇形徽章装饰、水印年份与全高垂直无限柔边滚动评语带。构图与层次：左右各一竖向双格列与中列 3:3.8 高比对比肖像形成 3 栏严整对齐；滑块控制钮固定居中线，右下评语窗利用上下渐变羽化裁切。交互与动态手感：支持指针拖拽与点击任意横向坐标平滑滑动分割线，右下评语条持续向上无缝滚动并在悬停时暂停便于阅读。必须避免：严禁用两张静态并列图替代可拖动滑块，或删去锯齿波浪矢量图形徽章、大字水印与垂直无级滚动列表。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "draftr-mozhu-tactile-workflow-split",
    "title": "三色粉彩交互画布卡（工具框/流图节点/三环图）+ 去框实时属性舞台",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "三色粉彩画布舞台",
      "贝塞尔节点流图",
      "三环辐射图",
      "去框属性台"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "冷紫",
      "暖白",
      "粉彩"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:110-115",
    "previewKind": "bp-pastel-workflow-split",
    "ratioHint": "01/02",
    "summary": "中段精致视觉层次：上方三卡各自内嵌柔和粉紫（浮动工具栏配虚线框吸附）、暖白（暖色/高亮/冷紫贝塞尔节点规则流）与浅蓝（三环辐射居中气泡与轨道头像）交互舞台；下方取消 01/02/03 外边框，左列直连右侧三栏实时属性检视器。",
    "layoutSpec": "三等分白卡内含粉彩阶段画布；下方 0.9 : 1.1 等分比例分栏左为去框数字块、右为属性检视器。",
    "interactionSpec": "点击粉彩工具栏、流图节点或轨道头像即时触发独立演示反馈；点击 01/02/03 同步刷新右窗尺寸与用量指标。",
    "avoidSpec": "严禁给 01/02/03 行加粗边框盒子，或把粉彩交互舞台退化成小图标平铺卡片。",
    "prompt": "为 {{target}} 设计一个采用「三色粉彩交互画布卡（工具框/流图节点/三环图）+ 去框实时属性舞台」体验模式的「陈列与卡片」区域。中段精致视觉层次：上方三卡各自内嵌柔和粉紫（浮动工具栏配虚线框吸附）、暖白（暖色/高亮/冷紫贝塞尔节点规则流）与浅蓝（三环辐射居中气泡与轨道头像）交互舞台；下方取消 01/02/03 外边框，左列直连右侧三栏实时属性检视器。构图与层次：三等分白卡内含粉彩阶段画布；下方 0.9 : 1.1 等分比例分栏左为去框数字块、右为属性检视器。交互与动态手感：点击粉彩工具栏、流图节点或轨道头像即时触发独立演示反馈；点击 01/02/03 同步刷新右窗尺寸与用量指标。必须避免：严禁给 01/02/03 行加粗边框盒子，或把粉彩交互舞台退化成小图标平铺卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ecomission-chaosheng-arch-case-bento",
    "title": "正反半圆弧大裁切实景 × 浅色数据 Bento 交替阵",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "半圆弧端面大裁切",
      "1.38 : 1 等分比例",
      "实心浅色卡",
      "镜面翻转双行阵"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:116-121",
    "previewKind": "bp-arch-cutout-bento",
    "ratioHint": "",
    "summary": "首行左半边超大图加左侧约 210 像素半圆切角与右方纯色数据方块对位，次行完全镜面反转结构，展示两组示例内容说明。",
    "layoutSpec": "两行严格错开文字方块与图片位置，卡片内文字上下两端撑开（标题加按钮居上、核心数值指标居下）。",
    "interactionSpec": "点击各浅色卡内白色胶囊按钮立即调取对应条目的示例数据简报。",
    "avoidSpec": "严禁将半圆弧端面大图改回常规小圆角矩形缩略图，失去独有的雕塑流线视觉符号。",
    "prompt": "为 {{target}} 设计一个采用「正反半圆弧大裁切实景 × 浅色数据 Bento 交替阵」体验模式的「陈列与卡片」区域。首行左半边超大图加左侧约 210 像素半圆切角与右方纯色数据方块对位，次行完全镜面反转结构，展示两组示例内容说明。构图与层次：两行严格错开文字方块与图片位置，卡片内文字上下两端撑开（标题加按钮居上、核心数值指标居下）。交互与动态手感：点击各浅色卡内白色胶囊按钮立即调取对应条目的示例数据简报。必须避免：严禁将半圆弧端面大图改回常规小圆角矩形缩略图，失去独有的雕塑流线视觉符号。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-qixu-mini-ruler-plate-viewer",
    "title": "左侧极窄缩略图尺 × 材质色卡单幅图版",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "缩略图尺",
      "单幅图版检视",
      "一键色值复制",
      "手绘荧光划线"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/03-showcase-cards.md:122-127",
    "previewKind": "bp-ruler-plate-viewer",
    "ratioHint": "",
    "summary": "全屏双栏无边框单幅检视器：左侧边缘悬停竖排极窄缩略图尺（当前项标识），右侧以手绘荧光标记线划重点并挂载 5 枚可一键复制的材质色卡。",
    "layoutSpec": "左侧固定约 26 像素宽缩略尺垂直居中，主舞台 1.3 份 : 约 380 像素非对称留白比例，移动端自动隐藏侧尺切换为上下顺畅浏览。",
    "interactionSpec": "支持 ← / → 键盘切帧、点击左侧任意缩略项瞬移定位，点击任一材质色块复制色值并给出轻量状态提示。",
    "avoidSpec": "切勿把右侧信息栏包进厚重白底边框卡片，保持发丝线分隔与高对比度正文排版。",
    "prompt": "为 {{target}} 设计一个采用「左侧极窄缩略图尺 × 材质色卡单幅图版」体验模式的「陈列与卡片」区域。全屏双栏无边框单幅检视器：左侧边缘悬停竖排极窄缩略图尺（当前项标识），右侧以手绘荧光标记线划重点并挂载 5 枚可一键复制的材质色卡。构图与层次：左侧固定约 26 像素宽缩略尺垂直居中，主舞台 1.3 份 : 约 380 像素非对称留白比例，移动端自动隐藏侧尺切换为上下顺畅浏览。交互与动态手感：支持 ← / → 键盘切帧、点击左侧任意缩略项瞬移定位，点击任一材质色块复制色值并给出轻量状态提示。必须避免：切勿把右侧信息栏包进厚重白底边框卡片，保持发丝线分隔与高对比度正文排版。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-qixu-prism-dispersion-trail",
    "title": "RGB 棱镜色散悬停拖尾 × 长按湿边光影晕染",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "RGB 棱镜色散",
      "速度门控拖尾",
      "长按湿边光影",
      "动态图形画布着色器"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:128-133",
    "previewKind": "bp-prism-dispersion",
    "ratioHint": "",
    "summary": "基于动态图形画布（含二维画布动效降级）的光学指针交互：快速划过图版时按速度门控沿运动矢量分离 R/G/B 通道形成 4 种预设色散拖尾模式；长按后从按压坐标有机晕开单色光影渐变图。",
    "layoutSpec": "零多余边框直接挂载于图版覆层，使用精确裁剪至悬停单幅或检视器大图边界，完全不遮挡图注与导航。",
    "interactionSpec": "20 点环形缓冲（移动 >约 10 像素采样），按门控避免轻晃涂抹；支持按钮与快捷键切换四套拖尾模式，长按拖曳实时移动光影原点。",
    "avoidSpec": "切勿用传统的“其他图片变暗压黑”替代光学悬停交互，也不要忽略与无动态图形画布环境的二维画布动效优雅降级。",
    "prompt": "为 {{target}} 设计一个采用「RGB 棱镜色散悬停拖尾 × 长按湿边光影晕染」体验模式的「陈列与卡片」区域。基于动态图形画布（含二维画布动效降级）的光学指针交互：快速划过图版时按速度门控沿运动矢量分离 R/G/B 通道形成 4 种预设色散拖尾模式；长按后从按压坐标有机晕开单色光影渐变图。构图与层次：零多余边框直接挂载于图版覆层，使用精确裁剪至悬停单幅或检视器大图边界，完全不遮挡图注与导航。交互与动态手感：20 点环形缓冲（移动 >约 10 像素采样），按门控避免轻晃涂抹；支持按钮与快捷键切换四套拖尾模式，长按拖曳实时移动光影原点。必须避免：切勿用传统的“其他图片变暗压黑”替代光学悬停交互，也不要忽略与无动态图形画布环境的二维画布动效优雅降级。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-qixu-sheet-strip-morph",
    "title": "二维矩阵 → 横向无限图组长卷形变",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "空间锚点形变",
      "横向无限长卷",
      "分组圆点标记",
      "弹簧插值"
    ],
    "surfaces": [
      "experience",
      "persuade"
    ],
    "styleRegister": "editorial",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:134-139",
    "previewKind": "bp-sheet-strip-morph",
    "ratioHint": "",
    "summary": "以距视口中心最近的图块为空间锚点，将二维错落矩阵平滑弹簧过渡为单行无限横向图组长卷，并在切换分组排序时自动浮现分组圆点锚标。",
    "layoutSpec": "长卷行高锁定视口高度 48%，单帧保持原比例并保留均匀横向留白；分组头标悬浮于对应簇首上方约 30 像素处。",
    "interactionSpec": "点击切换或按 V 键触发形变，当前焦点帧自动对准中央并点亮强调色编号；长卷模式支持鼠标拖拽与纵向滚轮横向滚动。",
    "avoidSpec": "切勿用生硬的瞬间隐藏瞬切两种视图；必须保留每张图版的几何坐标连续插值与锚点对齐。",
    "prompt": "为 {{target}} 设计一个采用「二维矩阵 → 横向无限图组长卷形变」体验模式的「陈列与卡片」区域。以距视口中心最近的图块为空间锚点，将二维错落矩阵平滑弹簧过渡为单行无限横向图组长卷，并在切换分组排序时自动浮现分组圆点锚标。构图与层次：长卷行高锁定视口高度 48%，单帧保持原比例并保留均匀横向留白；分组头标悬浮于对应簇首上方约 30 像素处。交互与动态手感：点击切换或按 V 键触发形变，当前焦点帧自动对准中央并点亮强调色编号；长卷模式支持鼠标拖拽与纵向滚轮横向滚动。必须避免：切勿用生硬的瞬间隐藏瞬切两种视图；必须保留每张图版的几何坐标连续插值与锚点对齐。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-yinjian-proof-sheet-matrix",
    "title": "编号缩略图矩阵 × 悬停压暗聚焦与主色值复制",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "缩略图网格",
      "悬停聚光压暗",
      "色值一键复制",
      "上标等宽编号"
    ],
    "surfaces": [
      "experience",
      "operate",
      "persuade"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:140-145",
    "previewKind": "bp-proof-sheet",
    "ratioHint": "16:9",
    "summary": "剥离白底阴影卡片外壳，让多幅图像按原比例直接铺陈于纸感底面：顶部辅以从 01 起的上标等宽编号，悬停时自动压暗非焦点作品并浮现 4 枚主色芯片，点击即复制色值。",
    "layoutSpec": "4 列与 6 列无缝切换，图片保持真实横竖原比例零裁切；单元格仅留极简底部图注与色条，零冗余边框。",
    "interactionSpec": "鼠标移入任意缩略图，其余项目平滑降至低透明度突出主角；点击色块立即写入剪贴板并在芯片/轻提示处给出已复制反馈。",
    "avoidSpec": "切勿给每张图强制裁成统一 16:9 或套上圆角白底投影卡片，否则瞬间失去档案网格感。",
    "prompt": "为 {{target}} 设计一个采用「编号缩略图矩阵 × 悬停压暗聚焦与主色值复制」体验模式的「陈列与卡片」区域。剥离白底阴影卡片外壳，让多幅图像按原比例直接铺陈于纸感底面：顶部辅以从 01 起的上标等宽编号，悬停时自动压暗非焦点作品并浮现 4 枚主色芯片，点击即复制色值。构图与层次：4 列与 6 列无缝切换，图片保持真实横竖原比例零裁切；单元格仅留极简底部图注与色条，零冗余边框。交互与动态手感：鼠标移入任意缩略图，其余项目平滑降至低透明度突出主角；点击色块立即写入剪贴板并在芯片/轻提示处给出已复制反馈。必须避免：切勿给每张图强制裁成统一 16:9 或套上圆角白底投影卡片，否则瞬间失去档案网格感。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "flexora-zhengshi-sticky-pricing-cascade",
    "title": "递减阶梯四栏线框方案阵列 + 实心强调色顶帽",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "递减阶梯四栏阵",
      "实心强调色顶帽",
      "单像素负边距邻接",
      "3° 底置椭圆按钮"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:146-151",
    "previewKind": "bp-pricing-ladder",
    "ratioHint": "2/3",
    "summary": "极具空间节奏的多档方案排列方式：四组线框表格自带统一实心顶条标题帽，并以约 64 像素等级递减向右下角阶梯下落排布，实现清晰又富韵律的方案对比。",
    "layoutSpec": "四栏采用邻接边框合并，使垂直交界维持锐利单像素；第 2/3/4 栏分别下沉约 64 像素 / 约 128 像素 / 约 192 像素拉开阶梯层差。",
    "interactionSpec": "支持点击任意档位倾斜椭圆按钮切换激活高亮对比帽色并即时更新当前选定项。",
    "avoidSpec": "严禁将递减阶梯拉齐成普通平头四列并排框，破坏整块方案区的动态韵律。",
    "prompt": "为 {{target}} 设计一个采用「递减阶梯四栏线框方案阵列 + 实心强调色顶帽」体验模式的「陈列与卡片」区域。极具空间节奏的多档方案排列方式：四组线框表格自带统一实心顶条标题帽，并以约 64 像素等级递减向右下角阶梯下落排布，实现清晰又富韵律的方案对比。构图与层次：四栏采用邻接边框合并，使垂直交界维持锐利单像素；第 2/3/4 栏分别下沉约 64 像素 / 约 128 像素 / 约 192 像素拉开阶梯层差。交互与动态手感：支持点击任意档位倾斜椭圆按钮切换激活高亮对比帽色并即时更新当前选定项。必须避免：严禁将递减阶梯拉齐成普通平头四列并排框，破坏整块方案区的动态韵律。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "growth-haus-yeshi-pine-footer",
    "title": "网格订阅表单框 × 深色方格波浪圆角页脚",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "深色方格表单卡",
      "药丸内嵌按钮",
      "顶部大圆角底框",
      "虚线印章图形"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:152-157",
    "previewKind": "bp-grid-footer-form",
    "ratioHint": "1.2:0.8",
    "summary": "上方采用深色网格大圆角框嵌入微倾人物肖像与药丸内嵌提交按钮；下方无缝转入深色方格收口舞台，并托起一个顶部大圆角的纸感浅色实体底框，集成印章纹样与巨型底边缘字标占位。",
    "layoutSpec": "深色盒内 1.2 : 0.8 等分比例；深色区底端内套纸感浅色箱，底层压入截边大字标。",
    "interactionSpec": "输入邮箱提交订阅即反馈成功提示；完整保留手写印章纹样的视觉细节。",
    "avoidSpec": "严禁省略深色终章网格托起圆角浅色页脚盒的双层容器结构。",
    "prompt": "为 {{target}} 设计一个采用「网格订阅表单框 × 深色方格波浪圆角页脚」体验模式的「陈列与卡片」区域。上方采用深色网格大圆角框嵌入微倾人物肖像与药丸内嵌提交按钮；下方无缝转入深色方格收口舞台，并托起一个顶部大圆角的纸感浅色实体底框，集成印章纹样与巨型底边缘字标占位。构图与层次：深色盒内 1.2 : 0.8 等分比例；深色区底端内套纸感浅色箱，底层压入截边大字标。交互与动态手感：输入邮箱提交订阅即反馈成功提示；完整保留手写印章纹样的视觉细节。必须避免：严禁省略深色终章网格托起圆角浅色页脚盒的双层容器结构。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "growth-haus-yeshi-sticky-bubbles",
    "title": "吸附停留声明大字叠层 + 倾斜硬阴影气泡流",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "吸附停留叠压视差",
      "倾斜硬阴影气泡",
      "干净裁切约束",
      "云朵贴纸焦点词"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/03-showcase-cards.md:158-163",
    "previewKind": "bp-sticky-bubbles",
    "ratioHint": "",
    "summary": "在父层严守画框内干净裁切的前提下，让硕大灰调声明文字粘滞停留在视口黄金区，使三枚不同左右倾斜角、自带 2 像素黑框硬阴影的气泡卡片顺滑上浮穿过并与标题产生叠压趣味。",
    "layoutSpec": "居中吸附停留标题设于视口中段，错落左/右/中对齐的约 350 像素气泡卡分列其下。",
    "interactionSpec": "滚动页面直观体验粘滞叠压；点击任意倾斜气泡即时在标题下方亮出对应说明。",
    "avoidSpec": "严禁用画框内干净裁切杀死吸附停留特性，也不得把倾角气泡对齐拉直排成三联方格。",
    "prompt": "为 {{target}} 设计一个采用「吸附停留声明大字叠层 + 倾斜硬阴影气泡流」体验模式的「陈列与卡片」区域。在父层严守画框内干净裁切的前提下，让硕大灰调声明文字粘滞停留在视口黄金区，使三枚不同左右倾斜角、自带 2 像素黑框硬阴影的气泡卡片顺滑上浮穿过并与标题产生叠压趣味。构图与层次：居中吸附停留标题设于视口中段，错落左/右/中对齐的约 350 像素气泡卡分列其下。交互与动态手感：滚动页面直观体验粘滞叠压；点击任意倾斜气泡即时在标题下方亮出对应说明。必须避免：严禁用画框内干净裁切杀死吸附停留特性，也不得把倾角气泡对齐拉直排成三联方格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "habitline-yuxi-flanked-phone-stage",
    "title": "发光图标与实拍图对称护持 · 居中手机样机切换台",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "居中手机样机舞台",
      "发光图标护翼",
      "非对称景深实拍图锚",
      "双状态实时切换"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:164-169",
    "previewKind": "bp-flanked-phone",
    "ratioHint": "",
    "summary": "提取中段极具巧思的“设备中心放射阵”：居中一台手机样机（含顶部胶囊开孔与金属边框细节）内设双模式实时切换（两组示例状态名称），左右对称悬浮两枚带暖色微光的方圆图标与两幅真实生活切片图。",
    "layoutSpec": "样机框宽约 310 像素、金属外框与顶部开孔细节；左右护翼共 6 个分散锚点错落分布于浅色画布。",
    "interactionSpec": "点击样机内外模式按钮即时重构屏幕内的卡片内容、波纹/音频条长度与进度数值。",
    "avoidSpec": "严禁将左右护翼元素挤进手机下方单调三列网格，导致整屏失焦平庸。",
    "prompt": "为 {{target}} 设计一个采用「发光图标与实拍图对称护持 · 居中手机样机切换台」体验模式的「陈列与卡片」区域。提取中段极具巧思的“设备中心放射阵”：居中一台手机样机（含顶部胶囊开孔与金属边框细节）内设双模式实时切换（两组示例状态名称），左右对称悬浮两枚带暖色微光的方圆图标与两幅真实生活切片图。构图与层次：样机框宽约 310 像素、金属外框与顶部开孔细节；左右护翼共 6 个分散锚点错落分布于浅色画布。交互与动态手感：点击样机内外模式按钮即时重构屏幕内的卡片内容、波纹/音频条长度与进度数值。必须避免：严禁将左右护翼元素挤进手机下方单调三列网格，导致整屏失焦平庸。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "hazel-chenmo-borderless-era-works",
    "title": "巨幅年代数字头标 + 零盒框直角 2×2 作品网格",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "约 6 倍基准字号巨幅年代标",
      "0 像素零圆角直角图",
      "双槽极简图注",
      "纯无盒开放美学"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:170-175",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "2×2",
    "summary": "左上角用高达约 6.2 倍基准字号的黑体年份跨度对称右上角斜体微标；下方四部作品严守零圆角、零阴影、零外框纪律，图下只落“左粗题名 + 右斜体类别”。",
    "layoutSpec": "2×2 网格行列间距约 44 像素×约 28 像素，卡片外圈无背景填充、无边框、无内边距；图片内侧禁止叠放任何标签或按钮。",
    "interactionSpec": "悬停图片产生克制的 1.035× 微推，在静谧网格编排感中体现触觉回应。",
    "avoidSpec": "严禁给四部作品加约 16 像素圆角、灰色底板或左上角贴分类浮层标签。",
    "prompt": "为 {{target}} 设计一个采用「巨幅年代数字头标 + 零盒框直角 2×2 作品网格」体验模式的「陈列与卡片」区域。左上角用高达约 6.2 倍基准字号的黑体年份跨度对称右上角斜体微标；下方四部作品严守零圆角、零阴影、零外框纪律，图下只落“左粗题名 + 右斜体类别”。构图与层次：2×2 网格行列间距约 44 像素×约 28 像素，卡片外圈无背景填充、无边框、无内边距；图片内侧禁止叠放任何标签或按钮。交互与动态手感：悬停图片产生克制的 1.035× 微推，在静谧网格编排感中体现触觉回应。必须避免：严禁给四部作品加约 16 像素圆角、灰色底板或左上角贴分类浮层标签。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "longeva-biomarker-sample-card",
    "title": "四条并行水平进度条数据卡 + 重叠头像栈 + 独立行动横幅",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "四条并行动态进度条",
      "重叠圆形头像栈",
      "数据卡切换",
      "全宽行动横幅"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:176-181",
    "previewKind": "bp-progress-bars-stack",
    "ratioHint": "0.9:1.1",
    "summary": "左侧展示 4 个示例数据点与重叠圆头像栈（配示例计数），右侧亮白数据卡同步绘制 4 条可实时过渡重绘宽度的水平进度条（4 项示例指标名）及关键指标高亮槽，下方衔接横跨整版的行动横幅。",
    "layoutSpec": "0.9 : 1.1 等分比例分栏报告面板下方承接满宽行动条，面板内四条进度轨以暖色与冷色交替标示。",
    "interactionSpec": "点击右上角两档示例场景选项即时触发四条水平进度条宽度的丝滑过渡重绘与结果指标更新。",
    "avoidSpec": "严禁退化为一次只显示 1 个数字的单值黑卡，必须还原 4 项指标同屏比例条对照形态。",
    "prompt": "为 {{target}} 设计一个采用「四条并行水平进度条数据卡 + 重叠头像栈 + 独立行动横幅」体验模式的「陈列与卡片」区域。左侧展示 4 个示例数据点与重叠圆头像栈（配示例计数），右侧亮白数据卡同步绘制 4 条可实时过渡重绘宽度的水平进度条（4 项示例指标名）及关键指标高亮槽，下方衔接横跨整版的行动横幅。构图与层次：0.9 : 1.1 等分比例分栏报告面板下方承接满宽行动条，面板内四条进度轨以暖色与冷色交替标示。交互与动态手感：点击右上角两档示例场景选项即时触发四条水平进度条宽度的丝滑过渡重绘与结果指标更新。必须避免：严禁退化为一次只显示 1 个数字的单值黑卡，必须还原 4 项指标同屏比例条对照形态。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "lxl-nightbreeze-spotlight-deck",
    "title": "全出血焦点海报 × 右下白卡叠层切换器",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "全出血海报",
      "白卡叠层切换",
      "进度条指示",
      "高对比暗幕"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:182-187",
    "previewKind": "bp-spotlight-deck",
    "ratioHint": "",
    "summary": "全屏沉浸海报居中叠放暖色强调巨幅主标题，左下保留手写引题与副信息，右下放置带堆叠纸片阴影的白色缩略图切换卡与高饱和强调色进度条。",
    "layoutSpec": "海报占满视口整屏高度，径向暗幕确保中心大字与角落文案清晰可读；右下切换卡固定宽度约 310 像素。",
    "interactionSpec": "点击白卡或底部进度短条切换 3 个重点条目，同步更新底图、主标题与下一项预览缩略图。",
    "avoidSpec": "严禁把海报缩进圆角卡片网格或丢失底部渐变暗幕导致文字不可读。",
    "prompt": "为 {{target}} 设计一个采用「全出血焦点海报 × 右下白卡叠层切换器」体验模式的「陈列与卡片」区域。全屏沉浸海报居中叠放暖色强调巨幅主标题，左下保留手写引题与副信息，右下放置带堆叠纸片阴影的白色缩略图切换卡与高饱和强调色进度条。构图与层次：海报占满视口整屏高度，径向暗幕确保中心大字与角落文案清晰可读；右下切换卡固定宽度约 310 像素。交互与动态手感：点击白卡或底部进度短条切换 3 个重点条目，同步更新底图、主标题与下一项预览缩略图。必须避免：严禁把海报缩进圆角卡片网格或丢失底部渐变暗幕导致文字不可读。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "margaux-hart-wenyu-double-offer-cards",
    "title": "上沿破框倾斜相纸卡双层细框方案卡 × 暖调暗色毛玻璃步骤方阵",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "内缩双层细线外框",
      "破框上悬白边相纸卡",
      "深色磨砂玻璃步骤",
      "锐角线框"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深青",
      "深黑"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/03-showcase-cards.md:188-193",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "",
    "summary": "上方将浅色、深青、深黑三档锐角线框方案卡做出内缩 7 像素双层描边，并让倾斜白边相纸卡像书签般半挂出卡片上边框；下方切入暖调暗色光影质感底图配磨砂玻璃步骤方块。",
    "layoutSpec": "每张卡片上方留出供破框相纸卡居中负偏悬垂的空间，保留极强编辑排布感。",
    "interactionSpec": "点击三档双边框选择钮即在顶部联动回显对应档位说明与匹配建议。",
    "avoidSpec": "严禁给这组锐角卡片滥加约 24 像素大圆角阴影或把上悬相纸卡压进框内变成普通封面图。",
    "prompt": "为 {{target}} 设计一个采用「上沿破框倾斜相纸卡双层细框方案卡 × 暖调暗色毛玻璃步骤方阵」体验模式的「陈列与卡片」区域。上方将浅色、深青、深黑三档锐角线框方案卡做出内缩 7 像素双层描边，并让倾斜白边相纸卡像书签般半挂出卡片上边框；下方切入暖调暗色光影质感底图配磨砂玻璃步骤方块。构图与层次：每张卡片上方留出供破框相纸卡居中负偏悬垂的空间，保留极强编辑排布感。交互与动态手感：点击三档双边框选择钮即在顶部联动回显对应档位说明与匹配建议。必须避免：严禁给这组锐角卡片滥加约 24 像素大圆角阴影或把上悬相纸卡压进框内变成普通封面图。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "markfolio-keygrid-aura-bento-pad",
    "title": "1+3 多向呼吸角光拼图 × 可点击三层 6 键实时测试台",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "1+3 非对称拼图",
      "多向呼吸角光",
      "三层实时键位测试",
      "焦点层联动"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:194-199",
    "previewKind": "bp-keypad-bento",
    "ratioHint": "",
    "summary": "能力板块的 1+3 非对称节奏与角落微光呼吸质感：左侧通高暗盒内嵌 3 层 6 键实时点击测试矩阵，右侧跨两列宽盒演示焦点切层联动与 2 格紧凑参数卡，四张卡分别从左上/右上/左下/右下注入低饱和缓慢呼吸光晕。",
    "layoutSpec": "左列通高 + 右列宽卡跨 2 栏下接 2 枚等宽短卡，禁止塌缩为 4 枚同高同款卡片。",
    "interactionSpec": "切换模式胶囊或层按钮即时重写 6 键阵列标签，点击任意按键格回显触发回执。",
    "avoidSpec": "严禁给四张卡做相同均分面积与同向单一描边。",
    "prompt": "为 {{target}} 设计一个采用「1+3 多向呼吸角光拼图 × 可点击三层 6 键实时测试台」体验模式的「陈列与卡片」区域。能力板块的 1+3 非对称节奏与角落微光呼吸质感：左侧通高暗盒内嵌 3 层 6 键实时点击测试矩阵，右侧跨两列宽盒演示焦点切层联动与 2 格紧凑参数卡，四张卡分别从左上/右上/左下/右下注入低饱和缓慢呼吸光晕。构图与层次：左列通高 + 右列宽卡跨 2 栏下接 2 枚等宽短卡，禁止塌缩为 4 枚同高同款卡片。交互与动态手感：切换模式胶囊或层按钮即时重写 6 键阵列标签，点击任意按键格回显触发回执。必须避免：严禁给四张卡做相同均分面积与同向单一描边。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "markfolio-yanzhi-asymmetric-mosaic",
    "title": "1 + 3 非对称系统架构拼图与实时设计令牌校验卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "1+3 非对称拼图",
      "内置令牌预览槽",
      "拒绝均等方格卡",
      "一键主题切换验证"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:200-205",
    "previewKind": "bp-asymmetric-mosaic",
    "ratioHint": "2列",
    "summary": "左侧一张纵跨两行的长卡承担设计令牌变量与对比度检测预览，右侧拆分为顶部宽卡 + 底部两枚高对比小方卡，形成视觉比例高低错落感，直接规避平庸的四等分网格。",
    "layoutSpec": "2 列栅格，左卡显式声明；右侧下层由内部子网一分为二，严守深暗高对比。",
    "interactionSpec": "点击左卡内「切换高对比暖色令牌组」按键，实时联动更新内置色块芯片与十六进制代码输出。",
    "avoidSpec": "严禁改回两行两列的均等四方卡网格或丢失内部真实代码变量展示。",
    "prompt": "为 {{target}} 设计一个采用「1 + 3 非对称系统架构拼图与实时设计令牌校验卡」体验模式的「陈列与卡片」区域。左侧一张纵跨两行的长卡承担设计令牌变量与对比度检测预览，右侧拆分为顶部宽卡 + 底部两枚高对比小方卡，形成视觉比例高低错落感，直接规避平庸的四等分网格。构图与层次：2 列栅格，左卡显式声明；右侧下层由内部子网一分为二，严守深暗高对比。交互与动态手感：点击左卡内「切换高对比暖色令牌组」按键，实时联动更新内置色块芯片与十六进制代码输出。必须避免：严禁改回两行两列的均等四方卡网格或丢失内部真实代码变量展示。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "moremud-mudline-3d-sculpt-thesis",
    "title": "实时 3D 镜面液态雕塑画布 × 三点切换观点主张卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "实时 3D 镜面流体雕塑",
      "鼠标倾斜视差高光",
      "三点观点切换卡",
      "纯白留白"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:206-211",
    "previewKind": "bp-liquid-sculpt",
    "ratioHint": "1:1",
    "summary": "补齐核心视觉高潮：纯白留白底面上左侧实时画布绘制带多层高光镜面反射与柔和投影的深色液态雕塑，随鼠标移动产生实时倾斜视差与流体涌动；右侧灰底圆角大卡内以底缘 3 枚圆点导航切阅长文观点。",
    "layoutSpec": "1 : 1 对开格局，右侧宣言框采用无边框大圆角与左侧高对比深色高光实体产生硬朗材质张力。",
    "interactionSpec": "移动指针即时偏转液态雕塑几何倾角与高光位置，点按圆点或「下一篇观点」切换三则示例观点。",
    "avoidSpec": "严禁使用死板静态图片切图敷衍替代实时立体高光液态交互雕塑。",
    "prompt": "为 {{target}} 设计一个采用「实时 3D 镜面液态雕塑画布 × 三点切换观点主张卡」体验模式的「陈列与卡片」区域。补齐核心视觉高潮：纯白留白底面上左侧实时画布绘制带多层高光镜面反射与柔和投影的深色液态雕塑，随鼠标移动产生实时倾斜视差与流体涌动；右侧灰底圆角大卡内以底缘 3 枚圆点导航切阅长文观点。构图与层次：1 : 1 对开格局，右侧宣言框采用无边框大圆角与左侧高对比深色高光实体产生硬朗材质张力。交互与动态手感：移动指针即时偏转液态雕塑几何倾角与高光位置，点按圆点或「下一篇观点」切换三则示例观点。必须避免：严禁使用死板静态图片切图敷衍替代实时立体高光液态交互雕塑。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "northeasttomato-cannery-faq-modal",
    "title": "手风琴展开问答 + 高反差直联表单区",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "0 → 1 零抖折叠",
      "高饱和暖色收口",
      "直联表单",
      "双色高对比"
    ],
    "surfaces": [
      "persuade",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:212-217",
    "previewKind": "value-faq-accordion",
    "ratioHint": "",
    "summary": "将高频问答清单与高冲击力高饱和暖色直联表单同屏并置，通过极简 0 → 1 丝滑折叠动画消除长文压迫感。",
    "layoutSpec": "左 1.05 份浅色质感问答行 + 右 0.95 份满底圆角表单盒。",
    "interactionSpec": "点击问题条平滑展开/收起底层解析，提交右侧表单即刻展示成功反馈。",
    "avoidSpec": "严禁把结语高饱和暖色块淡化回平庸灰白卡片。",
    "prompt": "为 {{target}} 设计一个采用「手风琴展开问答 + 高反差直联表单区」体验模式的「陈列与卡片」区域。将高频问答清单与高冲击力高饱和暖色直联表单同屏并置，通过极简 0 → 1 丝滑折叠动画消除长文压迫感。构图与层次：左 1.05 份浅色质感问答行 + 右 0.95 份满底圆角表单盒。交互与动态手感：点击问题条平滑展开/收起底层解析，提交右侧表单即刻展示成功反馈。必须避免：严禁把结语高饱和暖色块淡化回平庸灰白卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-chuyin-safezone-specimen",
    "title": "中央保护安全区 × 四角分槽图块云（防图片遮挡压字）",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "防撞车中央安全区",
      "四角分槽图块云",
      "指针视差景深",
      "规格点选读数"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:218-223",
    "previewKind": "bp-safezone-quad",
    "ratioHint": "4:3",
    "summary": "针对浮动图块直接压字撞车的瑕疵做架构级修正：以三行三列显式网格在中央划分带 1 像素细框保护的主标题安全区，四张 4:3 纸感纹理图块稳固分配至四个象限角槽，兼顾指针微视差景深与点击检视示例规格参数。",
    "layoutSpec": "显式声明保护核心文字框，四角分守确保任意桌面/移动端宽度均不发生图压字。",
    "interactionSpec": "指针移入触发分系数轻微空间景深错动；点击任意角槽图块切换强调色聚焦边界并于中央安全框即时更新示例规格参数。",
    "avoidSpec": "严禁改用自由百分比定位让卡片在高宽比变化时重新叠压到中央标题之上。",
    "prompt": "为 {{target}} 设计一个采用「中央保护安全区 × 四角分槽图块云（防图片遮挡压字）」体验模式的「陈列与卡片」区域。针对浮动图块直接压字撞车的瑕疵做架构级修正：以三行三列显式网格在中央划分带 1 像素细框保护的主标题安全区，四张 4:3 纸感纹理图块稳固分配至四个象限角槽，兼顾指针微视差景深与点击检视示例规格参数。构图与层次：显式声明保护核心文字框，四角分守确保任意桌面/移动端宽度均不发生图压字。交互与动态手感：指针移入触发分系数轻微空间景深错动；点击任意角槽图块切换强调色聚焦边界并于中央安全框即时更新示例规格参数。必须避免：严禁改用自由百分比定位让卡片在高宽比变化时重新叠压到中央标题之上。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-yingjie-safezone-frames",
    "title": "全景 2×2 无限无缝视差拖拽图块云 × 呼吸打字机中心区",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "2×2 无缝无限平铺",
      "0.06 指数弹簧阻尼",
      "悬停随动微视差",
      "打字机标题轮替"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:224-229",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "2×2",
    "summary": "完整直接操控机制：10 张图块按 1522×1238 蓝图以 2×2 无缝取模平铺（40 帧），任意区域按住即可全景自由拖拽；内置 0.06 指数弹簧阻尼、单图独立速度滞后视差、0.6 鼠标跟随呼吸微移、按压微放大及居中打字机标语。",
    "layoutSpec": "全幕（移动端保留），图块在中心打字机背后丝滑流动且无僵硬边框或硬墙截断。",
    "interactionSpec": "鼠标经过触发画幅内部平滑潜移与整体深度视差；按住拖拽即刻全向丝滑滑移并产生层次速度差；轻点（<6 像素）直开条目详情。",
    "avoidSpec": "严禁退化为僵硬限位平推或只移动单张图、不响应按图开拖的静态拼贴。",
    "prompt": "为 {{target}} 设计一个采用「全景 2×2 无限无缝视差拖拽图块云 × 呼吸打字机中心区」体验模式的「陈列与卡片」区域。完整直接操控机制：10 张图块按 1522×1238 蓝图以 2×2 无缝取模平铺（40 帧），任意区域按住即可全景自由拖拽；内置 0.06 指数弹簧阻尼、单图独立速度滞后视差、0.6 鼠标跟随呼吸微移、按压微放大及居中打字机标语。构图与层次：全幕（移动端保留），图块在中心打字机背后丝滑流动且无僵硬边框或硬墙截断。交互与动态手感：鼠标经过触发画幅内部平滑潜移与整体深度视差；按住拖拽即刻全向丝滑滑移并产生层次速度差；轻点（<6 像素）直开条目详情。必须避免：严禁退化为僵硬限位平推或只移动单张图、不响应按图开拖的静态拼贴。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "pluto-jiwei-staggered-works-services",
    "title": "2 列错落画幅作品集 + 巨字跑马灯与通栏能力横条",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "2 列错落画幅",
      "状态磨砂胶囊",
      "通栏横条",
      "全宽巨字跑马灯"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:230-235",
    "previewKind": "showcase-horizontal-rail",
    "ratioHint": "4:3",
    "summary": "采用 2 列非对称错落画幅（4:3 / 4:4.8 / 16:10 / 5:4.3，配状态磨砂胶囊、左题右等宽说明条目），紧接全宽跑马灯与 4 条通栏横排堆叠能力带（编号 | 标题与等宽正文 | 约 184 像素正方实拍 | 包含列表）。",
    "layoutSpec": "上区 2 列非等高图片产生高低交错节奏，下区每条横带横跨全宽四分栏（编号 + 文案 + 方图 + 包含列表），未选中呈低对比半透明。",
    "interactionSpec": "点击或悬停任意横行立即将不透明度拉满至 100%，清晰突出当前选定内容模块。",
    "avoidSpec": "严禁将所有图片拉齐为单一 16:9 高度或把通栏横条塞进窄侧栏表格。",
    "prompt": "为 {{target}} 设计一个采用「2 列错落画幅作品集 + 巨字跑马灯与通栏能力横条」体验模式的「陈列与卡片」区域。采用 2 列非对称错落画幅（4:3 / 4:4.8 / 16:10 / 5:4.3，配状态磨砂胶囊、左题右等宽说明条目），紧接全宽跑马灯与 4 条通栏横排堆叠能力带（编号 | 标题与等宽正文 | 约 184 像素正方实拍 | 包含列表）。构图与层次：上区 2 列非等高图片产生高低交错节奏，下区每条横带横跨全宽四分栏（编号 + 文案 + 方图 + 包含列表），未选中呈低对比半透明。交互与动态手感：点击或悬停任意横行立即将不透明度拉满至 100%，清晰突出当前选定内容模块。必须避免：严禁将所有图片拉齐为单一 16:9 高度或把通栏横条塞进窄侧栏表格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "provence-trio-space-inspector",
    "title": "多类目下划线切换 + 材质色片检视器",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "发丝线下划线切换项",
      "三组类目切换",
      "材质色片芯片",
      "无框排印"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:236-241",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "",
    "summary": "用一条极细水平线上的大字衬线选项卡在 3 个示例类别名称间切换主图视角与说明文字，下方轻点色片圆点即可检视多项示例规格参数。",
    "layoutSpec": "顶部单条 1 像素底线导航，主体 1.15 份实景照片 + 0.85 份无边框说明与色片圆点行。",
    "interactionSpec": "切换类目时重置色片索引并更新全幅图；点选不同材质色片按钮实时展示对应细节注解。",
    "avoidSpec": "严禁把右侧说明文本塞进厚边框高阴影卡片里。",
    "prompt": "为 {{target}} 设计一个采用「多类目下划线切换 + 材质色片检视器」体验模式的「陈列与卡片」区域。用一条极细水平线上的大字衬线选项卡在 3 个示例类别名称间切换主图视角与说明文字，下方轻点色片圆点即可检视多项示例规格参数。构图与层次：顶部单条 1 像素底线导航，主体 1.15 份实景照片 + 0.85 份无边框说明与色片圆点行。交互与动态手感：切换类目时重置色片索引并更新全幅图；点选不同材质色片按钮实时展示对应细节注解。必须避免：严禁把右侧说明文本塞进厚边框高阴影卡片里。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "saucy-rig-juqi-stub-schedule",
    "title": "深色穿孔虚线票根切换器 × 三色散落倾斜标签贴纸卡片",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "打孔虚线票根行",
      "扇形边纸签",
      "散落倾斜标签胶囊",
      "深色高反差高亮行"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/03-showcase-cards.md:242-247",
    "previewKind": "showcase-masonry",
    "ratioHint": "3列",
    "summary": "上方将日期排期做成长条形打孔虚线票根式列表行，点击切换高亮整行并刷新下方分组信息；下方浅色区域通过三张不同底色的卡片内错落堆积各种倾角的标签胶囊贴纸展现分组层次。",
    "layoutSpec": "左约 280 像素说明栏配扇形边信息卡，右 1 份虚线分栏按钮行；下区 3 列方格内部靠底灵活堆栈倾角标签。",
    "interactionSpec": "点选多日切换项即时将对应行点亮为高亮强调色底并回显对应详情内容。",
    "avoidSpec": "严禁把穿孔票根压成冰冷普通表格，也不得把三色分组区里的散落小标签摆成规整死板清单。",
    "prompt": "为 {{target}} 设计一个采用「深色穿孔虚线票根切换器 × 三色散落倾斜标签贴纸卡片」体验模式的「陈列与卡片」区域。上方将日期排期做成长条形打孔虚线票根式列表行，点击切换高亮整行并刷新下方分组信息；下方浅色区域通过三张不同底色的卡片内错落堆积各种倾角的标签胶囊贴纸展现分组层次。构图与层次：左约 280 像素说明栏配扇形边信息卡，右 1 份虚线分栏按钮行；下区 3 列方格内部靠底灵活堆栈倾角标签。交互与动态手感：点选多日切换项即时将对应行点亮为高亮强调色底并回显对应详情内容。必须避免：严禁把穿孔票根压成冰冷普通表格，也不得把三色分组区里的散落小标签摆成规整死板清单。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-portapu-stack-promises",
    "title": "四层分层架构等轴测叠栈 × 点阵规范参数卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "四层等轴测栈",
      "默认首屏参数卡",
      "高复用架构拆解",
      "触屏层切换标签"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:248-253",
    "previewKind": "bp-isometric-stack",
    "ratioHint": "1.15:0.85",
    "summary": "左侧四层立体线框依次对应四个示例层级名称，右侧点阵规格卡默认即展开第 01 层数据并配合移动端胶囊页签，彻底避免空白等待。",
    "layoutSpec": "1.15 : 0.85 等分比例非对称布局，右卡保留独立约 16 像素点阵底纹与 3 像素左强调色边界，上方嵌快捷标签。",
    "interactionSpec": "悬停或点击立体层级与顶部按钮即高亮强调色边顶面，并同步更新右侧多组示例指标与说明。",
    "avoidSpec": "严禁保留未悬停前右栏空白（初始闲置）状态，或混入无关行业术语。",
    "prompt": "为 {{target}} 设计一个采用「四层分层架构等轴测叠栈 × 点阵规范参数卡」体验模式的「陈列与卡片」区域。左侧四层立体线框依次对应四个示例层级名称，右侧点阵规格卡默认即展开第 01 层数据并配合移动端胶囊页签，彻底避免空白等待。构图与层次：1.15 : 0.85 等分比例非对称布局，右卡保留独立约 16 像素点阵底纹与 3 像素左强调色边界，上方嵌快捷标签。交互与动态手感：悬停或点击立体层级与顶部按钮即高亮强调色边顶面，并同步更新右侧多组示例指标与说明。必须避免：严禁保留未悬停前右栏空白（初始闲置）状态，或混入无关行业术语。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-voltframe-isometric-layer-deck",
    "title": "四层等轴测堆叠栈 × 实时点阵规格参数卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "四层等轴测立体栈",
      "实时点阵参数卡",
      "强调色发丝引线",
      "移动端层切换按钮"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:254-259",
    "previewKind": "bp-isometric-stack",
    "ratioHint": "1.15:0.85",
    "summary": "左侧四层等轴测线框堆叠金字塔与右侧细点阵参数卡实时联动，修正默认无选中导致右栏空白的缺点，初始即锁定显示第 01 层，触屏端同时提供紧凑层级按钮切换。",
    "layoutSpec": "1.15 : 0.85 等分比例非对称分割，右卡内嵌独立约 16 像素点阵与 3 像素左强调色边界，右上叠置低透明巨字层号水印。",
    "interactionSpec": "鼠标悬停或点击等轴测叠层任意一层，同步高亮强调色顶面轮廓与右侧引线，实时切换 4 格规格参数与底部页签。",
    "avoidSpec": "严禁去掉初始默认选中的第一层数据导致右栏初始空白，或用普通 2D 列表卡片替代等轴测立体交互。",
    "prompt": "为 {{target}} 设计一个采用「四层等轴测堆叠栈 × 实时点阵规格参数卡」体验模式的「陈列与卡片」区域。左侧四层等轴测线框堆叠金字塔与右侧细点阵参数卡实时联动，修正默认无选中导致右栏空白的缺点，初始即锁定显示第 01 层，触屏端同时提供紧凑层级按钮切换。构图与层次：1.15 : 0.85 等分比例非对称分割，右卡内嵌独立约 16 像素点阵与 3 像素左强调色边界，右上叠置低透明巨字层号水印。交互与动态手感：鼠标悬停或点击等轴测叠层任意一层，同步高亮强调色顶面轮廓与右侧引线，实时切换 4 格规格参数与底部页签。必须避免：严禁去掉初始默认选中的第一层数据导致右栏初始空白，或用普通 2D 列表卡片替代等轴测立体交互。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "teepin-xianying-craft-layer-deck",
    "title": "四步流程等轴测叠栈 × 右侧点阵规格参数卡",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "四步流程栈",
      "点阵规格参数卡",
      "高复用流程卡",
      "移动端切层标签"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:260-265",
    "previewKind": "bp-isometric-stack",
    "ratioHint": "1.15:0.85",
    "summary": "左侧以四层立体线框叠栈可视化呈现四个示例步骤名称（步骤 01–04）；右侧实时联动约 16 像素点阵规格参数卡并默认首屏展开第 01 层，兼容桌面点击与移动端胶囊切换。",
    "layoutSpec": "1.15 : 0.85 等分比例非对称分割，矢量图形预留右侧文字安全区不压线；右卡配 3 像素左强调色蜡笔质感饰边及 2×2 核心规格参数格。",
    "interactionSpec": "悬停或点击等轴测叠层或顶部按钮，高亮对应层顶面轮廓并同步更新步骤说明与四格规格标准。",
    "avoidSpec": "严禁留空默认右栏参数卡导致初始态失衡，或放回晦涩难复用的无关行业术语。",
    "prompt": "为 {{target}} 设计一个采用「四步流程等轴测叠栈 × 右侧点阵规格参数卡」体验模式的「陈列与卡片」区域。左侧以四层立体线框叠栈可视化呈现四个示例步骤名称（步骤 01–04）；右侧实时联动约 16 像素点阵规格参数卡并默认首屏展开第 01 层，兼容桌面点击与移动端胶囊切换。构图与层次：1.15 : 0.85 等分比例非对称分割，矢量图形预留右侧文字安全区不压线；右卡配 3 像素左强调色蜡笔质感饰边及 2×2 核心规格参数格。交互与动态手感：悬停或点击等轴测叠层或顶部按钮，高亮对应层顶面轮廓并同步更新步骤说明与四格规格标准。必须避免：严禁留空默认右栏参数卡导致初始态失衡，或放回晦涩难复用的无关行业术语。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ui8-bento-pass-banner",
    "title": "暗调渐变 Bento 订阅方案横幅（年/月切换三档定价）",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "暗调 Bento 容器",
      "冷色径向光晕",
      "年付折算切换",
      "三档方案聚焦"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:266-271",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "3列",
    "summary": "以柔和渐变光晕托底的 Bento 大容器：顶部胶囊开关实时切换年付/月付计费偏好，内嵌三档方案卡并支持点选高亮对比。",
    "layoutSpec": "外层约 26 像素大圆角渐变 Bento 容器包裹标题与计费胶囊切换器，内嵌 3 列等宽阶梯方案卡。",
    "interactionSpec": "切换按年/按月胶囊实时重算三档价格，点击任意方案卡即时高亮冷色强调边框与微浮起反馈。",
    "avoidSpec": "严禁做成白底常规价目表从而失去暗调高级质感。",
    "prompt": "为 {{target}} 设计一个采用「暗调渐变 Bento 订阅方案横幅（年/月切换三档定价）」体验模式的「陈列与卡片」区域。以柔和渐变光晕托底的 Bento 大容器：顶部胶囊开关实时切换年付/月付计费偏好，内嵌三档方案卡并支持点选高亮对比。构图与层次：外层约 26 像素大圆角渐变 Bento 容器包裹标题与计费胶囊切换器，内嵌 3 列等宽阶梯方案卡。交互与动态手感：切换按年/按月胶囊实时重算三档价格，点击任意方案卡即时高亮冷色强调边框与微浮起反馈。必须避免：严禁做成白底常规价目表从而失去暗调高级质感。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ui8-typepress-bento-pass",
    "title": "暗调渐变 Bento 订阅方案横幅（年付实时折算与三档高亮）",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "暗调 Bento 大盒",
      "冷色×暖色径向光",
      "年付折算切换",
      "三档方案聚焦"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:272-277",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "3列",
    "summary": "采用径向渐变托底的 Bento 订阅方案横幅，集成年付/月付动态折算器与三档方案高亮交互，内嵌三列等宽阶梯方案卡。",
    "layoutSpec": "外层约 26 像素圆角渐变 Bento 容器包裹标题与开关胶囊，内嵌 3 列等宽阶梯方案卡。",
    "interactionSpec": "切换按年计费（含示例折扣文案）与按月计费，动态重算三档价格；点击任意方案卡高亮选中。",
    "avoidSpec": "严禁回退为普通白底定价表格。",
    "prompt": "为 {{target}} 设计一个采用「暗调渐变 Bento 订阅方案横幅（年付实时折算与三档高亮）」体验模式的「陈列与卡片」区域。采用径向渐变托底的 Bento 订阅方案横幅，集成年付/月付动态折算器与三档方案高亮交互，内嵌三列等宽阶梯方案卡。构图与层次：外层约 26 像素圆角渐变 Bento 容器包裹标题与开关胶囊，内嵌 3 列等宽阶梯方案卡。交互与动态手感：切换按年计费（含示例折扣文案）与按月计费，动态重算三档价格；点击任意方案卡高亮选中。必须避免：严禁回退为普通白底定价表格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "wrapped-passport-stamped-spread",
    "title": "对开缝线档案纸跨页：像素抖动人物肖像 + 十二月圆章手绘圈标",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "中缝装订对开页",
      "冷色肖像×暖色错位投影",
      "等宽机读代码槽",
      "高亮手绘圆形印章"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/03-showcase-cards.md:278-283",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "1:1",
    "summary": "结合双页实物书槽装订感与数据可视化：左页集成带暖色硬投影的冷色像素抖动人物肖像、计数指标与等宽机读代码槽（占位编码）；右页排列 12 个可点击的圆形墨水印章，并用高亮手绘圈标出峰值月份。",
    "layoutSpec": "外框深色皮壳包裹双栏 1:1 对开纸感浅色页，中线绘制周期性深色缝线针脚。",
    "interactionSpec": "轻点十二个月份中任意圆形印章，底部实时切换展示对应月份示例条目详情；峰值月保留矢量手绘圈标轨迹。",
    "avoidSpec": "严禁拆散左右跨页关系变成单调垂直信息流卡片，也不可移除底部机读代码槽。",
    "prompt": "为 {{target}} 设计一个采用「对开缝线档案纸跨页：像素抖动人物肖像 + 十二月圆章手绘圈标」体验模式的「陈列与卡片」区域。结合双页实物书槽装订感与数据可视化：左页集成带暖色硬投影的冷色像素抖动人物肖像、计数指标与等宽机读代码槽（占位编码）；右页排列 12 个可点击的圆形墨水印章，并用高亮手绘圈标出峰值月份。构图与层次：外框深色皮壳包裹双栏 1:1 对开纸感浅色页，中线绘制周期性深色缝线针脚。交互与动态手感：轻点十二个月份中任意圆形印章，底部实时切换展示对应月份示例条目详情；峰值月保留矢量手绘圈标轨迹。必须避免：严禁拆散左右跨页关系变成单调垂直信息流卡片，也不可移除底部机读代码槽。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ysabella-dense-chroma-bento",
    "title": "高饱和撞色不规则 Bento 网格 + 极简括号脚注目录",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "网格排布-自适应-flow dense",
      "单色高饱和便当格",
      "物理弹簧悬停偏转",
      "极简括号导航"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "墨黑"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:284-290",
    "previewKind": "bp-chroma-bento",
    "ratioHint": "6°",
    "summary": "高辨识度 3 列密排撞色内容矩阵与跨 2 栏错落韵律，下方紧随极简括号导航与示例短文案。",
    "layoutSpec": "3 列不规则网格（含跨 2 列横幅卡），2 像素墨黑实体描边与粗影；底部居中括号胶囊组。",
    "interactionSpec": "悬停内容卡呈现 -0.6° 轻俏上浮并投出实体硬投影；点击下方括号项切换三组示例内容类别说明。",
    "avoidSpec": "严禁把明快单色撞色便当卡改成灰扑扑的暗调半透明卡片，也不得用四栏臃肿页脚取代极简括号栏。",
    "prompt": "为 {{target}} 设计一个采用「高饱和撞色不规则 Bento 网格 + 极简括号脚注目录」体验模式的「陈列与卡片」区域。高辨识度 3 列密排撞色内容矩阵与跨 2 栏错落韵律，下方紧随极简括号导航与示例短文案。构图与层次：3 列不规则网格（含跨 2 列横幅卡），2 像素墨黑实体描边与粗影；底部居中括号胶囊组。交互与动态手感：悬停内容卡呈现 -0.6° 轻俏上浮并投出实体硬投影；点击下方括号项切换三组示例内容类别说明。必须避免：严禁把明快单色撞色便当卡改成灰扑扑的暗调半透明卡片，也不得用四栏臃肿页脚取代极简括号栏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "generaladmission-crosshair-cloud",
    "title": "三维透视可拖拽展陈云 + 中轴建筑准线",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "透视展陈云",
      "拖拽漫游",
      "中轴十字准线",
      "稀疏画廊",
      "空间景深"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:291-296",
    "previewKind": "showcase-editorial-grid",
    "ratioHint": "2列",
    "summary": "打破规整等宽网格的单调感：在极度克制、高留白的宽阔展陈画布上，以 1px 极细十字中轴准线定出建筑坐标感，围绕中心按不同纵深比例错落分布 5–9 件核心作品或对象缩略图，支持指针拖拽漫游与悬停聚焦查看。",
    "layoutSpec": "中心预留干净的主标识或当前选中项读数安全区，外围元素沿透视深度缩放并控制最大可见数量防杂乱；辅助文字极度克制，仅使用小号等宽编号与短标题。",
    "interactionSpec": "拖拽具柔和阻尼与边界回弹，悬停单项时其余元素轻度降饱和/压低不透明度以聚焦当前项；同时提供「切换至网格目录」的无障碍替代入口与完整键盘焦点遍历；减弱动效与移动端自动退化为清爽的 2 列错落网格。",
    "avoidSpec": "严禁在条目不足 4 件或需要逐行精确对比的数据场景中强用自由漂浮云图；严禁把文字直接压在凌乱缩略图上导致不可读。",
    "prompt": "为 {{target}} 设计一个采用「三维透视可拖拽展陈云 + 中轴建筑准线」体验模式的「展陈陈列」区域。打破规整等宽网格的单调感：在极度克制、高留白的宽阔展陈画布上，以 1px 极细十字中轴准线定出建筑坐标感，围绕中心按不同纵深比例错落分布 5–9 件核心作品或对象缩略图，支持指针拖拽漫游与悬停聚焦查看。构图与层次：中心预留干净的主标识或当前选中项读数安全区，外围元素沿透视深度缩放并控制最大可见数量防杂乱；辅助文字极度克制，仅使用小号等宽编号与短标题。交互与动态手感：拖拽具柔和阻尼与边界回弹，悬停单项时其余元素轻度降饱和/压低不透明度以聚焦当前项；同时提供「切换至网格目录」的无障碍替代入口与完整键盘焦点遍历；减弱动效与移动端自动退化为清爽的 2 列错落网格。必须避免：严禁在条目不足 4 件或需要逐行精确对比的数据场景中强用自由漂浮云图；严禁把文字直接压在凌乱缩略图上导致不可读。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "clay-dashed-paper-bento",
    "title": "虚线发丝不规则 Bento + 微倾硬阴影按压反馈",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "虚线发丝框",
      "不规则 Bento",
      "手作纸感",
      "微倾按压",
      "触觉反馈"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:297-302",
    "previewKind": "bp-dashed-paper-bento",
    "ratioHint": "1°",
    "summary": "在低饱和温润纸感画布上，用克制的 `1px` 虚线发丝边切分出主次分明的不规则跨度网格（例如 1 大主卡配 2–3 个不同纵横比辅卡），仅在少数关键卡面施以柔和底色偏移以建立视觉锚点，其余保持中性留白。",
    "layoutSpec": "所有单元格共享统一的外间距与圆角家族，每格内严格遵循「1 个主信息 + 1 个视觉锚点或简短说明 + 最多 1 个操作线索」；拒绝嵌套多层边框盒子。",
    "interactionSpec": "可点击卡片悬停时产生极其克制的微倾（约 1°–2°）与 crisp 硬偏移投影，按下时归位收紧投影模拟真实实体卡片按压手感；不可点击的纯展示格保持静止绝不误导点击。减弱动效下改为纯描边与底色微调。",
    "avoidSpec": "严禁所有卡片全部填满高饱和色块造成视觉噪音；严禁在强调严肃信任感的金融或医疗审批后台滥用微倾与虚线。",
    "prompt": "为 {{target}} 设计一个采用「虚线发丝不规则 Bento + 微倾硬阴影按压反馈」体验模式的「精选模块陈列」区域。在低饱和温润纸感画布上，用克制的 `1px` 虚线发丝边切分出主次分明的不规则跨度网格（例如 1 大主卡配 2–3 个不同纵横比辅卡），仅在少数关键卡面施以柔和底色偏移以建立视觉锚点，其余保持中性留白。构图与层次：所有单元格共享统一的外间距与圆角家族，每格内严格遵循「1 个主信息 + 1 个视觉锚点或简短说明 + 最多 1 个操作线索」；拒绝嵌套多层边框盒子。交互与动态手感：可点击卡片悬停时产生极其克制的微倾（约 1°–2°）与 crisp 硬偏移投影，按下时归位收紧投影模拟真实实体卡片按压手感；不可点击的纯展示格保持静止绝不误导点击。减弱动效下改为纯描边与底色微调。必须避免：严禁所有卡片全部填满高饱和色块造成视觉噪音；严禁在强调严肃信任感的金融或医疗审批后台滥用微倾与虚线。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "bannerbear-layered-artboard-badge",
    "title": "层叠样张画板卡 + 悬浮元数据检视徽章",
    "dimension": "showcase",
    "scope": "region",
    "role": "陈列与卡片（showcase）",
    "featured": false,
    "keywords": [
      "层叠画板",
      "悬浮徽章",
      "样张预览",
      "结构化透视",
      "工具感陈列"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/03-showcase-cards.md:303-308",
    "previewKind": "showcase-layered-deck",
    "ratioHint": "",
    "summary": "适合需要直观证明「输入结构化参数 → 输出精致结果」的工具或系统产品：用 2–3 层轻微错位偏移的实景样张画板卡营造真实输出物叠层感，并在外沿一角浮贴一张紧凑的反色深调元数据/请求摘要微卡，让技术与设计价值同框可读。",
    "layoutSpec": "主样张卡保持大面积清晰排版与足够阴影阶差；悬浮微卡面积严格小于主卡 25%，采用等宽字体展示 2–4 行关键键值摘要并带 1 个明确复制或查看详情入口，避免遮蔽主样张核心内容。",
    "interactionSpec": "悬停时各叠层以不同系数产生细微水平/垂直展开视差（≤6px），便于看清层间关系；点击可原地切换 2–3 组预设示例同步更新主样张与摘要微卡。",
    "avoidSpec": "严禁在悬浮微卡内塞入大段无法阅读的滚动代码墙；严禁在窄屏下让悬浮徽章溢出视口或彻底压盖主标题。",
    "prompt": "为 {{target}} 设计一个采用「层叠样张画板卡 + 悬浮元数据检视徽章」体验模式的「产品能力陈列」区域。适合需要直观证明「输入结构化参数 → 输出精致结果」的工具或系统产品：用 2–3 层轻微错位偏移的实景样张画板卡营造真实输出物叠层感，并在外沿一角浮贴一张紧凑的反色深调元数据/请求摘要微卡，让技术与设计价值同框可读。构图与层次：主样张卡保持大面积清晰排版与足够阴影阶差；悬浮微卡面积严格小于主卡 25%，采用等宽字体展示 2–4 行关键键值摘要并带 1 个明确复制或查看详情入口，避免遮蔽主样张核心内容。交互与动态手感：悬停时各叠层以不同系数产生细微水平/垂直展开视差（≤6px），便于看清层间关系；点击可原地切换 2–3 组预设示例同步更新主样张与摘要微卡。必须避免：严禁在悬浮微卡内塞入大段无法阅读的滚动代码墙；严禁在窄屏下让悬浮徽章溢出视口或彻底压盖主标题。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "goodgarms-borderless-value-matrix",
    "title": "无边框三栏价值矩阵 + 手绘矢量图形下划线落点",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": true,
    "keywords": [
      "无边框开放排版",
      "手绘矢量图形下划线",
      "3 列等宽节奏",
      "悬停焦点压暗"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/04-value-conversion.md:33-38",
    "previewKind": "bp-borderless-trio",
    "ratioHint": "3列",
    "summary": "用纯白偏暖画布、1 像素区块边界线和克制留白营造呼吸感，三列内容完全无边框、无卡片底色、无阴影；仅在居中标题关键词下方施以一道手绘矢量图形弧线完成视觉定锚。",
    "layoutSpec": "3 列网格（桌面端等分网格，间距约 .75 倍基准字号），子项留白/描边/底色/圆角全部归零；移动端单列自然堆叠。",
    "interactionSpec": "鼠标进入标题触发线条逐笔描出弧线重绘；悬停某一栏时其余两栏微幅降至 55% 不透明度形成阅读聚光灯。",
    "avoidSpec": "严禁给三栏中的每一栏套上 1 像素描边圆角盒子或填充渐变卡片底色。",
    "prompt": "为 {{target}} 设计一个采用「无边框三栏价值矩阵 + 手绘矢量图形下划线落点」体验模式的「信息与转化」区域。用纯白偏暖画布、1 像素区块边界线和克制留白营造呼吸感，三列内容完全无边框、无卡片底色、无阴影；仅在居中标题关键词下方施以一道手绘矢量图形弧线完成视觉定锚。构图与层次：3 列网格（桌面端等分网格，间距约 .75 倍基准字号），子项留白/描边/底色/圆角全部归零；移动端单列自然堆叠。交互与动态手感：鼠标进入标题触发线条逐笔描出弧线重绘；悬停某一栏时其余两栏微幅降至 55% 不透明度形成阅读聚光灯。必须避免：严禁给三栏中的每一栏套上 1 像素描边圆角盒子或填充渐变卡片底色。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "bewellfed-chongxian-steps-nutrition-cards",
    "title": "深色错落双图舞台 + 双框 01/02/03 步进卡与细线清单",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "错落双图舞台",
      "双框 01",
      "02",
      "03 三步",
      "居中圆形数字章",
      "1 像素细线四格清单"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:39-44",
    "previewKind": "value-proof-split",
    "ratioHint": "01/02",
    "summary": "深色底核心转化流：上方由两张一高一低错落拼贴的实景或过程照片引路，下方并列高饱和强调色 01 / 暖中性色 02 / 纯白 03 三张带内衬框与居中圆数字章的步骤卡，紧接白底细线框四格编号要点卡。",
    "layoutSpec": "深色段上方双图右图上移形成错落张力；步骤区并排 3 卡内置居中白圆章与内环线框。",
    "interactionSpec": "点击 01 / 02 / 03 任意卡片实时切换上方主图与对应步骤说明字幕。",
    "avoidSpec": "严禁砍掉上方的错落双图舞台或省略纯白 03 卡凑成只有两步的双列。",
    "prompt": "为 {{target}} 设计一个采用「深色错落双图舞台 + 双框 01/02/03 步进卡与细线清单」体验模式的「信息与转化」区域。深色底核心转化流：上方由两张一高一低错落拼贴的实景或过程照片引路，下方并列高饱和强调色 01 / 暖中性色 02 / 纯白 03 三张带内衬框与居中圆数字章的步骤卡，紧接白底细线框四格编号要点卡。构图与层次：深色段上方双图右图上移形成错落张力；步骤区并排 3 卡内置居中白圆章与内环线框。交互与动态手感：点击 01 / 02 / 03 任意卡片实时切换上方主图与对应步骤说明字幕。必须避免：严禁砍掉上方的错落双图舞台或省略纯白 03 卡凑成只有两步的双列。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-baiya-season-rates-daysout",
    "title": "多档位明码算价器 + 分钟级垂直时间轴",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "多档位算价器",
      "阶梯优惠直算",
      "垂直细线时间轴",
      "零隐藏费用"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:45-50",
    "previewKind": "bp-rate-timeline",
    "ratioHint": "",
    "summary": "左侧四张档位卡片联动右侧实时算价器，支持切换规格选项与数量滑杆并自动计算阶梯优惠后的总价；下方沿垂直细线展示带时长标注的流程节点卡。",
    "layoutSpec": "1.25 份档位网格搭配 0.75 份暖中性色测算卡，底部左偏轴线排布分钟级时间轴卡片。",
    "interactionSpec": "点击任一档位、切换规格选项或拖动数量滑杆均零延迟刷新总价。",
    "avoidSpec": "严禁折叠成隐藏弹框表单或用常规表格代替大字号档位按钮。",
    "prompt": "为 {{target}} 设计一个采用「多档位明码算价器 + 分钟级垂直时间轴」体验模式的「信息与转化」区域。左侧四张档位卡片联动右侧实时算价器，支持切换规格选项与数量滑杆并自动计算阶梯优惠后的总价；下方沿垂直细线展示带时长标注的流程节点卡。构图与层次：1.25 份档位网格搭配 0.75 份暖中性色测算卡，底部左偏轴线排布分钟级时间轴卡片。交互与动态手感：点击任一档位、切换规格选项或拖动数量滑杆均零延迟刷新总价。必须避免：严禁折叠成隐藏弹框表单或用常规表格代替大字号档位按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cospace-stoked-vermilion-tier-faq",
    "title": "高饱和色带三档方案与季付切换 × 分离式方格常见问题",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "高饱和满幅色带",
      "月",
      "季实时重算",
      "分离式方格开关",
      "零淡入迟滞"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:51-56",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "",
    "summary": "高饱和大圆角色带承载浅底 / 高饱和强调 / 深色三档方案并实时重算月付 / 季付折扣；下方暖中性底常见问题将 +/− 按钮彻底抽离为独立的浅底圆角方格。",
    "layoutSpec": "常见问题单项使用，圆角约 14 像素，间距约 10 像素。",
    "interactionSpec": "切换月 / 季即刻重算三档金额；点击文字块或右侧强调色方格均可互斥展开回答。",
    "avoidSpec": "严禁将三档卡片设为默认低透明度导致滚动进场发灰，或将 +/− 塞回文字框右侧角落。",
    "prompt": "为 {{target}} 设计一个采用「高饱和色带三档方案与季付切换 × 分离式方格常见问题」体验模式的「信息与转化」区域。高饱和大圆角色带承载浅底 / 高饱和强调 / 深色三档方案并实时重算月付 / 季付折扣；下方暖中性底常见问题将 +/− 按钮彻底抽离为独立的浅底圆角方格。构图与层次：常见问题单项使用，圆角约 14 像素，间距约 10 像素。交互与动态手感：切换月 / 季即刻重算三档金额；点击文字块或右侧强调色方格均可互斥展开回答。必须避免：严禁将三档卡片设为默认低透明度导致滚动进场发灰，或将 +/− 塞回文字框右侧角落。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-jizhen-chat-bubbles-quotes",
    "title": "强调色横杠穿插巨标题 + 多段深色聊天气泡叠放证言",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "实心强调色横杠拼接标题",
      "堆叠即时聊天气泡",
      "情绪反馈微章",
      "深色方角头像列"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:57-62",
    "previewKind": "value-testimonial",
    "ratioHint": "",
    "summary": "用实心强调色横框（——）破格衔接两行巨型标题，下方三列证言跳出常规大引号卡片，将反馈拆成多条错落堆叠的深灰即时消息气泡与情绪反馈贴纸。",
    "layoutSpec": "每列内含 2 个深色聊天气泡 + 1 枚带细强调色边框的反应胶囊 + 底部细线隔离署名卡。",
    "interactionSpec": "桌面端三列等宽秩序排布，移动端自然坍缩为单列流式消息时间线。",
    "avoidSpec": "严禁将气泡体合并成传统居中的“引言 + 五项评分”陈旧好评卡片。",
    "prompt": "为 {{target}} 设计一个采用「强调色横杠穿插巨标题 + 多段深色聊天气泡叠放证言」体验模式的「信息与转化」区域。用实心强调色横框（——）破格衔接两行巨型标题，下方三列证言跳出常规大引号卡片，将反馈拆成多条错落堆叠的深灰即时消息气泡与情绪反馈贴纸。构图与层次：每列内含 2 个深色聊天气泡 + 1 枚带细强调色边框的反应胶囊 + 底部细线隔离署名卡。交互与动态手感：桌面端三列等宽秩序排布，移动端自然坍缩为单列流式消息时间线。必须避免：严禁将气泡体合并成传统居中的“引言 + 五项评分”陈旧好评卡片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "daylight-circadian-amber-stage",
    "title": "昼夜极性反转沉降场 + 冷色到暖色实时调光台",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "昼夜极性反转",
      "冷色到暖色光谱",
      "实时色温滑轨",
      "深夜三栏指标"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:63-68",
    "previewKind": "bp-circadian-dimmer",
    "ratioHint": "1.05:0.95",
    "summary": "全站由暖白浅色沉入深夜黑的极性反转高潮，右侧实时色温滑轨可连续从冷色高色温拨向暖色低色温读数，同步重塑主视觉光晕与环境读数。",
    "layoutSpec": "深夜满幅底色配 1.05:0.95 主视觉控制双栏，下方接 1 像素暗线隔开的 3 栏暖色高亮文字指标。",
    "interactionSpec": "拖动连续调节滑杆或点按预设色温钮（冷白 / 中性 / 暖色三档），实时更新暖色光晕浓度、滤镜色阶及右下角色温读数。",
    "avoidSpec": "严禁将深色暖光段改回白底亮色卡片，从而丢失整站最核心的昼夜极性呼吸。",
    "prompt": "为 {{target}} 设计一个采用「昼夜极性反转沉降场 + 冷色到暖色实时调光台」体验模式的「信息与转化」区域。全站由暖白浅色沉入深夜黑的极性反转高潮，右侧实时色温滑轨可连续从冷色高色温拨向暖色低色温读数，同步重塑主视觉光晕与环境读数。构图与层次：深夜满幅底色配 1.05:0.95 主视觉控制双栏，下方接 1 像素暗线隔开的 3 栏暖色高亮文字指标。交互与动态手感：拖动连续调节滑杆或点按预设色温钮（冷白 / 中性 / 暖色三档），实时更新暖色光晕浓度、滤镜色阶及右下角色温读数。必须避免：严禁将深色暖光段改回白底亮色卡片，从而丢失整站最核心的昼夜极性呼吸。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "draftr-mozhu-dark-power-pricing",
    "title": "点阵云图与闪电盾牌暗夜舞台 + 白芯套灰删线对比定价",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "点阵云图深色卡",
      "闪电箭头盾牌视觉",
      "白芯套灰三栏定价",
      "删线权限阶梯"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暗夜",
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:69-74",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "",
    "summary": "圆角深色舞台顶部设双卡（左：点阵抽象云图配下载图标；右：高亮闪电经箭头连接盾牌图标），底部为带小方图标的三列去框能力项；下方定价全部采用浅灰外框包裹纯白内卡（仅中档配高对比强调按钮），并用删线灰字标示阶梯权限。",
    "layoutSpec": "暗区约 30 像素圆角双视觉卡配无边框三列图标特征；三栏定价统一浅灰外盒套白底内卡，取消全黑强行反色。",
    "interactionSpec": "拨动高亮圆点切换按月 / 按年开关（含年付优惠提示）并同步重算三档单价，点选方案按钮即时反馈选定配置。",
    "avoidSpec": "严禁将定价卡片强行做成黑底高反差块，或把暗区的点阵云图与闪电盾牌替换成单调进度条。",
    "prompt": "为 {{target}} 设计一个采用「点阵云图与闪电盾牌暗夜舞台 + 白芯套灰删线对比定价」体验模式的「信息与转化」区域。圆角深色舞台顶部设双卡（左：点阵抽象云图配下载图标；右：高亮闪电经箭头连接盾牌图标），底部为带小方图标的三列去框能力项；下方定价全部采用浅灰外框包裹纯白内卡（仅中档配高对比强调按钮），并用删线灰字标示阶梯权限。构图与层次：暗区约 30 像素圆角双视觉卡配无边框三列图标特征；三栏定价统一浅灰外盒套白底内卡，取消全黑强行反色。交互与动态手感：拨动高亮圆点切换按月 / 按年开关（含年付优惠提示）并同步重算三档单价，点选方案按钮即时反馈选定配置。必须避免：严禁将定价卡片强行做成黑底高反差块，或把暗区的点阵云图与闪电盾牌替换成单调进度条。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ecomission-chaosheng-dotglobe-accordion",
    "title": "深青点阵交互地球仪 + 1/4 大圆角拱门实拍与发丝线参数手风琴",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "画布点阵旋转地球仪",
      "1",
      "4 大弧度照片切角",
      "深色纯底统一底板",
      "+",
      "- 极简发丝手风琴"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "深青"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:75-80",
    "previewKind": "value-faq-accordion",
    "ratioHint": "1/4",
    "summary": "将大字号核心数据指标与画布绘制的旋转点阵地球仪并置，下方对称衔接右上角约 210 像素弧度裁切的实景图与发丝线可展开说明手风琴。",
    "layoutSpec": "左下图片仅右上单角施加超大弧半径，三边保留硬朗直角，使同一纯色深青画布自带雕塑呼吸感。",
    "interactionSpec": "支持点击点阵地球仪切换多个兴趣点坐标，手风琴单项点击平顺展开明细说明。",
    "avoidSpec": "严禁将点阵地球仪换成普通平面矢量地图或四角均等的常规圆角框照片。",
    "prompt": "为 {{target}} 设计一个采用「深青点阵交互地球仪 + 1/4 大圆角拱门实拍与发丝线参数手风琴」体验模式的「信息与转化」区域。将大字号核心数据指标与画布绘制的旋转点阵地球仪并置，下方对称衔接右上角约 210 像素弧度裁切的实景图与发丝线可展开说明手风琴。构图与层次：左下图片仅右上单角施加超大弧半径，三边保留硬朗直角，使同一纯色深青画布自带雕塑呼吸感。交互与动态手感：支持点击点阵地球仪切换多个兴趣点坐标，手风琴单项点击平顺展开明细说明。必须避免：严禁将点阵地球仪换成普通平面矢量地图或四角均等的常规圆角框照片。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "flexora-zhengshi-circle-overlap-steps",
    "title": "6 像素加粗强调色顶线方圆叠加展示舞台 × 01/02/03 细线圆圈流程格",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "6 像素顶线强调分隔",
      "正方叠圆圈图构图",
      "01",
      "02",
      "03 细线环编号",
      "单像素分割流程矩"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:81-86",
    "previewKind": "bp-circle-overlap-steps",
    "ratioHint": "01/02",
    "summary": "上方以实心强调色横杠领衔左文右图，其中正方形产品静物图向右下叠压一枚细线圆形特写图；下方转为左肖像配右三格大号细线圆圈编号 01/02/03 步骤矩阵。",
    "layoutSpec": "圆切前景直径设定为底层方形框 64% 且固定向右下角偏移约 36 像素；三格步骤高比严格由左图自然高度垂直三等分锁齐。",
    "interactionSpec": "点击右侧任一步骤序号圈可切换选中流程步并突出当前步骤提示底色。",
    "avoidSpec": "严禁把叠加双图拆开成并排平铺小图，或将细线圆圈编号改为实心彩色小徽章。",
    "prompt": "为 {{target}} 设计一个采用「6 像素加粗强调色顶线方圆叠加展示舞台 × 01/02/03 细线圆圈流程格」体验模式的「信息与转化」区域。上方以实心强调色横杠领衔左文右图，其中正方形产品静物图向右下叠压一枚细线圆形特写图；下方转为左肖像配右三格大号细线圆圈编号 01/02/03 步骤矩阵。构图与层次：圆切前景直径设定为底层方形框 64% 且固定向右下角偏移约 36 像素；三格步骤高比严格由左图自然高度垂直三等分锁齐。交互与动态手感：点击右侧任一步骤序号圈可切换选中流程步并突出当前步骤提示底色。必须避免：严禁把叠加双图拆开成并排平铺小图，或将细线圆圈编号改为实心彩色小徽章。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "freshfold-pricing-ledger",
    "title": "票据撕口线 + 条形码双卡（冷色/暖色）与编号价目表",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "圆点虚线票据口",
      "条形码矢量图形",
      "暖色底配高亮按钮",
      "编号价目表"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:87-92",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "",
    "summary": "票据感计费区：冷调浅色与暖调浅色双卡中部切出圆点-虚线票据撕口，底栏并置条形码矢量图形与高亮按钮，下接按类别筛选的编号价目清单。",
    "layoutSpec": "等宽双栏圆角票据式方案卡上置于两栏 1 像素细线价目表，每行左侧配单色等宽序号。",
    "interactionSpec": "支持点击「全部 / 分类 A / 分类 B」按钮实时过滤价目清单行。",
    "avoidSpec": "严禁删去票据圆点虚线撕口、条形码装饰与右卡暖色底加高亮按钮的对比。",
    "prompt": "为 {{target}} 设计一个采用「票据撕口线 + 条形码双卡（冷色/暖色）与编号价目表」体验模式的「信息与转化」区域。票据感计费区：冷调浅色与暖调浅色双卡中部切出圆点-虚线票据撕口，底栏并置条形码矢量图形与高亮按钮，下接按类别筛选的编号价目清单。构图与层次：等宽双栏圆角票据式方案卡上置于两栏 1 像素细线价目表，每行左侧配单色等宽序号。交互与动态手感：支持点击「全部 / 分类 A / 分类 B」按钮实时过滤价目清单行。必须避免：严禁删去票据圆点虚线撕口、条形码装饰与右卡暖色底加高亮按钮的对比。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "goodgarms-liangwu-tilted-ribbon-audit",
    "title": "±1.2° 斜向宣言滚字丝带 + 暖浅色边框可交互微 UI 校验台",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "±1.2° 斜向宣言丝带",
      "暖浅色框微 UI 检视窗",
      "零横向溢出裁切",
      "可操作微界面面板"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:93-98",
    "previewKind": "bp-tilted-ribbon",
    "ratioHint": "2°",
    "summary": "以超宽微倾滚字丝带过渡视觉重心，紧接在暖浅色大画框内嵌真实可点击切换的微型白色 UI 检视卡（筛选条件 / 参数规格表 / 比例计算明细表）。",
    "layoutSpec": "外层带确保宽度倾斜丝带不产生水平滚动条；暖浅色画框圆角约 20 像素内距充足，白色微卡保持清晰阴影层次。",
    "interactionSpec": "丝带悬停平滑暂停；支持切换三步微型界面演示（筛选条件胶囊 / 规格参数对比表 / 百分比滑块计算明细表）。",
    "avoidSpec": "严禁用静态图片截图替代可交互的白色微型 UI 演示框，或因未加画框内干净裁切导致页面底部出现水平滚动条。",
    "prompt": "为 {{target}} 设计一个采用「±1.2° 斜向宣言滚字丝带 + 暖浅色边框可交互微 UI 校验台」体验模式的「信息与转化」区域。以超宽微倾滚字丝带过渡视觉重心，紧接在暖浅色大画框内嵌真实可点击切换的微型白色 UI 检视卡（筛选条件 / 参数规格表 / 比例计算明细表）。构图与层次：外层带确保宽度倾斜丝带不产生水平滚动条；暖浅色画框圆角约 20 像素内距充足，白色微卡保持清晰阴影层次。交互与动态手感：丝带悬停平滑暂停；支持切换三步微型界面演示（筛选条件胶囊 / 规格参数对比表 / 百分比滑块计算明细表）。必须避免：严禁用静态图片截图替代可交互的白色微型 UI 演示框，或因未加画框内干净裁切导致页面底部出现水平滚动条。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "heron-banchi-titleblock-cta",
    "title": "图纸图签栏式高转化配置结算块",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "图签栏行动按钮",
      "分格元数据",
      "实时编号联动",
      "零冗余阴影"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:99-104",
    "previewKind": "value-closing-cta",
    "ratioHint": "1.25:0.75",
    "summary": "将普通结算卡重塑为图纸右下角的「图签栏」，左侧调类别与规格参数，右侧分格表格同步刷新唯一编号、规格参数、交付周期与强调色确认按钮。",
    "layoutSpec": "1.5 像素实色外框双栏 1.25:0.75 分切；右侧上方 2×2 等宽参数格，底部浅暖底色承载大字号价格与通栏主按钮。",
    "interactionSpec": "切换类别、规格选项或输入数值即时重写唯一配置编号与价格；点击确认按钮显示页内确认编号。",
    "avoidSpec": "严禁去掉右侧分格参数表或给外框堆叠多余渐变与投影。",
    "prompt": "为 {{target}} 设计一个采用「图纸图签栏式高转化配置结算块」体验模式的「信息与转化」区域。将普通结算卡重塑为图纸右下角的「图签栏」，左侧调类别与规格参数，右侧分格表格同步刷新唯一编号、规格参数、交付周期与强调色确认按钮。构图与层次：1.5 像素实色外框双栏 1.25:0.75 分切；右侧上方 2×2 等宽参数格，底部浅暖底色承载大字号价格与通栏主按钮。交互与动态手感：切换类别、规格选项或输入数值即时重写唯一配置编号与价格；点击确认按钮显示页内确认编号。必须避免：严禁去掉右侧分格参数表或给外框堆叠多余渐变与投影。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "heron-gongdu-budget-ledger",
    "title": "滑块式动态计价明细表 × 档次切换矩阵",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "滑块实时算价",
      "单线明细表",
      "三档无框切换",
      "等宽数字对齐"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:105-110",
    "previewKind": "value-proof-split",
    "ratioHint": "1.15:0.85",
    "summary": "摒弃千篇一律的三列计价卡片，使用单线明细表配合数值滑块与三档标准切换器，实时重算每项费用明细与封顶总价。",
    "layoutSpec": "上方单框控制台 1.15:0.85 并置滑块与档次切换；下方仅用上下 1 像素/1.5 像素实色分隔线与等宽右对齐金额。",
    "interactionSpec": "拖动数值滑块或切换精简 / 标准 / 高阶三档，6 项费用明细与总价无延迟刷新，窄屏自动折行。",
    "avoidSpec": "严禁给分项行加圆角白卡投影或隐藏单价构成细节。",
    "prompt": "为 {{target}} 设计一个采用「滑块式动态计价明细表 × 档次切换矩阵」体验模式的「信息与转化」区域。摒弃千篇一律的三列计价卡片，使用单线明细表配合数值滑块与三档标准切换器，实时重算每项费用明细与封顶总价。构图与层次：上方单框控制台 1.15:0.85 并置滑块与档次切换；下方仅用上下 1 像素/1.5 像素实色分隔线与等宽右对齐金额。交互与动态手感：拖动数值滑块或切换精简 / 标准 / 高阶三档，6 项费用明细与总价无延迟刷新，窄屏自动折行。必须避免：严禁给分项行加圆角白卡投影或隐藏单价构成细节。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "longeva-clinical-step-compare",
    "title": "深色通栏粘性堆叠步骤卡 + 对照矩阵",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "深色粘性堆叠卡",
      "嵌入式微件参数行",
      "三列高亮对比表",
      "分阶段递进叠放"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:111-116",
    "previewKind": "bp-stacked-step-deck",
    "ratioHint": "1:1",
    "summary": "全宽深色流程段：每张步骤卡以逐级粘性堆叠，左栏写清阶段与耗时，右栏嵌入玻璃质感深色微件区放置可点击参数条（步骤 01 示例指标），下方承接深色高亮对比矩阵。",
    "layoutSpec": "全宽深色舞台内按递增粘性叠放卡片，每卡内部左文案右交互微件 1:1 均分。",
    "interactionSpec": "随页面下滚卡片逐层叠盖；点击步骤 01 任意参数条目实时高亮并反馈对应指标注释。",
    "avoidSpec": "严禁压扁成静态两栏白卡片或移除深色背景与堆叠节奏。",
    "prompt": "为 {{target}} 设计一个采用「深色通栏粘性堆叠步骤卡 + 对照矩阵」体验模式的「信息与转化」区域。全宽深色流程段：每张步骤卡以逐级粘性堆叠，左栏写清阶段与耗时，右栏嵌入玻璃质感深色微件区放置可点击参数条（步骤 01 示例指标），下方承接深色高亮对比矩阵。构图与层次：全宽深色舞台内按递增粘性叠放卡片，每卡内部左文案右交互微件 1:1 均分。交互与动态手感：随页面下滚卡片逐层叠盖；点击步骤 01 任意参数条目实时高亮并反馈对应指标注释。必须避免：严禁压扁成静态两栏白卡片或移除深色背景与堆叠节奏。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "longeva-hengdu-sticky-step-deck",
    "title": "深色粘性堆叠 4 步卡 + 图内浮层盘点清单",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "深底粘性堆叠",
      "图内浮层清单",
      "图内条目点选",
      "深色底×哑光金属点缀"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:117-122",
    "previewKind": "bp-stacked-step-deck",
    "ratioHint": "",
    "summary": "深底堆叠交互核心：四张步骤卡在深色画布上随滚动依次粘性叠压；同时在步骤 01 与步骤 04 右侧摄影框内左下角叠浮亮白清单卡，供用户点选「检查项」条目实时查看细则说明。",
    "layoutSpec": "全宽深底中逐卡递进吸附停留吸顶偏移，内部 0.92 份左侧文本配 1.08 份右侧实景图与左下方悬浮清单卡。",
    "interactionSpec": "滚动画布体验物理叠压；点击步骤 01 清单卡内任一条目实时切换对应说明文案。",
    "avoidSpec": "严禁去掉图面悬浮微件，也不要让堆叠卡片失去吸附停留层叠顺序。",
    "prompt": "为 {{target}} 设计一个采用「深色粘性堆叠 4 步卡 + 图内浮层盘点清单」体验模式的「信息与转化」区域。深底堆叠交互核心：四张步骤卡在深色画布上随滚动依次粘性叠压；同时在步骤 01 与步骤 04 右侧摄影框内左下角叠浮亮白清单卡，供用户点选「检查项」条目实时查看细则说明。构图与层次：全宽深底中逐卡递进吸附停留吸顶偏移，内部 0.92 份左侧文本配 1.08 份右侧实景图与左下方悬浮清单卡。交互与动态手感：滚动画布体验物理叠压；点击步骤 01 清单卡内任一条目实时切换对应说明文案。必须避免：严禁去掉图面悬浮微件，也不要让堆叠卡片失去吸附停留层叠顺序。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "margaux-hart-wenyu-hand-corridor",
    "title": "真实人手递送棉纸卡片证言滑块 × 两侧 3D 纵深拍立得走廊",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "手持棉纸卡片滑块",
      "3D 纵深走廊缩进",
      "双框纤细名片引语",
      "左右镜像翼阵"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/04-value-conversion.md:123-128",
    "previewKind": "value-testimonial",
    "ratioHint": "",
    "summary": "上方将证言引语精准叠合在从右缘优雅伸入并持有一张厚棉纸卡片的人手实景画面上并支持圆点切句；下方在简洁标题中央两侧向纵深依次缩小交错排布三层正方形拍立得形成立体走廊。",
    "layoutSpec": "左右两翼分别向内递进并叠加负水平错位与缩放，形成自然景深灭点。",
    "interactionSpec": "轻点卡片下方的三颗圆点指示器可顺滑翻阅多组用户证言。",
    "avoidSpec": "严禁省略掉手递实景卡层或将两侧纵深缩进的拍立得翼阵拆成普通平铺 6 格图片墙。",
    "prompt": "为 {{target}} 设计一个采用「真实人手递送棉纸卡片证言滑块 × 两侧 3D 纵深拍立得走廊」体验模式的「信息与转化」区域。上方将证言引语精准叠合在从右缘优雅伸入并持有一张厚棉纸卡片的人手实景画面上并支持圆点切句；下方在简洁标题中央两侧向纵深依次缩小交错排布三层正方形拍立得形成立体走廊。构图与层次：左右两翼分别向内递进并叠加负水平错位与缩放，形成自然景深灭点。交互与动态手感：轻点卡片下方的三颗圆点指示器可顺滑翻阅多组用户证言。必须避免：严禁省略掉手递实景卡层或将两侧纵深缩进的拍立得翼阵拆成普通平铺 6 格图片墙。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "notion-cineboard-pipeline-bridge",
    "title": "无边框三栏价值阐述 + 多阶段工具串联桥",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "严格无边框三栏",
      "单焦色枢纽",
      "多节点工具串联",
      "实时效益遥测"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:129-134",
    "previewKind": "bp-pipeline-bridge",
    "ratioHint": "",
    "summary": "以暖中性浅底与零盒框三栏文字节奏，下方用「左 4 大工具节点 · 中高亮枢纽 · 右同步结果面板」直观演绎多类输入内容如何汇入同一工作区。",
    "layoutSpec": "上部三栏零背景盒框、仅留顶部 1 像素发丝线；下部三列 1 份 : 约 74 像素 : 1.15 份聚焦单高对比强调色选中态。",
    "interactionSpec": "点选左侧四个工具节点，虚线数据流实时更新右侧说明标题、协同机理与效率指标。",
    "avoidSpec": "严禁给上部三栏加白底圆角卡片外框。",
    "prompt": "为 {{target}} 设计一个采用「无边框三栏价值阐述 + 多阶段工具串联桥」体验模式的「信息与转化」区域。以暖中性浅底与零盒框三栏文字节奏，下方用「左 4 大工具节点 · 中高亮枢纽 · 右同步结果面板」直观演绎多类输入内容如何汇入同一工作区。构图与层次：上部三栏零背景盒框、仅留顶部 1 像素发丝线；下部三列 1 份 : 约 74 像素 : 1.15 份聚焦单高对比强调色选中态。交互与动态手感：点选左侧四个工具节点，虚线数据流实时更新右侧说明标题、协同机理与效率指标。必须避免：严禁给上部三栏加白底圆角卡片外框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "notion-context-connector-bridge",
    "title": "无边框三栏价值阐述 + 多源上下文汇流连接桥",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "严格无边框三栏",
      "单焦色连接枢纽",
      "外部数据源切换",
      "暖灰纸感底"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:135-140",
    "previewKind": "bp-borderless-trio",
    "ratioHint": "3列",
    "summary": "在暖灰纸感画布上先以严格无框的三栏排印确立呼吸感，再以「左多源节点 · 中高亮枢纽 · 右实时聚合窗」展示多类数据源如何汇聚为同一份项目上下文。",
    "layoutSpec": "上部 3 列仅保留 1 像素顶部发丝线；下部三列比例为 1 份 : 约 72 像素 : 1.15 份，仅选中源节点与中心枢纽允许高饱和强调色高亮。",
    "interactionSpec": "点选左侧任一源节点，虚线汇流桥即时更新右侧摘要、关联规则与效率读数。",
    "avoidSpec": "严禁给上部三栏加上白底圆角盒框；严禁在左侧节点引入五颜六色的杂乱徽章。",
    "prompt": "为 {{target}} 设计一个采用「无边框三栏价值阐述 + 多源上下文汇流连接桥」体验模式的「信息与转化」区域。在暖灰纸感画布上先以严格无框的三栏排印确立呼吸感，再以「左多源节点 · 中高亮枢纽 · 右实时聚合窗」展示多类数据源如何汇聚为同一份项目上下文。构图与层次：上部 3 列仅保留 1 像素顶部发丝线；下部三列比例为 1 份 : 约 72 像素 : 1.15 份，仅选中源节点与中心枢纽允许高饱和强调色高亮。交互与动态手感：点选左侧任一源节点，虚线汇流桥即时更新右侧摘要、关联规则与效率读数。必须避免：严禁给上部三栏加上白底圆角盒框；严禁在左侧节点引入五颜六色的杂乱徽章。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-chuyin-ivory-bindery-ledger",
    "title": "矢量图形十字套准跑马灯 × 浅纸感米白极性反转粘滞明细表",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "矢量十字套准跑马灯",
      "米白纸感极性反转",
      "干净裁切保护粘滞栏",
      "发丝线计价双图"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "米白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:141-146",
    "previewKind": "bp-bindery-ledger",
    "ratioHint": "",
    "summary": "衔接矢量套准十字标双轨滚动条（以矢量图形绘制，不用字形退化字符），整段极性反转为 140g 无涂布米白纸感明细表：保留受保护的栏头与发丝线三栏计价行，点击任意行亮起高饱和强调色价签并将旁行压低至 56% 权重。",
    "layoutSpec": "米白对比带切分全文阅读节奏；三栏比例，全区严禁套加多余圆角卡片外壳。",
    "interactionSpec": "悬停跑马灯暂停细读；点击任意计价行触发强调色焦点价签与顶部粘滞读数栏同步更新。",
    "avoidSpec": "严禁保留全站黑底一黑到底而失去米白纸感与深色的明暗对比节奏，或用固定层破坏明细表粘滞吸顶。",
    "prompt": "为 {{target}} 设计一个采用「矢量图形十字套准跑马灯 × 浅纸感米白极性反转粘滞明细表」体验模式的「信息与转化」区域。衔接矢量套准十字标双轨滚动条（以矢量图形绘制，不用字形退化字符），整段极性反转为 140g 无涂布米白纸感明细表：保留受保护的栏头与发丝线三栏计价行，点击任意行亮起高饱和强调色价签并将旁行压低至 56% 权重。构图与层次：米白对比带切分全文阅读节奏；三栏比例，全区严禁套加多余圆角卡片外壳。交互与动态手感：悬停跑马灯暂停细读；点击任意计价行触发强调色焦点价签与顶部粘滞读数栏同步更新。必须避免：严禁保留全站黑底一黑到底而失去米白纸感与深色的明暗对比节奏，或用固定层破坏明细表粘滞吸顶。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-yingjie-pass-ledger-stub",
    "title": "共父容器累计粘性叠卡明细表 × 长画幅双图 × 条码存根",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "共父累计叠卡",
      "递增 Z 轴覆压",
      "滚动退隐景深",
      "条码存根栏"
    ],
    "surfaces": [
      "persuade",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:147-152",
    "previewKind": "bp-barcode-stub",
    "ratioHint": "",
    "summary": "攻克单卡各自套壳导致「滑走而非叠压」的常见缺陷：令多条叠卡共居同一高父容器并共享粘性吸顶与递增层级，随滚动后行物理滑覆前排并伴随前卡平滑渐隐缩深，底部收束于实时计数条码存根。",
    "layoutSpec": "外层保护吸顶链路；严禁给每行单卡包裹短高独立容器；实底确保上层卡片完整遮蔽被叠压前卡。",
    "interactionSpec": "滚动页面可见后续卡片自下而上依次贴合顶线压覆前卡（前卡自动淡退）；点击亮白选择按钮即时刷新底部条码存根统计。",
    "avoidSpec": "严禁给每张粘滞卡独立包短高破坏共父容器叠压效果。",
    "prompt": "为 {{target}} 设计一个采用「共父容器累计粘性叠卡明细表 × 长画幅双图 × 条码存根」体验模式的「信息与转化」区域。攻克单卡各自套壳导致「滑走而非叠压」的常见缺陷：令多条叠卡共居同一高父容器并共享粘性吸顶与递增层级，随滚动后行物理滑覆前排并伴随前卡平滑渐隐缩深，底部收束于实时计数条码存根。构图与层次：外层保护吸顶链路；严禁给每行单卡包裹短高独立容器；实底确保上层卡片完整遮蔽被叠压前卡。交互与动态手感：滚动页面可见后续卡片自下而上依次贴合顶线压覆前卡（前卡自动淡退）；点击亮白选择按钮即时刷新底部条码存根统计。必须避免：严禁给每张粘滞卡独立包短高破坏共父容器叠压效果。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-zhuoyi-split-timeline",
    "title": "黑白工业感背景 × 夹峙大年份数字与交互名录",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "双边夹峙大字",
      "黑白高反差底图",
      "交互名录回显",
      "条形码精密版记"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:153-158",
    "previewKind": "value-kpi-band",
    "ratioHint": "",
    "summary": "在低照度黑白高反差全幅实景背景下，左右双边各立硕大年份数字拆字（如起始标注 / 四位年份）夹峙中央可点击的对象名录，底端压入带条形码与声明文字的精密版记条。",
    "layoutSpec": "自适应 / 主内容 / 自适应横向三段对齐，背景图叠加垂向渐变遮罩保证名录区极高对比度。",
    "interactionSpec": "点击名录中任一名称按钮，下方半透明信息面板即时展示对应指标与累计数量级。",
    "avoidSpec": "严禁去掉两侧夹峙大字或改成无灵魂的一排小号对象 Logo 墙。",
    "prompt": "为 {{target}} 设计一个采用「黑白工业感背景 × 夹峙大年份数字与交互名录」体验模式的「信息与转化」区域。在低照度黑白高反差全幅实景背景下，左右双边各立硕大年份数字拆字（如起始标注 / 四位年份）夹峙中央可点击的对象名录，底端压入带条形码与声明文字的精密版记条。构图与层次：自适应 / 主内容 / 自适应横向三段对齐，背景图叠加垂向渐变遮罩保证名录区极高对比度。交互与动态手感：点击名录中任一名称按钮，下方半透明信息面板即时展示对应指标与累计数量级。必须避免：严禁去掉两侧夹峙大字或改成无灵魂的一排小号对象 Logo 墙。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "oven-zhuoyi-sticky-capabilities",
    "title": "粘滞顶栏 × 4 行去框能力明细表与双图样图",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "去框发丝线明细表",
      "1 像素方角微标签",
      "右侧并排双样图",
      "聚光单行高亮"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:159-164",
    "previewKind": "bp-sticky-rows",
    "ratioHint": "4:3",
    "summary": "保留纯发丝线三栏横排去框明细表结构：顶部跟随滚动粘滞分类题条，左侧陈列锐角 1 像素微标签，中间列出交付清单与透明起步价标签，右侧配两张 4:3 实体对照样图；点击任一行自动聚光提亮价签并压低旁行权重。",
    "layoutSpec": "1.05 : 1 等分比例 / 1.15 份非对称三栏，严禁加圆角外框或卡片阴影，行间以 1 像素低调分割线区隔。",
    "interactionSpec": "点击或鼠标悬停任一能力行即触发强调底色价签点亮，旁行退隐至 52% 透明度，底部实时回显选定档位与计价口径。",
    "avoidSpec": "严禁退化成 4 张等高圆角白底卡片或隐藏双图实拍样图。",
    "prompt": "为 {{target}} 设计一个采用「粘滞顶栏 × 4 行去框能力明细表与双图样图」体验模式的「信息与转化」区域。保留纯发丝线三栏横排去框明细表结构：顶部跟随滚动粘滞分类题条，左侧陈列锐角 1 像素微标签，中间列出交付清单与透明起步价标签，右侧配两张 4:3 实体对照样图；点击任一行自动聚光提亮价签并压低旁行权重。构图与层次：1.05 : 1 等分比例 / 1.15 份非对称三栏，严禁加圆角外框或卡片阴影，行间以 1 像素低调分割线区隔。交互与动态手感：点击或鼠标悬停任一能力行即触发强调底色价签点亮，旁行退隐至 52% 透明度，底部实时回显选定档位与计价口径。必须避免：严禁退化成 4 张等高圆角白底卡片或隐藏双图实拍样图。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ugency-playwave-toggle-pricing-tilt-footer",
    "title": "高亮色外凸角标季付切换计价 + 四角斜贴图聚光台与暖黄点缀深色 Bento 页脚",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（matrix）",
    "featured": false,
    "keywords": [
      "外凸高亮色主力标签",
      "月",
      "季计价切换",
      "四角斜挂图展示框",
      "暖黄点缀通栏页脚"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖黄"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:165-171",
    "previewKind": "value-pricing-tiers",
    "ratioHint": "",
    "summary": "转化收束段：支持月付 / 季度实时重算的三栏方案卡（主力档顶沿凸起高亮色标签页），衔接四角悬浮斜角缩略图的聚光灯邀请卡，以及配有六枚深灰胶囊网格、暖黄通栏按钮和强调色圆点提交按钮的 Bento 页脚。",
    "layoutSpec": "中档卡片顶部外挂高亮色标签形成实体夹页感；聚光区白底圆角框四角对称负倾角贴放 4 张小画幅实拍，深色圆顶页脚承接收束。",
    "interactionSpec": "切换月度 / 季度按钮三档金额即刻重算变价；页脚强调色小圆点表单支持非弹窗原生简讯订阅提交。",
    "avoidSpec": "严禁去掉主力计价顶部的亮色外凸标签或简化聚光区四角倾斜照片点缀。",
    "prompt": "为 {{target}} 设计一个采用「高亮色外凸角标季付切换计价 + 四角斜贴图聚光台与暖黄点缀深色 Bento 页脚」体验模式的「信息与转化」区域。转化收束段：支持月付 / 季度实时重算的三栏方案卡（主力档顶沿凸起高亮色标签页），衔接四角悬浮斜角缩略图的聚光灯邀请卡，以及配有六枚深灰胶囊网格、暖黄通栏按钮和强调色圆点提交按钮的 Bento 页脚。构图与层次：中档卡片顶部外挂高亮色标签形成实体夹页感；聚光区白底圆角框四角对称负倾角贴放 4 张小画幅实拍，深色圆顶页脚承接收束。交互与动态手感：切换月度 / 季度按钮三档金额即刻重算变价；页脚强调色小圆点表单支持非弹窗原生简讯订阅提交。必须避免：严禁去掉主力计价顶部的亮色外凸标签或简化聚光区四角倾斜照片点缀。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "myhealthprac-mineral-dual-arrow-cta",
    "title": "低饱和中性对比层 + 双箭斜向滑入胶囊按钮",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（value）",
    "featured": false,
    "keywords": [
      "中性低焦虑层",
      "双箭滑入",
      "胶囊按钮",
      "克制转化",
      "精密微交互"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:172-177",
    "previewKind": "value-closing-cta",
    "ratioHint": "",
    "summary": "面对需要建立信任感与冷静判断的高客单价或专业说明场景，放弃刺眼促销banner，转而使用三阶克制的低饱和中性矿石色阶构建安静的说明层次，并把所有转化张力集中在唯一精致的胶囊主行动钮上。",
    "layoutSpec": "容器靠极轻微的明度台阶与 1px 细边分割，避免厚重投影；胶囊按钮左侧放简洁动宾短句（2–5 字），右侧嵌一枚同高圆形图标槽承托箭头符号。",
    "interactionSpec": "悬停或键盘聚焦时，圆槽内主箭头沿对角方向轻快滑出同时第二枚箭头自反侧无缝滑入（时长 ≤240ms），按钮背景保持稳重低噪点过渡；聚焦态外围补足清晰 `focus-visible` 轮廓环。",
    "avoidSpec": "严禁在同一视口放置多个同样抢眼的双箭胶囊按钮竞争视线；严禁使用闪烁红点或高压倒计时破坏低焦虑信任氛围。",
    "prompt": "为 {{target}} 设计一个采用「低饱和中性对比层 + 双箭斜向滑入胶囊按钮」体验模式的「价值与转化」区域。面对需要建立信任感与冷静判断的高客单价或专业说明场景，放弃刺眼促销banner，转而使用三阶克制的低饱和中性矿石色阶构建安静的说明层次，并把所有转化张力集中在唯一精致的胶囊主行动钮上。构图与层次：容器靠极轻微的明度台阶与 1px 细边分割，避免厚重投影；胶囊按钮左侧放简洁动宾短句（2–5 字），右侧嵌一枚同高圆形图标槽承托箭头符号。交互与动态手感：悬停或键盘聚焦时，圆槽内主箭头沿对角方向轻快滑出同时第二枚箭头自反侧无缝滑入（时长 ≤240ms），按钮背景保持稳重低噪点过渡；聚焦态外围补足清晰 `focus-visible` 轮廓环。必须避免：严禁在同一视口放置多个同样抢眼的双箭胶囊按钮竞争视线；严禁使用闪烁红点或高压倒计时破坏低焦虑信任氛围。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "radiant-flip-roll-trigger",
    "title": "双份文案垂直翻牌滚动动作触发器",
    "dimension": "value",
    "scope": "region",
    "role": "信息与转化（value）",
    "featured": false,
    "keywords": [
      "垂直翻牌",
      "双份文案",
      "滚动触发器",
      "精密微交互",
      "克制反馈"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/04-value-conversion.md:178-183",
    "previewKind": "bp-flip-roll-card",
    "ratioHint": "",
    "summary": "模式。在不改变按钮尺寸、不制造视觉抖动的前提下赋予关键行动钮或导航项精密机械感：容器内部以 `overflow: hidden` 等高视窗包裹上下堆叠的两份相同短文案，悬停或聚焦时同步垂直滑移完成无缝翻牌切换。",
    "layoutSpec": "适用于主 CTA、导航关键链接或卡片「查看详情」触发器；文字行高严格锁定为按钮内文视窗高度（约 1.2–1.5 倍字号），确保静止与翻牌过程绝不裁切笔画或撑高布局。",
    "interactionSpec": "使用流畅减速曲线在 180–260ms 内完成 `translateY` 位移，离开后反向回落；可同步搭配微弱描边或文字对比度提升；遵循减弱动效偏好切换为瞬时色彩变化而禁用垂直位移。",
    "avoidSpec": "严禁在密集正文链接或长句折行按钮上使用翻牌效果（会导致裁切错位）；严禁把屏幕阅读器暴露出两遍重复文本（须将备份层标记为 `aria-hidden=\"true\"`）。",
    "prompt": "为 {{target}} 设计一个采用「双份文案垂直翻牌滚动动作触发器」体验模式的「行动触发与链接」模式。在不改变按钮尺寸、不制造视觉抖动的前提下赋予关键行动钮或导航项精密机械感：容器内部以 `overflow: hidden` 等高视窗包裹上下堆叠的两份相同短文案，悬停或聚焦时同步垂直滑移完成无缝翻牌切换。构图与层次：适用于主 CTA、导航关键链接或卡片「查看详情」触发器；文字行高严格锁定为按钮内文视窗高度（约 1.2–1.5 倍字号），确保静止与翻牌过程绝不裁切笔画或撑高布局。交互与动态手感：使用流畅减速曲线在 180–260ms 内完成 `translateY` 位移，离开后反向回落；可同步搭配微弱描边或文字对比度提升；遵循减弱动效偏好切换为瞬时色彩变化而禁用垂直位移。必须避免：严禁在密集正文链接或长句折行按钮上使用翻牌效果（会导致裁切错位）；严禁把屏幕阅读器暴露出两遍重复文本（须将备份层标记为 `aria-hidden=\"true\"`）。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "heron-banchi-pattern-audit",
    "title": "红笔批注与一键采纳矢量图形实时变形检视台",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": true,
    "keywords": [
      "红标批注交互",
      "矢量图形实时变形",
      "双栏工作台",
      "即时状态反馈"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:22-27",
    "previewKind": "interactive-sandbox",
    "ratioHint": "1.2:0.8",
    "summary": "把核心信息转化为可亲手点击的「发现红标问题 → 预览具体改量 → 一键采纳变形 → 状态转绿」双栏工作台，适合需要逐项检视与即时修改反馈的内容场景。",
    "layoutSpec": "1.2:0.8 单线框双栏切分，左侧约 24 像素细格画布舞台，右侧垂直队列通过左边框色指示当前激活与完成态。",
    "interactionSpec": "点击列表项或图中编号圆点均可切换高亮；点击「采纳修正」即时变更矢量图形路径曲率、高亮区颜色与顶部计数标签。",
    "avoidSpec": "严禁把交互缩水为纯静态图片或移除采纳后的几何变化反馈。",
    "prompt": "为 {{target}} 设计一个采用「红笔批注与一键采纳矢量图形实时变形检视台」体验模式的「交互与流程」区域。把核心信息转化为可亲手点击的「发现红标问题 → 预览具体改量 → 一键采纳变形 → 状态转绿」双栏工作台，适合需要逐项检视与即时修改反馈的内容场景。构图与层次：1.2:0.8 单线框双栏切分，左侧约 24 像素细格画布舞台，右侧垂直队列通过左边框色指示当前激活与完成态。交互与动态手感：点击列表项或图中编号圆点均可切换高亮；点击「采纳修正」即时变更矢量图形路径曲率、高亮区颜色与顶部计数标签。必须避免：严禁把交互缩水为纯静态图片或移除采纳后的几何变化反馈。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "brightpath-shiyue-staggered-steps-guarantees",
    "title": "交错微倾 01/02/03 步进胶囊 + 柔粉四栏亮点底带",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "交错微倾步骤卡",
      "彩色数字方章",
      "柔粉四项亮点",
      "左侧联动实景"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "柔粉",
      "绿色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:28-33",
    "previewKind": "bp-staggered-pills",
    "ratioHint": "01/02",
    "summary": "中段最活跃节奏：左栏实景图配右栏三张分别向左右错位微倾（-1.4° / +1.5° / -1.1°）且带彩色方块数字章的白底步骤胶囊，紧贴下方满幅柔粉圆角四栏亮点长条。",
    "layoutSpec": "左右 0.92 : 1.08 分栏配全宽约 20 像素圆角柔粉 4 列打勾亮点框，步骤条刻意打破垂直对齐以模拟桌贴卡片。",
    "interactionSpec": "点选右侧任意倾斜步骤卡瞬间旋正归位、高亮柔和绿色描边并同步切换左侧对应图像。",
    "avoidSpec": "严禁去掉 01/02/03 胶囊的交替正负倾斜角度并使其呆板垂直对齐。",
    "prompt": "为 {{target}} 设计一个采用「交错微倾 01/02/03 步进胶囊 + 柔粉四栏亮点底带」体验模式的「交互与流程」区域。中段最活跃节奏：左栏实景图配右栏三张分别向左右错位微倾（-1.4° / +1.5° / -1.1°）且带彩色方块数字章的白底步骤胶囊，紧贴下方满幅柔粉圆角四栏亮点长条。构图与层次：左右 0.92 : 1.08 分栏配全宽约 20 像素圆角柔粉 4 列打勾亮点框，步骤条刻意打破垂直对齐以模拟桌贴卡片。交互与动态手感：点选右侧任意倾斜步骤卡瞬间旋正归位、高亮柔和绿色描边并同步切换左侧对应图像。必须避免：严禁去掉 01/02/03 胶囊的交替正负倾斜角度并使其呆板垂直对齐。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-qingmo-scurve-route-trail",
    "title": "简线图标锚点 + S 形虚线游径时间圆点图",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "S 形虚线矢量图形",
      "暖黄色时间圆点",
      "简线图标锚点",
      "左右交替拍立得"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖黄",
      "黄色"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/05-interactive-flow.md:34-39",
    "previewKind": "bp-scurve-trail",
    "ratioHint": "",
    "summary": "流程区段：以居中简线图标锚点为起点向下垂落一条 S 形弯曲虚线路径，沿线嵌入暖黄色时间节点圆点徽章并左右交替悬挂微倾白框图块。",
    "layoutSpec": "三栏轨道网格（左卡 / 中轴约 72 像素暖黄色圆点 / 右卡）叠加绝对居中 S 形虚线矢量图形。",
    "interactionSpec": "点击任一暖黄色节点圆点高亮对应内容卡片与路径说明。",
    "avoidSpec": "严禁退化成单调竖直线条时间轴而丢失 S 曲线与左右微倾拍立得。",
    "prompt": "为 {{target}} 设计一个采用「简线图标锚点 + S 形虚线游径时间圆点图」体验模式的「交互与流程」区域。流程区段：以居中简线图标锚点为起点向下垂落一条 S 形弯曲虚线路径，沿线嵌入暖黄色时间节点圆点徽章并左右交替悬挂微倾白框图块。构图与层次：三栏轨道网格（左卡 / 中轴约 72 像素暖黄色圆点 / 右卡）叠加绝对居中 S 形虚线矢量图形。交互与动态手感：点击任一暖黄色节点圆点高亮对应内容卡片与路径说明。必须避免：严禁退化成单调竖直线条时间轴而丢失 S 曲线与左右微倾拍立得。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-yinjian-filmstrip-inspector",
    "title": "单幅检视器 × 底部缩略图尺与实时外框预览",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "缩略图尺",
      "键盘切帧导航",
      "实时外框模拟",
      "数值联动计算"
    ],
    "surfaces": [
      "operate",
      "experience"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "浅木色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:40-45",
    "previewKind": "bp-filmstrip-inspector",
    "ratioHint": "",
    "summary": "双栏全屏检视舞台：左侧实时切换无边框、浅木色与深色金属质感边框并同步明暗背景，右侧展示基础参数占位、余量状态、色值与尺寸对应数值，底部挂载缩略图尺支持键盘左右切帧。",
    "layoutSpec": "左侧大图占 62%–68% 视觉重心，右侧参数栏宽约 320–360 像素竖向分层；底部缩略尺独立固定，活动帧带 2 像素外框。",
    "interactionSpec": "支持键盘 ←/→ 切帧、D 键切换明暗背景、Esc 关闭；切换预览尺寸与边框材质时，边框厚度阴影与合计数值瞬时重算。",
    "avoidSpec": "切勿把底部缩略图做成占满半屏的大轮播，也不要把数值明细隐藏在二级弹窗之外。",
    "prompt": "为 {{target}} 设计一个采用「单幅检视器 × 底部缩略图尺与实时外框预览」体验模式的「交互与流程」区域。双栏全屏检视舞台：左侧实时切换无边框、浅木色与深色金属质感边框并同步明暗背景，右侧展示基础参数占位、余量状态、色值与尺寸对应数值，底部挂载缩略图尺支持键盘左右切帧。构图与层次：左侧大图占 62%–68% 视觉重心，右侧参数栏宽约 320–360 像素竖向分层；底部缩略尺独立固定，活动帧带 2 像素外框。交互与动态手感：支持键盘 ←/→ 切帧、D 键切换明暗背景、Esc 关闭；切换预览尺寸与边框材质时，边框厚度阴影与合计数值瞬时重算。必须避免：切勿把底部缩略图做成占满半屏的大轮播，也不要把数值明细隐藏在二级弹窗之外。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "freshfold-steps-bento-areas",
    "title": "渐隐遮罩跑马灯 × 亮蓝波浪带衔接 1:2 互动 Bento",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "渐隐遮罩跑马灯",
      "亮蓝扇贝浪带",
      "1:2 非对称 Bento",
      "可交互媒体播放钮"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": true,
    "literalColors": [
      "亮蓝",
      "紫色",
      "暖米色"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/05-interactive-flow.md:46-51",
    "previewKind": "bp-wave-steps-bento",
    "ratioHint": "1:2",
    "summary": "完整复刻中下段核心节奏：上方通过左右透明度渐隐的无限横向亮点跑马灯过渡至整幅亮蓝扇贝浪带，下方呈现 1:2 非对称暖米色主卡配可点击的步骤实景 Bento 舞台。",
    "layoutSpec": "上栏连续跑马灯经整幅亮蓝波浪带无缝切入 1 份（暖米色主卡 + 示例指标）+ 2 份（实景播放 + 多组数值）Bento。",
    "interactionSpec": "点击紫色播放钮可切换三步流程实录说明；悬停跑马灯与降级动效自动减速/停止。",
    "avoidSpec": "严禁将横向渐隐跑马灯退化成静止小框，或省去亮蓝扇贝浪带过渡。",
    "prompt": "为 {{target}} 设计一个采用「渐隐遮罩跑马灯 × 亮蓝波浪带衔接 1:2 互动 Bento」体验模式的「交互与流程」区域。完整复刻中下段核心节奏：上方通过左右透明度渐隐的无限横向亮点跑马灯过渡至整幅亮蓝扇贝浪带，下方呈现 1:2 非对称暖米色主卡配可点击的步骤实景 Bento 舞台。构图与层次：上栏连续跑马灯经整幅亮蓝波浪带无缝切入 1 份（暖米色主卡 + 示例指标）+ 2 份（实景播放 + 多组数值）Bento。交互与动态手感：点击紫色播放钮可切换三步流程实录说明；悬停跑马灯与降级动效自动减速/停止。必须避免：严禁将横向渐隐跑马灯退化成静止小框，或省去亮蓝扇贝浪带过渡。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "heron-gongdu-floorplan-cad",
    "title": "多图层平面矢量图形红标检视台 × 累计数值实时更新",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "多图层过滤",
      "平面矢量图形互动",
      "红绿状态语义",
      "实时数值累加"
    ],
    "surfaces": [
      "operate",
      "persuade"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:52-57",
    "previewKind": "bp-floorplan-cad",
    "ratioHint": "1.25:0.75",
    "summary": "在带精细方格的矢量平面图中划分多个独立图层，点击红标节点即可采纳修正并即时切换对应路径与点位标注，顶部实时汇总已修正项的累计数值。",
    "layoutSpec": "1.25:0.75 单线拼接工作台，上方工具条内收图层按钮与汇总数值；无多余阴影与圆角套娃。",
    "interactionSpec": "支持图层压暗聚焦、节点与清单双向联动高亮、采纳/撤销实时变形并同步至外部表单。",
    "avoidSpec": "严禁退化为静态平面图片或省略采纳前后的路径/点位矢量变化。",
    "prompt": "为 {{target}} 设计一个采用「多图层平面矢量图形红标检视台 × 累计数值实时更新」体验模式的「交互与流程」区域。在带精细方格的矢量平面图中划分多个独立图层，点击红标节点即可采纳修正并即时切换对应路径与点位标注，顶部实时汇总已修正项的累计数值。构图与层次：1.25:0.75 单线拼接工作台，上方工具条内收图层按钮与汇总数值；无多余阴影与圆角套娃。交互与动态手感：支持图层压暗聚焦、节点与清单双向联动高亮、采纳/撤销实时变形并同步至外部表单。必须避免：严禁退化为静态平面图片或省略采纳前后的路径/点位矢量变化。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "markfolio-keygrid-z-fan-deck-dock",
    "title": "右露斜插 Z-Stack 透视扇形步骤卡组 × 防碰撞玻璃 Dock",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "右露 Z 轴扇形牌叠",
      "3D 透视推进",
      "左控联动轮转",
      "移动端安全玻璃 Dock"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:58-63",
    "previewKind": "bp-z-fan-deck",
    "ratioHint": "2/3",
    "summary": "避免仅靠垂直排布导致失去空间纵深的不足：右侧步骤卡通过与横向递增偏移露出立体后层边缘；点击左栏步骤、直接点击前卡或使用底部斜切玻璃 Dock 均可物理轮转牌堆顺序，移动端自动安全收口图标个数防止溢出。",
    "layoutSpec": "舞台预留露出后台第 2/3 层彩色卡片右侧缘；底部固定 Dock 居中对齐并限宽防折行。",
    "interactionSpec": "左选项卡、右扇形卡本体与底部 Dock 快捷图标三端同步轮转步骤层叠位置。",
    "avoidSpec": "严禁退化为普通垂直三张平铺步骤卡或在小屏溢出视口的超宽 Dock。",
    "prompt": "为 {{target}} 设计一个采用「右露斜插 Z-Stack 透视扇形步骤卡组 × 防碰撞玻璃 Dock」体验模式的「交互与流程」区域。避免仅靠垂直排布导致失去空间纵深的不足：右侧步骤卡通过与横向递增偏移露出立体后层边缘；点击左栏步骤、直接点击前卡或使用底部斜切玻璃 Dock 均可物理轮转牌堆顺序，移动端自动安全收口图标个数防止溢出。构图与层次：舞台预留露出后台第 2/3 层彩色卡片右侧缘；底部固定 Dock 居中对齐并限宽防折行。交互与动态手感：左选项卡、右扇形卡本体与底部 Dock 快捷图标三端同步轮转步骤层叠位置。必须避免：严禁退化为普通垂直三张平铺步骤卡或在小屏溢出视口的超宽 Dock。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "markfolio-yanzhi-process-deck",
    "title": "粘滞左栏阶段选择 × 可点击三步叠卡联动架构",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "吸附停留阶段导控",
      "双向点击高亮同步",
      "左移激活态叠卡",
      "干净裁切保护"
    ],
    "surfaces": [
      "persuade",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "亮蓝",
      "蓝色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:64-69",
    "previewKind": "bp-process-deck",
    "ratioHint": "",
    "summary": "左侧吸附停留阶段菜单随滚动固定，右侧呈现带左向物理位移激活态的三张深度对比步骤卡（阶段一 → 阶段二 → 阶段三），两侧点击实时双向同步高亮。",
    "layoutSpec": "0.85 份吸附停留左栏 + 1.15 份右侧叠卡流，激活卡带有水平牵引与高亮蓝色描边。",
    "interactionSpec": "无论点按左侧阶段按钮还是直接点选右侧流程卡片，两侧状态同步高亮流转。",
    "avoidSpec": "严禁破坏左栏粘滞吸顶特性，或丢失三步流程的左牵引交互激活态。",
    "prompt": "为 {{target}} 设计一个采用「粘滞左栏阶段选择 × 可点击三步叠卡联动架构」体验模式的「交互与流程」区域。左侧吸附停留阶段菜单随滚动固定，右侧呈现带左向物理位移激活态的三张深度对比步骤卡（阶段一 → 阶段二 → 阶段三），两侧点击实时双向同步高亮。构图与层次：0.85 份吸附停留左栏 + 1.15 份右侧叠卡流，激活卡带有水平牵引与高亮蓝色描边。交互与动态手感：无论点按左侧阶段按钮还是直接点选右侧流程卡片，两侧状态同步高亮流转。必须避免：严禁破坏左栏粘滞吸顶特性，或丢失三步流程的左牵引交互激活态。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "standalone-chapter-snap-deck",
    "title": "整屏分镜吸附切换 × 右缘章节导轨",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "整屏分镜切换",
      "边缘感知吸附",
      "章节进度导轨",
      "零劫持体验"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "architectural",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:70-75",
    "previewKind": "bp-chapter-snap-rail",
    "ratioHint": "",
    "summary": "把长页面编排为节奏鲜明的独立分镜章节：单次滚轮即可干净落入下一屏，右缘挂载极简进度导轨（活动点拉伸为竖条 + 悬浮标签 + 上下切屏按钮）与键盘 ↑/↓ 导航；遇到超过一屏的章节时自动保留内部自由阅读，抵达边缘后再触发切换，彻底规避传统硬劫持滚动的卡死感。",
    "layoutSpec": "桌面端每章最小高度为整屏高度减去顶栏高度居中构图，支持超高章节自然撑开；右缘导轨距视口右侧约 18–24 像素垂直居中，窄屏隐藏文字提示仅留轻点。",
    "interactionSpec": "短章节单次滚轮直接切换，长章节内部自由滚动、抵达上下边缘才切屏；支持 ↑/↓/PageUp/PageDown、导轨直达与「智能分镜 / 原生吸附 / 自由滚动」即时切换；检测到弹窗打开、输入框聚焦或减少动效偏好时自动静默。",
    "avoidSpec": "切勿对所有滚轮事件无条件拦截默认行为锁死长内容；切勿在移动端强行开启强制吸附；导轨禁止遮挡正文或叠加厚重背景框。",
    "prompt": "为 {{target}} 设计一个采用「整屏分镜吸附切换 × 右缘章节导轨」体验模式的「交互与流程」区域。把长页面编排为节奏鲜明的独立分镜章节：单次滚轮即可干净落入下一屏，右缘挂载极简进度导轨（活动点拉伸为竖条 + 悬浮标签 + 上下切屏按钮）与键盘 ↑/↓ 导航；遇到超过一屏的章节时自动保留内部自由阅读，抵达边缘后再触发切换，彻底规避传统硬劫持滚动的卡死感。构图与层次：桌面端每章最小高度为整屏高度减去顶栏高度居中构图，支持超高章节自然撑开；右缘导轨距视口右侧约 18–24 像素垂直居中，窄屏隐藏文字提示仅留轻点。交互与动态手感：短章节单次滚轮直接切换，长章节内部自由滚动、抵达上下边缘才切屏；支持 ↑/↓/PageUp/PageDown、导轨直达与「智能分镜 / 原生吸附 / 自由滚动」即时切换；检测到弹窗打开、输入框聚焦或减少动效偏好时自动静默。必须避免：切勿对所有滚轮事件无条件拦截默认行为锁死长内容；切勿在移动端强行开启强制吸附；导轨禁止遮挡正文或叠加厚重背景框。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "statehouse-shixia-paperclip-steps",
    "title": "黄色回形针别住的倾斜照片卡 + 亮红圆形序号交界流",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "黄色金属回形针",
      "交界亮红序号章",
      "照片压纸卡",
      "交替微倾角度"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "亮红",
      "黄色",
      "米白"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/05-interactive-flow.md:76-81",
    "previewKind": "bp-paperclip-steps",
    "ratioHint": "4°",
    "summary": "重现纸本装置感：纵向排列的四步卡把微倾白框图卡叠在米白纸卡上沿，照片右上角穿插一枚立体的黄色回形针矢量图形，正下方居中嵌入亮红编号圆章。",
    "layoutSpec": "单列居中纵向流，上照片与下卡片纵向负边距重叠约 20 像素并分别反向倾斜 ±2.4°。",
    "interactionSpec": "鼠标经过卡片柔和旋正归位，点击可展开每步的平均耗时与视频记录等补充细节。",
    "avoidSpec": "严禁改为普通三栏或四栏横向图标盒子而丢失垂直叠压照片与回形针拟物机关。",
    "prompt": "为 {{target}} 设计一个采用「黄色回形针别住的倾斜照片卡 + 亮红圆形序号交界流」体验模式的「交互与流程」区域。重现纸本装置感：纵向排列的四步卡把微倾白框图卡叠在米白纸卡上沿，照片右上角穿插一枚立体的黄色回形针矢量图形，正下方居中嵌入亮红编号圆章。构图与层次：单列居中纵向流，上照片与下卡片纵向负边距重叠约 20 像素并分别反向倾斜 ±2.4°。交互与动态手感：鼠标经过卡片柔和旋正归位，点击可展开每步的平均耗时与视频记录等补充细节。必须避免：严禁改为普通三栏或四栏横向图标盒子而丢失垂直叠压照片与回形针拟物机关。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "ugency-playwave-stacked-folders-compare",
    "title": "粘滞堆叠能力大卡 + 4 列外凸 S/1–S/4 彩色顶标栏与横向指标阵",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "吸附停留彩色文件夹叠卡",
      "4 列外凸 S",
      "1–S",
      "4 顶标",
      "环形进度指标",
      "横向指标阵"
    ],
    "surfaces": [
      "persuade"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:82-87",
    "previewKind": "bp-stacked-folders",
    "ratioHint": "4列",
    "summary": "集成中段核心机制：下段 4 张高饱和全宽彩色文件夹大卡（蓝 / 粉 / 绿 / 黄四色），下接伴随渐隐粘滞大标题的 4 列各自凸出顶部文件夹标签的功能柱（任务列表 / 环形指标 / 预览图块 / 柱状图配满宽白底按钮）及横向指标阵。",
    "layoutSpec": "4 张全宽大卡设置递增触发自然堆叠；过程区四列各自顶沿凸出实体选项卡标签直连高饱和内容体。",
    "interactionSpec": "点击任意彩色顶标列瞬时高亮并在下方控制条更新对应详情说明。",
    "avoidSpec": "严禁去掉四色堆叠大卡上的大号数字与右上黑色圆图标，或把四列带顶标的彩柱折成普通单框切换。",
    "prompt": "为 {{target}} 设计一个采用「粘滞堆叠能力大卡 + 4 列外凸 S/1–S/4 彩色顶标栏与横向指标阵」体验模式的「交互与流程」区域。集成中段核心机制：下段 4 张高饱和全宽彩色文件夹大卡（蓝 / 粉 / 绿 / 黄四色），下接伴随渐隐粘滞大标题的 4 列各自凸出顶部文件夹标签的功能柱（任务列表 / 环形指标 / 预览图块 / 柱状图配满宽白底按钮）及横向指标阵。构图与层次：4 张全宽大卡设置递增触发自然堆叠；过程区四列各自顶沿凸出实体选项卡标签直连高饱和内容体。交互与动态手感：点击任意彩色顶标列瞬时高亮并在下方控制条更新对应详情说明。必须避免：严禁去掉四色堆叠大卡上的大号数字与右上黑色圆图标，或把四列带顶标的彩柱折成普通单框切换。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "visaro-crateway-steps-bridge-stub",
    "title": "起点 → 终点 锯齿清单存根 × 圆形暗钮串联四步卡",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "微倾暗黑锯齿存根",
      "实时可勾选检查单",
      "圆形暗钮跨卡连接",
      "虚线路径桥接卡"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖米色",
      "深黑"
    ],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/05-interactive-flow.md:88-94",
    "previewKind": "bp-ticket-stub-steps",
    "ratioHint": "1.25:0.75",
    "summary": "上段用暖米色路径桥接卡牵手右侧 -2.4° 微倾深黑锯齿检查存根（支持逐项勾选并动态统计完成比例）；下段四张步骤卡片在卡片间隙正中嵌入圆形深黑连接钮，将线性步骤串联成具象物理动作链。",
    "layoutSpec": "上段 1.25 : 0.75 分栏比例组合，右存根底边通过锯齿角渐变切出物理票齿；下段四列卡间隙嵌入约 24 像素深黑圆形步进钮。",
    "interactionSpec": "勾选存根任一项即刻更新右上完成计数；点击任一步骤卡或圆形钮均可步进点亮对应阶段。",
    "avoidSpec": "严禁去掉右侧存根的微倾角度及底部锯齿，或把步间圆形钮简化成普通间隔空白。",
    "prompt": "为 {{target}} 设计一个采用「起点 → 终点 锯齿清单存根 × 圆形暗钮串联四步卡」体验模式的「交互与流程」区域。上段用暖米色路径桥接卡牵手右侧 -2.4° 微倾深黑锯齿检查存根（支持逐项勾选并动态统计完成比例）；下段四张步骤卡片在卡片间隙正中嵌入圆形深黑连接钮，将线性步骤串联成具象物理动作链。构图与层次：上段 1.25 : 0.75 分栏比例组合，右存根底边通过锯齿角渐变切出物理票齿；下段四列卡间隙嵌入约 24 像素深黑圆形步进钮。交互与动态手感：勾选存根任一项即刻更新右上完成计数；点击任一步骤卡或圆形钮均可步进点亮对应阶段。必须避免：严禁去掉右侧存根的微倾角度及底部锯齿，或把步间圆形钮简化成普通间隔空白。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "vonder-inline-hover-loupe",
    "title": "正文内嵌双层悬停显微预览视窗与色片对照",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "正文内嵌触发",
      "显微预览",
      "色片对照",
      "编辑叙事",
      "按需揭示"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:95-100",
    "previewKind": "bp-inline-loupe",
    "ratioHint": "",
    "summary": "把冗长的图文参数拆解融入流畅的编辑叙事段中：在关键术语或材质/部件词上施以克制的细下划线或微弱色片标记，悬停、聚焦或点击时于该词附近按需浮出紧凑的双层预览视窗（例如轮廓结构图 + 材质/色彩样本与一句简明注释）。",
    "layoutSpec": "静态阅读态保持干净舒适的 45–65ch 行宽与充足行距，绝不被大量弹窗或常驻标签打断；浮出预览卡带清晰 1px 细边与柔和景深，自动避让视口边界不发生裁切。",
    "interactionSpec": "支持鼠标悬停预览与键盘聚焦/点击锁定两种方式，移动端点击在词句下方内联展开或轻抽屉呈现；按下 Esc 或移出立即平滑收回，确保可中断不卡顿。",
    "avoidSpec": "严禁一行内塞入超过 2 个热词触发器造成圣诞树效应；严禁把必须让所有用户看到的关健价格或警示藏在悬停气泡里。",
    "prompt": "为 {{target}} 设计一个采用「正文内嵌双层悬停显微预览视窗与色片对照」体验模式的「交互式说明」区域。把冗长的图文参数拆解融入流畅的编辑叙事段中：在关键术语或材质/部件词上施以克制的细下划线或微弱色片标记，悬停、聚焦或点击时于该词附近按需浮出紧凑的双层预览视窗（例如轮廓结构图 + 材质/色彩样本与一句简明注释）。构图与层次：静态阅读态保持干净舒适的 45–65ch 行宽与充足行距，绝不被大量弹窗或常驻标签打断；浮出预览卡带清晰 1px 细边与柔和景深，自动避让视口边界不发生裁切。交互与动态手感：支持鼠标悬停预览与键盘聚焦/点击锁定两种方式，移动端点击在词句下方内联展开或轻抽屉呈现；按下 Esc 或移出立即平滑收回，确保可中断不卡顿。必须避免：严禁一行内塞入超过 2 个热词触发器造成圣诞树效应；严禁把必须让所有用户看到的关健价格或警示藏在悬停气泡里。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "vonder-radial-time-rail-dial",
    "title": "24 小时同心圆轨道拨盘与分段流联动",
    "dimension": "interactive",
    "scope": "region",
    "role": "交互与流程（interactive）",
    "featured": false,
    "keywords": [
      "同心圆拨盘",
      "周期轨道",
      "分段流联动",
      "空间时间轴",
      "交互演示"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/05-interactive-flow.md:101-106",
    "previewKind": "bp-radial-dial",
    "ratioHint": "24小时",
    "summary": "适合展示按昼夜周期、阶段循环或步骤环路演进的系统：左侧或中央放置克制的极细同心圆刻度轨道与当前高亮弧段/指针，右侧联动同步展示当前时段或阶段对应的简洁卡片流与核心说明。",
    "layoutSpec": "刻度线保持低对比度发丝级精密感，仅当前激活节点使用唯一主强调色标亮；数字时间与阶段编号统一开启等宽数字排印防跳动。",
    "interactionSpec": "支持点击节点、拖拽轨道点或使用键盘左右方向键顺滑步进切换，右侧内容区交叉淡入并平滑滚至对应摘要；不强制自动轮转打断阅读，若提供演示播放须配明确暂停钮；窄屏下优雅退化为横向分段进度条 + 下方详情卡。",
    "avoidSpec": "严禁在刻度环内塞入过密标签文字导致重叠拥挤；严禁用复杂图形掩盖阶段之间的清晰因果或先后顺序。",
    "prompt": "为 {{target}} 设计一个采用「24 小时同心圆轨道拨盘与分段流联动」体验模式的「周期流程演示」区域。适合展示按昼夜周期、阶段循环或步骤环路演进的系统：左侧或中央放置克制的极细同心圆刻度轨道与当前高亮弧段/指针，右侧联动同步展示当前时段或阶段对应的简洁卡片流与核心说明。构图与层次：刻度线保持低对比度发丝级精密感，仅当前激活节点使用唯一主强调色标亮；数字时间与阶段编号统一开启等宽数字排印防跳动。交互与动态手感：支持点击节点、拖拽轨道点或使用键盘左右方向键顺滑步进切换，右侧内容区交叉淡入并平滑滚至对应摘要；不强制自动轮转打断阅读，若提供演示播放须配明确暂停钮；窄屏下优雅退化为横向分段进度条 + 下方详情卡。必须避免：严禁在刻度环内塞入过密标签文字导致重叠拥挤；严禁用复杂图形掩盖阶段之间的清晰因果或先后顺序。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "daylight-interrupted-manifesto",
    "title": "暖白大字陈述段 + 句内可点击消除红点提示徽章",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": true,
    "keywords": [
      "极简大留白陈述",
      "句内红点提示徽章",
      "低对比转高对比",
      "超轻衬线张力"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "暖白",
      "红色"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:36-41",
    "previewKind": "narrative-accent-copy",
    "ratioHint": "",
    "summary": "大留白暖纸画布上仅保留一段超轻字重衬线陈述，在强调词尾部精准嵌入一枚数字红点提示徽章，让读者亲手体验“信息与视觉噪声被打断、点击后全文瞬间清晰”的情绪反差。",
    "layoutSpec": "区块无任何边框与辅助插画；主句宽度控制在 24 字符–26 字符，上下给足约 10% 视口宽度级留白；红点徽章以上标位置精准咬合在强调词右上角。",
    "interactionSpec": "点击红色提示徽章（如「1 · 示例提示」）切换净化态：徽章平滑转绿消除提示，前导低对比灰字同步提升为高对比可读态。",
    "avoidSpec": "严禁在标题上方追加小圆角标签；严禁把单句陈述改写成带图标的三段式列表。",
    "prompt": "为 {{target}} 设计一个采用「暖白大字陈述段 + 句内可点击消除红点提示徽章」体验模式的「叙事与页脚」区域。大留白暖纸画布上仅保留一段超轻字重衬线陈述，在强调词尾部精准嵌入一枚数字红点提示徽章，让读者亲手体验“信息与视觉噪声被打断、点击后全文瞬间清晰”的情绪反差。构图与层次：区块无任何边框与辅助插画；主句宽度控制在 24 字符–26 字符，上下给足约 10% 视口宽度级留白；红点徽章以上标位置精准咬合在强调词右上角。交互与动态手感：点击红色提示徽章（如「1 · 示例提示」）切换净化态：徽章平滑转绿消除提示，前导低对比灰字同步提升为高对比可读态。必须避免：严禁在标题上方追加小圆角标签；严禁把单句陈述改写成带图标的三段式列表。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "bewellfed-chongxian-fanned-deck-areas",
    "title": "倾角引语卡夹峙视频人像 + 深色内框定位地图",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "倾角卡片夹峙视频",
      "亮色播放按钮人像",
      "亮色竖线三指标",
      "深色内框定位胶囊"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:42-47",
    "previewKind": "bp-fanned-quotes-map",
    "ratioHint": "",
    "summary": "说明内容与多地点信息切换区：上层左右两张微倾暖中性色引语卡夹峙居中带亮色圆点播放按钮的竖屏人物肖像卡，下接亮色细线分割三统计栏；下段深色底中嵌套圆角定位盒，点击交错排列的地点胶囊（配高对比浅色按钮）实时切换对应时刻信息。",
    "layoutSpec": "左/中/右采用「倾角引语卡 / 直立视频框 / 倾角引语卡」排列；下段深色内嵌更暗盒子并让 3 张缩略图严密锚定底边。",
    "interactionSpec": "点击居中人像卡片开启详情抽屉；点选任意地点胶囊更新右侧时刻与状态信息。",
    "avoidSpec": "严禁给姓名文本加装饰性下划线、去掉中卡的亮色播放圆钮或将左侧定位盒平铺成整块浅底图格。",
    "prompt": "为 {{target}} 设计一个采用「倾角引语卡夹峙视频人像 + 深色内框定位地图」体验模式的「叙事与页脚」区域。说明内容与多地点信息切换区：上层左右两张微倾暖中性色引语卡夹峙居中带亮色圆点播放按钮的竖屏人物肖像卡，下接亮色细线分割三统计栏；下段深色底中嵌套圆角定位盒，点击交错排列的地点胶囊（配高对比浅色按钮）实时切换对应时刻信息。构图与层次：左/中/右采用「倾角引语卡 / 直立视频框 / 倾角引语卡」排列；下段深色内嵌更暗盒子并让 3 张缩略图严密锚定底边。交互与动态手感：点击居中人像卡片开启详情抽屉；点选任意地点胶囊更新右侧时刻与状态信息。必须避免：严禁给姓名文本加装饰性下划线、去掉中卡的亮色播放圆钮或将左侧定位盒平铺成整块浅底图格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "brightpath-shiyue-star-pastel-reviews",
    "title": "强调色五星贴纸斜角低饱和评语卡 + 纸飞机轨迹扇贝深色页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "强调色五星贴纸",
      "微倾低饱和评语卡",
      "纸飞机虚线轨迹",
      "页脚扇贝底波"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/06-narrative-footer.md:48-53",
    "previewKind": "narrative-footer-map",
    "ratioHint": "8°",
    "summary": "评价与底栏质感：三张低饱和浅色评价卡向左右微倾且顶角贴有一枚强调色立体五角星贴纸，下方托起聚合评分胶囊并收束于自带虚线回环纸飞机与扇贝波浪底边的深色页脚。",
    "layoutSpec": "3 列等宽卡向两边倾斜 ±2.8°，五星贴纸负定位跨越卡框上沿；深色页脚底缘内置约 36 像素反向扇贝花边。",
    "interactionSpec": "鼠标经过倾斜评语卡时平滑转平并轻微放大，顶部按钮支持一键轮换不同用户角色的评语反馈。",
    "avoidSpec": "严禁去掉强调色五角星贴纸或把深色页脚降级为普通纯色平底无花边收口。",
    "prompt": "为 {{target}} 设计一个采用「强调色五星贴纸斜角低饱和评语卡 + 纸飞机轨迹扇贝深色页脚」体验模式的「叙事与页脚」区域。评价与底栏质感：三张低饱和浅色评价卡向左右微倾且顶角贴有一枚强调色立体五角星贴纸，下方托起聚合评分胶囊并收束于自带虚线回环纸飞机与扇贝波浪底边的深色页脚。构图与层次：3 列等宽卡向两边倾斜 ±2.8°，五星贴纸负定位跨越卡框上沿；深色页脚底缘内置约 36 像素反向扇贝花边。交互与动态手感：鼠标经过倾斜评语卡时平滑转平并轻微放大，顶部按钮支持一键轮换不同用户角色的评语反馈。必须避免：严禁去掉强调色五角星贴纸或把深色页脚降级为普通纯色平底无花边收口。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-baiya-dark-slate-glass-amenities",
    "title": "全宽深色冷调画廊 + 三张半透明磨砂玻璃清单卡",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "深色冷调对比带",
      "四缩略图画廊",
      "磨砂玻璃三栏卡",
      "局部暖色点缀"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:54-59",
    "previewKind": "bp-dark-glass-trio",
    "ratioHint": "16:8.8",
    "summary": "浅底说明段后整屏切入深色冷调高对比舞台，上方切换主视觉大图与细节实拍，下方同屏铺排三张半透明玻璃清单卡收纳条目信息。",
    "layoutSpec": "全宽深底承托 16:8.8 主舞台 + 4 格缩略图行 + 3 列半透明玻璃清单卡片。",
    "interactionSpec": "点击下方四枚场景缩略图瞬时更新大图框与图注说明。",
    "avoidSpec": "严禁把三张清单卡放回浅底页面之外，必须处于整屏深色对比带之内。",
    "prompt": "为 {{target}} 设计一个采用「全宽深色冷调画廊 + 三张半透明磨砂玻璃清单卡」体验模式的「叙事与页脚」区域。浅底说明段后整屏切入深色冷调高对比舞台，上方切换主视觉大图与细节实拍，下方同屏铺排三张半透明玻璃清单卡收纳条目信息。构图与层次：全宽深底承托 16:8.8 主舞台 + 4 格缩略图行 + 3 列半透明玻璃清单卡片。交互与动态手感：点击下方四枚场景缩略图瞬时更新大图框与图注说明。必须避免：严禁把三张清单卡放回浅底页面之外，必须处于整屏深色对比带之内。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-jizhen-dual-tone-wireframes",
    "title": "水印大年份衬底 + 双色调渐隐陈述与 2×3 强调色线框图标阵",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "背景巨字年份水印",
      "双色调阅读明暗梯",
      "2×3 强调色线框图标",
      "方形斜箭块按钮"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:60-65",
    "previewKind": "narrative-story-split",
    "ratioHint": "2×3",
    "summary": "右列陈述背后浮现极低透明度的巨型年份数字，文案前半句高亮全白、后半句降为深灰形成视焦引导，下面紧跟 2×3 组纯粹由强调色细线勾勒的数据指标图标阵与方形斜箭按钮。",
    "layoutSpec": "暗场纯黑画布零圆角边界；线框组保持 1 像素顶部发丝线分割与统一 1.6 像素强调色描边。",
    "interactionSpec": "点击底部斜箭按钮可即时切换后半段灰度陈述对照高亮态。",
    "avoidSpec": "严禁把线框图标改成彩色渐变小圆底盒子，严禁去掉背景超大数字年份水印。",
    "prompt": "为 {{target}} 设计一个采用「水印大年份衬底 + 双色调渐隐陈述与 2×3 强调色线框图标阵」体验模式的「叙事与页脚」区域。右列陈述背后浮现极低透明度的巨型年份数字，文案前半句高亮全白、后半句降为深灰形成视焦引导，下面紧跟 2×3 组纯粹由强调色细线勾勒的数据指标图标阵与方形斜箭按钮。构图与层次：暗场纯黑画布零圆角边界；线框组保持 1 像素顶部发丝线分割与统一 1.6 像素强调色描边。交互与动态手感：点击底部斜箭按钮可即时切换后半段灰度陈述对照高亮态。必须避免：严禁把线框图标改成彩色渐变小圆底盒子，严禁去掉背景超大数字年份水印。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-jizhen-together-orb-footer",
    "title": "强调色圆斜箭替字 + 暗景地形三栏发丝页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "图标替换字母排版",
      "旋转强调色斜箭圆章",
      "暗色地形雾化底图",
      "全宽发丝线页脚列"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:66-71",
    "previewKind": "narrative-footer-map",
    "ratioHint": "12°",
    "summary": "整页压轴巨标题把标题单词中的一个字母直接置换成一枚可悬停旋转的强调色圆箭按钮（↗），坐落在暗色地形薄雾主视觉上方，底下配置方角订阅栏与全宽发丝线导航页脚。",
    "layoutSpec": "圆箭直径与巨字字母视高严密吻合（字号内矢量）；底部三列顶部以 1 像素半透细线统一锁齐。",
    "interactionSpec": "悬停圆箭实现 1.08× 缩放及 +12° 旋转反馈，内嵌订阅表单即时输出提交反馈。",
    "avoidSpec": "严禁将替字圆箭抽离成普通矩形底部按钮，否则将抹除最具张力的收尾记号。",
    "prompt": "为 {{target}} 设计一个采用「强调色圆斜箭替字 + 暗景地形三栏发丝页脚」体验模式的「叙事与页脚」区域。整页压轴巨标题把标题单词中的一个字母直接置换成一枚可悬停旋转的强调色圆箭按钮（↗），坐落在暗色地形薄雾主视觉上方，底下配置方角订阅栏与全宽发丝线导航页脚。构图与层次：圆箭直径与巨字字母视高严密吻合（字号内矢量）；底部三列顶部以 1 像素半透细线统一锁齐。交互与动态手感：悬停圆箭实现 1.08× 缩放及 +12° 旋转反馈，内嵌订阅表单即时输出提交反馈。必须避免：严禁将替字圆箭抽离成普通矩形底部按钮，否则将抹除最具张力的收尾记号。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-qiongtong-together-observatory-footer",
    "title": "多组倍数发丝指标榜 + 强调色圆球嵌字暗景页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "多组倍数值发丝指标榜",
      "嵌字圆球斜箭",
      "暗色地形透明叠底",
      "三栏无框邮件订阅"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:72-77",
    "previewKind": "narrative-footer-map",
    "ratioHint": "",
    "summary": "整合双段收尾节拍：先以超大强调色倍数指标对齐多组年份标识，随后由直径与字高吻合的圆球箭头替换标题词中的一个字母，锚定暗色夜景底图。",
    "layoutSpec": "圆球大小锁定约 0.84 倍字号确保视觉齐平字符；指标列表左设约 140 像素倍数大字列，右留年份对齐标识。",
    "interactionSpec": "点击圆球触发多组状态信息切换，下方订阅输入框即时反馈提交完成。",
    "avoidSpec": "严禁将替换字母的圆球从字干拆出成普通孤立按钮，或砍掉指标榜。",
    "prompt": "为 {{target}} 设计一个采用「多组倍数发丝指标榜 + 强调色圆球嵌字暗景页脚」体验模式的「叙事与页脚」区域。整合双段收尾节拍：先以超大强调色倍数指标对齐多组年份标识，随后由直径与字高吻合的圆球箭头替换标题词中的一个字母，锚定暗色夜景底图。构图与层次：圆球大小锁定约 0.84 倍字号确保视觉齐平字符；指标列表左设约 140 像素倍数大字列，右留年份对齐标识。交互与动态手感：点击圆球触发多组状态信息切换，下方订阅输入框即时反馈提交完成。必须避免：严禁将替换字母的圆球从字干拆出成普通孤立按钮，或砍掉指标榜。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-xuanqiong-amber-wireframe-ledger",
    "title": "水印年份背景配 2×3 强调色线框阵 + [01..03] 无盒发丝折叠列表",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "水印年份底",
      "双明度可读性阶梯",
      "1.5 像素强调色线框阵",
      "零盒框发丝折叠行"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:78-83",
    "previewKind": "bp-wireframe-ledger",
    "ratioHint": "2×3",
    "summary": "采用无边框信息架构：右列浮现巨大背景年份、高对比纯白与灰调渐变长句陈述、6 枚 1.5 像素强调色纯线框通用图标阵以及无盒子细线折叠行。",
    "layoutSpec": "全程 0 像素锐利直角；2×3 线框图标禁止外包圆形或方框色块，仅靠 1 像素顶部发丝线与纯强调色线条维持纪律。",
    "interactionSpec": "支持点击后半段暗灰陈述实时亮灯高亮，点击展开各条目的详细说明与示例参数。",
    "avoidSpec": "严禁给无盒发丝行增加灰底圆角卡片包裹，或将线框图标换成填充色块图标。",
    "prompt": "为 {{target}} 设计一个采用「水印年份背景配 2×3 强调色线框阵 + [01..03] 无盒发丝折叠列表」体验模式的「叙事与页脚」区域。采用无边框信息架构：右列浮现巨大背景年份、高对比纯白与灰调渐变长句陈述、6 枚 1.5 像素强调色纯线框通用图标阵以及无盒子细线折叠行。构图与层次：全程 0 像素锐利直角；2×3 线框图标禁止外包圆形或方框色块，仅靠 1 像素顶部发丝线与纯强调色线条维持纪律。交互与动态手感：支持点击后半段暗灰陈述实时亮灯高亮，点击展开各条目的详细说明与示例参数。必须避免：严禁给无盒发丝行增加灰底圆角卡片包裹，或将线框图标换成填充色块图标。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "crevo-xuanqiong-chat-together-footer",
    "title": "多列对话气泡证言阵 + 强调色替字地形页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "实心强调色破格横杠",
      "多列对话气泡阵",
      "斜箭圆章替换字母",
      "暗色地形页脚"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:84-89",
    "previewKind": "narrative-footer-map",
    "ratioHint": "14°",
    "summary": "顶部实心强调色横杠破格拼接巨标，下接三列即时对话气泡阵；底部用一枚带强调色边线的斜箭圆钮取代标题词中的一个字母。",
    "layoutSpec": "气泡之间 8 像素紧凑堆叠形成消息流视觉节奏；页脚字母内嵌同字号比例圆形斜箭钮。",
    "interactionSpec": "支持单选不同对话气泡高亮阅读，悬停圆箭钮呈 +14° 旋转反馈。",
    "avoidSpec": "严禁合并多条对话气泡成普通单块引用框，严禁把替换的圆箭拆出词干外变成普通矩形按钮。",
    "prompt": "为 {{target}} 设计一个采用「多列对话气泡证言阵 + 强调色替字地形页脚」体验模式的「叙事与页脚」区域。顶部实心强调色横杠破格拼接巨标，下接三列即时对话气泡阵；底部用一枚带强调色边线的斜箭圆钮取代标题词中的一个字母。构图与层次：气泡之间 8 像素紧凑堆叠形成消息流视觉节奏；页脚字母内嵌同字号比例圆形斜箭钮。交互与动态手感：支持单选不同对话气泡高亮阅读，悬停圆箭钮呈 +14° 旋转反馈。必须避免：严禁合并多条对话气泡成普通单块引用框，严禁把替换的圆箭拆出词干外变成普通矩形按钮。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dermato-suyou-feathered-bottle-footer",
    "title": "径向羽化融底产品实拍收尾 + 深色四栏徽记页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "径向渐变羽化",
      "无框溶图过渡带",
      "深色四栏页脚",
      "矢量徽记"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:90-95",
    "previewKind": "narrative-footer-map",
    "ratioHint": "",
    "summary": "一体化页尾：中景产品实拍借助遮罩四周丝滑溶入背景，下接深色底栏与 4 枚矢量徽记纹章。",
    "layoutSpec": "照片四边边缘呈 100% → 0% 平滑过渡不留矩形硬边；深色页脚顶角与呼吸留白自然接驳。",
    "interactionSpec": "内建快捷表单校验与羽化强度实时观察切换按钮。",
    "avoidSpec": "严禁给背景产品实拍套生硬的圆角卡片白框，破坏与页脚融为一体的空间感。",
    "prompt": "为 {{target}} 设计一个采用「径向羽化融底产品实拍收尾 + 深色四栏徽记页脚」体验模式的「叙事与页脚」区域。一体化页尾：中景产品实拍借助遮罩四周丝滑溶入背景，下接深色底栏与 4 枚矢量徽记纹章。构图与层次：照片四边边缘呈 100% → 0% 平滑过渡不留矩形硬边；深色页脚顶角与呼吸留白自然接驳。交互与动态手感：内建快捷表单校验与羽化强度实时观察切换按钮。必须避免：严禁给背景产品实拍套生硬的圆角卡片白框，破坏与页脚融为一体的空间感。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dermato-yingmu-feathered-lens-footer",
    "title": "左置无框排印 + 产品实拍渐变羽化融底四栏页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "左置无盒开放排印",
      "并排双胶囊行动按钮",
      "纵向渐变羽化",
      "四栏极简页脚"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "atmospheric",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:96-101",
    "previewKind": "narrative-footer-map",
    "ratioHint": "",
    "summary": "无任何毛玻璃底盒的标题与并排双胶囊按钮纯然立于产品实拍左侧大片留白区，底图经纵向渐隐消融于四栏页脚之中。",
    "layoutSpec": "左置文本块限制在左侧留白区域内以确保严格落于右侧产品实拍之外的明亮中性留白区；底图高度约 520 像素且底部 50% → 96% 平滑透明过渡。",
    "interactionSpec": "支持高对比实色主按钮与半透明白色副按钮的悬停微跃与页脚快速锚点交互。",
    "avoidSpec": "严禁给左置标题套加实底卡片或居中堆叠遮挡右侧产品主体，必须保持开放留白与纵向渐隐衔接。",
    "prompt": "为 {{target}} 设计一个采用「左置无框排印 + 产品实拍渐变羽化融底四栏页脚」体验模式的「叙事与页脚」区域。无任何毛玻璃底盒的标题与并排双胶囊按钮纯然立于产品实拍左侧大片留白区，底图经纵向渐隐消融于四栏页脚之中。构图与层次：左置文本块限制在左侧留白区域内以确保严格落于右侧产品实拍之外的明亮中性留白区；底图高度约 520 像素且底部 50% → 96% 平滑透明过渡。交互与动态手感：支持高对比实色主按钮与半透明白色副按钮的悬停微跃与页脚快速锚点交互。必须避免：严禁给左置标题套加实底卡片或居中堆叠遮挡右侧产品主体，必须保持开放留白与纵向渐隐衔接。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "filip-yinjian-scribble-colophon",
    "title": "极简陈述 × 手绘矢量图形墨线标注微注",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "手绘矢量标注",
      "编辑式排印",
      "渐进式微注",
      "荧光笔重点"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/06-narrative-footer.md:102-107",
    "previewKind": "narrative-story-split",
    "ratioHint": "",
    "summary": "在克制宽敞的陈述句中，精准嵌入矢量手绘圆圈、波浪线、双下划线与荧光底色划重点，悬停或点击即可浮现材质、笔触与编号微注。",
    "layoutSpec": "单栏正文限宽约 680–780 像素保证舒适行长，行高 1.85 以上留出矢量笔触呼吸空间；搭配底部分隔发丝线与三列轻量说明参数。",
    "interactionSpec": "鼠标悬停或点击被圈注关键词时，高亮墨迹微动并展开下方或旁侧的材质、线宽与编号等批注。",
    "avoidSpec": "切勿在同一句中堆砌过多涂鸦标记，以免破坏纸感底面的冷静克制气质。",
    "prompt": "为 {{target}} 设计一个采用「极简陈述 × 手绘矢量图形墨线标注微注」体验模式的「叙事与页脚」区域。在克制宽敞的陈述句中，精准嵌入矢量手绘圆圈、波浪线、双下划线与荧光底色划重点，悬停或点击即可浮现材质、笔触与编号微注。构图与层次：单栏正文限宽约 680–780 像素保证舒适行长，行高 1.85 以上留出矢量笔触呼吸空间；搭配底部分隔发丝线与三列轻量说明参数。交互与动态手感：鼠标悬停或点击被圈注关键词时，高亮墨迹微动并展开下方或旁侧的材质、线宽与编号等批注。必须避免：切勿在同一句中堆砌过多涂鸦标记，以免破坏纸感底面的冷静克制气质。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "goodgarms-liangwu-tilted-grid-cta",
    "title": "10° 越界 2×2 视差产品实拍墙深色订阅大卡",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "深色圆角收尾大卡",
      "10° 越界 2×2 网格",
      "滚动",
      "鼠标错层视差",
      "无压迫订阅栏"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:108-113",
    "previewKind": "bp-tilted-wall-cta",
    "ratioHint": "2×2",
    "summary": "强收束力底层大卡：深色圆角容器左置温和去催促订阅表单（含即时确认态反馈），右半侧嵌有超出容器上下裁切的倾斜产品照片矩阵，支持随鼠标或滑块实时观测错层视差位移。",
    "layoutSpec": "外框通栏、圆角约 24 像素；右侧网格旋转并故意向上下越界伸出裁切，左侧文案表单严守呼吸留白。",
    "interactionSpec": "移动指针或拖动视差模拟滑杆实时改变两列图片反相位移；表单提交即时显示订阅确认与更新频率说明。",
    "avoidSpec": "严禁将倾斜 2×2 照片网格拉直成普通贴边方图，或删去容器边缘的刻意裁切戏剧张力。",
    "prompt": "为 {{target}} 设计一个采用「10° 越界 2×2 视差产品实拍墙深色订阅大卡」体验模式的「叙事与页脚」区域。强收束力底层大卡：深色圆角容器左置温和去催促订阅表单（含即时确认态反馈），右半侧嵌有超出容器上下裁切的倾斜产品照片矩阵，支持随鼠标或滑块实时观测错层视差位移。构图与层次：外框通栏、圆角约 24 像素；右侧网格旋转并故意向上下越界伸出裁切，左侧文案表单严守呼吸留白。交互与动态手感：移动指针或拖动视差模拟滑杆实时改变两列图片反相位移；表单提交即时显示订阅确认与更新频率说明。必须避免：严禁将倾斜 2×2 照片网格拉直成普通贴边方图，或删去容器边缘的刻意裁切戏剧张力。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "habitline-yuxi-cloud-earth-qr-finale",
    "title": "弧线云海发光里程碑数字 + 云端托举二维码收尾",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "大气云海日出弧线",
      "柔和自发光巨数字",
      "手掌云端设备模型",
      "本地实时音频试听"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:114-119",
    "previewKind": "narrative-accent-copy",
    "ratioHint": "",
    "summary": "上方晨光穿过大气弧线的壮阔云海背景上悬停柔光巨数；下方由云端托举的设备模型弹出二维码及本地实时音频试听示例。",
    "layoutSpec": "数字采用多重叠层实现暖色柔光辉光；底部设备模型置中并留出充足天际云层空间。",
    "interactionSpec": "内置递增计数切换预览与本地实时音频试听，无需外链音频文件。",
    "avoidSpec": "严禁用生硬的纯色深框替代云海弧线背景，或丢弃大字背后的暖色柔光晕染。",
    "prompt": "为 {{target}} 设计一个采用「弧线云海发光里程碑数字 + 云端托举二维码收尾」体验模式的「叙事与页脚」区域。上方晨光穿过大气弧线的壮阔云海背景上悬停柔光巨数；下方由云端托举的设备模型弹出二维码及本地实时音频试听示例。构图与层次：数字采用多重叠层实现暖色柔光辉光；底部设备模型置中并留出充足天际云层空间。交互与动态手感：内置递增计数切换预览与本地实时音频试听，无需外链音频文件。必须避免：严禁用生硬的纯色深框替代云海弧线背景，或丢弃大字背后的暖色柔光晕染。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "habitline-yuxi-dotted-scenario-switch",
    "title": "浅色点阵笔记纸底纹 4 角色选项卡 + 宽容留白保护曲线",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "点阵纸感底纹",
      "四类角色标签切换",
      "宽容中断保护设计",
      "双色调明快对比"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:120-125",
    "previewKind": "bp-dotted-notes-switch",
    "ratioHint": "",
    "summary": "低压力、非强制连续式产品表达：浅灰调圆点网格底纹卡片内置 4 类用户角色标签切换（不同使用节奏的示例角色），并同步展示允许留白的宽容周期日历卡。",
    "layoutSpec": "点阵网格由约 14 像素节距精密绘制。",
    "interactionSpec": "点击 4 个角色标签实时切换问题说明与每日提示；点击日历格可演示「跳过豁免」如何保留连续记录波段。",
    "avoidSpec": "严禁改成冷冰冰的纯白普通表单卡，务必保留点阵笔记纸的质感与暖意。",
    "prompt": "为 {{target}} 设计一个采用「浅色点阵笔记纸底纹 4 角色选项卡 + 宽容留白保护曲线」体验模式的「叙事与页脚」区域。低压力、非强制连续式产品表达：浅灰调圆点网格底纹卡片内置 4 类用户角色标签切换（不同使用节奏的示例角色），并同步展示允许留白的宽容周期日历卡。构图与层次：点阵网格由约 14 像素节距精密绘制。交互与动态手感：点击 4 个角色标签实时切换问题说明与每日提示；点击日历格可演示「跳过豁免」如何保留连续记录波段。必须避免：严禁改成冷冰冰的纯白普通表单卡，务必保留点阵笔记纸的质感与暖意。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "hazel-chenmo-scroll-unblur-manifesto",
    "title": "光学模糊渐进对焦陈述段 + 无衬线/斜体衬线双字体张力",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "渐进光学退模糊",
      "双字体混排张力",
      "纯白无框大留白",
      "直立无衬线体护航"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "纯白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:126-131",
    "previewKind": "narrative-scroll-quote",
    "ratioHint": "",
    "summary": "首屏右栏的微交互：陈述后半句在初入屏时呈柔和虚焦状态，随读者下滑或控制对焦进度丝滑转清；下方仅凭斜体小字统领极简堆叠的能力清单。",
    "layoutSpec": "中文主体严禁强行倾斜假斜体；仅保留西文辅助短标签的纯粹斜体，强化视觉层次差异。",
    "interactionSpec": "内置对焦滑块可实时调节模糊与透明度曲线，还原真实滚动显影手感。",
    "avoidSpec": "严禁将能力清单包进带图标的四格卡片盒子里，或删去陈述末尾的动态模糊对焦机制。",
    "prompt": "为 {{target}} 设计一个采用「光学模糊渐进对焦陈述段 + 无衬线/斜体衬线双字体张力」体验模式的「叙事与页脚」区域。首屏右栏的微交互：陈述后半句在初入屏时呈柔和虚焦状态，随读者下滑或控制对焦进度丝滑转清；下方仅凭斜体小字统领极简堆叠的能力清单。构图与层次：中文主体严禁强行倾斜假斜体；仅保留西文辅助短标签的纯粹斜体，强化视觉层次差异。交互与动态手感：内置对焦滑块可实时调节模糊与透明度曲线，还原真实滚动显影手感。必须避免：严禁将能力清单包进带图标的四格卡片盒子里，或删去陈述末尾的动态模糊对焦机制。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "illustrious-celestia-constellation-timeline",
    "title": "垂直星轨演化轴 × 暖色渐变矢量星芒节点",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "纯黑星轨脊柱",
      "四角星芒矢量图形",
      "暖色演化渐变",
      "移动端单列收敛"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:132-137",
    "previewKind": "narrative-chapter-list",
    "ratioHint": "",
    "summary": "纯黑背景版本里程碑时间轴：1 像素渐变发光脊柱居中贯穿，左右交替排布版本里程碑并锚定于逐级变暖发光的矢量四角星芒节点。",
    "layoutSpec": "桌面端 1 份 : 约 64 像素 : 1 份居中对称交替，移动端收束至左侧约 44 像素脊柱单列阅读。",
    "interactionSpec": "纯净静态阅读节奏配合低干扰星芒辉光，避免花哨滚动抖动。",
    "avoidSpec": "严禁使用普通灰色圆点或字符 ★ 替代发光四角矢量星芒。",
    "prompt": "为 {{target}} 设计一个采用「垂直星轨演化轴 × 暖色渐变矢量星芒节点」体验模式的「叙事与页脚」区域。纯黑背景版本里程碑时间轴：1 像素渐变发光脊柱居中贯穿，左右交替排布版本里程碑并锚定于逐级变暖发光的矢量四角星芒节点。构图与层次：桌面端 1 份 : 约 64 像素 : 1 份居中对称交替，移动端收束至左侧约 44 像素脊柱单列阅读。交互与动态手感：纯净静态阅读节奏配合低干扰星芒辉光，避免花哨滚动抖动。必须避免：严禁使用普通灰色圆点或字符 ★ 替代发光四角矢量星芒。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-canvas-model-compass-wheel",
    "title": "同心圆制图罗盘 × 选项轮盘联动柔彩氛围底色",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "同心圆罗盘",
      "渐隐垂直滚轮",
      "氛围色联动",
      "制图细网格"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:138-143",
    "previewKind": "bp-compass-wheel",
    "ratioHint": "",
    "summary": "选项切换章节：用同心虚线圆与十字准星承托中心锁定徽章及上下渐隐滚轮，点击任意选项同步过渡整块舞台底色与线框色。",
    "layoutSpec": "居中三段式「引导词 | 中心徽章 | 选项列表」，外围叠加约 32 像素淡网格与同心圆矢量图形。",
    "interactionSpec": "点击列表任意选项名称即时更新中心图标、选框颜色与背景柔和色调。",
    "avoidSpec": "严禁去掉垂直渐隐遮罩或将轮盘改造成拥挤的普通标签云。",
    "prompt": "为 {{target}} 设计一个采用「同心圆制图罗盘 × 选项轮盘联动柔彩氛围底色」体验模式的「叙事与页脚」区域。选项切换章节：用同心虚线圆与十字准星承托中心锁定徽章及上下渐隐滚轮，点击任意选项同步过渡整块舞台底色与线框色。构图与层次：居中三段式「引导词 | 中心徽章 | 选项列表」，外围叠加约 32 像素淡网格与同心圆矢量图形。交互与动态手感：点击列表任意选项名称即时更新中心图标、选框颜色与背景柔和色调。必须避免：严禁去掉垂直渐隐遮罩或将轮盘改造成拥挤的普通标签云。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "kite-plotline-emerald-shader-dock",
    "title": "鼠标响应冷色玻璃噪点画布 × 亮色制图选框收尾卡",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "实时 2D 着色器",
      "胶片颗粒质感",
      "等高线矢量层",
      "制图四角控制点"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": true,
    "sourceRef": "references/design-points/06-narrative-footer.md:144-149",
    "previewKind": "bp-shader-dock",
    "ratioHint": "1.15:0.85",
    "summary": "细节展示板块的核心视觉记忆点：无需重型动态图形画布，用轻量二维画布动效合成随鼠标偏转的冷色棱纹玻璃光场与细微胶片颗粒，并与亮色等高线选框收尾卡形成明暗与材质层次呼应。",
    "layoutSpec": "1.15 : 0.85 等分比例非对称双卡并置，背景铺设约 28 像素制图细网格。",
    "interactionSpec": "鼠标移动平滑牵引冷色高光重心；右侧选框词条自动轮换并支持按钮即时切换。",
    "avoidSpec": "严禁降级为静态单色渐变块或删掉鼠标牵引与等高线矢量层次。",
    "prompt": "为 {{target}} 设计一个采用「鼠标响应冷色玻璃噪点画布 × 亮色制图选框收尾卡」体验模式的「叙事与页脚」区域。细节展示板块的核心视觉记忆点：无需重型动态图形画布，用轻量二维画布动效合成随鼠标偏转的冷色棱纹玻璃光场与细微胶片颗粒，并与亮色等高线选框收尾卡形成明暗与材质层次呼应。构图与层次：1.15 : 0.85 等分比例非对称双卡并置，背景铺设约 28 像素制图细网格。交互与动态手感：鼠标移动平滑牵引冷色高光重心；右侧选框词条自动轮换并支持按钮即时切换。必须避免：严禁降级为静态单色渐变块或删掉鼠标牵引与等高线矢量层次。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "lxl-nightbreeze-seal-club",
    "title": "浅暖色极性翻转 × 圆形微标评价切换与高饱和冷色双拼",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "极性色彩翻转",
      "圆形微标切换",
      "高饱和强调色块",
      "去卡片化评价"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:150-155",
    "previewKind": "bp-seal-testimonials",
    "ratioHint": "50/50",
    "summary": "从暗场突然转场至浅暖色画布：上方以 3 枚深色缩写圆形微标配合强调色弧线环切换居中大字引语，下方以人物肖像与高饱和冷色信息卡形成强视觉高潮。",
    "layoutSpec": "最大宽度约 1240 像素居中排布，引语限制约 780 像素宽保证节奏；下方严格 50/50 双拼圆角约 16 像素。",
    "interactionSpec": "点击任意圆形微标平滑放大并显示外围强调色弧线指示，同步刷新引语与署名；按钮支持即时选定反馈。",
    "avoidSpec": "切勿把三句评价并排塞进三个白底阴影卡片，也不要降低高饱和冷色区域的纯度。",
    "prompt": "为 {{target}} 设计一个采用「浅暖色极性翻转 × 圆形微标评价切换与高饱和冷色双拼」体验模式的「叙事与页脚」区域。从暗场突然转场至浅暖色画布：上方以 3 枚深色缩写圆形微标配合强调色弧线环切换居中大字引语，下方以人物肖像与高饱和冷色信息卡形成强视觉高潮。构图与层次：最大宽度约 1240 像素居中排布，引语限制约 780 像素宽保证节奏；下方严格 50/50 双拼圆角约 16 像素。交互与动态手感：点击任意圆形微标平滑放大并显示外围强调色弧线指示，同步刷新引语与署名；按钮支持即时选定反馈。必须避免：切勿把三句评价并排塞进三个白底阴影卡片，也不要降低高饱和冷色区域的纯度。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "mivora-senhuo-corner-cutout-proofs",
    "title": "右下反凹切角入口卡 + 1 像素竖线指标栏与斜切缺角评价卡",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "右下反凹切角框",
      "1 像素竖线指标栏",
      "右上斜切缺角卡",
      "亮色圆点点缀"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:156-161",
    "previewKind": "bp-corner-cutout-proof",
    "ratioHint": "4列",
    "summary": "中下段三处精密视觉工艺：右侧图片右下角用反凹弧线长出的浅色圆角按钮槽、仅有上下横线与 1 像素竖线分割的 4 列数据指标栏，以及坐落深色底上采用右上斜切缺角的浅色证言卡片。",
    "layoutSpec": "切角入口盒配约 18 像素径向反弧；数据栏四栏无外框纯靠边框细线分隔；评价卡固定右上约 24 像素斜切三角。",
    "interactionSpec": "点击切角按钮即时反馈对应模块定位状态；键盘与降级动效全兼容。",
    "avoidSpec": "严禁去掉评价卡右上斜切缺角造型或把数据栏包进 4 个带阴影的独立小盒子里。",
    "prompt": "为 {{target}} 设计一个采用「右下反凹切角入口卡 + 1 像素竖线指标栏与斜切缺角评价卡」体验模式的「叙事与页脚」区域。中下段三处精密视觉工艺：右侧图片右下角用反凹弧线长出的浅色圆角按钮槽、仅有上下横线与 1 像素竖线分割的 4 列数据指标栏，以及坐落深色底上采用右上斜切缺角的浅色证言卡片。构图与层次：切角入口盒配约 18 像素径向反弧；数据栏四栏无外框纯靠边框细线分隔；评价卡固定右上约 24 像素斜切三角。交互与动态手感：点击切角按钮即时反馈对应模块定位状态；键盘与降级动效全兼容。必须避免：严禁去掉评价卡右上斜切缺角造型或把数据栏包进 4 个带阴影的独立小盒子里。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "moremud-mudline-staggered-zine",
    "title": "非对称高宽交错瀑布墙 × 滚动速度耦合反转深色跑马灯",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "滚动速度耦合跑马灯",
      "高宽交替非对称网格",
      "约 38 像素纵错呼吸",
      "反转深色对比带"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "continuous-loop",
    "hasLoop": true,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:162-167",
    "previewKind": "showcase-masonry",
    "ratioHint": "4:5.2",
    "summary": "下半程强弱对冲编辑节奏：上方深色反转评价跑马灯带在页面上下滚动时即时获得速度加速与惯性平滑衰减；下方 2 列图文列表以高/矮交替比率配合右栏约 38 像素纵向错位构成有机瀑布流，点击即刻展开摘要。",
    "layoutSpec": "左列上高(4:5.2)下宽(4:3.1)，右列下沉约 38 像素排布上宽下高，打破千篇一律的等高卡片阵。",
    "interactionSpec": "上下滚动页面可实时加速深色条评价走字；点击任意内容砖块在下方展开对应全文摘录。",
    "avoidSpec": "严禁拉齐为高度完全一样的 2×2 正方形格子或把深色条改成静态文字行。",
    "prompt": "为 {{target}} 设计一个采用「非对称高宽交错瀑布墙 × 滚动速度耦合反转深色跑马灯」体验模式的「叙事与页脚」区域。下半程强弱对冲编辑节奏：上方深色反转评价跑马灯带在页面上下滚动时即时获得速度加速与惯性平滑衰减；下方 2 列图文列表以高/矮交替比率配合右栏约 38 像素纵向错位构成有机瀑布流，点击即刻展开摘要。构图与层次：左列上高(4:5.2)下宽(4:3.1)，右列下沉约 38 像素排布上宽下高，打破千篇一律的等高卡片阵。交互与动态手感：上下滚动页面可实时加速深色条评价走字；点击任意内容砖块在下方展开对应全文摘录。必须避免：严禁拉齐为高度完全一样的 2×2 正方形格子或把深色条改成静态文字行。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "pluto-jiwei-step-cards-footer",
    "title": "3×2 信息 Bento + 粘滞堆叠步骤 01/02/03 流程卡与准线页脚",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "3×2 非对称信息阵",
      "吸附停留粘滞步骤卡",
      "黑白极性堆叠",
      "地平线微光页脚"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:168-173",
    "previewKind": "narrative-footer-map",
    "ratioHint": "3×2",
    "summary": "下半程信息与黑白反转体验：3 列 2 行非对称信息矩阵（实景图 / 可翻页证言 / 可切换标志卡 / 媒体帧流 / 通跨两行淡出到的收束卡），接层叠的步骤 01 白 / 步骤 02 黑 / 步骤 03 中性色卡片与地平线大字标题页脚。",
    "layoutSpec": "信息区左中 2×2 配右列通跨两行；流程卡组使用随滚动依次层叠锁定。",
    "interactionSpec": "支持前后翻页证言、点击左下切换标志牌匾、切换媒体帧流及页脚订阅栏非阻塞提交。",
    "avoidSpec": "严禁将 3×2 非对称阵拉平为 3 张普通等高数字卡或取消步骤 01/02/03 的粘滞堆叠与黑白极性切换。",
    "prompt": "为 {{target}} 设计一个采用「3×2 信息 Bento + 粘滞堆叠步骤 01/02/03 流程卡与准线页脚」体验模式的「叙事与页脚」区域。下半程信息与黑白反转体验：3 列 2 行非对称信息矩阵（实景图 / 可翻页证言 / 可切换标志卡 / 媒体帧流 / 通跨两行淡出到的收束卡），接层叠的步骤 01 白 / 步骤 02 黑 / 步骤 03 中性色卡片与地平线大字标题页脚。构图与层次：信息区左中 2×2 配右列通跨两行；流程卡组使用随滚动依次层叠锁定。交互与动态手感：支持前后翻页证言、点击左下切换标志牌匾、切换媒体帧流及页脚订阅栏非阻塞提交。必须避免：严禁将 3×2 非对称阵拉平为 3 张普通等高数字卡或取消步骤 01/02/03 的粘滞堆叠与黑白极性切换。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "statehouse-shixia-spiral-notebook-quotes",
    "title": "金属线圈装订卡证言轮播 + 极浅圆形微标水印与外挂翻页耳",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "金属螺旋线圈",
      "外挂强调色翻页耳",
      "背景圆形微标水印",
      "证言轮播"
    ],
    "surfaces": [
      "persuade",
      "experience"
    ],
    "styleRegister": "craft-collage",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": true,
    "literalColors": [
      "米白"
    ],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:174-179",
    "previewKind": "narrative-scroll-quote",
    "ratioHint": "",
    "summary": "下半程评价区域：米白大卡左侧贯穿 16 枚立体金属螺旋圈，内贴倾斜小图、圆形标识、背景中心大号圆形微标水印，以及右边缘外凸挂出的强调色书签切换钮。",
    "layoutSpec": "纸页左侧负定位螺旋线圈、内留约 76 像素装订虚线边距；右缘外伸双书签翻页钮。",
    "interactionSpec": "点击右侧上下书签箭头实时翻阅不同证言并刷新示例编号。",
    "avoidSpec": "严禁去掉左侧金属螺旋或把右侧浮动书签改成普通居中圆点指示器。",
    "prompt": "为 {{target}} 设计一个采用「金属线圈装订卡证言轮播 + 极浅圆形微标水印与外挂翻页耳」体验模式的「叙事与页脚」区域。下半程评价区域：米白大卡左侧贯穿 16 枚立体金属螺旋圈，内贴倾斜小图、圆形标识、背景中心大号圆形微标水印，以及右边缘外凸挂出的强调色书签切换钮。构图与层次：纸页左侧负定位螺旋线圈、内留约 76 像素装订虚线边距；右缘外伸双书签翻页钮。交互与动态手感：点击右侧上下书签箭头实时翻阅不同证言并刷新示例编号。必须避免：严禁去掉左侧金属螺旋或把右侧浮动书签改成普通居中圆点指示器。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "visaro-suyi-draggable-dotted-globe",
    "title": "深色圆角收尾卡 × 320 点斐波那契可拖拽 3D 点阵地球仪",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "斐波那契 3D 球面",
      "拖拽惯性旋转",
      "多地点标注亮点",
      "深色大圆角收尾"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:180-185",
    "previewKind": "bp-dotted-globe",
    "ratioHint": "1.05:0.95",
    "summary": "深色约 26 像素大圆角收尾横幅右侧嵌入纯画布绘制的 320 点斐波那契 3D 点阵地球，支持按住自由拖拽与物理惯性自转并标注多个地点坐标。",
    "layoutSpec": "1.05 : 0.95 等分比例非对称配比，画布固定 320×约 320 像素适配 2×，背面点阵自动剔除保持清爽球体轮廓。",
    "interactionSpec": "支持鼠标或触控直接拨动地球旋转并带阻尼滑行，点击地点胶囊即刻转动经纬度锁定对应示例地点。",
    "avoidSpec": "严禁降级为静态图片或不可交互的纯装饰矢量图形圆环。",
    "prompt": "为 {{target}} 设计一个采用「深色圆角收尾卡 × 320 点斐波那契可拖拽 3D 点阵地球仪」体验模式的「叙事与页脚」区域。深色约 26 像素大圆角收尾横幅右侧嵌入纯画布绘制的 320 点斐波那契 3D 点阵地球，支持按住自由拖拽与物理惯性自转并标注多个地点坐标。构图与层次：1.05 : 0.95 等分比例非对称配比，画布固定 320×约 320 像素适配 2×，背面点阵自动剔除保持清爽球体轮廓。交互与动态手感：支持鼠标或触控直接拨动地球旋转并带阻尼滑行，点击地点胶囊即刻转动经纬度锁定对应示例地点。必须避免：严禁降级为静态图片或不可交互的纯装饰矢量图形圆环。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "visaro-suyi-radial-scroll-diagnosis",
    "title": "粘滞单阶段核心圆环 × 五向辐射百分比指标绽放",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "共享粘滞舞台",
      "随滚动缩放绽放",
      "五向百分比指标",
      "点击聚焦圆环"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "operate",
      "read"
    ],
    "styleRegister": "architectural",
    "motionBudget": "authored",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:186-192",
    "previewKind": "narrative-scroll-quote",
    "ratioHint": "5列",
    "summary": "单一视口舞台随滚动进度渐隐开场陈述，中央缩放浮现深色核心圆环并向五方位放射出 5 枚百分比指标胶囊，底部固定操作条收束行动。",
    "layoutSpec": "核心环约 224 像素直径带约 10 像素柔白描边；五枚指标胶囊围绕中心按对角错落，移动端降级为清晰竖向堆叠。",
    "interactionSpec": "支持进度滑块与阶段按钮演示 0% → 72% → 100% 绽放过程，点击任意外围胶囊实时切换核心环示例数值与说明文字。",
    "avoidSpec": "严禁给粘滞祖先使用画框内干净裁切截断交互，或将五向辐射拆成普通 5 列等高数字格。",
    "prompt": "为 {{target}} 设计一个采用「粘滞单阶段核心圆环 × 五向辐射百分比指标绽放」体验模式的「叙事与页脚」区域。单一视口舞台随滚动进度渐隐开场陈述，中央缩放浮现深色核心圆环并向五方位放射出 5 枚百分比指标胶囊，底部固定操作条收束行动。构图与层次：核心环约 224 像素直径带约 10 像素柔白描边；五枚指标胶囊围绕中心按对角错落，移动端降级为清晰竖向堆叠。交互与动态手感：支持进度滑块与阶段按钮演示 0% → 72% → 100% 绽放过程，点击任意外围胶囊实时切换核心环示例数值与说明文字。必须避免：严禁给粘滞祖先使用画框内干净裁切截断交互，或将五向辐射拆成普通 5 列等高数字格。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "dirtyhands-ruled-paper-editorial",
    "title": "行高锁定横线纸排印衬底 + 顺序绘出分隔阵列",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "横线纸衬底",
      "行高锁定",
      "顺序绘线",
      "编辑排印",
      "克制质感"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:193-198",
    "previewKind": "narrative-accent-copy",
    "ratioHint": "",
    "summary": "用极度克制的印刷工艺细节替代廉价卡片框：在温润中性画布上以极淡水平细线构成纸本横线衬底，所有正文基线严格锁定在横线节奏之上，搭配入屏时自左向右依次绘出的水平分隔线阵列展示奖项、里程碑或原则清单。",
    "layoutSpec": "字号层级分明且留出大方边缘空白，清单项仅使用「左序号/年份 + 中核心标题 + 右简短补充」三列对齐排版，无任何多余圆角卡背板。",
    "interactionSpec": "仅在区域首次进入视口时触发一次克制的水平线伸展绘制（总时长 ≤700ms，交错 ≤60ms），已读后保持绝对静止；减弱动效下直接静态呈现全部横线与文字。",
    "avoidSpec": "严禁横线对比度过深抢过正文阅读视线（透明度应极克制）；严禁在中英文混排时行高未实测对齐导致文字穿过横线显得凌乱。",
    "prompt": "为 {{target}} 设计一个采用「行高锁定横线纸排印衬底 + 顺序绘出分隔阵列」体验模式的「品牌宣言与履历」区域。用极度克制的印刷工艺细节替代廉价卡片框：在温润中性画布上以极淡水平细线构成纸本横线衬底，所有正文基线严格锁定在横线节奏之上，搭配入屏时自左向右依次绘出的水平分隔线阵列展示奖项、里程碑或原则清单。构图与层次：字号层级分明且留出大方边缘空白，清单项仅使用「左序号/年份 + 中核心标题 + 右简短补充」三列对齐排版，无任何多余圆角卡背板。交互与动态手感：仅在区域首次进入视口时触发一次克制的水平线伸展绘制（总时长 ≤700ms，交错 ≤60ms），已读后保持绝对静止；减弱动效下直接静态呈现全部横线与文字。必须避免：严禁横线对比度过深抢过正文阅读视线（透明度应极克制）；严禁在中英文混排时行高未实测对齐导致文字穿过横线显得凌乱。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "brightpath-timbre-two-tone-serif",
    "title": "双色正斜衬线语义锚定宣言标题",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "双色标题",
      "正斜混排",
      "衬线定锚",
      "语义强调",
      "编辑感"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:199-204",
    "previewKind": "narrative-scroll-quote",
    "ratioHint": "",
    "summary": "排印手法。在不添加任何徽章、下划线波浪或荧光色块的前提下制造高雅的编辑记忆点：在同一句大号标题中，主干词语保持深中性主墨色正体，仅将 1–3 个承载核心态度的关键词切换为唯一主强调色，并（在具备真斜体字重的拉丁字体场景）配以优雅斜体形成声调起伏。",
    "layoutSpec": "标题行高收紧至 1.08–1.2、字距微收以凝聚体量感，与下方宽裕的正文和单一动作入口形成鲜明对比；严控每句强调词不超过 1 处（最多 30% 字符量）以防失焦。",
    "interactionSpec": "静态排印即具有强叙事张力，无需依赖花哨进入动画；对于中文字符禁止使用浏览器伪斜体倾斜变形，应改用主强调色或字重对比实现同等的双声调语义锚定。",
    "avoidSpec": "严禁整段正文随意穿插多种强调色变成调色盘；严禁为中文强制施加伪斜体导致笔画发虚歪斜。",
    "prompt": "为 {{target}} 设计一个采用「双色正斜衬线语义锚定宣言标题」体验模式的「章节标题与宣言」排印手法。在不添加任何徽章、下划线波浪或荧光色块的前提下制造高雅的编辑记忆点：在同一句大号标题中，主干词语保持深中性主墨色正体，仅将 1–3 个承载核心态度的关键词切换为唯一主强调色，并（在具备真斜体字重的拉丁字体场景）配以优雅斜体形成声调起伏。构图与层次：标题行高收紧至 1.08–1.2、字距微收以凝聚体量感，与下方宽裕的正文和单一动作入口形成鲜明对比；严控每句强调词不超过 1 处（最多 30% 字符量）以防失焦。交互与动态手感：静态排印即具有强叙事张力，无需依赖花哨进入动画；对于中文字符禁止使用浏览器伪斜体倾斜变形，应改用主强调色或字重对比实现同等的双声调语义锚定。必须避免：严禁整段正文随意穿插多种强调色变成调色盘；严禁为中文强制施加伪斜体导致笔画发虚歪斜。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "cabino-moshang-word-opacity-scrub",
    "title": "随视口滚动逐词淡入叙事（Word Opacity Scrub）",
    "dimension": "narrative",
    "scope": "region",
    "role": "叙事与页脚（narrative）",
    "featured": false,
    "keywords": [
      "滚动逐词淡入",
      "叙事节奏",
      "视口锚定",
      "呼吸感长段",
      "渐进显影"
    ],
    "surfaces": [
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "editorial",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/06-narrative-footer.md:205-210",
    "previewKind": "narrative-scroll-quote",
    "ratioHint": "",
    "summary": "让原本容易被快速滑过的 2–4 句核心宣言获得电影字幕般的阅读节奏：初始状态下所有词句以低不透明度（约 18%–28%）静音平铺于宽敞留白中，随着用户自然向下滚动，词句依序从左到右、从上到下平滑过渡至 100% 清晰主墨色。",
    "layoutSpec": "限定在居中或偏左的单栏宽敞容器中（≤62ch），上下给予充裕缓冲留白以承载完整滚动区间，不塞入竞争性图片或悬浮按钮。",
    "interactionSpec": "透明度严格与滚动进度连续映射且可双向回退，绝不锁定页面滚动（零 scroll-jacking）；务必保持低不透明度初始值依然能被辨识出版面结构，并在屏幕阅读器侧保证完整可读；减弱动效与打印/快照模式下直接以 100% 不透明度静态显示。",
    "avoidSpec": "严禁将超过 80 字的长篇说明书全部做成逐词淡入导致阅读疲劳；严禁把文字初始透明度设为 0 让未滚动时显得大片空白坏掉。",
    "prompt": "为 {{target}} 设计一个采用「随视口滚动逐词淡入叙事（Word Opacity Scrub）」体验模式的「品牌宣言」区域。让原本容易被快速滑过的 2–4 句核心宣言获得电影字幕般的阅读节奏：初始状态下所有词句以低不透明度（约 18%–28%）静音平铺于宽敞留白中，随着用户自然向下滚动，词句依序从左到右、从上到下平滑过渡至 100% 清晰主墨色。构图与层次：限定在居中或偏左的单栏宽敞容器中（≤62ch），上下给予充裕缓冲留白以承载完整滚动区间，不塞入竞争性图片或悬浮按钮。交互与动态手感：透明度严格与滚动进度连续映射且可双向回退，绝不锁定页面滚动（零 scroll-jacking）；务必保持低不透明度初始值依然能被辨识出版面结构，并在屏幕阅读器侧保证完整可读；减弱动效与打印/快照模式下直接以 100% 不透明度静态显示。必须避免：严禁将超过 80 字的长篇说明书全部做成逐词淡入导致阅读疲劳；严禁把文字初始透明度设为 0 让未滚动时显得大片空白坏掉。沿用目标项目自身的技术栈、品牌配色、字体、素材与真实文案，只复用上述构图、层级、节奏与交互手感。"
  },
  {
    "slug": "op-master-detail-inspector",
    "title": "主从分栏实时检视台（列表 + 粘滞详情）",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": true,
    "keywords": [
      "主从分栏",
      "实时检视台",
      "键盘切项",
      "粘滞详情",
      "工作台"
    ],
    "surfaces": [
      "operate"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:34-39",
    "previewKind": "operate-master-detail",
    "ratioHint": "0.42:0.58",
    "summary": "避免点击列表项频繁跳页打断上下文：桌面端采用左侧紧凑可扫描队列、右侧粘滞详情面板并排联动，支持鼠标与键盘 ↑/↓ 快速切项并保持滚动位置。",
    "layoutSpec": "桌面约 0.42:0.58 或固定左栏配自适应右栏，以 1 像素分割线与浅色选中态区分当前项，不使用套娃卡片与重阴影；窄屏（≤768px）切换为列表→全高详情抽屉/二级视图并保留返回位置。",
    "interactionSpec": "切换选中项时右侧内容使用短时交叉淡化（≤180ms）并即时更新 URL/选中态；支持 Esc 退出聚焦，加载详情时右侧显示等价骨架而非整页闪白。",
    "avoidSpec": "严禁右栏初始空白（默认选中第一项或给清晰空指引）；严禁在无数据或无选中项时抛出错误。",
    "prompt": "为 {{target}} 设计一个采用「主从分栏实时检视台」体验模式的「Operate 工作台」区域。避免点击列表项频繁跳页打断上下文：桌面端采用左侧紧凑可扫描队列、右侧粘滞详情面板并排联动，支持鼠标与键盘 ↑/↓ 快速切项并保持滚动位置。构图与层次：桌面约 0.42:0.58 或固定左栏配自适应右栏，以 1 像素分割线与浅色选中态区分当前项，不使用套娃卡片与重阴影；窄屏（≤768px）切换为列表→全高详情抽屉/二级视图并保留返回位置。交互与动态手感：切换选中项时右侧内容使用短时交叉淡化（≤180ms）并即时更新 URL/选中态；支持 Esc 退出聚焦，加载详情时右侧显示等价骨架而非整页闪白。必须避免：严禁右栏初始空白（默认选中第一项或给清晰空指引）；严禁在无数据或无选中项时抛出错误。"
  },
  {
    "slug": "op-filter-saved-view-toolbar",
    "title": "单行紧凑筛选工具条（搜索 + Chips + 计数）",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": true,
    "keywords": [
      "筛选工具条",
      "搜索框",
      "激活 Chips",
      "结果计数",
      "一键清除",
      "工作台"
    ],
    "surfaces": [
      "operate",
      "utility",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:40-45",
    "previewKind": "operate-filter-toolbar",
    "ratioHint": "",
    "summary": "把分散的多排下拉收敛成清晰高效的控制条：左置即时搜索框（输入框字号 ≥16px），中段为高频分段切换或紧凑筛选触发器，右置视图切换与唯一主创建按钮；存在激活条件时在其下方紧凑展示可关闭的筛选 Chips、实时结果计数（`tabular-nums`）与「清除全部」。",
    "layoutSpec": "工具条与内容区共用同一容器左/右基准线，单行优先、窄屏折行不遮挡；高风险/低频条件收进筛选弹窗而非堆满首屏。",
    "interactionSpec": "筛选变化即时反馈结果计数，空结果时保留工具条并提供一键重置；支持 URL 参数同步以便分享与刷新恢复。",
    "avoidSpec": "严禁筛选无结果时只留空白区域或把计数隐藏起来；严禁在一排里塞超过 1 个实心主按钮。",
    "prompt": "为 {{target}} 设计一个采用「单行紧凑筛选工具条」体验模式的「Operate 筛选与发现」区域。把分散的多排下拉收敛成清晰高效的控制条：左置即时搜索框（输入框字号 ≥16px），中段为高频分段切换或紧凑筛选触发器，右置视图切换与唯一主创建按钮；存在激活条件时在其下方紧凑展示可关闭的筛选 Chips、实时结果计数（`tabular-nums`）与「清除全部」。构图与层次：工具条与内容区共用同一容器左/右基准线，单行优先、窄屏折行不遮挡；高风险/低频条件收进筛选弹窗而非堆满首屏。交互与动态手感：筛选变化即时反馈结果计数，空结果时保留工具条并提供一键重置；支持 URL 参数同步以便分享与刷新恢复。必须避免：严禁筛选无结果时只留空白区域或把计数隐藏起来；严禁在一排里塞超过 1 个实心主按钮。"
  },
  {
    "slug": "op-inline-edit-ledger",
    "title": "可扫描编号台账与行内编辑",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "数据表",
      "台账",
      "行内编辑",
      "列角色对齐",
      "键盘保存",
      "tabular-nums"
    ],
    "surfaces": [
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:46-51",
    "previewKind": "operate-data-table",
    "ratioHint": "",
    "summary": "围绕高频核对与修改优化列角色：主列左对齐且可换行保护关键名、状态列使用图标+语义文字、数值/时间列右对齐并使用 `tabular-nums`、操作列固定宽度且次要操作收进菜单。",
    "layoutSpec": "去冗余竖线、只留轻柔横向分隔线与悬停浅底高亮；表头吸顶保持长表可读，窄屏转为高信息密度摘要行或受控横向滚动（主列粘滞）。",
    "interactionSpec": "双击或点击行内编辑按钮进入编辑态，Enter 保存并即时回显保存中/成功态，Esc 取消并恢复原值，失败保留用户输入并显示行内错误原因。",
    "avoidSpec": "严禁整表全铺重边框与斑马重色；严禁把行内操作全部设为 hover-only（触摸屏无法发现）。",
    "prompt": "为 {{target}} 设计一个采用「可扫描编号台账与行内编辑」体验模式的「数据表」区域。围绕高频核对与修改优化列角色：主列左对齐且可换行保护关键名、状态列使用图标+语义文字、数值/时间列右对齐并使用 `tabular-nums`、操作列固定宽度且次要操作收进菜单。构图与层次：去冗余竖线、只留轻柔横向分隔线与悬停浅底高亮；表头吸顶保持长表可读，窄屏转为高信息密度摘要行或受控横向滚动（主列粘滞）。交互与动态手感：双击或点击行内编辑按钮进入编辑态，Enter 保存并即时回显保存中/成功态，Esc 取消并恢复原值，失败保留用户输入并显示行内错误原因。必须避免：严禁整表全铺重边框与斑马重色；严禁把行内操作全部设为 hover-only（触摸屏无法发现）。"
  },
  {
    "slug": "op-batch-action-dock",
    "title": "选中浮现底部批量操作条",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "批量操作",
      "多选 Dock",
      "浮动底栏",
      "选中计数",
      "撤销",
      "工作台"
    ],
    "surfaces": [
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:52-57",
    "previewKind": "operate-batch-dock",
    "ratioHint": "",
    "summary": "平时完全隐身不占页面空间；当用户勾选 ≥1 项条目后，底部居中柔和滑入高对比紧凑操作条，清晰显示「已选 N 项」、高频安全动作、危险动作分离位、取消全选按钮。",
    "layoutSpec": "限宽悬浮在视口底部安全区上方（兼容移动端 safe-area），单行不折行、不遮挡主列表最后一行（列表底部预留安全缓冲）。",
    "interactionSpec": "使用 `transform` + `opacity` 进行进出场（退场短于入场）；执行批量操作后自动清空选择并弹出可逆撤销通知；支持 Esc 退出批量态。",
    "avoidSpec": "严禁无选中项时仍挂着禁用态大工具条；严禁把危险批量删除紧贴高频常用按钮。",
    "prompt": "为 {{target}} 设计一个采用「选中浮现底部批量操作条」体验模式的「Operate 交互」区域。平时完全隐身不占页面空间；当用户勾选 ≥1 项条目后，底部居中柔和滑入高对比紧凑操作条，清晰显示「已选 N 项」、高频安全动作、危险动作分离位、取消全选按钮。构图与层次：限宽悬浮在视口底部安全区上方（兼容移动端 safe-area），单行不折行、不遮挡主列表最后一行（列表底部预留安全缓冲）。交互与动态手感：使用 `transform` + `opacity` 进行进出场（退场短于入场）；执行批量操作后自动清空选择并弹出可逆撤销通知；支持 Esc 退出批量态。必须避免：严禁无选中项时仍挂着禁用态大工具条；严禁把危险批量删除紧贴高频常用按钮。"
  },
  {
    "slug": "op-settings-preview-split",
    "title": "分组设置与实时预览双栏",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "设置页",
      "分组表单",
      "实时预览",
      "危险操作隔离",
      "保存状态"
    ],
    "surfaces": [
      "operate",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:58-63",
    "previewKind": "operate-settings-split",
    "ratioHint": "",
    "summary": "把长表单按用户心智拆成带短说明的独立分组，每项严格采用 label 上置、控件输入字号 ≥16px、帮助文字简洁紧随；对于影响外观/通知/展示的偏好，在右侧粘滞栏提供真实可用的实时预览。",
    "layoutSpec": "桌面端左栏表单（限宽 560–640px 保持扫读舒适）、右栏紧凑预览；破坏性或不可逆操作（如删除项目/重置密钥）放在页面最底部独立弱化危险分区，与常规保存彻底拉开距离。",
    "interactionSpec": "修改字段立刻反映在预览区，未保存时出现吸底保存条，保存成功给简短状态回执。",
    "avoidSpec": "严禁把几十个无分组开关堆成一堵墙；严禁在常规表单旁并排摆放删除按钮。",
    "prompt": "为 {{target}} 设计一个采用「分组设置与实时预览双栏」体验模式的「表单与设置」区域。把长表单按用户心智拆成带短说明的独立分组，每项严格采用 label 上置、控件输入字号 ≥16px、帮助文字简洁紧随；对于影响外观/通知/展示的偏好，在右侧粘滞栏提供真实可用的实时预览。构图与层次：桌面端左栏表单（限宽 560–640px 保持扫读舒适）、右栏紧凑预览；破坏性或不可逆操作（如删除项目/重置密钥）放在页面最底部独立弱化危险分区，与常规保存彻底拉开距离。交互与动态手感：修改字段立刻反映在预览区，未保存时出现吸底保存条，保存成功给简短状态回执。必须避免：严禁把几十个无分组开关堆成一堵墙；严禁在常规表单旁并排摆放删除按钮。"
  },
  {
    "slug": "op-kpi-benchmark-strip",
    "title": "紧凑基准指标带（拒绝装饰大卡阵）",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "指标带",
      "KPI",
      "对比基准",
      "tabular-nums",
      "分析概览",
      "工作台"
    ],
    "surfaces": [
      "operate",
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:64-69",
    "previewKind": "operate-kpi-strip",
    "ratioHint": "2×2",
    "summary": "放弃笨重的“四张大白卡阵”，改用单层水平分隔线或发丝竖线切分的紧凑指标条：每项包含明确指标名、等宽主数值（`tabular-nums`）、同比/环比变化（带方向图标与语义色）及统计口径/时间窗口。",
    "layoutSpec": "主数值字号显著高于标签但克制不浮夸，最多 3–5 项并列，第一项可承载核心主指标略作视觉强调；窄屏重排为 2×2 清晰网格无挤压。",
    "interactionSpec": "点击单个指标可高亮或下钻联动下方图表/明细；切换时间窗口时数字做轻量平滑过渡（尊重减弱动效）。",
    "avoidSpec": "严禁只有孤立大数字却没有时间范围与对比基准；严禁在指标卡里塞满装饰性虚构折线图。",
    "prompt": "为 {{target}} 设计一个采用「紧凑基准指标带」体验模式的「分析与指标」区域。放弃笨重的“四张大白卡阵”，改用单层水平分隔线或发丝竖线切分的紧凑指标条：每项包含明确指标名、等宽主数值（`tabular-nums`）、同比/环比变化（带方向图标与语义色）及统计口径/时间窗口。构图与层次：主数值字号显著高于标签但克制不浮夸，最多 3–5 项并列，第一项可承载核心主指标略作视觉强调；窄屏重排为 2×2 清晰网格无挤压。交互与动态手感：点击单个指标可高亮或下钻联动下方图表/明细；切换时间窗口时数字做轻量平滑过渡（尊重减弱动效）。必须避免：严禁只有孤立大数字却没有时间范围与对比基准；严禁在指标卡里塞满装饰性虚构折线图。"
  },
  {
    "slug": "op-activity-grouped-feed",
    "title": "时间分组活动流与可撤销操作",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "活动流",
      "通知列表",
      "时间分组",
      "未读区分",
      "可撤销"
    ],
    "surfaces": [
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:70-75",
    "previewKind": "operate-activity-feed",
    "ratioHint": "",
    "summary": "按「今天 / 昨天 / 本周 / 更早」做清晰时间分组并吸附轻柔组标题，每条活动精炼呈现：操作者/主体、动词动作、可点击对象锚点、相对时间（悬停或详情看精确时间）与未读微标。",
    "layoutSpec": "单列居中舒适行长，依靠细微留白与未读圆点区分层次，不给每条活动单独套圆角卡；提供「仅看未读 / 全部标为已读」轻量筛选与动作。",
    "interactionSpec": "点击对象锚点直接跳转并保留返回上下文；标为已读或归档支持轻量撤销，新增/移除使用列表位移动画保持空间连续。",
    "avoidSpec": "严禁无时间分组的纯流水长列表；严禁只用色差区分已读/未读而忽略字重或圆点线索。",
    "prompt": "为 {{target}} 设计一个采用「时间分组活动流」体验模式的「活动与通知」区域。按「今天 / 昨天 / 本周 / 更早」做清晰时间分组并吸附轻柔组标题，每条活动精炼呈现：操作者/主体、动词动作、可点击对象锚点、相对时间（悬停或详情看精确时间）与未读微标。构图与层次：单列居中舒适行长，依靠细微留白与未读圆点区分层次，不给每条活动单独套圆角卡；提供「仅看未读 / 全部标为已读」轻量筛选与动作。交互与动态手感：点击对象锚点直接跳转并保留返回上下文；标为已读或归档支持轻量撤销，新增/移除使用列表位移动画保持空间连续。必须避免：严禁无时间分组的纯流水长列表；严禁只用色差区分已读/未读而忽略字重或圆点线索。"
  },
  {
    "slug": "op-onboarding-progress-checklist",
    "title": "可折叠任务清单引导",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "新手引导",
      "任务清单",
      "进度条",
      "当前步",
      "可跳过"
    ],
    "surfaces": [
      "operate",
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:76-81",
    "previewKind": "operate-checklist",
    "ratioHint": "2/5",
    "summary": "用于新工作区或复杂功能冷启动：顶部显示总完成度（例如 `2/5 已完成` + 细进度条）与收起/稍后再说入口；列表内只展开当前唯一推荐下一步并配明确动词按钮，其余已完成项弱化勾销、未开始项保持紧凑。",
    "layoutSpec": "不遮挡主工作区（内嵌面板或侧栏轻卡，拒绝强制全屏遮罩向导）；窄屏默认紧凑折叠可按需展开。",
    "interactionSpec": "每完成一项即时更新进度条与计数，下一待办顺滑接管焦点；全部完成后切换为简洁收尾提示并允许主动关闭不再打扰。",
    "avoidSpec": "严禁在未完成前隐藏真实工作区内容；严禁所有 5 步同时展开成等权大说明卡。",
    "prompt": "为 {{target}} 设计一个采用「可折叠任务清单引导」体验模式的「引导与步骤」区域。用于新工作区或复杂功能冷启动：顶部显示总完成度（例如 `2/5 已完成` + 细进度条）与收起/稍后再说入口；列表内只展开当前唯一推荐下一步并配明确动词按钮，其余已完成项弱化勾销、未开始项保持紧凑。构图与层次：不遮挡主工作区（内嵌面板或侧栏轻卡，拒绝强制全屏遮罩向导）；窄屏默认紧凑折叠可按需展开。交互与动态手感：每完成一项即时更新进度条与计数，下一待办顺滑接管焦点；全部完成后切换为简洁收尾提示并允许主动关闭不再打扰。必须避免：严禁在未完成前隐藏真实工作区内容；严禁所有 5 步同时展开成等权大说明卡。"
  },
  {
    "slug": "op-permission-gate-matrix",
    "title": "角色 × 权限对照矩阵",
    "dimension": "operate-element",
    "scope": "region",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "权限矩阵",
      "角色管理",
      "继承态",
      "影响摘要",
      "表格"
    ],
    "surfaces": [
      "operate"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:82-87",
    "previewKind": "showcase-spec-matrix",
    "ratioHint": "",
    "summary": "横向列为角色（管理员 / 编辑 / 只读等），纵向按业务域分组列出权限项，支持按域折叠与关键字检索。",
    "layoutSpec": "左侧权限名列固定粘滞，单元格清晰区分「显式允许 / 显式拒绝 / 继承自默认角色」三种视觉符号，不单靠颜色；底部或顶部汇总待提交的权限变更数量与受影响成员数。",
    "interactionSpec": "点击切换时即时更新状态与影响提示，高风险权限变更需二次确认；窄屏切换为「单角色选择 → 权限分组开关列表」以防横向溢出。",
    "avoidSpec": "严禁在移动端硬压超宽矩阵；严禁让「继承」和「显式关闭」长得一模一样。",
    "prompt": "为 {{target}} 设计一个采用「角色 × 权限对照矩阵」体验模式的「账户与权限」区域。横向列为角色（管理员 / 编辑 / 只读等），纵向按业务域分组列出权限项，支持按域折叠与关键字检索。构图与层次：左侧权限名列固定粘滞，单元格清晰区分「显式允许 / 显式拒绝 / 继承自默认角色」三种视觉符号，不单靠颜色；底部或顶部汇总待提交的权限变更数量与受影响成员数。交互与动态手感：点击切换时即时更新状态与影响提示，高风险权限变更需二次确认；窄屏切换为「单角色选择 → 权限分组开关列表」以防横向溢出。必须避免：严禁在移动端硬压超宽矩阵；严禁让「继承」和「显式关闭」长得一模一样。"
  },
  {
    "slug": "op-command-palette-jump",
    "title": "键盘命令面板与快速跳转",
    "dimension": "operate-element",
    "scope": "element",
    "role": "工作台区域（operate）",
    "featured": false,
    "keywords": [
      "命令面板",
      "快速跳转",
      "键盘导航",
      "分组搜索",
      "快捷键"
    ],
    "surfaces": [
      "operate",
      "read",
      "utility"
    ],
    "styleRegister": "interactive-tool",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:88-95",
    "previewKind": "nav-command-toolbar",
    "ratioHint": "",
    "summary": "通过 `⌘K / Ctrl+K` 或顶部轻量搜索触发器呼出居中模态命令框，提供分组即时检索（页面跳转 / 常用操作 / 最近访问），每项右侧标注真实可用的快捷键提示。",
    "layoutSpec": "居中限宽浮层（宽约 560–640px，顶部偏上黄金视区），输入框字号 ≥16px、下方滚动结果区限制最大高度防溢出；柔和背景遮罩并严格锁定焦点。",
    "interactionSpec": "↑/↓ 切换高亮项、Enter 执行、Esc 关闭并归还焦点至触发器；输入变化无闪烁过滤，无匹配时给出清晰空状态与替代动作。",
    "avoidSpec": "严禁只做装饰性 `⌘K` 按钮却不支持真实键盘操作；严禁在结果里塞入与当前权限无关的不可执行命令。",
    "prompt": "为 {{target}} 设计一个采用「键盘命令面板与快速跳转」体验模式的「导航与工具」组件。通过 `⌘K / Ctrl+K` 或顶部轻量搜索触发器呼出居中模态命令框，提供分组即时检索（页面跳转 / 常用操作 / 最近访问），每项右侧标注真实可用的快捷键提示。构图与层次：居中限宽浮层（宽约 560–640px，顶部偏上黄金视区），输入框字号 ≥16px、下方滚动结果区限制最大高度防溢出；柔和背景遮罩并严格锁定焦点。交互与动态手感：↑/↓ 切换高亮项、Enter 执行、Esc 关闭并归还焦点至触发器；输入变化无闪烁过滤，无匹配时给出清晰空状态与替代动作。必须避免：严禁只做装饰性 `⌘K` 按钮却不支持真实键盘操作；严禁在结果里塞入与当前权限无关的不可执行命令。"
  },
  {
    "slug": "el-empty-state-action",
    "title": "行动型空状态",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": true,
    "keywords": [
      "空状态",
      "无数据",
      "主行动",
      "引导创建",
      "占位"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:96-101",
    "previewKind": "operate-empty-state",
    "ratioHint": "",
    "summary": "针对首次使用、筛选无结果、无权限三种不同语境分别给出诚实说明：图标退让、标题用一句话说清“这里还没有什么 / 为什么为空”、辅助说明不超过 2 行，并给出**唯一实心主行动按钮**（如「创建第一条项目」或「清除筛选条件」）及至多 1 个次要链接（如「查看示例/导入」）。",
    "layoutSpec": "在所属容器内适度留白居中，不做巨幅插画占满视口、不套重边框。",
    "interactionSpec": "点击主行动直接打开创建流或重置筛选，焦距自然落在下一步控件上。",
    "avoidSpec": "严禁只写“暂无数据”四个字让用户干瞪眼；严禁在筛选无结果时错放“新建”按钮而漏掉“清除筛选”。",
    "prompt": "为 {{target}} 设计一个采用「行动型空状态」体验模式的「空状态」元素。针对首次使用、筛选无结果、无权限三种不同语境分别给出诚实说明：图标退让、标题用一句话说清“这里还没有什么 / 为什么为空”、辅助说明不超过 2 行，并给出**唯一实心主行动按钮**（如「创建第一条项目」或「清除筛选条件」）及至多 1 个次要链接（如「查看示例/导入」）。构图与层次：在所属容器内适度留白居中，不做巨幅插画占满视口、不套重边框。交互与动态手感：点击主行动直接打开创建流或重置筛选，焦距自然落在下一步控件上。必须避免：严禁只写“暂无数据”四个字让用户干瞪眼；严禁在筛选无结果时错放“新建”按钮而漏掉“清除筛选”。"
  },
  {
    "slug": "el-error-recovery-banner",
    "title": "可恢复错误横幅与上下文保留",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": true,
    "keywords": [
      "错误提示",
      "错误恢复",
      "表单校验",
      "重试",
      "保留输入"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:102-107",
    "previewKind": "operate-alert-banner",
    "ratioHint": "",
    "summary": "把所有报错写成人话三要素：**出了什么问题 + 可能原因 + 具体修复/下一步操作**。表单级错误在字段正下方内联展示并同步顶部错误摘要（可点击跳到对应输入框）；请求级错误展示柔和语义底色横幅配明确「重试」按钮。",
    "layoutSpec": "图标 + 文字双通道传递错误态，语义色仅用于强调边框/图标/标题文字而不铺满刺眼大红底。",
    "interactionSpec": "出错后**完整保留用户已输入的全部内容**；使用 `role=\"alert\"` / `aria-live` 确保读屏播报；重试期间按钮显示加载态防重复提交。",
    "avoidSpec": "严禁只弹出“出错了 / Error 500”；严禁出错时重置表单或自动消失导致用户来不及看清。",
    "prompt": "为 {{target}} 设计一个采用「可恢复错误横幅与上下文保留」体验模式的「错误状态」元素。把所有报错写成人话三要素：**出了什么问题 + 可能原因 + 具体修复/下一步操作**。表单级错误在字段正下方内联展示并同步顶部错误摘要（可点击跳到对应输入框）；请求级错误展示柔和语义底色横幅配明确「重试」按钮。构图与层次：图标 + 文字双通道传递错误态，语义色仅用于强调边框/图标/标题文字而不铺满刺眼大红底。交互与动态手感：出错后**完整保留用户已输入的全部内容**；使用 `role=\"alert\"` / `aria-live` 确保读屏播报；重试期间按钮显示加载态防重复提交。必须避免：严禁只弹出“出错了 / Error 500”；严禁出错时重置表单或自动消失导致用户来不及看清。"
  },
  {
    "slug": "el-skeleton-layout-match",
    "title": "结构等价骨架屏",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "骨架屏",
      "加载态",
      "防布局跳动",
      "CLS",
      "占位匹配"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "experience",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:108-113",
    "previewKind": "operate-skeleton-match",
    "ratioHint": "",
    "summary": "摒弃整页大转圈，用与真实内容**行列比例、头像/图框尺寸、间距完全一致**的中性浅色占位块承接加载过程，使真实数据到达时几乎零布局跳动（CLS ≈ 0）。",
    "layoutSpec": "占位块遵循目标容器圆角尺度与行高，层次克制简洁；超过 150ms 才淡入骨架避免极快请求闪烁。",
    "interactionSpec": "仅使用极轻缓的明度/透明度过渡（减弱动效偏好下保持静止占位）；加载超时或失败无缝切换为可恢复错误态。",
    "avoidSpec": "严禁骨架结构和最终页面排版南辕北辙；严禁刺眼高饱和闪烁或长时间卡死无超时兜底。",
    "prompt": "为 {{target}} 设计一个采用「结构等价骨架屏」体验模式的「加载状态」元素。摒弃整页大转圈，用与真实内容**行列比例、头像/图框尺寸、间距完全一致**的中性浅色占位块承接加载过程，使真实数据到达时几乎零布局跳动（CLS ≈ 0）。构图与层次：占位块遵循目标容器圆角尺度与行高，层次克制简洁；超过 150ms 才淡入骨架避免极快请求闪烁。交互与动态手感：仅使用极轻缓的明度/透明度过渡（减弱动效偏好下保持静止占位）；加载超时或失败无缝切换为可恢复错误态。必须避免：严禁骨架结构和最终页面排版南辕北辙；严禁刺眼高饱和闪烁或长时间卡死无超时兜底。"
  },
  {
    "slug": "el-destructive-confirm-dialog",
    "title": "分级破坏性确认框",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "删除确认",
      "高风险操作",
      "弹窗",
      "不可逆",
      "焦点安全"
    ],
    "surfaces": [
      "operate",
      "utility",
      "persuade"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:114-119",
    "previewKind": "operate-modal-popover",
    "ratioHint": "",
    "summary": "按风险分级处理：可撤销的小删除直接执行并弹撤销条（不打扰弹窗）；不可逆或影响多人的删除才弹出确认框，标题写清「删除 + 具体对象名称」，正文直述后果（会连带失去什么、能否恢复），高风险操作要求手动输入对象名解锁主删除按钮。",
    "layoutSpec": "紧凑模态框（宽约 420–480px），主取消按钮清晰稳定、危险按钮使用语义危险色并置于不误触位置。",
    "interactionSpec": "初始焦点**默认落在取消按钮**而非确认删除按钮；支持 Esc 关闭并归还焦点；提交时显示进行中状态防双击。",
    "avoidSpec": "严禁写模糊的“确定吗？[确定][取消]”；严禁默认把焦点放在危险删除按钮上。",
    "prompt": "为 {{target}} 设计一个采用「分级破坏性确认框」体验模式的「确认弹窗」元素。按风险分级处理：可撤销的小删除直接执行并弹撤销条（不打扰弹窗）；不可逆或影响多人的删除才弹出确认框，标题写清「删除 + 具体对象名称」，正文直述后果（会连带失去什么、能否恢复），高风险操作要求手动输入对象名解锁主删除按钮。构图与层次：紧凑模态框（宽约 420–480px），主取消按钮清晰稳定、危险按钮使用语义危险色并置于不误触位置。交互与动态手感：初始焦点**默认落在取消按钮**而非确认删除按钮；支持 Esc 关闭并归还焦点；提交时显示进行中状态防双击。必须避免：严禁写模糊的“确定吗？[确定][取消]”；严禁默认把焦点放在危险删除按钮上。"
  },
  {
    "slug": "el-undo-toast-notice",
    "title": "可逆撤销通知条",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "撤销提示",
      "Toast",
      "通知条",
      "非阻塞反馈",
      "悬停暂停"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:120-125",
    "previewKind": "operate-undo-toast",
    "ratioHint": "",
    "summary": "用户完成删除、归档、状态变更等可逆操作后，在底部不遮挡主操作处呈现轻巧通知条：写明具体结果（如「已归档 1 个项目」），并在同一行提供明确「撤销」按钮与手动关闭钮。",
    "layoutSpec": "紧凑单行高对比表面，带语义状态小图标，兼容移动端 safe-area。",
    "interactionSpec": "自动关闭倒计时（通常 5–7 秒）在鼠标悬停或键盘聚焦期间**自动暂停**；进出场使用 `transform + opacity` 可中断过渡；使用 `aria-live=\"polite\"` 播报。",
    "avoidSpec": "严禁把需要用户认真阅读的长错误放进自动消失 Toast 里；严禁多条 Toast 疯狂叠高遮蔽半个屏幕。",
    "prompt": "为 {{target}} 设计一个采用「可逆撤销通知条」体验模式的「反馈通知」元素。用户完成删除、归档、状态变更等可逆操作后，在底部不遮挡主操作处呈现轻巧通知条：写明具体结果（如「已归档 1 个项目」），并在同一行提供明确「撤销」按钮与手动关闭钮。构图与层次：紧凑单行高对比表面，带语义状态小图标，兼容移动端 safe-area。交互与动态手感：自动关闭倒计时（通常 5–7 秒）在鼠标悬停或键盘聚焦期间**自动暂停**；进出场使用 `transform + opacity` 可中断过渡；使用 `aria-live=\"polite\"` 播报。必须避免：严禁把需要用户认真阅读的长错误放进自动消失 Toast 里；严禁多条 Toast 疯狂叠高遮蔽半个屏幕。"
  },
  {
    "slug": "el-status-badge-pair",
    "title": "诚实双通道状态标签",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "状态标签",
      "Badge",
      "双通道语义",
      "对比度",
      "无障碍"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:126-131",
    "previewKind": "operate-status-badges",
    "ratioHint": "4.5:1",
    "summary": "每个状态标签同时使用 **图标或实心小圆点 + 明确短文字**（1–3 字，如「已通过」「待审」「失败」），配低饱和语义柔和底色与达标（≥4.5:1）前景色文字，确保色觉障碍用户与灰度截图下同样清晰可读。",
    "layoutSpec": "字号紧凑但不低于 12px，左右内边距克制均衡，行内与周边文字基线对齐；每行/每卡克制数量，避免标签堆叠成彩虹墙。",
    "interactionSpec": "纯状态标签保持静止（拒绝无意义的呼吸灯闪烁）；如可点击筛选，补充清晰悬停态与 `focus-visible` 描边。",
    "avoidSpec": "严禁单靠一个小彩点或纯色块表达状态；严禁在所有静态标签上加 `animate-pulse`。",
    "prompt": "为 {{target}} 设计一个采用「诚实双通道状态标签」体验模式的「状态元素」组件。每个状态标签同时使用 **图标或实心小圆点 + 明确短文字**（1–3 字，如「已通过」「待审」「失败」），配低饱和语义柔和底色与达标（≥4.5:1）前景色文字，确保色觉障碍用户与灰度截图下同样清晰可读。构图与层次：字号紧凑但不低于 12px，左右内边距克制均衡，行内与周边文字基线对齐；每行/每卡克制数量，避免标签堆叠成彩虹墙。交互与动态手感：纯状态标签保持静止（拒绝无意义的呼吸灯闪烁）；如可点击筛选，补充清晰悬停态与 `focus-visible` 描边。必须避免：严禁单靠一个小彩点或纯色块表达状态；严禁在所有静态标签上加 `animate-pulse`。"
  },
  {
    "slug": "el-segmented-mode-switch",
    "title": "分段模式切换控件",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "分段控件",
      "视图切换",
      "滑动指示器",
      "键盘方向键",
      "互斥选项"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "experience",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:132-137",
    "previewKind": "nav-tabs-indicator",
    "ratioHint": "",
    "summary": "适合 2–5 个互斥短选项（如日/周/月、列表/网格、浅色/深色/跟随系统），使用一体凹槽轨道承托单一滑动高亮滑块，视觉清晰表达当前选中态而不显碎乱。",
    "layoutSpec": "等高统一内边距，选项文字短小不折行；在窄屏空间不足时切换为等宽紧排或下收至下拉选择器。",
    "interactionSpec": "选中滑块使用 `transform` 短时弹性过渡（≤200ms），遵循减弱动效；实现 `radiogroup` / `tablist` 语义并完整支持左右方向键、`Home`/`End` 切换。",
    "avoidSpec": "严禁塞入超过 5 个选项造成拥挤换行；严禁用毫无联系的孤立药丸按钮代替一体式分段切换。",
    "prompt": "为 {{target}} 设计一个采用「分段模式切换控件」体验模式的「切换元素」组件。适合 2–5 个互斥短选项（如日/周/月、列表/网格、浅色/深色/跟随系统），使用一体凹槽轨道承托单一滑动高亮滑块，视觉清晰表达当前选中态而不显碎乱。构图与层次：等高统一内边距，选项文字短小不折行；在窄屏空间不足时切换为等宽紧排或下收至下拉选择器。交互与动态手感：选中滑块使用 `transform` 短时弹性过渡（≤200ms），遵循减弱动效；实现 `radiogroup` / `tablist` 语义并完整支持左右方向键、`Home`/`End` 切换。必须避免：严禁塞入超过 5 个选项造成拥挤换行；严禁用毫无联系的孤立药丸按钮代替一体式分段切换。"
  },
  {
    "slug": "el-form-dirty-save-bar",
    "title": "脏表单吸底保存条",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "未保存提示",
      "吸底保存条",
      "表单状态",
      "放弃修改",
      "连续性"
    ],
    "surfaces": [
      "operate",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:138-143",
    "previewKind": "operate-form-field",
    "ratioHint": "",
    "summary": "平时不占版面；只要任意字段相对初始值发生变化，页面/面板底部轻巧滑入保存条：左侧提示「有未保存的更改」，右侧配次要「放弃修改」与唯一实心「保存更改」主按钮。",
    "layoutSpec": "与表单内容列对齐、微弱上边界线与柔和浮层阴影，避免遮挡最底部字段（底部预留安全缓冲）。",
    "interactionSpec": "保存中锁定按钮防重复提交，成功后状态短暂切为已保存并平滑收回；点击「放弃修改」即时回滚到初始值并收回保存条。",
    "avoidSpec": "严禁表单没改时依然亮着可点击的“保存”制造困惑；严禁用户未保存误点跳转时毫无提醒直接丢数据。",
    "prompt": "为 {{target}} 设计一个采用「脏表单吸底保存条」体验模式的「表单反馈」元素。平时不占版面；只要任意字段相对初始值发生变化，页面/面板底部轻巧滑入保存条：左侧提示「有未保存的更改」，右侧配次要「放弃修改」与唯一实心「保存更改」主按钮。构图与层次：与表单内容列对齐、微弱上边界线与柔和浮层阴影，避免遮挡最底部字段（底部预留安全缓冲）。交互与动态手感：保存中锁定按钮防重复提交，成功后状态短暂切为已保存并平滑收回；点击「放弃修改」即时回滚到初始值并收回保存条。必须避免：严禁表单没改时依然亮着可点击的“保存”制造困惑；严禁用户未保存误点跳转时毫无提醒直接丢数据。"
  },
  {
    "slug": "el-offline-stale-ribbon",
    "title": "离线与数据陈旧提示条",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "离线提示",
      "数据陈旧",
      "弱网降级",
      "只读缓存",
      "重试"
    ],
    "surfaces": [
      "operate",
      "read",
      "utility"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "subtle",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:144-149",
    "previewKind": "operate-alert-banner",
    "ratioHint": "",
    "summary": "网络断开或同步失败时，在工作区顶部（主内容上方、不阻断浏览）呈现细窄语义提示条：说明「当前离线，正显示缓存数据（上次更新 HH:MM）」并提供「立即重试」按钮；恢复连接后给出简短已同步反馈并收起。",
    "layoutSpec": "高度紧凑（约 36–40px），使用柔和警告/信息底色与达标深色文字，不侵占大块首屏。",
    "interactionSpec": "保留当前页面的只读缓存内容可读可查，禁用必须联网的写入操作并说明原因；使用 `aria-live=\"polite\"`。",
    "avoidSpec": "严禁断网时直接白屏或用全屏弹窗锁死整个应用；严禁隐藏数据最后同步时间让用户误以为看到的是实时结果。",
    "prompt": "为 {{target}} 设计一个采用「离线与数据陈旧提示条」体验模式的「系统状态」元素。网络断开或同步失败时，在工作区顶部（主内容上方、不阻断浏览）呈现细窄语义提示条：说明「当前离线，正显示缓存数据（上次更新 HH:MM）」并提供「立即重试」按钮；恢复连接后给出简短已同步反馈并收起。构图与层次：高度紧凑（约 36–40px），使用柔和警告/信息底色与达标深色文字，不侵占大块首屏。交互与动态手感：保留当前页面的只读缓存内容可读可查，禁用必须联网的写入操作并说明原因；使用 `aria-live=\"polite\"`。必须避免：严禁断网时直接白屏或用全屏弹窗锁死整个应用；严禁隐藏数据最后同步时间让用户误以为看到的是实时结果。"
  },
  {
    "slug": "el-numeric-kpi-cell",
    "title": "数值与比较单元格规范",
    "dimension": "operate-element",
    "scope": "element",
    "role": "元素与状态（element）",
    "featured": false,
    "keywords": [
      "数字排印",
      "tabular-nums",
      "单位退让",
      "右对齐",
      "比较变化"
    ],
    "surfaces": [
      "operate",
      "persuade",
      "read"
    ],
    "styleRegister": "system-clean",
    "motionBudget": "static",
    "hasLoop": false,
    "hasLiteralColor": false,
    "literalColors": [],
    "heavyPropMetaphor": false,
    "sourceRef": "references/design-points/07-operate-and-elements.md:150-155",
    "previewKind": "operate-kpi-strip",
    "ratioHint": "",
    "summary": "让所有表格数值、金额、比例、计数器一眼可纵向对比：统一开启 `tabular-nums` 等宽数字并右对齐，货币符号与单位略微降低字号/对比度退让于主数字，涨跌/增减变化配简洁方向箭头（↑/↓/—）与语义色及明确对比口径。",
    "layoutSpec": "小数位保持同列一致，极值与超长数值留有合理 `min-w` 与千分位分隔防止拥挤或换行断数字。",
    "interactionSpec": "缺失或暂无数值统一显示柔和破折号 `—`（配合提示说明），绝不混写 `0` 或 `NaN`。",
    "avoidSpec": "严禁表格数字居中或左对齐导致小数点参差不齐；严禁用 `0` 冒充缺失数据。",
    "prompt": "为 {{target}} 设计一个采用「数值与比较单元格规范」体验模式的「排印与数据」元素。让所有表格数值、金额、比例、计数器一眼可纵向对比：统一开启 `tabular-nums` 等宽数字并右对齐，货币符号与单位略微降低字号/对比度退让于主数字，涨跌/增减变化配简洁方向箭头（↑/↓/—）与语义色及明确对比口径。构图与层次：小数位保持同列一致，极值与超长数值留有合理 `min-w` 与千分位分隔防止拥挤或换行断数字。交互与动态手感：缺失或暂无数值统一显示柔和破折号 `—`（配合提示说明），绝不混写 `0` 或 `NaN`。必须避免：严禁表格数字居中或左对齐导致小数点参差不齐；严禁用 `0` 冒充缺失数据。"
  }
]
