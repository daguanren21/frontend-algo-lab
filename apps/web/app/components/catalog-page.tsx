import { ArrowRight, BookOpen, Layers } from "lucide-react";
import Link from "next/link";
import type { CatalogPage, Locale } from "@frontend-algo-lab/content";
import { withLocale } from "../i18n";

export function CatalogLearningPage({
  locale,
  page
}: {
  locale: Locale;
  page: CatalogPage;
}) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(146,215,197,0.2),transparent_340px),theme(colors.paper)]">
      <main className="mx-auto max-w-[1180px] px-5 pb-16 pt-8">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link className="inline-flex min-h-9 items-center rounded-lg border border-ink/10 bg-white px-3 py-1.5 text-sm font-bold text-ink" href={withLocale("/", locale)}>
            {locale === "zh" ? "返回首页" : "Back home"}
          </Link>
        </header>

        <section className="mt-8 rounded-lg border border-line bg-white/80 p-6 shadow-[0_18px_48px_rgba(34,48,54,0.1)]">
          <p className="mb-3 text-xs font-bold uppercase text-[#4f8f7e]">{page.eyebrow}</p>
          <h1 className="m-0 text-[clamp(34px,6vw,64px)] font-bold leading-none tracking-normal">{page.title}</h1>
          <p className="mt-5 max-w-[780px] text-lg leading-8 text-muted">{page.summary}</p>
        </section>

        <div className="mt-6 grid gap-5">
          {page.modules.map((module) => (
            <section className="rounded-lg border border-line bg-white/80 p-5" key={module.title}>
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-paper-strong text-[#2f7167]">
                  <Layers size={19} aria-hidden />
                </span>
                <div>
                  <h2 className="m-0 text-2xl font-bold">{module.title}</h2>
                  <p className="mt-2 leading-7 text-muted">{module.description}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {module.lessons.map((lesson) => (
                  <article className="grid min-h-[210px] gap-3 rounded-lg border border-line bg-paper/70 p-4" key={lesson.title}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="m-0 text-lg font-bold">{lesson.title}</h3>
                      <span className="shrink-0 rounded-full bg-paper-strong px-2.5 py-1 text-xs font-bold text-muted">{lesson.meta}</span>
                    </div>
                    <p className="m-0 leading-7 text-muted">{lesson.description}</p>
                    <span className="text-sm font-bold text-[#476168]">{lesson.complexity}</span>
                    {lesson.ctaHref ? (
                      <Link
                        className="mt-auto inline-flex w-fit min-h-9 items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-1.5 text-sm font-bold text-ink"
                        href={withLocale(lesson.ctaHref, locale)}
                      >
                        <BookOpen size={15} aria-hidden />
                        {locale === "zh" ? "打开相关专题" : "Open related topic"}
                        <ArrowRight size={15} aria-hidden />
                      </Link>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
