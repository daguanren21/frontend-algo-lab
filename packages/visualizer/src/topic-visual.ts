import {
  createAngularChangeDetectionTrace,
  createReactFiberTrace,
  createSolidReactivityTrace,
  createSvelteCompilerTrace,
  createVueKeyedDiffTrace
} from "@frontend-algo-lab/algorithms";
import type { TraceSummary } from "@frontend-algo-lab/algorithms";
import { createTimeline } from "./index";
import type { TimelineLocale, TimelineStep } from "./index";

type VisualNode = { id: string; x: number; y: number; label: string; role?: string };
type VisualLink = { from: string; to: string };
type DiffComparePanel = {
  id: "vue2" | "vue3";
  title: string;
  subtitle: string;
  badges: string[];
};

export type TopicVisual =
  | {
      kind: "vue-diff-compare";
      title: string;
      eyebrow: string;
      summary: TraceSummary;
      timeline: TimelineStep[];
      oldKeys: string[];
      newKeys: string[];
      panels: DiffComparePanel[];
      vue3Sequence: number[];
      vue3LisKeys: string[];
    }
  | {
      kind: "vue-diff";
      title: string;
      eyebrow: string;
      summary: TraceSummary;
      timeline: TimelineStep[];
      oldKeys: string[];
      newKeys: string[];
    }
  | {
      kind: "react-fiber";
      title: string;
      eyebrow: string;
      summary: TraceSummary;
      timeline: TimelineStep[];
      fibers: VisualNode[];
      links: VisualLink[];
    }
  | {
      kind: "reactive-graph";
      title: string;
      eyebrow: string;
      summary: TraceSummary;
      timeline: TimelineStep[];
      nodes: VisualNode[];
      links: VisualLink[];
    }
  | {
      kind: "change-tree";
      title: string;
      eyebrow: string;
      summary: TraceSummary;
      timeline: TimelineStep[];
      views: VisualNode[];
      links: VisualLink[];
    }
  | {
      kind: "compiler-flow";
      title: string;
      eyebrow: string;
      summary: TraceSummary;
      timeline: TimelineStep[];
      steps: VisualNode[];
      links: VisualLink[];
    };

