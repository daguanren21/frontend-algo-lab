import { describe, expect, test } from "vitest";
import { createAngularChangeDetectionTrace, createSolidReactivityTrace, createSvelteCompilerTrace } from "./index";

describe("framework source traces", () => {
  test("models Solid as a fine-grained dependency graph", () => {
    const trace = createSolidReactivityTrace();

    expect(trace.title).toBe("Solid fine-grained reactivity trace");
    expect(trace.events.map((event) => event.type)).toEqual([
      "reactive-source",
      "reactive-track",
      "reactive-invalidate",
      "reactive-run"
    ]);
    expect(trace.summary.sources).toBe(1);
    expect(trace.summary.effects).toBe(1);
  });

  test("models Angular as a top-down change detection walk", () => {
    const trace = createAngularChangeDetectionTrace();

    expect(trace.title).toBe("Angular change detection trace");
    expect(trace.events.map((event) => event.type)).toEqual([
      "view-enter",
      "binding-check",
      "view-skip",
      "view-refresh"
    ]);
    expect(trace.summary.views).toBe(3);
    expect(trace.summary.bindings).toBe(1);
  });

  test("models Svelte as compiler-marked update work", () => {
    const trace = createSvelteCompilerTrace();

    expect(trace.title).toBe("Svelte compiler update trace");
    expect(trace.events.map((event) => event.type)).toEqual([
      "compile-dependency",
      "compile-dirty-bit",
      "compile-update-block",
      "compile-dom-patch"
    ]);
    expect(trace.summary.compileSteps).toBe(3);
    expect(trace.summary.domPatches).toBe(1);
  });
});
