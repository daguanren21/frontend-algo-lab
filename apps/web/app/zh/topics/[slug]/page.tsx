import type { Metadata } from "next";
import { getLocalizedTopic, getTopicBySlug, topics } from "@frontend-algo-lab/content";
import { TopicContent } from "../../../topics/[slug]/page";

type TopicPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getLocalizedTopic(slug, "zh") ?? getTopicBySlug(slug);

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

export default async function ChineseTopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  return <TopicContent locale="zh" slug={slug} />;
}