export function createTopicVisual(slug: string, locale: TimelineLocale = "en"): TopicVisual {
  if (slug === "vue2-vs-vue3-diff") {
    const trace = createVueKeyedDiffTrace(["a", "b", "c", "d"], ["b", "a", "c", "e"]);

    return {
      kind: "vue-diff-compare",
      eyebrow: locale === "zh" ? "Vue 2 / Vue 3 diff 对照" : "Vue 2 / Vue 3 diff comparison",
      title: locale === "zh" ? "Vue 2 双端 diff vs Vue 3 LIS diff" : "Vue 2 double-ended diff vs Vue 3 LIS diff",
      summary: trace.summary,
      timeline:
        locale === "zh"
          ? [
              {
                index: 1,
                tone: "neutral",
                title: "同一个 DOM children 更新",
                detail: "old: a b c d；new: b a c e。新增 e、删除 d，并把 b 移到 a 前面。"
              },
              {
                index: 2,
                tone: "compare",
                title: "Vue 2：两端同步",
                detail: "updateChildren 先从头尾比较 oldStart/oldEnd 与 newStart/newEnd，能命中就 patch 并移动指针。"
              },
              {
                index: 3,
                tone: "motion",
                title: "Vue 2：key 查找并移动",
                detail: "四种头尾命中失败后，Vue 2 用 oldKeyToIdx 找到 newStart b，patch 后把 b 移到 oldStart a 前。"
              },
              {
                index: 4,
                tone: "warning",
                title: "Vue 2：处理剩余新增删除",
                detail: "循环结束后，new 剩余的 e 会 addVnodes，old 剩余的 d 会 removeVnodes。"
              },
              {
                index: 5,
                tone: "compare",
                title: "Vue 3：建立 key map",
                detail: "patchKeyedChildren 先建立新 children 的 keyToNewIndexMap：b→0、a→1、c→2、e→3。"
              },
              {
                index: 6,
                tone: "compare",
                title: "Vue 3：得到旧索引序列",
                detail: "扫描旧 children 后得到 newIndexToOldIndexMap：2, 1, 3, 0；0 表示 e 是新增节点。"
              },
              {
                index: 7,
                tone: "success",
                title: "Vue 3：保留 LIS 并倒序 patch",
                detail: "LIS 保留 a 和 c，倒序处理时挂载 e、保留 c/a、只移动 b，并删除不再存在的 d。"
              },
              {
                index: 8,
                tone: "success",
                title: "结果对比",
                detail: "Vue 2 依赖双端命中和即时移动；Vue 3 先算稳定子序列，再最小化移动。"
              }
            ]
          : [
              {
                index: 1,
                tone: "neutral",
                title: "Same DOM children update",
                detail: "old: a b c d; new: b a c e. Add e, remove d, and move b before a."
              },
              {
                index: 2,
                tone: "compare",
                title: "Vue 2: sync from both ends",
                detail: "updateChildren first compares oldStart/oldEnd with newStart/newEnd; hits are patched and pointers move."
              },
              {
                index: 3,
                tone: "motion",
                title: "Vue 2: key lookup and move",
                detail: "When four fast paths miss, Vue 2 finds newStart b in oldKeyToIdx, patches it, then moves it before oldStart a."
              },
              {
                index: 4,
                tone: "warning",
                title: "Vue 2: add and remove leftovers",
                detail: "After the loop, remaining new nodes are added with addVnodes and remaining old nodes are removed with removeVnodes."
              },
              {
                index: 5,
                tone: "compare",
                title: "Vue 3: build key map",
                detail: "patchKeyedChildren builds keyToNewIndexMap for the new children: b→0, a→1, c→2, e→3."
              },
              {
                index: 6,
                tone: "compare",
                title: "Vue 3: derive old-index sequence",
                detail: "Scanning old children produces newIndexToOldIndexMap: 2, 1, 3, 0; 0 means e is new."
              },
              {
                index: 7,
                tone: "success",
                title: "Vue 3: keep LIS and patch backwards",
                detail: "LIS keeps a and c stable; reverse patch mounts e, keeps c/a, only moves b, and removes d."
              },
              {
                index: 8,
                tone: "success",
                title: "Compare the result",
                detail: "Vue 2 reacts through double-ended matches and immediate moves; Vue 3 plans around the stable subsequence."
              }
            ],
      oldKeys: ["a", "b", "c", "d"],
      newKeys: ["b", "a", "c", "e"],
      panels: [
        {
          id: "vue2",
          title: locale === "zh" ? "Vue 2 双端 updateChildren" : "Vue 2 double-ended updateChildren",
          subtitle: locale === "zh" ? "四指针先尝试头尾命中，失败后按 key 查找移动" : "Four pointers try head/tail matches before key lookup moves",
          badges:
            locale === "zh"
              ? ["oldStart / oldEnd", "newStart / newEnd", "key lookup move"]
              : ["oldStart / oldEnd", "newStart / newEnd", "key lookup move"]
        },
        {
          id: "vue3",
          title: locale === "zh" ? "Vue 3 patchKeyedChildren + LIS" : "Vue 3 patchKeyedChildren with LIS",
          subtitle: locale === "zh" ? "建立新 key 映射，用 LIS 保留最长稳定子序列" : "Map new keys, then keep the longest stable subsequence",
          badges: locale === "zh" ? ["keyToNewIndexMap", "2,1,3,0", "LIS: a,c"] : ["keyToNewIndexMap", "2,1,3,0", "LIS: a,c"]
        }
      ],
      vue3Sequence: [2, 1, 3, 0],
      vue3LisKeys: ["a", "c"]
    };
  }

  if (slug === "react-fiber-work-loop") {
    const trace = createReactFiberTrace();

    return {
      kind: "react-fiber",
      eyebrow: locale === "zh" ? "React Fiber 工作循环" : "React Fiber work loop",
      title: locale === "zh" ? "Fiber 工作树与提交路径" : "Fiber work loop and commit path",
      summary: trace.summary,
      timeline: createTimeline(trace, locale),
      fibers: [
        { id: "Root", x: 320, y: 42, label: "Root" },
        { id: "App", x: 200, y: 122, label: "App" },
        { id: "List", x: 440, y: 122, label: "List" },
        { id: "Item", x: 440, y: 202, label: "Item" }
      ],
      links: [
        { from: "Root", to: "App" },
        { from: "Root", to: "List" },
        { from: "List", to: "Item" }
      ]
    };
  }

  if (slug === "solid-fine-grained-reactivity") {
    const trace = createSolidReactivityTrace();

    return {
      kind: "reactive-graph",
      eyebrow: locale === "zh" ? "Solid 细粒度响应式" : "Solid fine-grained reactivity",
      title: locale === "zh" ? "Signal 图的失效传播路径" : "Signal graph invalidation path",
      summary: trace.summary,
      timeline: createTimeline(trace, locale),
      nodes: [
        { id: "count", x: 112, y: 136, label: "count", role: "signal" },
        { id: "double", x: 292, y: 74, label: "double", role: "memo" },
        { id: "Effect", x: 292, y: 198, label: "Effect", role: "effect" },
        { id: "DOM", x: 492, y: 136, label: "DOM", role: "target" }
      ],
      links: [
        { from: "count", to: "double" },
        { from: "count", to: "Effect" },
        { from: "double", to: "DOM" },
        { from: "Effect", to: "DOM" }
      ]
    };
  }

  if (slug === "angular-change-detection-tree") {
    const trace = createAngularChangeDetectionTrace();

    return {
      kind: "change-tree",
      eyebrow: locale === "zh" ? "Angular 变更检测" : "Angular change detection",
      title: locale === "zh" ? "视图树检查与跳过路径" : "View tree check and skip path",
      summary: trace.summary,
      timeline: createTimeline(trace, locale),
      views: [
        { id: "AppView", x: 320, y: 42, label: "AppView" },
        { id: "TodoList", x: 186, y: 128, label: "TodoList" },
        { id: "UserCard", x: 454, y: 128, label: "UserCard", role: "skipped" },
        { id: "TodoItem", x: 186, y: 214, label: "TodoItem", role: "refreshed" }
      ],
      links: [
        { from: "AppView", to: "TodoList" },
        { from: "AppView", to: "UserCard" },
        { from: "TodoList", to: "TodoItem" }
      ]
    };
  }

  if (slug === "svelte-compiler-reactivity") {
    const trace = createSvelteCompilerTrace();

    return {
      kind: "compiler-flow",
      eyebrow: locale === "zh" ? "Svelte 编译期响应式" : "Svelte compiler reactivity",
      title: locale === "zh" ? "从编译期依赖到 DOM patch" : "Compile-time dependency to DOM patch",
      summary: trace.summary,
      timeline: createTimeline(trace, locale),
      steps: [
        { id: "$state", x: 96, y: 142, label: "$state" },
        { id: "deps", x: 236, y: 82, label: "deps" },
        { id: "dirty", x: 374, y: 142, label: "dirty" },
        { id: "update", x: 514, y: 82, label: "update" },
        { id: "DOM", x: 514, y: 202, label: "DOM" }
      ],
      links: [
        { from: "$state", to: "deps" },
        { from: "deps", to: "dirty" },
        { from: "dirty", to: "update" },
        { from: "update", to: "DOM" }
      ]
    };
  }

  const trace = createVueKeyedDiffTrace(["a", "b", "c", "d"], ["b", "a", "c", "e"]);

  return {
    kind: "vue-diff",
    eyebrow: "Vue keyed diff trace",
    title: locale === "zh" ? "同一组 children 的移动决策" : "Move decisions for the same children array",
    summary: trace.summary,
    timeline: createTimeline(trace, locale),
    oldKeys: ["a", "b", "c", "d"],
    newKeys: ["b", "a", "c", "e"]
  };
}
