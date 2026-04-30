import { describe, expect, test } from "vitest";
import {
  getCatalogPage,
  getCatalogSections,
  getTopicBySlug,
  learningPaths,
  sourceRecords,
  topics,
  validateContentGraph
} from "./index";

describe("content graph", () => {
  test("every topic references existing source records", () => {
    expect(validateContentGraph()).toEqual([]);
  });

  test("contains the Vue diff comparison MVP topic", () => {
    const topic = getTopicBySlug("vue2-vs-vue3-diff");

    expect(topic?.title).toBe("Vue 2 vs Vue 3 Diff");
    expect(topic?.sourceIds).toEqual(["vue-2.7.16-vdom-patch", "vue-3.5.33-runtime-renderer"]);
  });

  test("tracks latest framework source states including manual review states", () => {
    expect(sourceRecords.map((source) => source.id)).toContain("solid-1.9.12-reactive-system");
    expect(sourceRecords.map((source) => source.id)).toContain("angular-21.2.10-change-detection");
    expect(sourceRecords.map((source) => source.id)).toContain("svelte-5.55.5-reactivity");
    expect(sourceRecords.find((source) => source.id === "solid-1.9.12-reactive-system")?.status).toBe(
      "npm-latest-tag-missing"
    );
  });

  test("keeps learning paths ordered from fundamentals to framework internals", () => {
    expect(learningPaths[0]?.topicSlugs).toEqual([
      "longest-increasing-subsequence",
      "vue2-vs-vue3-diff",
      "react-fiber-work-loop",
      "solid-fine-grained-reactivity",
      "angular-change-detection-tree",
      "svelte-compiler-reactivity"
    ]);
  });

  test("adds dedicated framework topics for Solid, Angular, and Svelte", () => {
    expect(getTopicBySlug("solid-fine-grained-reactivity")?.sourceIds).toEqual(["solid-1.9.12-reactive-system"]);
    expect(getTopicBySlug("angular-change-detection-tree")?.sourceIds).toEqual(["angular-21.2.10-change-detection"]);
    expect(getTopicBySlug("svelte-compiler-reactivity")?.sourceIds).toEqual(["svelte-5.55.5-reactivity"]);
  });

  test("exposes homepage catalog sections for data structures, algorithms, and problems", () => {
    const sections = getCatalogSections("en");

    expect(sections.map((section) => section.slug)).toEqual(["data-structures", "algorithms", "problems"]);
    expect(sections.find((section) => section.slug === "data-structures")?.items.map((item) => item.title)).toContain(
      "Tree / Graph"
    );
    expect(sections.find((section) => section.slug === "algorithms")?.items.map((item) => item.title)).toContain(
      "Dynamic Programming"
    );
    expect(sections.find((section) => section.slug === "problems")?.items.map((item) => item.title)).toContain(
      "LeetCode 300"
    );
  });

  test("exposes routable learning pages for catalog sections", () => {
    expect(getCatalogPage("structures", "en")?.title).toBe("Data Structures");
    expect(getCatalogPage("algorithms", "en")?.title).toBe("Algorithms");
    expect(getCatalogPage("problems", "zh")?.title).toBe("题目库");
    expect(getCatalogPage("structures", "en")?.modules[0]?.lessons[0]?.title).toBe("Array / String");
    expect(getCatalogPage("problems", "en")?.modules[0]?.lessons[0]?.ctaHref).toBe(
      "/topics/longest-increasing-subsequence"
    );
  });
});
