export type SourceStatus =
  | "stable"
  | "final-eol"
  | "needs-review"
  | "npm-latest-tag-missing";

export type SourceRecord = {
  id: string;
  framework: "react" | "vue" | "solid" | "angular" | "svelte";
  version: string;
  packageVersion: string;
  repo: string;
  tag: string | null;
  commit: string | null;
  files: string[];
  verifiedAt: string;
  status: SourceStatus;
  notes: string;
};

export type TopicKind = "fundamental" | "framework-source" | "comparison";

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  kind: TopicKind;
  framework: SourceRecord["framework"] | "general";
  difficulty: "starter" | "intermediate" | "advanced";
  sourceIds: string[];
  complexity: {
    time: string;
    space: string;
  };
  leetcodeRefs: Array<{
    id: number;
    title: string;
    url: string;
  }>;
  sections: string[];
};

export type LearningPath = {
  slug: string;
  title: string;
  description: string;
  topicSlugs: string[];
};

export type Locale = "en" | "zh";

export type HomeCopy = {
  eyebrow: string;
  heroTitle: string;
  heroSummary: string;
  metrics: {
    topics: string;
    sources: string;
    pathNodes: string;
  };
  lessonStrip: Array<{
    index: string;
    title: string;
    description: string;
  }>;
  primaryCta: string;
  sourceCta: string;
  openTopic: string;
  navTopics: string;
  navSources: string;
  languageLabel: string;
};
