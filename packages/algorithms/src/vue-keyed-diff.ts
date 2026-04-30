import { longestIncreasingSubsequenceIndexes } from "./lis";
import type { AlgorithmTrace, TraceEvent } from "./types";

export function createVueKeyedDiffTrace(oldKeys: string[], newKeys: string[]): AlgorithmTrace {
  const events: TraceEvent[] = [
    {
      type: "checkpoint",
      label: "Build old key map and derive the new-index-to-old-index sequence"
    }
  ];
  const oldIndexByKey = new Map<string, number>();

  oldKeys.forEach((key, oldIndex) => {
    oldIndexByKey.set(key, oldIndex);
    events.push({ type: "map-key", key, oldIndex });
  });

  const usedOldIndexes = new Set<number>();
  const newIndexToOldIndex = newKeys.map((key) => {
    const oldIndex = oldIndexByKey.get(key);
    if (oldIndex === undefined) {
      return -1;
    }

    usedOldIndexes.add(oldIndex);
    return oldIndex;
  });

  oldKeys.forEach((key, oldIndex) => {
    if (!usedOldIndexes.has(oldIndex)) {
      events.push({ type: "remove", key, oldIndex });
    }
  });

  const stableIndexes = longestIncreasingSubsequenceIndexes(newIndexToOldIndex);
  const stableIndexSet = new Set(stableIndexes);
  events.push({
    type: "lis",
    indexes: stableIndexes,
    values: stableIndexes.map((index) => newIndexToOldIndex[index])
  });

  for (let newIndex = newKeys.length - 1; newIndex >= 0; newIndex -= 1) {
    const key = newKeys[newIndex];
    const oldIndex = newIndexToOldIndex[newIndex];

    if (oldIndex === -1) {
      events.push({ type: "insert", key, newIndex });
      continue;
    }

    if (stableIndexSet.has(newIndex)) {
      events.push({ type: "keep", key, oldIndex, newIndex });
      continue;
    }

    events.push({ type: "move", key, from: oldIndex, to: newIndex });
  }

  return {
    title: "Vue 3 keyed diff trace",
    events,
    summary: {
      inserts: events.filter((event) => event.type === "insert").length,
      moves: events.filter((event) => event.type === "move").length,
      removes: events.filter((event) => event.type === "remove").length,
      stable: stableIndexes.length
    }
  };
}
