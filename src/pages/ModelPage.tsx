import { Link } from 'react-router'
import { BrandMark } from '@/components/common/BrandMark'
import { SITE } from '@/constants/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { AreaMap } from './model/AreaMap'
import { AxisGrid } from './model/AxisGrid'
import { ChainExplorer } from './model/ChainExplorer'
import { DesignPointFinder } from './model/DesignPointFinder'
import { MigrationTable } from './model/MigrationTable'
import { RegionInventory } from './model/RegionInventory'
import { RoleVocab } from './model/RoleVocab'
import { ValueMatrix } from './model/ValueMatrix'
import {
  AXES,
  CANONICAL_COUNT,
  DIALECT_COUNT,
  VALUE_GROUP_COUNT,
} from './model/modelContent'

const STATS = [
  { value: String(AXES.length), label: '条正交轴' },
  { value: String(CANONICAL_COUNT), label: '个核心槽位' },
  { value: String(DIALECT_COUNT), label: '个表面扩展' },
  { value: String(VALUE_GROUP_COUNT), label: '组色值' },
] as const

const SECTIONS = [
  { id: 'chain', label: '决策链' },
  { id: 'regions', label: '检索' },
  { id: 'axes', label: '四条轴' },
  { id: 'roles', label: '槽位' },
  { id: 'values', label: '值' },
  { id: 'areas', label: '区域' },
  { id: 'inventory', label: '清单' },
  { id: 'migration', label: '迁移' },
] as const

function SectionIntro({
  id,
  index,
  title,
  lead,
}: {
  id: string
  index: string
  title: string
  lead: string
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className="min-w-0 lg:col-span-6">
        <div className="flex items-baseline gap-3">
          <span
            aria-hidden
            className="shrink-0 font-mono text-xs tabular-nums text-portal-ink-muted"
          >
            {index}
          </span>
          <h2 id={id} className="font-editorial text-portal-title text-balance text-portal-ink">
            {title}
          </h2>
        </div>
      </div>
      <p className="max-w-2xl text-base leading-7 text-portal-ink-muted lg:col-span-6">{lead}</p>
    </div>
  )
}

/**
 * 设计模型页（Design Model）：把「从页面到值」的决策链做成可交互的说明。
 * 页面本身只消费 portal-* 角色（挂在 RootLayout 的 portal 作用域下），不声明 data-surface。
 */
