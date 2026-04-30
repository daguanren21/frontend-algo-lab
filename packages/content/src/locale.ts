import { learningPaths, topics } from "./topics";
import type { HomeCopy, Locale, Topic } from "./types";

type TopicCopy = Pick<Topic, "title" | "summary">;
type LearningPathCopy = {
  title: string;
  description: string;
};

const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    eyebrow: "Source-level algorithm lab",
    heroTitle: "Source Algorithm Lab",
    heroSummary:
      "From LIS, tree traversal, and dependency graphs to Vue Diff, React Fiber, Solid signals, and Angular change detection, learn algorithms, complexity, and source versions in one path.",
    metrics: {
      topics: "Starter topics",
      sources: "Source anchors",
      pathNodes: "Path nodes"
    },
    lessonStrip: [
      { index: "01", title: "LIS", description: "Sequence stability" },
      { index: "02", title: "Vue Diff", description: "Version comparison" },
      { index: "03", title: "Fiber", description: "Work scheduling" },
      { index: "04", title: "Solid", description: "Signal graph" },
      { index: "05", title: "Angular", description: "View checks" },
      { index: "06", title: "Svelte", description: "Compiler updates" }
    ],
    primaryCta: "Open Vue Diff comparison",
    sourceCta: "Source verification",
    openTopic: "Open topic",
    navTopics: "Topics",
    navSources: "Sources",
    languageLabel: "Language"
  },
  zh: {
    eyebrow: "Source-level algorithm lab",
    heroTitle: "源码算法实验室",
    heroSummary:
      "从 LIS、树遍历、依赖图到 Vue Diff、React Fiber、Solid signal 和 Angular change detection，把算法、复杂度和源码版本放在同一个学习路径里。",
    metrics: {
      topics: "首批专题",
      sources: "源码锚点",
      pathNodes: "路径节点"
    },
    lessonStrip: [
      { index: "01", title: "LIS", description: "序列稳定性" },
      { index: "02", title: "Vue Diff", description: "版本机制对比" },
      { index: "03", title: "Fiber", description: "工作调度" },
      { index: "04", title: "Solid", description: "信号图" },
      { index: "05", title: "Angular", description: "视图检测" },
      { index: "06", title: "Svelte", description: "编译更新" }
    ],
    primaryCta: "Vue Diff 对比",
    sourceCta: "源码校验",
    openTopic: "打开专题",
    navTopics: "专题",
    navSources: "源码",
    languageLabel: "语言"
  }
};

const topicCopy: Record<Locale, Record<string, TopicCopy>> = {
  en: Object.fromEntries(topics.map((topic) => [topic.slug, { title: topic.title, summary: topic.summary }])),
  zh: {
    "longest-increasing-subsequence": {
      title: "最长递增子序列",
      summary: "理解 Vue 3 keyed diff 减少移动操作背后的序列优化算法。"
    },
    "vue2-vs-vue3-diff": {
      title: "Vue 2 vs Vue 3 Diff",
      summary: "对比 Vue 2 双端 diff 与 Vue 3 keyed diff，以及 LIS 如何减少 DOM 移动。"
    },
    "react-fiber-work-loop": {
      title: "React Fiber Work Loop",
      summary: "把 Fiber 建模成链式工作树，理解调度机制如何改变渲染行为。"
    },
    "solid-fine-grained-reactivity": {
      title: "Solid 细粒度响应式",
      summary: "追踪 Solid 细粒度响应式里的 signal 订阅、失效传播和 effect 执行，理解为什么它不依赖虚拟 DOM diff。"
    },
    "angular-change-detection-tree": {
      title: "Angular 变更检测树",
      summary: "沿着 Angular view tree 观察绑定检查，并理解哪些跳过条件能减少变更检测成本。"
    },
    "svelte-compiler-reactivity": {
      title: "Svelte 编译期响应式",
      summary: "从编译期依赖分析到 dirty bit 守卫的 DOM 更新，理解 Svelte 5 的更新路径。"
    }
  }
};

const pathCopy: Record<Locale, Record<string, LearningPathCopy>> = {
  en: Object.fromEntries(
    learningPaths.map((path) => [path.slug, { title: path.title, description: path.description }])
  ),
  zh: {
    "framework-diff-and-scheduling": {
      title: "框架 Diff 与调度",
      description: "从 LIS 基础到 diff、调度、响应式、变更检测和编译期更新。"
    }
  }
};

export function normalizeLocale(locale: string | string[] | undefined): Locale {
  const value = Array.isArray(locale) ? locale[0] : locale;
  return value === "zh" ? "zh" : "en";
}

export function getHomeCopy(locale?: string | string[]): HomeCopy {
  return homeCopy[normalizeLocale(locale)];
}

export function getLocalizedTopic(slug: string, locale?: string | string[]): Topic | undefined {
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) {
    return undefined;
  }

  const copy = topicCopy[normalizeLocale(locale)][slug];
  return copy ? { ...topic, ...copy } : topic;
}

export function getLocalizedTopics(locale?: string | string[]): Topic[] {
  return topics.map((topic) => getLocalizedTopic(topic.slug, locale) ?? topic);
}

export function getLocalizedLearningPath(slug: string, locale?: string | string[]) {
  const path = learningPaths.find((item) => item.slug === slug);
  if (!path) {
    return undefined;
  }

  const copy = pathCopy[normalizeLocale(locale)][slug];
  return copy ? { ...path, ...copy } : path;
}
