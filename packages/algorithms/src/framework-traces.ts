import type { AlgorithmTrace, TraceEvent } from "./types";

export function createSolidReactivityTrace(): AlgorithmTrace {
  const events: TraceEvent[] = [
    { type: "reactive-source", signal: "count", value: "1" },
    { type: "reactive-track", signal: "count", observer: "double" },
    { type: "reactive-invalidate", signal: "count", observers: ["double", "Effect"] },
    { type: "reactive-run", observer: "Effect", target: "DOM text" }
  ];

  return {
    title: "Solid fine-grained reactivity trace",
    events,
    summary: {
      sources: events.filter((event) => event.type === "reactive-source").length,
      effects: events.filter((event) => event.type === "reactive-run").length
    }
  };
}

export function createAngularChangeDetectionTrace(): AlgorithmTrace {
  const events: TraceEvent[] = [
    { type: "view-enter", viewId: "AppView" },
    { type: "binding-check", viewId: "TodoList", binding: "items.length" },
    { type: "view-skip", viewId: "UserCard", reason: "OnPush input is unchanged" },
    { type: "view-refresh", viewId: "TodoItem", target: "text binding" }
  ];

  return {
    title: "Angular change detection trace",
    events,
    summary: {
      views: 3,
      bindings: events.filter((event) => event.type === "binding-check").length,
      skipped: events.filter((event) => event.type === "view-skip").length,
      refreshed: events.filter((event) => event.type === "view-refresh").length
    }
  };
}

export function createSvelteCompilerTrace(): AlgorithmTrace {
  const events: TraceEvent[] = [
    { type: "compile-dependency", source: "$state count", dependency: "doubled" },
    { type: "compile-dirty-bit", signal: "count", bit: 1 },
    { type: "compile-update-block", block: "fragment.p", guard: "dirty & 1" },
    { type: "compile-dom-patch", target: "text node", operation: "set_data" }
  ];

  return {
    title: "Svelte compiler update trace",
    events,
    summary: {
      compileSteps: events.filter((event) => event.type.startsWith("compile-") && event.type !== "compile-dom-patch")
        .length,
      domPatches: events.filter((event) => event.type === "compile-dom-patch").length
    }
  };
}