export function ModelPage() {
  useDocumentMeta({
    title: `设计模型：八层决策链 | ${SITE.name}`,
    description:
      `从页面到值的设计决策链：先按任务类型与内容类型检索设计点，再落到四条正交轴、${CANONICAL_COUNT} 个共享角色、${DIALECT_COUNT} 个表面扩展与 ${VALUE_GROUP_COUNT} 组色值。`,
    robots: 'index, follow',
  })

  return (
    <div className="min-h-dvh bg-portal-canvas text-portal-ink">
      <header className="sticky top-0 z-20 border-b border-portal-line bg-portal-canvas">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="min-w-0 rounded-sm">
            <BrandMark />
          </Link>
          <nav aria-label="页面导航" className="flex items-center gap-4 text-sm">
            <Link
              to="/"
              viewTransition
              className="inline-flex min-h-6 items-center rounded-sm py-1 text-portal-ink-muted transition-colors duration-fast hover:text-portal-ink"
            >
              门户
            </Link>
            <Link
              to="/admin"
              viewTransition
              className="inline-flex min-h-6 items-center rounded-sm py-1 font-medium text-portal-primary-text underline-offset-4 hover:underline"
            >
              管理端
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="scroll-mt-16 outline-none">
        <section className="border-b border-portal-line">
          <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-14 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24">
            <p className="animate-reveal stagger-1 font-mono text-portal-eyebrow text-portal-tertiary uppercase">
              Design Model · 设计模型
            </p>
            <h1 className="mt-6 max-w-4xl animate-reveal-clip stagger-2 font-editorial text-portal-display text-balance text-portal-ink">
              从页面到值，
              <em className="inline-block not-italic text-portal-primary-text">一条八层决策链。</em>
            </h1>
            <p className="mt-6 max-w-2xl animate-reveal stagger-3 text-portal-lead text-portal-ink-muted">
              设计点不是平铺的一堆令牌：先按任务类型与内容类型检索出合理形态、可借的卡与母题，再落到决策链的角色上；值只由四条正交的轴绑定，页面与组件只选角色，不写值，也不写业务。
            </p>

            <dl className="mt-10 grid max-w-2xl animate-reveal stagger-4 grid-cols-2 gap-x-6 gap-y-6 border-t border-portal-line pt-6 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="font-mono text-xs text-portal-ink-muted">{stat.label}</dt>
                  <dd className="mt-1 font-editorial text-3xl tabular-nums text-portal-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <nav
              aria-label="本页分区"
              className="mt-8 flex animate-reveal stagger-5 flex-wrap items-center gap-x-5 gap-y-2 border-t border-portal-line pt-5 text-sm"
            >
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex min-h-6 items-center rounded-sm py-1 text-portal-ink-muted underline decoration-portal-line-strong decoration-1 underline-offset-4 transition-colors duration-fast hover:text-portal-ink hover:decoration-portal-primary-text"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section
          id="chain"
          aria-labelledby="chain-title"
          className="scroll-mt-20 border-t border-portal-line py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="chain-title"
              index="01"
              title="每层只回答一个问题。"
              lead="前三层与区域是全局绑定，定了就不用重做决定；页面里真正要做的是后四层。下层不能替上层做决定——把状态写成位置色，就是补丁规则的来源。"
            />
            <div className="mt-10">
              <ChainExplorer />
            </div>
          </div>
        </section>

        <section
          id="regions"
          aria-labelledby="regions-title"
          className="scroll-mt-20 border-t border-portal-line bg-portal-well py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="regions-title"
              index="02"
              title="先有任务与内容，才有形态与卡。"
              lead="页面区域与元素不是凭感觉画的：选任务类型定预算，选内容类型得到「平庸默认 → 合理形态」，再按需借卡与母题，最后落到决策链第 5–8 层的角色。检索是查表，不是翻 222 张卡（含 20 张工作台与状态元素卡）。"
            />
            <div className="mt-10">
              <DesignPointFinder />
            </div>
          </div>
        </section>

        <section
          id="axes"
          aria-labelledby="axes-title"
          className="scroll-mt-20 border-t border-portal-line py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="axes-title"
              index="03"
              title="四条正交的轴，值只从它们来。"
              lead="表面决定性格，配色决定色相，明暗决定亮度，动效偏好横切全部八层。页面与组件只选角色，不碰这些轴，也不按主题 id 写分支。"
            />
            <div className="mt-10">
              <AxisGrid />
            </div>
          </div>
        </section>

        <section
          id="roles"
          aria-labelledby="roles-title"
          className="scroll-mt-20 border-t border-portal-line bg-portal-well py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="roles-title"
              index="04"
              title={`${CANONICAL_COUNT} 个槽位，一套词表。`}
              lead="角色是设计系统对外的唯一接口：描述用途，不描述颜色，也不描述业务。表面只绑定值、只加扩展角色，不改共享角色的名；同一个决定不允许有两个名字。"
            />
            <div className="mt-10">
              <RoleVocab />
            </div>
          </div>
        </section>

        <section
          id="values"
          aria-labelledby="values-title"
          className="scroll-mt-20 border-t border-portal-line py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="values-title"
              index="05"
              title={`${VALUE_GROUP_COUNT} 组值，一个不少。`}
              lead="色值表是「表面 × 主题 × 明暗」的投影：Portal 固定品牌 2 组 + Admin 三套主题 × 浅暗 6 组。结构参数按表面各一份，不随主题或明暗变化。"
            />
            <div className="mt-10">
              <ValueMatrix />
            </div>
          </div>
        </section>

        <section
          id="areas"
          aria-labelledby="areas-title"
          className="scroll-mt-20 border-t border-portal-line bg-portal-well py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="areas-title"
              index="06"
              title="区域选表面，页面只选角色。"
              lead="区域是应用层的概念：一组路由、一个外壳、一条元信息。它决定这一片用哪种表面；页面里不再出现表面名，只出现角色。"
            />
            <div className="mt-10">
              <AreaMap />
            </div>
          </div>
        </section>

        <section
          id="inventory"
          aria-labelledby="inventory-title"
          className="scroll-mt-20 border-t border-portal-line py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="inventory-title"
              index="07"
              title="这张页面自己就是一次检索的结果。"
              lead="把本页六个区域各写成一行 Region Inventory：任务类型 / 内容类型 / 任务，默认实现 → 选定机制，借了哪张卡与母题，最终落到哪些角色。设计点不是定义完就闲置，而是每一步都查得到出处。"
            />
            <div className="mt-10">
              <RegionInventory />
            </div>
          </div>
        </section>

        <section
          id="migration"
          aria-labelledby="migration-title"
          className="scroll-mt-20 border-t border-portal-line bg-portal-well py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionIntro
              id="migration-title"
              index="08"
              title="同义词已收编为一条词表。"
              lead="下面每行对应一次改名或一次收编：同义词、退化映射与重复维护的词表都已消失，每个改名的背后都是一个被收编的重复决定。"
            />
            <div className="mt-10">
              <MigrationTable />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-portal-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="min-w-0">
            <BrandMark />
            <p className="mt-3 max-w-xl text-xs leading-5 text-portal-ink-muted">
              设计模型页只消费 portal-* 角色，不声明作用域；解析链的终点是 src/styles/ 里的表面绑定与主题色值。
            </p>
          </div>
          <nav aria-label="页脚导航" className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
            <Link
              to="/"
              viewTransition
              className="inline-flex min-h-6 items-center rounded-sm py-1 text-portal-ink-muted transition-colors duration-fast hover:text-portal-ink"
            >
              返回门户
            </Link>
            <Link
              to="/admin"
              viewTransition
              className="inline-flex min-h-6 items-center rounded-sm py-1 font-medium text-portal-primary-text underline-offset-4 hover:underline"
            >
              进入管理端
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
