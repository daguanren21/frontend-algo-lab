import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@frontend-algo-lab/content";
import { sourceRecords } from "@frontend-algo-lab/content";
import { brand } from "@frontend-algo-lab/ui";
import { sourcesPageCopy, withLocale } from "../i18n";

export const metadata: Metadata = {
  title: "Source Records",
  description: "React, Vue, Solid, and Angular source version anchors."
};

export default function SourcesPage() {
  return <SourcesContent locale="en" />;
}

export function SourcesContent({ locale }: { locale: Locale }) {
  const copy = sourcesPageCopy[locale];

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(146,215,197,0.2),transparent_340px),theme(colors.paper)]">
      <main className="mx-auto max-w-[1180px] px-6 pb-16 pt-10">
        <Link className="inline-flex min-h-9 items-center rounded-lg border border-ink/10 bg-white px-3 py-1.5 text-sm font-bold text-ink" href={withLocale("/", locale)}>
          {locale === "zh" ? "返回首页" : "Back home"}
        </Link>
        <section className="mt-14" aria-labelledby="sources-title">
          <p className="mb-3.5 text-xs font-bold uppercase text-[#4f8f7e]">{copy.eyebrow}</p>
          <h1 className="m-0 max-w-[720px] text-[clamp(36px,7vw,68px)] font-bold leading-none tracking-normal" id="sources-title">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-[640px] text-lg leading-8 text-muted">
            {copy.summary} {brand.imageModel}.
          </p>
          <div className="mt-14 grid gap-3">
            {sourceRecords.map((source) => (
              <article className="grid items-center gap-4 rounded-lg border border-line bg-white/75 p-4 md:grid-cols-[minmax(140px,0.6fr)_minmax(0,1fr)_auto]" key={source.id}>
                <div>
                  <strong>{source.framework} {source.version}</strong>
                  <span className="block text-sm text-muted">{source.repo}</span>
                </div>
                <span className="text-sm text-muted">
                  {source.tag ?? copy.tagPending} · {source.commit ?? copy.commitPending} · {source.files.join(", ")}
                </span>
                <span className={`rounded-full px-2.5 py-1.5 text-xs font-bold ${source.status === "stable" || source.status === "final-eol" ? "bg-[#e8f7ef] text-[#32644c]" : "bg-[#fff1df] text-[#8b5b19]"}`}>
                  {source.status}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
