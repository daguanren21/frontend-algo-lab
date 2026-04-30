import { describe, expect, test } from "vitest";
import { createTopicVisual } from "./topic-visual";

describe("createTopicVisual", () => {
  test("returns Vue diff visual data for the Vue comparison topic", () => {
    const visual = createTopicVisual("vue2-vs-vue3-diff", "en");

    expect(visual.kind).toBe("vue-diff-compare");
    if (visual.kind !== "vue-diff-compare") {
      throw new Error("Expected Vue diff comparison visual");
    }
    expect(visual.title).toBe("Vue 2 double-ended diff vs Vue 3 LIS diff");
    expect(visual.panels.map((panel) => panel.title)).toEqual([
      "Vue 2 double-ended updateChildren",
      "Vue 3 patchKeyedChildren with LIS"
    ]);
    expect(visual.timeline.map((step) => step.title)).toEqual([
      "Same DOM children update",
      "Vue 2: sync from both ends",
      "Vue 2: key lookup and move",
      "Vue 2: add and remove leftovers",
      "Vue 3: build key map",
      "Vue 3: derive old-index sequence",
      "Vue 3: keep LIS and patch backwards",
      "Compare the result"
    ]);
  });

  test("returns Fiber-specific visual data for the React Fiber topic", () => {
    const visual = createTopicVisual("react-fiber-work-loop", "en");

    expect(visual.kind).toBe("react-fiber");
    expect(visual.title).toBe("Fiber work loop and commit path");
    expect(visual.timeline.map((step) => step.title)).toContain("Yield");
  });

  test("returns Solid-specific visual data for the Solid reactivity topic", () => {
    const visual = createTopicVisual("solid-fine-grained-reactivity", "en");

    expect(visual.kind).toBe("reactive-graph");
    expect(visual.title).toBe("Signal graph invalidation path");
    expect(visual.timeline.map((step) => step.title)).toContain("Invalidate");
  });

  test("returns Angular-specific visual data for the Angular change detection topic", () => {
    const visual = createTopicVisual("angular-change-detection-tree", "en");

    expect(visual.kind).toBe("change-tree");
    expect(visual.title).toBe("View tree check and skip path");
    expect(visual.timeline.map((step) => step.title)).toContain("Skip view");
  });

  test("returns Svelte-specific visual data for the Svelte compiler topic", () => {
    const visual = createTopicVisual("svelte-compiler-reactivity", "en");

    expect(visual.kind).toBe("compiler-flow");
    expect(visual.title).toBe("Compile-time dependency to DOM patch");
    expect(visual.timeline.map((step) => step.title)).toContain("Dirty bit");
  });
});
