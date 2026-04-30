import { describe, expect, test } from "vitest";
import { getHomeCopy, getLocalizedTopic, normalizeLocale } from "./index";

describe("locale support", () => {
  test("defaults to English when no locale is provided", () => {
    expect(normalizeLocale(undefined)).toBe("en");
    expect(getHomeCopy().heroTitle).toBe("Source Algorithm Lab");
  });

  test("uses Chinese only when zh is requested", () => {
    expect(normalizeLocale("zh")).toBe("zh");
    expect(getHomeCopy("zh").heroTitle).toBe("源码算法实验室");
  });

  test("returns localized topic copy without changing stable topic ids", () => {
    expect(getLocalizedTopic("vue2-vs-vue3-diff")?.summary).toContain("Compare Vue 2");
    expect(getLocalizedTopic("vue2-vs-vue3-diff", "zh")?.summary).toContain("对比 Vue 2");
    expect(getLocalizedTopic("solid-fine-grained-reactivity", "zh")?.summary).toContain("细粒度响应式");
    expect(getLocalizedTopic("angular-change-detection-tree", "zh")?.summary).toContain("变更检测");
    expect(getLocalizedTopic("svelte-compiler-reactivity", "zh")?.summary).toContain("编译期");
  });
});
