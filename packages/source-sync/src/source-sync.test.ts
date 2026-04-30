import { describe, expect, test } from "vitest";
import { findSourcesNeedingReview, validateSourceRecords } from "./index";

describe("source metadata checks", () => {
  test("accepts pinned stable sources and flags package/tag mismatches", () => {
    expect(validateSourceRecords()).toEqual([
      "solid-1.9.12-reactive-system is based on npm latest 1.9.12 but has no verified source tag"
    ]);
  });

  test("returns the records that need manual source review", () => {
    expect(findSourcesNeedingReview().map((source) => source.id)).toEqual(["solid-1.9.12-reactive-system"]);
  });
});
