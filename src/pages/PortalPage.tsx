import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { BrandMark } from '@/components/common/BrandMark'
import { Accordion } from '@/components/ui/Accordion'
import { buttonClassName } from '@/components/ui/Button'
import { SITE } from '@/constants/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { cn } from '@/lib/cn'
import { MotionLab } from './portal/MotionLab'
import { FAQ_ITEMS, PORTAL_SECTIONS } from './portal/portalContent'
import { SectionNav } from './portal/SectionNav'
import { SurfaceComparator } from './portal/SurfaceComparator'
import { SystemInspector } from './portal/SystemInspector'
import { TokenSpecimen } from './portal/TokenSpecimen'

const SECTION_IDS = PORTAL_SECTIONS.map((section) => section.id)

const TECH_FACTS = ['React 19', 'Vite 8', 'Tailwind CSS v4', 'react-router 8', '0 第三方 UI 组件库']

const PARADIGMS = [
  {
    index: '01',
    id: 'admin',
    title: 'Admin 管理端',
    current: false,
    summary:
      '同一套语义角色、独立的工作台取值：canvas / surface / well / sidebar 的纸面材质台阶、6px 圆角与 120–320ms 快反馈，服务高频操作。',
    points: [
      '固定侧栏与吸顶顶栏围出紧凑工作台，概览、项目与活动记录同屏完成。',
      '新建、编辑、归档与删除均在同壳完成，删除后 8 秒内可随时撤销。',
      '主色只给主操作与焦点，状态浅底与控件边界各司其职。',
    ],
    link: '/admin',
    linkLabel: '进入管理端',
  },
  {
    index: '02',
    id: 'portal',
    title: 'Portal 门户',
    current: true,
    summary:
      '同一套语义角色、独立的门户取值：canvas / surface / well 的纸面色阶、品牌主色与编辑高亮色、编辑体大标题、16 / 24px 圆角与 640ms 揭示节奏。',
    points: [
      'H1 是唯一第一眼焦点，衬线大标题与留白先解释这套系统是什么。',
      '首屏分段揭示、滚动入场与 640ms 节奏，与管理端明确分叉。',
      '门户锁定唯一品牌体系色，工作台自选主题，两端互不串色。',
    ],
  },
] as const

const BRAND_PROOFS = [
  { metric: '正文可读性', pair: 'portal-ink on portal-canvas', ratio: '14.5 : 1', bar: 'bg-portal-canvas' },
  { metric: '品牌行动区', pair: 'on-primary on primary', ratio: '9.6 : 1', bar: 'bg-portal-primary' },
  { metric: '编辑高亮阶', pair: 'tertiary on canvas', ratio: '4.7 : 1', bar: 'bg-portal-tertiary' },
  { metric: '收尾反白带', pair: 'on-inverse on inverse-surface', ratio: '14.5 : 1', bar: 'bg-portal-inverse-surface' },
] as const

const MOTION_GRAMMAR = [
  {
    index: '01',
    term: '反馈',
    detail:
      '按下、悬停、聚焦在 100ms 内给出回应：按钮缩放到 0.98，焦点环立即可见，不等动画结束。',
  },
  {
    index: '02',
    term: '连续',
    detail:
      '页面、视图、浮层、列表与主题切换都不硬切：路由交叉淡化，弹窗与菜单有退场，列表增删用 FLIP 平移，展开用行高过渡。',
  },
  {
    index: '03',
    term: '编排',
    detail:
      '每屏最多一个编排时刻：首屏分段揭示、滚动驱动的分区入场、门户的 640ms 编辑式揭示；其余动效保持克制。',
  },
] as const

/**
 * Portal 门户（Persuade）：编辑式标本页，挂在 Portal 专属令牌层（data-surface="portal"）。
 * 第一眼焦点是 H1；实心主 CTA 只出现在首屏 hero 与收尾带（不同屏），页头与页脚用文字入口。
 * 滚动叙事：顶栏顶部阅读进度 + 分区侦测，首屏分段揭示，各分区随滚动进入视口时揭示。
 */
