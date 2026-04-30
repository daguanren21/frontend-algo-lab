import { describe, expect, test } from "vitest";
import { createVueKeyedDiffTrace } from "./vue-keyed-diff";

describe("createVueKeyedDiffTrace", () => {
  test("keeps the longest stable subsequence and only moves unstable keyed nodes", () => {
    const trace = createVueKeyedDiffTrace(["a", "b", "c", "d"], ["b", "a", "c", "e"]);

    expect(trace.summary).toEqual({
      inserts: 1,
      moves: 1,
      removes: 1,
      stable: 2
    });
    expect(trace.events.map((event) => event.type)).toEqual([
      "checkpoint",
      "map-key",
      "map-key",
      "map-key",
      "map-key",
      "remove",
      "lis",
      "insert",
      "keep",
      "keep",
      "move"
    ]);
  });
});
