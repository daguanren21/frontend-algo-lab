import { describe, expect, test } from "vitest";
import { createReactFiberTrace } from "./react-fiber";

describe("createReactFiberTrace", () => {
  test("models fiber work loop events instead of keyed diff events", () => {
    const trace = createReactFiberTrace();

    expect(trace.title).toBe("React Fiber work loop trace");
    expect(trace.events.map((event) => event.type)).toEqual([
      "fiber-begin",
      "fiber-child",
      "fiber-yield",
      "fiber-complete",
      "fiber-commit"
    ]);
    expect(trace.summary).toEqual({
      begins: 1,
      completes: 1,
      yields: 1,
      commits: 1
    });
  });
});
