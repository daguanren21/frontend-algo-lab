import type { AlgorithmTrace, TraceEvent } from "./types";

export function createReactFiberTrace(): AlgorithmTrace {
  const events: TraceEvent[] = [
    { type: "fiber-begin", fiberId: "App", phase: "beginWork" },
    { type: "fiber-child", from: "App", to: "List" },
    { type: "fiber-yield", reason: "time slice is exhausted" },
    { type: "fiber-complete", fiberId: "List", effect: "bubble flags to parent" },
    { type: "fiber-commit", rootId: "Root" }
  ];

  return {
    title: "React Fiber work loop trace",
    events,
    summary: {
      begins: events.filter((event) => event.type === "fiber-begin").length,
      completes: events.filter((event) => event.type === "fiber-complete").length,
      yields: events.filter((event) => event.type === "fiber-yield").length,
      commits: events.filter((event) => event.type === "fiber-commit").length
    }
  };
}
