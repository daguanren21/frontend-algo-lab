import type { AlgorithmTrace, TraceEvent } from "@frontend-algo-lab/algorithms";

export type TimelineTone = "neutral" | "compare" | "success" | "motion" | "warning";
export type TimelineLocale = "en" | "zh";

export type TimelineStep = {
  index: number;
  tone: TimelineTone;
  title: string;
  detail: string;
};

export function createTimeline(trace: AlgorithmTrace, locale: TimelineLocale = "en"): TimelineStep[] {
  return trace.events.map((event, index) => ({
    index: index + 1,
    ...describeEvent(event, locale)
  }));
}

function describeEvent(event: TraceEvent, locale: TimelineLocale): Omit<TimelineStep, "index"> {
  switch (event.type) {
    case "checkpoint":
      return {
        tone: "neutral",
        title: locale === "zh" ? "检查点" : "Checkpoint",
        detail: locale === "zh" ? "建立旧 key 映射，并生成新索引到旧索引的序列" : event.label
      };
    case "map-key":
      return {
        tone: "compare",
        title: locale === "zh" ? "记录 key" : "Map key",
        detail:
          locale === "zh"
            ? `${event.key} 记录在旧索引 ${event.oldIndex}`
            : `${event.key} is recorded at old index ${event.oldIndex}`
      };
    case "remove":
      return {
        tone: "warning",
        title: locale === "zh" ? "删除" : "Remove",
        detail:
          locale === "zh" ? `${event.key} 在新的 children 中已经不存在` : `${event.key} no longer exists in the new children`
      };
    case "lis":
      return {
        tone: "success",
        title: locale === "zh" ? "稳定子序列" : "Stable subsequence",
        detail:
          locale === "zh"
            ? `保留新索引 ${event.indexes.join(", ")}，因为它们对应的旧索引仍然递增`
            : `Keep new indexes ${event.indexes.join(", ")} because their old indexes stay increasing`
      };
    case "insert":
      return {
        tone: "motion",
        title: locale === "zh" ? "新增" : "Insert",
        detail:
          locale === "zh"
            ? `${event.key} 挂载到新索引 ${event.newIndex}`
            : `${event.key} is mounted at new index ${event.newIndex}`
      };
    case "move":
      return {
        tone: "motion",
        title: locale === "zh" ? "移动" : "Move",
        detail:
          locale === "zh"
            ? `${event.key} 从 ${event.from} 移动到 ${event.to}`
            : `${event.key} moves from ${event.from} to ${event.to}`
      };
    case "keep":
      return {
        tone: "success",
        title: locale === "zh" ? "保留" : "Keep",
        detail:
          locale === "zh"
            ? `${event.key} 从 ${event.oldIndex} 到 ${event.newIndex} 保持稳定`
            : `${event.key} stays stable from ${event.oldIndex} to ${event.newIndex}`
      };
    case "fiber-begin":
      return {
        tone: "compare",
        title: locale === "zh" ? "开始工作" : "Begin work",
        detail:
          locale === "zh"
            ? `${event.fiberId} 进入 ${event.phase}，生成或复用子 Fiber`
            : `${event.fiberId} enters ${event.phase} to create or reuse child fibers`
      };
    case "fiber-child":
      return {
        tone: "success",
        title: locale === "zh" ? "下探子节点" : "Visit child",
        detail: locale === "zh" ? `${event.from} 指向 ${event.to}` : `${event.from} points to ${event.to}`
      };
    case "fiber-yield":
      return {
        tone: "warning",
        title: locale === "zh" ? "让出控制权" : "Yield",
        detail: locale === "zh" ? `调度器暂停：${event.reason}` : `Scheduler pauses because ${event.reason}`
      };
    case "fiber-complete":
      return {
        tone: "success",
        title: locale === "zh" ? "完成工作" : "Complete work",
        detail:
          locale === "zh"
            ? `${event.fiberId} 完成并向父节点冒泡 ${event.effect}`
            : `${event.fiberId} completes and ${event.effect}`
      };
    case "fiber-commit":
      return {
        tone: "motion",
        title: locale === "zh" ? "提交阶段" : "Commit",
        detail: locale === "zh" ? `${event.rootId} 提交 effect list` : `${event.rootId} commits the effect list`
      };
    case "reactive-source":
      return {
        tone: "neutral",
        title: locale === "zh" ? "信号源" : "Signal source",
        detail: locale === "zh" ? `${event.signal} 写入 ${event.value}` : `${event.signal} is written with ${event.value}`
      };
    case "reactive-track":
      return {
        tone: "compare",
        title: locale === "zh" ? "依赖追踪" : "Track dependency",
        detail:
          locale === "zh"
            ? `${event.observer} 订阅 ${event.signal}`
            : `${event.observer} subscribes to ${event.signal}`
      };
    case "reactive-invalidate":
      return {
        tone: "warning",
        title: locale === "zh" ? "失效传播" : "Invalidate",
        detail:
          locale === "zh"
            ? `${event.signal} 标记 ${event.observers.join(", ")} 需要重新计算`
            : `${event.signal} marks ${event.observers.join(", ")} stale`
      };
    case "reactive-run":
      return {
        tone: "success",
        title: locale === "zh" ? "运行 effect" : "Run effect",
        detail:
          locale === "zh"
            ? `${event.observer} 更新 ${event.target}`
            : `${event.observer} updates ${event.target}`
      };
    case "view-enter":
      return {
        tone: "neutral",
        title: locale === "zh" ? "进入视图" : "Enter view",
        detail: locale === "zh" ? `${event.viewId} 进入检测队列` : `${event.viewId} enters the check queue`
      };
    case "binding-check":
      return {
        tone: "compare",
        title: locale === "zh" ? "检查绑定" : "Check binding",
        detail:
          locale === "zh"
            ? `${event.viewId} 检查 ${event.binding}`
            : `${event.viewId} checks ${event.binding}`
      };
    case "view-skip":
      return {
        tone: "warning",
        title: locale === "zh" ? "跳过视图" : "Skip view",
        detail: locale === "zh" ? `${event.viewId} 跳过：${event.reason}` : `${event.viewId} is skipped: ${event.reason}`
      };
    case "view-refresh":
      return {
        tone: "success",
        title: locale === "zh" ? "刷新视图" : "Refresh view",
        detail: locale === "zh" ? `${event.viewId} 刷新 ${event.target}` : `${event.viewId} refreshes ${event.target}`
      };
    case "compile-dependency":
      return {
        tone: "neutral",
        title: locale === "zh" ? "编译依赖" : "Compile dependency",
        detail:
          locale === "zh"
            ? `${event.source} 生成 ${event.dependency} 的依赖边`
            : `${event.source} creates a dependency edge to ${event.dependency}`
      };
    case "compile-dirty-bit":
      return {
        tone: "compare",
        title: locale === "zh" ? "脏位标记" : "Dirty bit",
        detail:
          locale === "zh"
            ? `${event.signal} 对应 dirty bit ${event.bit}`
            : `${event.signal} maps to dirty bit ${event.bit}`
      };
    case "compile-update-block":
      return {
        tone: "warning",
        title: locale === "zh" ? "更新块守卫" : "Update guard",
        detail:
          locale === "zh"
            ? `${event.block} 使用 ${event.guard} 保护更新`
            : `${event.block} is guarded by ${event.guard}`
      };
    case "compile-dom-patch":
      return {
        tone: "motion",
        title: locale === "zh" ? "DOM 补丁" : "DOM patch",
        detail:
          locale === "zh"
            ? `${event.operation} 写入 ${event.target}`
            : `${event.operation} writes ${event.target}`
      };
  }
}

export { createTopicVisual } from "./topic-visual";
export type { TopicVisual } from "./topic-visual";
