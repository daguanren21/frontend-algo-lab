import { describe, expect, test } from "vitest";
import { switchLocalePath, withLocale } from "./i18n";

describe("locale routing", () => {
  test("uses path prefixes instead of query-string language flags", () => {
    expect(withLocale("/", "zh")).toBe("/zh");
    expect(withLocale("/topics/vue2-vs-vue3-diff", "zh")).toBe("/zh/topics/vue2-vs-vue3-diff");
    expect(withLocale("/sources", "zh")).toBe("/zh/sources");
    expect(withLocale("/topics/vue2-vs-vue3-diff", "zh")).not.toContain("?lang=zh");
  });

  test("switches between English root paths and Chinese prefixed paths", () => {
    expect(switchLocalePath("/", "zh")).toBe("/zh");
    expect(switchLocalePath("/topics/vue2-vs-vue3-diff", "zh")).toBe("/zh/topics/vue2-vs-vue3-diff");
    expect(switchLocalePath("/zh/topics/vue2-vs-vue3-diff", "en")).toBe("/topics/vue2-vs-vue3-diff");
    expect(switchLocalePath("/zh", "en")).toBe("/");
  });
});