export function PortalPage() {
  useDocumentMeta({
    title: `${SITE.name}：前端骨架与两种设计语言`,
    description: SITE.description,
    robots: 'index, follow',
  })

  const activeSection = useScrollSpy(SECTION_IDS)
  const [hoveredSurface, setHoveredSurface] = useState<string | null>(null)

  return (
    <div data-surface="portal" className="min-h-dvh bg-portal-canvas text-portal-ink">
      <header className="portal-glass-bar sticky top-0 z-20 border-b border-portal-line">
        {/* 阅读进度放置在顶栏最上沿，避免与 SectionNav 底部滑动指示条撞车 */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden">
          <div className="scroll-progress h-full w-full bg-portal-primary" />
        </div>
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="min-w-0 rounded-sm">
            <BrandMark />
          </Link>

          <SectionNav sections={PORTAL_SECTIONS} activeId={activeSection} />

          <Link
            to="/admin"
            viewTransition
            className="group inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium text-portal-primary-text underline-offset-4 hover:underline"
          >
            进入管理端
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* 窄屏分区索引：长页在移动端也能直接跳区，复用桌面端同一份 SectionNav 与滑动指示条 */}
        <div className="border-t border-portal-line md:hidden">
          <div className="mx-auto flex h-10 w-full max-w-6xl items-center px-4 sm:px-6">
            <SectionNav sections={PORTAL_SECTIONS} activeId={activeSection} layout="bar" />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="scroll-mt-28 outline-none md:scroll-mt-16">
        <section className="portal-halo" aria-labelledby="hero-title">
          <div className="mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-32">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
              <div className="min-w-0 lg:col-span-7">
                <h1
                  id="hero-title"
                  className="animate-reveal-clip stagger-1 pb-3 font-editorial text-portal-display text-balance text-portal-ink sm:pb-4"
                >
                  一套地基，
                  <span className="inline-block text-portal-primary-text">
                    两种
                    <span className="relative inline-block">
                      设计语言
                      <svg
                        aria-hidden
                        viewBox="0 0 220 18"
                        fill="none"
                        preserveAspectRatio="none"
                        className="editorial-wave-draw pointer-events-none absolute -bottom-2.5 left-0 h-3 w-full text-portal-tertiary sm:-bottom-3.5 sm:h-3.5"
                      >
                        <path
                          d="M2 10.5C32 4 60 15 94 9.2C128 3.6 158 14.5 192 8.4C204 6.4 212 6.8 218 7.6"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    </span>
                    <span className="text-portal-tertiary">。</span>
                  </span>
                </h1>
                <p className="mt-4 max-w-xl animate-reveal stagger-2 text-portal-lead text-portal-ink-muted sm:mt-3">
                  Portal 门户与 Admin 管理端不再共用一套语义令牌：门户有纸面、品牌色与编辑体标题，管理端有紧凑的工作台色阶；两者只共享字体原语、无障碍行为与自建组件的交互内核。
                </p>

                <div className="mt-9 flex animate-reveal stagger-3 flex-wrap items-center gap-x-7 gap-y-4">
                  <Link
                    to="/admin"
                    viewTransition
                    className={buttonClassName({
                      size: 'lg',
                      className: 'h-11 rounded-md px-6 text-sm',
                    })}
                  >
                    进入管理端
                  </Link>
                  <a
                    href="#surfaces"
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-portal-ink underline decoration-portal-line-strong decoration-1 underline-offset-4 transition-colors duration-fast hover:decoration-portal-primary-text"
                  >
                    查看两种设计语言
                    <ArrowDown aria-hidden className="size-4" />
                  </a>
                </div>

                <ul
                  aria-label="技术栈事实"
                  className="mt-12 flex animate-reveal stagger-4 flex-wrap items-center gap-x-5 gap-y-2 border-t border-portal-line pt-5 font-mono text-xs text-portal-ink-muted"
                >
                  {TECH_FACTS.map((fact) => (
                    <li key={fact} className="whitespace-nowrap">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 animate-reveal stagger-5 lg:col-span-5 lg:pt-2">
                <TokenSpecimen />
              </div>
            </div>
          </div>
        </section>

        <section
          id="surfaces"
          aria-labelledby="surfaces-title"
          className="scroll-mt-28 border-t border-portal-line py-18 sm:py-24 md:scroll-mt-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-view max-w-3xl">
              <h2
                id="surfaces-title"
                className="font-editorial text-portal-title text-balance text-portal-ink"
              >
                表面分治，<mark className="editorial-mark">各归其主</mark>。
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-portal-ink-muted">
                两个页面从 foundation.css 读取同一组字体原语与无障碍行为，但语义颜色、标题字体、圆角、阴影与动效预算各归其主：Portal
                负责解释与说服，Admin 服务高频操作。
              </p>
            </div>

            <div className="mt-12 grid gap-10 border-t border-portal-line pt-8 md:grid-cols-12 md:gap-12">
              {PARADIGMS.map((item, index) => {
                const dimmed = hoveredSurface !== null && hoveredSurface !== item.id
                return (
                  <article
                    key={item.id}
                    onMouseEnter={() => setHoveredSurface(item.id)}
                    onMouseLeave={() => setHoveredSurface(null)}
                    className={cn(
                      index === 0 ? 'reveal-view md:col-span-6' : 'reveal-view-late md:col-span-6',
                      item.current
                        ? 'flex min-w-0 flex-col border-l-0 pt-2 transition-opacity duration-base md:border-l md:border-portal-line md:pl-10'
                        : 'flex min-w-0 flex-col pt-2 transition-opacity duration-base',
                      dimmed && 'md:opacity-60',
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b border-portal-line pb-4">
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span
                          aria-hidden
                          className="font-editorial text-3xl leading-none tabular-nums text-portal-ink-subtle"
                        >
                          {item.index}
                        </span>
                        <h3 className="font-editorial text-2xl text-portal-ink sm:text-3xl">
                          {item.title}
                        </h3>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-sm font-mono text-xs leading-4',
                          item.current
                            ? 'bg-portal-primary-container px-2 py-1 font-medium text-portal-on-primary-container'
                            : 'text-portal-ink-subtle',
                        )}
                      >
                        {item.current ? '当前页' : '工作台'}
                      </span>
                    </div>
                    <p className="mt-5 max-w-lg text-sm leading-7 text-portal-ink-muted">
                      {item.summary}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-portal-line pt-5 text-sm leading-6 text-portal-ink">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-portal-primary-text" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    {'link' in item && item.link ? (
                      <div className="mt-6 md:mt-auto md:pt-7">
                        <Link
                          to={item.link}
                          viewTransition
                          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-portal-primary-text underline decoration-portal-line-strong underline-offset-4 hover:decoration-portal-primary-text"
                        >
                          {item.linkLabel}
                          <ArrowUpRight
                            aria-hidden
                            className="size-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>

            <div className="reveal-view mt-14">
              <SurfaceComparator />
            </div>
          </div>
        </section>

        <section
          id="brand"
          aria-labelledby="brand-title"
          className="scroll-mt-28 border-t border-portal-line bg-portal-well py-18 sm:py-24 md:scroll-mt-20 lg:py-28"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="reveal-view min-w-0 lg:col-span-5">
              <h2
                id="brand-title"
                className="font-editorial text-portal-title text-balance text-portal-ink"
              >
                门户守住<span className="text-portal-tertiary">品牌色</span>，工作台自选主题。
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-portal-ink-muted">
                对外门户不需要主题切换器——只保留唯一一套经过对比度校准的品牌体系色；管理端的工作台主题只在工作台内部生效，永远不会反向污染门户。
              </p>
              <dl className="mt-8 divide-y divide-portal-line border-y border-portal-line text-sm">
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="font-medium text-portal-ink">品牌锁定</dt>
                  <dd className="col-span-2 text-portal-ink-muted">
                    <code className="font-mono text-xs text-portal-ink">portal.css</code> 只定义一套品牌色，不随{' '}
                    <code className="font-mono text-xs text-portal-ink">data-theme</code> 变化
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="font-medium text-portal-ink">完整明暗</dt>
                  <dd className="col-span-2 text-portal-ink-muted">
                    同一品牌同时校准浅纸面与暗墨黑两组完整对比度
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="font-medium text-portal-ink">工作台多主题</dt>
                  <dd className="col-span-2 text-portal-ink-muted">
                    砂岩晨曦 / 象牙典藏 / 北欧雾灰三套主题仅作用于管理端工作台
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="font-medium text-portal-ink">构建护栏</dt>
                  <dd className="col-span-2 text-portal-ink-muted">
                    <code className="font-mono text-xs text-portal-ink">check:ui</code> 拦截任何跨表面串色与越界规则
                  </dd>
                </div>
              </dl>
            </div>

            <div className="reveal-view-late min-w-0 border-t border-portal-line pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <div className="rounded-lg border border-portal-line bg-portal-surface p-6 shadow-portal-card dark:shadow-portal-top sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-editorial text-xl text-portal-ink">
                    对比度与表面隔离实测
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-portal-ink-muted">
                    788 组对比 · 独立锁定
                  </span>
                </div>

                {/* 无缝品牌光谱条 */}
                <div
                  aria-hidden
                  className="mt-5 flex h-2.5 w-full overflow-hidden rounded-sm border border-portal-line"
                >
                  {BRAND_PROOFS.map((row) => (
                    <span key={row.metric} className={cn('h-full flex-1', row.bar)} />
                  ))}
                </div>

                <ul className="mt-5 divide-y divide-portal-line border-y border-portal-line text-sm">
                  {BRAND_PROOFS.map((row) => (
                    <li
                      key={row.metric}
                      className="grid grid-cols-12 items-baseline gap-3 py-3"
                    >
                      <span className="col-span-4 font-medium text-portal-ink">{row.metric}</span>
                      <code className="col-span-5 truncate font-mono text-xs text-portal-ink-muted">
                        {row.pair}
                      </code>
                      <span className="col-span-3 text-right font-mono text-xs font-medium tabular-nums text-portal-primary-text">
                        {row.ratio}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md bg-portal-tertiary-container px-3.5 py-3 text-xs text-portal-on-tertiary-container">
                  <span>工作台三套主题只在管理端右上角独立调节，绝不渗透至门户。</span>
                  <Link
                    to="/admin"
                    viewTransition
                    className="group inline-flex items-center gap-1 font-medium text-portal-on-tertiary-container underline decoration-portal-tertiary underline-offset-4"
                  >
                    前往管理端试切
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="motion"
          aria-labelledby="motion-title"
          className="scroll-mt-28 border-t border-portal-line py-18 sm:py-24 md:scroll-mt-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-view max-w-2xl">
              <h2
                id="motion-title"
                className="font-editorial text-portal-title text-balance text-portal-ink"
              >
                先有秩序，再有过渡。
              </h2>
              <p className="mt-4 text-base leading-7 text-portal-ink-muted">
                动效不是装饰层，而是 UX 与 UI 之后的第三层责任：反馈要快、连续不能断、编排要克制。下面三件事决定了这个骨架里所有过渡的取舍。
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <dl className="reveal-view min-w-0 divide-y divide-portal-line border-y border-portal-line lg:col-span-5">
                {MOTION_GRAMMAR.map((item) => (
                  <div key={item.term} className="grid gap-1.5 py-6 sm:grid-cols-3 sm:gap-5">
                    <dt className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden
                        className="font-mono text-xs tabular-nums text-portal-ink-subtle"
                      >
                        {item.index}
                      </span>
                      <span className="font-editorial text-xl text-portal-ink">{item.term}</span>
                    </dt>
                    <dd className="text-sm leading-6 text-portal-ink-muted sm:col-span-2">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="reveal-view-late min-w-0 lg:col-span-7">
                <MotionLab />
              </div>
            </div>
          </div>
        </section>

        <section
          id="system"
          aria-labelledby="system-title"
          className="scroll-mt-28 border-t border-portal-line bg-portal-well py-18 sm:py-24 md:scroll-mt-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-view flex flex-col gap-5 border-b border-portal-line pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="system-title"
                  className="font-editorial text-portal-title text-balance text-portal-ink"
                >
                  分开的是令牌，不是<span className="editorial-rule-accent">纪律</span>。
                </h2>
                <p className="mt-4 text-base leading-7 text-portal-ink-muted">
                  三层令牌不是文档里的条款：每一层都有它包含的令牌与守住它的检查。点开叠层切换，看同一套纪律如何落在两个表面上。
                </p>
              </div>
              <Link
                to="/model"
                viewTransition
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium text-portal-primary-text underline decoration-portal-line-strong underline-offset-4 hover:decoration-portal-primary-text"
              >
                查阅完整设计模型
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
            <div className="reveal-view-late mt-10">
              <SystemInspector />
            </div>
          </div>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-title"
          className="scroll-mt-28 border-t border-portal-line py-18 sm:py-24 md:scroll-mt-20 lg:py-28"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="reveal-view min-w-0 lg:col-span-4">
              <h2
                id="faq-title"
                className="font-editorial text-portal-title text-balance text-portal-ink"
              >
                开始替换前，先回答四个问题。
              </h2>
              <p className="mt-4 text-sm leading-6 text-portal-ink-muted">
                关于令牌分层、目录边界、主题扩展与动效偏好的四个常见疑问。
              </p>
            </div>
            <div className="reveal-view-late min-w-0 lg:col-span-8">
              <Accordion
                variant="flush"
                ariaLabel="常见问题"
                headingAs="h3"
                defaultOpenId="tokens"
                items={FAQ_ITEMS}
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="closing-title"
          className="border-t border-portal-inverse-surface-line bg-portal-inverse-surface py-16 sm:py-20"
        >
          <div className="reveal-view mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
            <div className="min-w-0">
              <h2
                id="closing-title"
                className="font-editorial text-portal-title text-balance text-portal-on-inverse"
              >
                进入管理端，体验工作台。
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-portal-on-inverse-soft">
                示例数据只保存在当前会话，刷新页面即重置；不需要登录或后端。
              </p>
            </div>
            <Link
              to="/admin"
              viewTransition
              className={buttonClassName({
                size: 'lg',
                className: 'h-11 shrink-0 rounded-md px-6 text-sm',
              })}
            >
              进入管理端
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-portal-line bg-portal-canvas">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="min-w-0 md:col-span-6">
              <BrandMark />
              <p className="mt-4 max-w-sm text-sm leading-6 text-portal-ink-muted">
                React 19、Vite 8、Tailwind CSS v4 与 react-router
                8 组成的纯前端骨架，不绑定第三方 UI 组件库。
              </p>
            </div>

            <nav aria-label="页面分区" className="md:col-span-3">
              <p className="text-xs font-medium text-portal-ink">页面分区</p>
              <ul className="mt-3 space-y-2 text-sm">
                {PORTAL_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex items-center rounded-sm text-portal-ink-muted transition-colors duration-fast hover:text-portal-ink"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="主要入口" className="md:col-span-3">
              <p className="text-xs font-medium text-portal-ink">主要入口</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    to="/admin"
                    viewTransition
                    className="group inline-flex items-center gap-1 rounded-sm font-medium text-portal-primary-text underline-offset-4 hover:underline"
                  >
                    进入管理端
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/model"
                    viewTransition
                    className="inline-flex items-center rounded-sm text-portal-ink-muted transition-colors duration-fast hover:text-portal-ink"
                  >
                    设计模型
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-portal-line pt-6 text-xs text-portal-ink-subtle">
            <span>{SITE.name} · 双表面设计系统骨架</span>
            <span className="font-mono">
              Portal 固定品牌 · Admin 3 主题
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
