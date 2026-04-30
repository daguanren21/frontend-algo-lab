import { describe, expect, test } from "vitest";
import { createVueKeyedDiffTrace } from "@frontend-algo-lab/algorithms";
import { createTimeline } from "./index";

describe("createTimeline", () => {
  test("turns algorithm trace events into labeled visual steps", () => {
    const trace = createVueKeyedDiffTrace(["a", "b", "c"], ["b", "a", "d"]);
    const timeline = createTimeline(trace);

    expect(timeline[0]).toEqual({
      index: 1,
      tone: "neutral",
      title: "Checkpoint",
      detail: "Build old key map and derive the new-index-to-old-index sequence"
    });
    expect(timeline.at(-1)?.tone).toBe("motion");
  });

  test("supports Chinese timeline labels when requested", () => {
    const trace = createVueKeyedDiffTrace(["a"], ["b"]);
    const timeline = createTimeline(trace, "zh");

    expect(timeline[0]?.title).toBe("检查点");
    expect(timeline.find((step) => step.title === "新增")?.detail).toContain("挂载到新索引");
  });
});
