export type TraceEvent =
  | { type: "checkpoint"; label: string }
  | { type: "map-key"; key: string; oldIndex: number }
  | { type: "remove"; key: string; oldIndex: number }
  | { type: "lis"; indexes: number[]; values: number[] }
  | { type: "insert"; key: string; newIndex: number }
  | { type: "move"; key: string; from: number; to: number }
  | { type: "keep"; key: string; oldIndex: number; newIndex: number }
  | { type: "fiber-begin"; fiberId: string; phase: string }
  | { type: "fiber-child"; from: string; to: string }
  | { type: "fiber-yield"; reason: string }
  | { type: "fiber-complete"; fiberId: string; effect: string }
  | { type: "fiber-commit"; rootId: string }
  | { type: "reactive-source"; signal: string; value: string }
  | { type: "reactive-track"; signal: string; observer: string }
  | { type: "reactive-invalidate"; signal: string; observers: string[] }
  | { type: "reactive-run"; observer: string; target: string }
  | { type: "view-enter"; viewId: string }
  | { type: "binding-check"; viewId: string; binding: string }
  | { type: "view-skip"; viewId: string; reason: string }
  | { type: "view-refresh"; viewId: string; target: string }
  | { type: "compile-dependency"; source: string; dependency: string }
  | { type: "compile-dirty-bit"; signal: string; bit: number }
  | { type: "compile-update-block"; block: string; guard: string }
  | { type: "compile-dom-patch"; target: string; operation: string };

export type TraceSummary = {
  inserts?: number;
  moves?: number;
  removes?: number;
  stable?: number;
  begins?: number;
  completes?: number;
  yields?: number;
  commits?: number;
  sources?: number;
  effects?: number;
  views?: number;
  bindings?: number;
  skipped?: number;
  refreshed?: number;
  compileSteps?: number;
  domPatches?: number;
};

export type AlgorithmTrace = {
  title: string;
  events: TraceEvent[];
  summary: TraceSummary;
};
