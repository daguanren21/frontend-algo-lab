import { describe, expect, test } from "vitest";
import { longestIncreasingSubsequenceIndexes } from "./lis";

describe("longestIncreasingSubsequenceIndexes", () => {
  test("returns indexes of the longest increasing subsequence", () => {
    expect(longestIncreasingSubsequenceIndexes([1, 0, 2, -1])).toEqual([1, 2]);
  });

  test("ignores -1 placeholders used for newly inserted nodes", () => {
    expect(longestIncreasingSubsequenceIndexes([2, -1, 0, 1])).toEqual([2, 3]);
  });
});
