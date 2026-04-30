import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@frontend-algo-lab/content";
import { getLocalizedTopic, getSourceById, getTopicBySlug, topics } from "@frontend-algo-lab/content";
import { createTopicVisual } from "@frontend-algo-lab/visualizer";
import { TracePlayer } from "../../components/trace-player";
import { topicPageCopy, traceLabels, withLocale } from "../../i18n";

type TopicPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    return {
      title: "Topic not found"
    };
  }

  return {
    title: topic.title,
    description: topic.summary
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  return <TopicContent slug={slug} locale="en" />;
}

export function TopicContent({ locale, slug }: { locale: Locale; slug: string }) {
  const topic = getLocalizedTopic(slug, locale);

  if (!topic) {
    notFound();
  }

  const pageCopy = topicPageCopy[locale];
  const visual = createTopicVisual(topic.slug, locale);
  const sources = topic.sourceIds.map((sourceId) => getSourceById(sourceId)).filter((source) => source !== undefined);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(146,215,197,0.2),transparent_340px),theme(colors.paper)]">
      <main className="mx-auto max-w-[1180px] px-6 pb-16 pt-10">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.78fr)_minmax(430px,1.22fr)]">
          <section className="rounded-lg border border-line bg-white/80 p-6 shadow-[0_18px_48px_rgba(34,48,54,0.1)]">
            <p className="mb-3.5 text-xs font-bold uppercase text-[#4f8f7e]">{topic.framework} · {topic.kind}</p>
            <h1 className="m-0 text-4xl font-bold tracking-normal">{topic.title}</h1>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Link className="inline-flex min-h-9 items-center rounded-lg border border-ink/10 bg-white px-3 py-1.5 text-sm font-bold text-ink" href={withLocale("/", locale)}>
                {pageCopy.backHome}
              </Link>
            </div>
            <p className="mt-5 max-w-[640px] text-lg leading-8 text-muted">{topic.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex min-h-7 items-center rounded-full border border-ink/10 bg-paper-strong px-2.5 text-xs font-bold text-[#476168]">{pageCopy.time} {topic.complexity.time}</span>
              <span className="inline-flex min-h-7 items-center rounded-full border border-ink/10 bg-paper-strong px-2.5 text-xs font-bold text-[#476168]">{pageCopy.space} {topic.complexity.space}</span>
              <span className="inline-flex min-h-7 items-center rounded-full border border-ink/10 bg-paper-strong px-2.5 text-xs font-bold text-[#476168]">{topic.difficulty}</span>
            </div>
            <section className="mt-14" aria-labelledby="sections-title">
              <h2 className="m-0 text-2xl font-bold" id="sections-title">{pageCopy.sectionsTitle}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {topic.sections.map((section) => (
                  <span className="inline-flex min-h-7 items-center rounded-full border border-ink/10 bg-paper-strong px-2.5 text-xs font-bold text-[#476168]" key={section}>
                    {section}
                  </span>
                ))}
              </div>
            </section>
            <section className="mt-14" aria-labelledby="topic-sources-title">
              <h2 className="m-0 text-2xl font-bold" id="topic-sources-title">{pageCopy.sourcesTitle}</h2>
              <div className="mt-5 grid gap-3">
                {sources.map((source) => (
                  <div className="grid gap-3 rounded-lg border border-line bg-white/75 p-4" key={source.id}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong>{source.repo}</strong>
                      <span className={`rounded-full px-2.5 py-1.5 text-xs font-bold ${source.status === "stable" || source.status === "final-eol" ? "bg-[#e8f7ef] text-[#32644c]" : "bg-[#fff1df] text-[#8b5b19]"}`}>
                        {source.status}
                      </span>
                    </div>
                    <span className="break-words text-sm leading-6 text-muted">
                      {source.tag ?? "tag pending"} · {source.files.join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </section>
          <TracePlayer labels={traceLabels[locale]} visual={visual} />
        </div>
      </main>
    </div>
  );
}
