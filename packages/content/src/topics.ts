import type { LearningPath, Topic } from "./types";

export const topics: Topic[] = [
  {
    slug: "longest-increasing-subsequence",
    title: "Longest Increasing Subsequence",
    summary: "Understand the sequence optimization behind Vue 3 keyed diff move minimization.",
    kind: "fundamental",
    framework: "general",
    difficulty: "intermediate",
    sourceIds: [],
    complexity: {
      time: "O(n log n)",
      space: "O(n)"
    },
    leetcodeRefs: [
      {
        id: 300,
        title: "Longest Increasing Subsequence",
        url: "https://leetcode.com/problems/longest-increasing-subsequence/"
      }
    ],
    sections: ["problem-model", "patience-sorting-trace", "typescript-implementation", "vue-diff-bridge"]
  },
  {
    slug: "vue2-vs-vue3-diff",
    title: "Vue 2 vs Vue 3 Diff",
    summary: "Compare Vue 2 double-ended diff with Vue 3 keyed diff and LIS-backed move minimization.",
    kind: "comparison",
    framework: "vue",
    difficulty: "advanced",
    sourceIds: ["vue-2.7.16-vdom-patch", "vue-3.5.33-runtime-renderer"],
    complexity: {
      time: "O(n)",
      space: "O(n)"
    },
    leetcodeRefs: [
      {
        id: 300,
        title: "Longest Increasing Subsequence",
        url: "https://leetcode.com/problems/longest-increasing-subsequence/"
      }
    ],
    sections: ["vue2-update-children", "vue3-patch-keyed-children", "same-input-trace", "why-it-improved"]
  },
  {
    slug: "react-fiber-work-loop",
    title: "React Fiber Work Loop",
    summary: "Model Fiber as a linked work tree and inspect how scheduling changes rendering behavior.",
    kind: "framework-source",
    framework: "react",
    difficulty: "advanced",
    sourceIds: ["react-19.2.5-fiber-work-loop"],
    complexity: {
      time: "O(units of work)",
      space: "O(fiber tree)"
    },
    leetcodeRefs: [
      {
        id: 144,
        title: "Binary Tree Preorder Traversal",
        url: "https://leetcode.com/problems/binary-tree-preorder-traversal/"
      }
    ],
    sections: ["fiber-node-shape", "begin-work-complete-work", "cooperative-scheduling", "interview-answer"]
  },
  {
    slug: "solid-fine-grained-reactivity",
    title: "Solid Fine-Grained Reactivity",
    summary: "Trace signal subscription, invalidation, and effect execution without a virtual DOM diff pass.",
    kind: "framework-source",
    framework: "solid",
    difficulty: "advanced",
    sourceIds: ["solid-1.9.12-reactive-system"],
    complexity: {
      time: "O(edges touched)",
      space: "O(subscriptions)"
    },
    leetcodeRefs: [
      {
        id: 207,
        title: "Course Schedule",
        url: "https://leetcode.com/problems/course-schedule/"
      }
    ],
    sections: ["signal-node", "subscriber-graph", "stale-propagation", "why-no-vdom-diff"]
  },
  {
    slug: "angular-change-detection-tree",
    title: "Angular Change Detection Tree",
    summary: "Walk Angular's view tree, compare binding checks, and see where OnPush-style skips save work.",
    kind: "framework-source",
    framework: "angular",
    difficulty: "advanced",
    sourceIds: ["angular-21.2.10-change-detection"],
    complexity: {
      time: "O(checked views)",
      space: "O(view tree)"
    },
    leetcodeRefs: [
      {
        id: 144,
        title: "Binary Tree Preorder Traversal",
        url: "https://leetcode.com/problems/binary-tree-preorder-traversal/"
      }
    ],
    sections: ["lview-tree", "binding-check", "skip-conditions", "signals-and-zoneless-bridge"]
  },
  {
    slug: "svelte-compiler-reactivity",
    title: "Svelte Compiler Reactivity",
    summary: "Follow Svelte 5 from compile-time dependency analysis to dirty-bit guarded DOM updates.",
    kind: "framework-source",
    framework: "svelte",
    difficulty: "advanced",
    sourceIds: ["svelte-5.55.5-reactivity"],
    complexity: {
      time: "O(dirty blocks)",
      space: "O(compiled deps)"
    },
    leetcodeRefs: [
      {
        id: 210,
        title: "Course Schedule II",
        url: "https://leetcode.com/problems/course-schedule-ii/"
      }
    ],
    sections: ["compile-dependency-graph", "dirty-bit-mask", "update-block", "runtime-effect-bridge"]
  }
];

export const learningPaths: LearningPath[] = [
  {
    slug: "framework-diff-and-scheduling",
    title: "Framework Diff and Scheduling",
    description: "From LIS fundamentals to diff, scheduling, reactivity, change detection, and compiler updates.",
    topicSlugs: [
      "longest-increasing-subsequence",
      "vue2-vs-vue3-diff",
      "react-fiber-work-loop",
      "solid-fine-grained-reactivity",
      "angular-change-detection-tree",
      "svelte-compiler-reactivity"
    ]
  }
];
