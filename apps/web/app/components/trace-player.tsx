"use client";

import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useMemo, useState } from "react";
import type { TopicVisual } from "@frontend-algo-lab/visualizer";

type TracePlayerProps = {
  visual: TopicVisual;
  labels: {
    insert: string;
    move: string;
    remove: string;
    stable: string;
    begin: string;
    complete: string;
    yield: string;
    commit: string;
    source: string;
    effect: string;
    views: string;
    bindings: string;
    skipped: string;
    refreshed: string;
    compile: string;
    patch: string;
    previous: string;
    next: string;
  };
};

export function TracePlayer({ labels, visual }: TracePlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = visual.timeline[activeIndex];
  const progress = useMemo(() => `${activeIndex + 1} / ${visual.timeline.length}`, [activeIndex, visual.timeline.length]);
  const activeKey = findActiveToken(activeStep?.detail);

  return (
    <section
      className="grid gap-5 rounded-lg border border-line bg-paper/80 p-6 shadow-[0_18px_48px_rgba(34,48,54,0.1)]"
      aria-labelledby="trace-title"
    >
      <div>
        <p className="mb-3.5 text-xs font-bold uppercase text-mint">{visual.eyebrow}</p>
        <h2 className="m-0 text-2xl font-bold" id="trace-title">{visual.title}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {visual.kind === "vue-diff-compare" ? (
            visual.panels.map((panel) => <TracePill key={panel.id}>{panel.title}</TracePill>)
          ) : visual.kind === "vue-diff" ? (
            <>
              <TracePill>{labels.insert} {visual.summary.inserts}</TracePill>
              <TracePill>{labels.move} {visual.summary.moves}</TracePill>
              <TracePill>{labels.remove} {visual.summary.removes}</TracePill>
              <TracePill>{labels.stable} {visual.summary.stable}</TracePill>
            </>
          ) : visual.kind === "react-fiber" ? (
            <>
              <TracePill>{labels.begin} {visual.summary.begins}</TracePill>
              <TracePill>{labels.complete} {visual.summary.completes}</TracePill>
              <TracePill>{labels.yield} {visual.summary.yields}</TracePill>
              <TracePill>{labels.commit} {visual.summary.commits}</TracePill>
            </>
          ) : visual.kind === "reactive-graph" ? (
            <>
              <TracePill>{labels.source} {visual.summary.sources}</TracePill>
              <TracePill>{labels.effect} {visual.summary.effects}</TracePill>
            </>
          ) : visual.kind === "change-tree" ? (
            <>
              <TracePill>{labels.views} {visual.summary.views}</TracePill>
              <TracePill>{labels.bindings} {visual.summary.bindings}</TracePill>
              <TracePill>{labels.skipped} {visual.summary.skipped}</TracePill>
              <TracePill>{labels.refreshed} {visual.summary.refreshed}</TracePill>
            </>
          ) : (
            <>
              <TracePill>{labels.compile} {visual.summary.compileSteps}</TracePill>
              <TracePill>{labels.patch} {visual.summary.domPatches}</TracePill>
            </>
          )}
        </div>
      </div>
      <div
        className="overflow-hidden rounded-lg border border-line bg-[linear-gradient(90deg,rgba(146,215,197,0.12)_1px,transparent_1px),linear-gradient(180deg,rgba(139,199,232,0.12)_1px,transparent_1px),theme(colors.paper)] bg-[length:28px_28px]"
        aria-label={activeStep?.title}
      >
        {visual.kind === "vue-diff-compare" ? (
          <VueDiffCompareStage activeStep={activeStep} visual={visual} />
        ) : (
          <svg className="block h-[280px] w-full" viewBox="0 0 640 280" role="img">
            <title>{activeStep?.detail}</title>
            {visual.kind === "vue-diff" ? (
              <VueDiffStage oldKeys={visual.oldKeys} newKeys={visual.newKeys} activeKey={activeKey} />
            ) : visual.kind === "react-fiber" ? (
              <ReactFiberStage visual={visual} activeKey={activeKey} />
            ) : visual.kind === "reactive-graph" ? (
              <ReactiveGraphStage visual={visual} activeKey={activeKey} />
            ) : visual.kind === "change-tree" ? (
              <ChangeTreeStage visual={visual} activeKey={activeKey} />
            ) : (
              <CompilerFlowStage visual={visual} activeKey={activeKey} />
            )}
          </svg>
        )}
      </div>
      <div className="flex items-center justify-between gap-3.5">
        <button
          className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line bg-paper-strong text-ink transition-colors hover:border-mint hover:bg-mint/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
          aria-label={labels.previous}
          title={labels.previous}
          onClick={() => setActiveIndex((index) => Math.max(index - 1, 0))}
          type="button"
        >
          <ChevronLeft size={18} aria-hidden />
        </button>
        <TracePill>
          <Play size={14} aria-hidden />
          {progress}
        </TracePill>
        <button
          className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line bg-paper-strong text-ink transition-colors hover:border-mint hover:bg-mint/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
          aria-label={labels.next}
          title={labels.next}
          onClick={() => setActiveIndex((index) => Math.min(index + 1, visual.timeline.length - 1))}
          type="button"
        >
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>
      <div className="grid max-h-80 gap-2.5 overflow-auto pr-1">
        {visual.timeline.map((step, index) => (
          <button
            className={`grid grid-cols-[34px_minmax(0,1fr)] gap-2.5 rounded-lg border p-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${
              index === activeIndex ? "border-mint bg-mint/15" : "border-line bg-paper hover:border-mint hover:bg-mint/10"
            }`}
            key={`${step.index}-${step.title}`}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <span className={`grid size-[34px] place-items-center rounded-lg text-xs font-bold ${index === activeIndex ? "bg-mint/20 text-ink" : "bg-paper-strong text-muted"}`}>{step.index}</span>
            <span>
              <strong className="block text-sm">{step.title}</strong>
              <span className="mt-1 block text-[13px] leading-5 text-muted">{step.detail}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function TracePill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-ink/10 bg-paper-strong px-2.5 text-xs font-bold text-muted">
      {children}
    </span>
  );
}

function VueDiffCompareStage({
  activeStep,
  visual
}: {
  activeStep: { title: string; detail: string; index: number } | undefined;
  visual: Extract<TopicVisual, { kind: "vue-diff-compare" }>;
}) {
  const activeTitle = activeStep?.title;
  const activePanel = activeTitle?.includes("Vue 3") ? "vue3" : activeTitle?.includes("Vue 2") ? "vue2" : null;
  const [vue2, vue3] = visual.panels;

  return (
    <div className="grid gap-4 p-4">
      <div className="rounded-lg border border-line bg-paper/85 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-paper-strong text-xs font-bold text-muted">
            {activeStep?.index ?? 1}
          </span>
          <strong>{activeStep?.title}</strong>
        </div>
        <p className="mb-0 mt-2 text-sm leading-6 text-muted">{activeStep?.detail}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <DiffKeyRow activeKeys={[]} keys={visual.oldKeys} label="old DOM" />
          <DiffKeyRow activeKeys={["e"]} keys={visual.newKeys} label="new DOM" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DiffPanel active={activePanel === "vue2"} subtitle={vue2?.subtitle ?? ""} title={vue2?.title ?? "Vue 2"}>
          <div className="space-y-3">
            <DiffKeyRow activeKeys={activePanel === "vue2" ? ["a", "d"] : []} keys={visual.oldKeys} label="old" />
            <DiffKeyRow activeKeys={activePanel === "vue2" ? ["b", "e"] : []} keys={visual.newKeys} label="new" />
          </div>
          <div className="grid gap-2 rounded-lg border border-line bg-paper/70 p-3 text-xs font-bold text-muted sm:grid-cols-2">
            <span className="text-mint">oldStart / oldEnd</span>
            <span className="text-coral">newStart / newEnd</span>
          </div>
          <p className="m-0 rounded-lg bg-paper-strong p-3 text-sm font-bold leading-6 text-ink">
            b: lookup old index 1, patch, move before a
          </p>
        </DiffPanel>

        <DiffPanel active={activePanel === "vue3"} subtitle={vue3?.subtitle ?? ""} title={vue3?.title ?? "Vue 3"}>
          <div>
            <span className="mb-2 block text-xs font-bold text-muted">keyToNewIndexMap</span>
            <div className="grid grid-cols-4 gap-2">
              {["b→0", "a→1", "c→2", "e→3"].map((item) => (
                <DiffMapCell active={activePanel === "vue3"} key={item}>{item}</DiffMapCell>
              ))}
            </div>
          </div>
          <div>
            <span className="mb-2 block text-xs font-bold text-muted">newIndexToOldIndexMap</span>
            <div className="grid grid-cols-4 gap-2">
              {visual.vue3Sequence.map((item, index) => (
                <DiffMapCell active={activePanel === "vue3" && (item === 1 || item === 3)} key={`${item}-${index}`}>
                  {item}
                </DiffMapCell>
              ))}
            </div>
          </div>
          <p className="m-0 rounded-lg bg-paper-strong p-3 text-sm font-bold leading-6 text-ink">
            LIS keeps {visual.vue3LisKeys.join(", ")}; move b, mount e, remove d
          </p>
        </DiffPanel>
      </div>
    </div>
  );
}

function DiffPanel({
  active,
  children,
  subtitle,
  title
}: {
  active: boolean;
  children: React.ReactNode;
  subtitle: string;
  title: string;
}) {
  return (
    <article className={`grid gap-4 rounded-lg border p-4 transition-colors ${active ? "border-mint bg-mint/15" : "border-line bg-paper/80"}`}>
      <div>
        <h3 className="m-0 text-base font-bold">{title}</h3>
        <p className="mt-1.5 text-sm leading-6 text-muted">{subtitle}</p>
      </div>
      {children}
    </article>
  );
}

function DiffKeyRow({
  activeKeys,
  keys,
  label
}: {
  activeKeys: string[];
  keys: string[];
  label: string;
}) {
  return (
    <div className="grid grid-cols-[42px_minmax(0,1fr)] items-center gap-2">
      <span className="text-xs font-bold text-muted">{label}</span>
      <div className="grid grid-cols-4 gap-2">
        {keys.map((key, index) => (
          <DiffMapCell active={activeKeys.includes(key)} key={`${label}-${key}-${index}`}>{key}</DiffMapCell>
        ))}
      </div>
    </div>
  );
}

function DiffMapCell({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span className={`grid min-h-10 place-items-center rounded-lg border px-2 text-sm font-bold transition-colors ${active ? "border-coral bg-coral/25 text-ink" : "border-line bg-paper text-ink"}`}>
      {children}
    </span>
  );
}

function VueDiffStage({ oldKeys, newKeys, activeKey }: { oldKeys: string[]; newKeys: string[]; activeKey: string | null }) {
  return (
    <>
      <KeyRow keys={oldKeys} y={72} label="old" activeKey={activeKey} />
      <KeyRow keys={newKeys} y={186} label="new" activeKey={activeKey} />
      <path d="M82 124 C 180 154, 420 134, 548 164" fill="none" stroke="#92d7c5" strokeWidth="4" />
      <circle cx="548" cy="164" r="5" fill="#f2a68d" />
    </>
  );
}

function KeyRow({ keys, y, label, activeKey }: { keys: string[]; y: number; label: string; activeKey: string | null }) {
  return (
    <g>
      <text x="36" y={y + 7} fill="#65767c" fontSize="14" fontWeight="700">
        {label}
      </text>
      {keys.map((key, index) => {
        const x = 100 + index * 116;
        const active = key === activeKey;

        return (
          <g key={`${label}-${key}`}>
            <rect
              x={x}
              y={y - 28}
              width="72"
              height="56"
              rx="8"
              fill={active ? "#f2a68d" : "#ffffff"}
              stroke={active ? "#d87c5b" : "#dbe9df"}
              strokeWidth="2"
            />
            <text x={x + 36} y={y + 7} textAnchor="middle" fill="#223036" fontSize="20" fontWeight="760">
              {key}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function ReactFiberStage({
  visual,
  activeKey
}: {
  visual: Extract<TopicVisual, { kind: "react-fiber" }>;
  activeKey: string | null;
}) {
  const fiberById = new Map(visual.fibers.map((fiber) => [fiber.id, fiber]));

  return (
    <>
      {visual.links.map((link) => {
        const from = fiberById.get(link.from);
        const to = fiberById.get(link.to);
        if (!from || !to) {
          return null;
        }

        return (
          <path
            d={`M${from.x} ${from.y + 22} C ${from.x} ${from.y + 58}, ${to.x} ${to.y - 58}, ${to.x} ${to.y - 24}`}
            fill="none"
            key={`${link.from}-${link.to}`}
            stroke="#92d7c5"
            strokeWidth="4"
          />
        );
      })}
      <path d="M132 236 H508" stroke="#f2a68d" strokeDasharray="8 8" strokeWidth="3" />
      <text x="320" y="258" fill="#65767c" fontSize="13" fontWeight="700" textAnchor="middle">
        render can pause, commit cannot
      </text>
      {visual.fibers.map((fiber) => {
        const active = fiber.id === activeKey;

        return (
          <g key={fiber.id}>
            <rect
              x={fiber.x - 52}
              y={fiber.y - 24}
              width="104"
              height="48"
              rx="8"
              fill={active ? "#f2a68d" : "#ffffff"}
              stroke={active ? "#d87c5b" : "#dbe9df"}
              strokeWidth="2"
            />
            <text x={fiber.x} y={fiber.y + 6} textAnchor="middle" fill="#223036" fontSize="17" fontWeight="760">
              {fiber.label}
            </text>
          </g>
        );
      })}
    </>
  );
}

function ReactiveGraphStage({
  visual,
  activeKey
}: {
  visual: Extract<TopicVisual, { kind: "reactive-graph" }>;
  activeKey: string | null;
}) {
  const nodeById = new Map(visual.nodes.map((node) => [node.id, node]));

  return (
    <>
      {visual.links.map((link) => {
        const from = nodeById.get(link.from);
        const to = nodeById.get(link.to);
        if (!from || !to) {
          return null;
        }

        return (
          <path
            d={`M${from.x + 42} ${from.y} C ${from.x + 92} ${from.y}, ${to.x - 92} ${to.y}, ${to.x - 42} ${to.y}`}
            fill="none"
            key={`${link.from}-${link.to}`}
            stroke="#92d7c5"
            strokeWidth="4"
          />
        );
      })}
      {visual.nodes.map((node) => {
        const active = node.id === activeKey;
        return <GraphNode key={node.id} active={active} label={node.label} role={node.role} x={node.x} y={node.y} />;
      })}
    </>
  );
}

function ChangeTreeStage({
  visual,
  activeKey
}: {
  visual: Extract<TopicVisual, { kind: "change-tree" }>;
  activeKey: string | null;
}) {
  const viewById = new Map(visual.views.map((view) => [view.id, view]));

  return (
    <>
      {visual.links.map((link) => {
        const from = viewById.get(link.from);
        const to = viewById.get(link.to);
        if (!from || !to) {
          return null;
        }

        return (
          <path
            d={`M${from.x} ${from.y + 24} C ${from.x} ${from.y + 66}, ${to.x} ${to.y - 66}, ${to.x} ${to.y - 24}`}
            fill="none"
            key={`${link.from}-${link.to}`}
            stroke={to.role === "skipped" ? "#f2a68d" : "#92d7c5"}
            strokeDasharray={to.role === "skipped" ? "7 7" : undefined}
            strokeWidth="4"
          />
        );
      })}
      {visual.views.map((view) => {
        const active = view.id === activeKey;
        return <GraphNode key={view.id} active={active} label={view.label} role={view.role} x={view.x} y={view.y} />;
      })}
    </>
  );
}

function CompilerFlowStage({
  visual,
  activeKey
}: {
  visual: Extract<TopicVisual, { kind: "compiler-flow" }>;
  activeKey: string | null;
}) {
  const stepById = new Map(visual.steps.map((step) => [step.id, step]));

  return (
    <>
      {visual.links.map((link) => {
        const from = stepById.get(link.from);
        const to = stepById.get(link.to);
        if (!from || !to) {
          return null;
        }

        return (
          <path
            d={`M${from.x + 48} ${from.y} C ${from.x + 76} ${from.y}, ${to.x - 76} ${to.y}, ${to.x - 48} ${to.y}`}
            fill="none"
            key={`${link.from}-${link.to}`}
            stroke="#8bc7e8"
            strokeWidth="4"
          />
        );
      })}
      {visual.steps.map((step, index) => {
        const active = step.id === activeKey || step.label === activeKey;
        return (
          <g key={step.id}>
            <rect
              x={step.x - 52}
              y={step.y - 24}
              width="104"
              height="48"
              rx="8"
              fill={active ? "#f2a68d" : "#ffffff"}
              stroke={active ? "#d87c5b" : "#dbe9df"}
              strokeWidth="2"
            />
            <text x={step.x} y={step.y - 2} textAnchor="middle" fill="#65767c" fontSize="11" fontWeight="700">
              {String(index + 1).padStart(2, "0")}
            </text>
            <text x={step.x} y={step.y + 14} textAnchor="middle" fill="#223036" fontSize="16" fontWeight="760">
              {step.label}
            </text>
          </g>
        );
      })}
    </>
  );
}

function GraphNode({
  active,
  label,
  role,
  x,
  y
}: {
  active: boolean;
  label: string;
  role?: string;
  x: number;
  y: number;
}) {
  const skipped = role === "skipped";
  const fill = active ? "#f2a68d" : skipped ? "#fff7f2" : "#ffffff";
  const stroke = active ? "#d87c5b" : skipped ? "#f2a68d" : "#dbe9df";

  return (
    <g>
      <rect x={x - 52} y={y - 26} width="104" height="52" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
      {role ? (
        <text x={x} y={y - 7} textAnchor="middle" fill="#65767c" fontSize="11" fontWeight="700">
          {role}
        </text>
      ) : null}
      <text x={x} y={role ? y + 12 : y + 6} textAnchor="middle" fill="#223036" fontSize="17" fontWeight="760">
        {label}
      </text>
    </g>
  );
}

function findActiveToken(detail: string | undefined) {
  if (!detail) {
    return null;
  }

  const match = detail.match(/^(\$?[A-Za-z][A-Za-z0-9]*)/);
  return match?.[1] ?? null;
}
