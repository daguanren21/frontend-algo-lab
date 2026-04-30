import {
  ArrowRight,
  BookOpen,
  Database,
  GitCompare,
  ListChecks,
  Network,
  Search,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import {
  getCatalogSections,
  getHomeCopy,
  getLocalizedLearningPath,
  getLocalizedTopics,
  normalizeLocale,
  sourceRecords
} from "@frontend-algo-lab/content";
import type { CatalogSection, HomeCopy, Locale, Topic } from "@frontend-algo-lab/content";
import { createTopicVisual } from "@frontend-algo-lab/visualizer";
import { brand } from "@frontend-algo-lab/ui";
import { SiteControls } from "./components/site-controls";
import { TracePlayer } from "./components/trace-player";
import { traceLabels, withLocale } from "./i18n";

export default function HomePage() {
  return <HomeContent locale="en" />;
}

export function HomeContent({ locale }: { locale: Locale }) {
  const copy = getHomeCopy(locale);
  const path = getLocalizedLearningPath("framework-diff-and-scheduling", locale);
  const topics = getLocalizedTopics(locale);
  const catalogSections = getCatalogSections(locale);
  const visual = createTopicVisual("vue2-vs-vue3-diff", locale);

  if (!path) {
    throw new Error("Missing default learning path");
  }

  const frameworkTopics = path.topicSlugs
    .map((slug) => topics.find((topic) => topic.slug === slug))
    .filter((topic): topic is Topic => Boolean(topic));
  const catalogLabel = locale === "zh" ? "学习目录" : "Catalog";
  const frameworkLabel = locale === "zh" ? "源码专题" : "Framework Internals";
  const problemLabel = locale === "zh" ? "题目库" : "Problem Bank";

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(146,215,197,0.22),transparent_320px),theme(colors.paper)]">
      <SiteHeader copy={copy} frameworkLabel={frameworkLabel} catalogLabel={catalogLabel} locale={locale} problemLabel={problemLabel} />
      <main className="mx-auto max-w-[1240px] px-4 pb-16 pt-4 sm:px-6">
        <section className="grid items-start gap-5 xl:grid-cols-[minmax(0,0.86fr)_minmax(540px,1.14fr)]" aria-labelledby="home-title">
          <div className="rounded-lg border border-line bg-[linear-gradient(90deg,rgba(34,48,54,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(34,48,54,0.04)_1px,transparent_1px),linear-gradient(135deg,rgba(146,215,197,0.22),rgba(255,255,255,0.74)_48%,rgba(139,199,232,0.16)),theme(colors.paper)] bg-[length:30px_30px,30px_30px,auto,auto] p-5 shadow-[0_16px_42px_rgba(34,48,54,0.08)] sm:p-7">
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge>JS / TS</Badge>
              <Badge>{locale === "zh" ? "源码校验" : "Source verified"}</Badge>
              <Badge>{locale === "zh" ? "动画讲解" : "Animated traces"}</Badge>
            </div>
            <p className="mb-3 text-xs font-bold uppercase text-[#4f8f7e]">{copy.eyebrow}</p>
            <h1
              className={`m-0 max-w-[660px] font-bold leading-none tracking-normal ${
                locale === "zh" ? "whitespace-nowrap text-[clamp(30px,9.6vw,70px)]" : "text-[clamp(30px,6.2vw,70px)]"
              }`}
              id="home-title"
            >
              {locale === "zh" ? (
                copy.heroTitle
              ) : (
                <>
                  <span className="inline-block whitespace-nowrap">Source</span>{" "}
                  <span className="inline-block whitespace-nowrap">Algorithm Lab</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-[620px] text-base leading-7 text-muted sm:text-lg sm:leading-8">{copy.heroSummary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-ink/10 bg-[#223036] px-3.5 py-2 text-sm font-bold text-white"
                href={withLocale("/topics/vue2-vs-vue3-diff", locale)}
              >
                <BookOpen size={16} aria-hidden />
                {copy.primaryCta}
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white/80 px-3.5 py-2 text-sm font-bold text-ink"
                href="#catalog"
              >
                <Search size={16} aria-hidden />
                {catalogLabel}
              </Link>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <Metric value={topics.length} label={copy.metrics.topics} />
              <Metric value={sourceRecords.length} label={copy.metrics.sources} />
              <Metric value={path.topicSlugs.length} label={copy.metrics.pathNodes} />
            </div>
          </div>

          <TracePlayer labels={traceLabels[locale]} visual={visual} />
        </section>

        <section className="mt-12" id="catalog" aria-labelledby="catalog-title">
          <SectionHeading
            id="catalog-title"
            eyebrow={catalogLabel}
            title={locale === "zh" ? "先补算法底座，再看框架源码" : "Build the algorithm base before reading framework source"}
            description={
              locale === "zh"
                ? "首页现在按学习目标组织：基础数据结构、常规算法、题目库，每一块都能继续映射到框架源码专题。"
                : "The homepage is organized by learning goal: data structures, algorithms, and problem anchors mapped back to framework internals."
            }
          />
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {catalogSections.map((section) => (
              <CatalogColumn key={section.slug} locale={locale} section={section} />
            ))}
          </div>
        </section>

        <section className="mt-12" id="frameworks" aria-labelledby="framework-title">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="framework-title"
              eyebrow={frameworkLabel}
              title={path.title}
              description={path.description}
            />
            <Link
              className="inline-flex min-h-10 w-fit items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white/80 px-3 py-2 text-sm font-bold text-ink"
              href={withLocale("/sources", locale)}
            >
              <ShieldCheck size={16} aria-hidden />
              {copy.sourceCta}
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {frameworkTopics.map((topic) => (
              <TopicCard copy={copy} key={topic.slug} locale={locale} topic={topic} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function SiteHeader({
  catalogLabel,
  copy,
  frameworkLabel,
  locale,
  problemLabel
}: {
  catalogLabel: string;
  copy: HomeCopy;
  frameworkLabel: string;
  locale: Locale;
  problemLabel: string;
}) {
  return (
    <header className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <Link className="inline-flex min-w-0 items-center gap-3 font-bold" href={withLocale("/", locale)}>
        <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-ink/10 bg-[linear-gradient(135deg,theme(colors.mint),theme(colors.sky))] text-ink shadow-[0_10px_26px_rgba(139,199,232,0.28)]" aria-hidden>
          ∆
        </span>
        <span className="truncate">{brand.name}</span>
      </Link>
      <nav className="hidden items-center gap-1 text-sm text-muted md:flex" aria-label="Primary">
        <Link className="rounded-lg px-2.5 py-2 hover:bg-white/70 hover:text-ink" href={withLocale("/structures", locale)}>{catalogLabel}</Link>
        <Link className="rounded-lg px-2.5 py-2 hover:bg-white/70 hover:text-ink" href="#frameworks">{frameworkLabel}</Link>
        <Link className="rounded-lg px-2.5 py-2 hover:bg-white/70 hover:text-ink" href={withLocale("/problems", locale)}>{problemLabel}</Link>
        <Link className="rounded-lg px-2.5 py-2 hover:bg-white/70 hover:text-ink" href={withLocale("/sources", locale)}>{copy.navSources}</Link>
      </nav>
      <SiteControls languageLabel={copy.languageLabel} locale={locale} />
    </header>
  );
}

function SectionHeading({
  description,
  eyebrow,
  id,
  title
}: {
  description: string;
  eyebrow: string;
  id: string;
  title: string;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase text-[#4f8f7e]">{eyebrow}</p>
      <h2 className="m-0 max-w-[760px] text-2xl font-bold tracking-normal" id={id}>{title}</h2>
      <p className="mt-2 max-w-[780px] leading-7 text-muted">{description}</p>
    </div>
  );
}

function CatalogColumn({ locale, section }: { locale: Locale; section: CatalogSection }) {
  const Icon = section.slug === "data-structures" ? Database : section.slug === "algorithms" ? Network : ListChecks;

  return (
    <article className="rounded-lg border border-line bg-white/80 p-4 shadow-[0_8px_24px_rgba(34,48,54,0.06)]">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-paper-strong text-[#2f7167]">
          <Icon size={19} aria-hidden />
        </span>
        <div>
          <h3 className="m-0 text-lg font-bold">{section.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">{section.description}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        {section.items.map((item) => (
          <div className="rounded-lg border border-line bg-paper/70 p-3" key={item.title}>
            <div className="flex items-center justify-between gap-3">
              <strong className="text-sm">{item.title}</strong>
              <span className="shrink-0 rounded-full bg-paper-strong px-2 py-1 text-[11px] font-bold text-muted">{item.meta}</span>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted">{item.description}</p>
          </div>
        ))}
      </div>
      <Link className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-bold text-ink" href={withLocale(`/${section.pageSlug}`, locale)}>
        <BookOpen size={16} aria-hidden />
        {section.title}
        <ArrowRight size={16} aria-hidden />
      </Link>
    </article>
  );
}

function TopicCard({ copy, locale, topic }: { copy: HomeCopy; locale: Locale; topic: Topic }) {
  return (
    <article className="min-h-[224px] rounded-lg border border-line bg-white/80 p-5 shadow-[0_8px_24px_rgba(34,48,54,0.06)]">
      <Sparkles size={20} aria-hidden />
      <h3 className="mb-2 mt-4 text-lg font-bold">{topic.title}</h3>
      <p className="leading-7 text-muted">{topic.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>{topic.kind}</Badge>
        <Badge>{topic.complexity.time}</Badge>
        <Badge>{topic.difficulty}</Badge>
      </div>
      <Link
        className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-bold text-ink"
        href={withLocale(`/topics/${topic.slug}`, locale)}
      >
        <GitCompare size={16} aria-hidden />
        {copy.openTopic}
      </Link>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-line bg-white/75 p-3">
      <strong className="block text-2xl">{value}</strong>
      <span className="mt-1 block text-xs text-muted">{label}</span>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex min-h-7 items-center rounded-full border border-ink/10 bg-paper-strong px-2.5 text-xs font-bold text-[#476168]">
      {children}
    </span>
  );
}
