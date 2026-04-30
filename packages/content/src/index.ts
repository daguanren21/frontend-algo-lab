import { getCatalogPage, getCatalogSections } from "./catalog";
import { learningPaths, topics } from "./topics";
import { sourceRecords } from "./sources";

export { getCatalogPage, getCatalogSections, learningPaths, sourceRecords, topics };
export type { CatalogItem, CatalogLesson, CatalogModule, CatalogPage, CatalogPageSlug, CatalogSection } from "./catalog";
export {
  getHomeCopy,
  getLocalizedLearningPath,
  getLocalizedTopic,
  getLocalizedTopics,
  normalizeLocale
} from "./locale";
export type { HomeCopy, LearningPath, Locale, SourceRecord, SourceStatus, Topic, TopicKind } from "./types";

export function getTopicBySlug(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function getSourceById(id: string) {
  return sourceRecords.find((source) => source.id === id);
}

export function validateContentGraph(): string[] {
  const errors: string[] = [];
  const sourceIds = new Set(sourceRecords.map((source) => source.id));
  const topicSlugs = new Set(topics.map((topic) => topic.slug));

  for (const topic of topics) {
    for (const sourceId of topic.sourceIds) {
      if (!sourceIds.has(sourceId)) {
        errors.push(`Topic ${topic.slug} references missing source ${sourceId}`);
      }
    }
  }

  for (const path of learningPaths) {
    for (const topicSlug of path.topicSlugs) {
      if (!topicSlugs.has(topicSlug)) {
        errors.push(`Learning path ${path.slug} references missing topic ${topicSlug}`);
      }
    }
  }

  return errors;
}
