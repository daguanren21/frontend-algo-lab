import type { Locale } from "./types";

export type CatalogItem = {
  title: string;
  description: string;
  meta: string;
};

export type CatalogPageSlug = "structures" | "algorithms" | "problems";

export type CatalogSection = {
  slug: "data-structures" | "algorithms" | "problems";
  pageSlug: CatalogPageSlug;
  title: string;
  description: string;
  items: CatalogItem[];
};

export type CatalogLesson = CatalogItem & {
  complexity: string;
  ctaHref?: string;
};

export type CatalogModule = {
  title: string;
  description: string;
  lessons: CatalogLesson[];
};

export type CatalogPage = {
  slug: CatalogPageSlug;
  title: string;
  eyebrow: string;
  summary: string;
  modules: CatalogModule[];
};

const catalog: Record<Locale, CatalogSection[]> = {
  en: [
    {
      slug: "data-structures",
      pageSlug: "structures",
      title: "Data Structures",
      description: "Core structures used by interview problems and framework internals.",
      items: [
        { title: "Array / String", description: "Indexes, windows, subsequences, and diff input modeling.", meta: "starter" },
        { title: "Stack / Queue", description: "Parser states, traversal frontiers, and scheduler queues.", meta: "starter" },
        { title: "Hash Map / Set", description: "Key lookup tables used in keyed diff and dependency dedupe.", meta: "intermediate" },
        { title: "Tree / Graph", description: "Fiber trees, view trees, dependency graphs, and DFS/BFS.", meta: "intermediate" },
        { title: "Heap / Priority Queue", description: "Task priority, timers, and scheduling tradeoffs.", meta: "advanced" },
        { title: "Trie", description: "Prefix search, route matching, and token scanning patterns.", meta: "advanced" }
      ]
    },
    {
      slug: "algorithms",
      pageSlug: "algorithms",
      title: "Algorithms",
      description: "Reusable problem patterns with frontend-source bridges.",
      items: [
        { title: "Two Pointers", description: "Head/tail scans, Vue 2 double-ended diff, and partitioning.", meta: "O(n)" },
        { title: "Sliding Window", description: "Streaming constraints, substring problems, and caches.", meta: "O(n)" },
        { title: "Binary Search", description: "Search boundaries, insertion points, and scheduler thresholds.", meta: "O(log n)" },
        { title: "DFS / BFS", description: "Tree walks, graph traversal, Fiber work loops, and view checks.", meta: "O(V+E)" },
        { title: "Dynamic Programming", description: "State transitions, LIS, memoization, and optimization.", meta: "O(n log n)+" },
        { title: "Topological Sort", description: "Dependency ordering for reactive graphs and compilers.", meta: "O(V+E)" }
      ]
    },
    {
      slug: "problems",
      pageSlug: "problems",
      title: "Problem Bank",
      description: "LeetCode anchors mapped to source-level frontend lessons.",
      items: [
        { title: "LeetCode 300", description: "Longest Increasing Subsequence mapped to Vue 3 move minimization.", meta: "Vue Diff" },
        { title: "LeetCode 144", description: "Preorder traversal mapped to Fiber and Angular view walks.", meta: "Trees" },
        { title: "LeetCode 207", description: "Course Schedule mapped to Solid dependency graph invalidation.", meta: "Graphs" },
        { title: "LeetCode 210", description: "Course Schedule II mapped to Svelte compile-time dependency order.", meta: "Topo sort" }
      ]
    }
  ],
  zh: [
    {
      slug: "data-structures",
      pageSlug: "structures",
      title: "基础数据结构",
      description: "同时服务算法题和框架源码理解的核心结构。",
      items: [
        { title: "数组 / 字符串", description: "索引、窗口、子序列，以及 diff 输入建模。", meta: "入门" },
        { title: "栈 / 队列", description: "解析状态、遍历边界和调度队列。", meta: "入门" },
        { title: "哈希表 / 集合", description: "key 查找表、依赖去重和 keyed diff。", meta: "进阶" },
        { title: "树 / 图", description: "Fiber 树、视图树、依赖图、DFS/BFS。", meta: "进阶" },
        { title: "堆 / 优先队列", description: "任务优先级、计时器和调度取舍。", meta: "高级" },
        { title: "Trie", description: "前缀搜索、路由匹配和 token 扫描。", meta: "高级" }
      ]
    },
    {
      slug: "algorithms",
      pageSlug: "algorithms",
      title: "常规算法",
      description: "把通用题型和前端源码机制放到同一条学习路径里。",
      items: [
        { title: "双指针", description: "头尾扫描、Vue 2 双端 diff 和分区。", meta: "O(n)" },
        { title: "滑动窗口", description: "流式约束、子串问题和缓存。", meta: "O(n)" },
        { title: "二分搜索", description: "边界搜索、插入点和调度阈值。", meta: "O(log n)" },
        { title: "DFS / BFS", description: "树遍历、图遍历、Fiber 工作循环和视图检测。", meta: "O(V+E)" },
        { title: "动态规划", description: "状态转移、LIS、memo 和优化。", meta: "O(n log n)+" },
        { title: "拓扑排序", description: "响应式图和编译器依赖的执行顺序。", meta: "O(V+E)" }
      ]
    },
    {
      slug: "problems",
      pageSlug: "problems",
      title: "题目库",
      description: "把 LeetCode 题目映射到真实前端源码机制。",
      items: [
        { title: "LeetCode 300", description: "最长递增子序列，对应 Vue 3 减少 DOM 移动。", meta: "Vue Diff" },
        { title: "LeetCode 144", description: "二叉树前序遍历，对应 Fiber 和 Angular 视图遍历。", meta: "树" },
        { title: "LeetCode 207", description: "课程表，对应 Solid 依赖图失效传播。", meta: "图" },
        { title: "LeetCode 210", description: "课程表 II，对应 Svelte 编译期依赖顺序。", meta: "拓扑排序" }
      ]
    }
  ]
};

const catalogPages: Record<Locale, Record<CatalogPageSlug, CatalogPage>> = {
  en: {
    structures: {
      slug: "structures",
      eyebrow: "algorithm foundation",
      title: "Data Structures",
      summary: "Learn the concrete structures that show up in LeetCode problems and frontend framework source.",
      modules: [
        {
          title: "Linear and indexed structures",
          description: "Start with data shapes that make pointer movement and keyed lookup understandable.",
          lessons: [
            { title: "Array / String", description: "Index scans, stable ordering, and diff input modeling.", meta: "starter", complexity: "O(1) access" },
            { title: "Stack / Queue", description: "Traversal frontiers, parser states, and scheduler queues.", meta: "starter", complexity: "O(1) push/pop" },
            { title: "Hash Map / Set", description: "Key tables used by keyed diff and dependency dedupe.", meta: "intermediate", complexity: "O(1) average lookup" }
          ]
        },
        {
          title: "Hierarchical and priority structures",
          description: "Move from arrays to trees, graphs, and priority-based execution.",
          lessons: [
            { title: "Tree / Graph", description: "Fiber trees, Angular views, Solid dependencies, DFS and BFS.", meta: "intermediate", complexity: "O(V+E)", ctaHref: "/topics/react-fiber-work-loop" },
            { title: "Heap / Priority Queue", description: "Task priority and scheduling tradeoffs.", meta: "advanced", complexity: "O(log n)" },
            { title: "Trie", description: "Prefix search, routing, and token scanning patterns.", meta: "advanced", complexity: "O(k)" }
          ]
        }
      ]
    },
    algorithms: {
      slug: "algorithms",
      eyebrow: "pattern library",
      title: "Algorithms",
      summary: "Practice reusable algorithm patterns before reading their frontend-source equivalents.",
      modules: [
        {
          title: "Scanning and search",
          description: "The core patterns behind diffing, windows, and boundary decisions.",
          lessons: [
            { title: "Two Pointers", description: "Head/tail scans and Vue 2 double-ended diff.", meta: "O(n)", complexity: "O(n)", ctaHref: "/topics/vue2-vs-vue3-diff" },
            { title: "Sliding Window", description: "Streaming constraints, substring problems, and caches.", meta: "O(n)", complexity: "O(n)" },
            { title: "Binary Search", description: "Search boundaries, insertion points, and thresholds.", meta: "O(log n)", complexity: "O(log n)" }
          ]
        },
        {
          title: "Graph and optimization",
          description: "Patterns used by dependency graphs, LIS optimization, and compiler ordering.",
          lessons: [
            { title: "DFS / BFS", description: "Tree walks, graph traversal, Fiber work loops, and view checks.", meta: "O(V+E)", complexity: "O(V+E)", ctaHref: "/topics/react-fiber-work-loop" },
            { title: "Dynamic Programming", description: "LIS, memoization, state transitions, and optimization.", meta: "O(n log n)+", complexity: "varies", ctaHref: "/topics/longest-increasing-subsequence" },
            { title: "Topological Sort", description: "Dependency ordering for reactive graphs and compilers.", meta: "O(V+E)", complexity: "O(V+E)", ctaHref: "/topics/svelte-compiler-reactivity" }
          ]
        }
      ]
    },
    problems: {
      slug: "problems",
      eyebrow: "problem bank",
      title: "Problem Bank",
      summary: "Use LeetCode anchors as the exercise layer for the framework-source lessons.",
      modules: [
        {
          title: "Current mapped problems",
          description: "Each problem points to the source-level topic that uses the same pattern.",
          lessons: [
            { title: "LeetCode 300", description: "Longest Increasing Subsequence mapped to Vue 3 move minimization.", meta: "Vue Diff", complexity: "O(n log n)", ctaHref: "/topics/longest-increasing-subsequence" },
            { title: "LeetCode 144", description: "Preorder traversal mapped to Fiber and Angular view walks.", meta: "Trees", complexity: "O(n)", ctaHref: "/topics/react-fiber-work-loop" },
            { title: "LeetCode 207", description: "Course Schedule mapped to Solid dependency graph invalidation.", meta: "Graphs", complexity: "O(V+E)", ctaHref: "/topics/solid-fine-grained-reactivity" },
            { title: "LeetCode 210", description: "Course Schedule II mapped to Svelte compile-time dependency order.", meta: "Topo sort", complexity: "O(V+E)", ctaHref: "/topics/svelte-compiler-reactivity" }
          ]
        }
      ]
    }
  },
  zh: {
    structures: {
      slug: "structures",
      eyebrow: "algorithm foundation",
      title: "基础数据结构",
      summary: "先把算法题和前端框架源码都会用到的数据结构讲清楚。",
      modules: [
        {
          title: "线性与索引结构",
          description: "先理解指针移动、稳定顺序和 keyed lookup 的数据形态。",
          lessons: [
            { title: "数组 / 字符串", description: "索引扫描、稳定顺序和 diff 输入建模。", meta: "入门", complexity: "O(1) 访问" },
            { title: "栈 / 队列", description: "遍历边界、解析状态和调度队列。", meta: "入门", complexity: "O(1) 入出" },
            { title: "哈希表 / 集合", description: "key 表、依赖去重和 keyed diff。", meta: "进阶", complexity: "均摊 O(1)" }
          ]
        },
        {
          title: "层级与优先级结构",
          description: "继续进入树、图和优先级执行。",
          lessons: [
            { title: "树 / 图", description: "Fiber 树、Angular 视图树、Solid 依赖图、DFS/BFS。", meta: "进阶", complexity: "O(V+E)", ctaHref: "/topics/react-fiber-work-loop" },
            { title: "堆 / 优先队列", description: "任务优先级和调度取舍。", meta: "高级", complexity: "O(log n)" },
            { title: "Trie", description: "前缀搜索、路由匹配和 token 扫描。", meta: "高级", complexity: "O(k)" }
          ]
        }
      ]
    },
    algorithms: {
      slug: "algorithms",
      eyebrow: "pattern library",
      title: "常规算法",
      summary: "先练通用算法模式，再映射到真实前端源码机制。",
      modules: [
        {
          title: "扫描与搜索",
          description: "对应 diff、窗口和边界决策的核心模式。",
          lessons: [
            { title: "双指针", description: "头尾扫描和 Vue 2 双端 diff。", meta: "O(n)", complexity: "O(n)", ctaHref: "/topics/vue2-vs-vue3-diff" },
            { title: "滑动窗口", description: "流式约束、子串问题和缓存。", meta: "O(n)", complexity: "O(n)" },
            { title: "二分搜索", description: "边界搜索、插入点和阈值。", meta: "O(log n)", complexity: "O(log n)" }
          ]
        },
        {
          title: "图与优化",
          description: "对应依赖图、LIS 优化和编译器排序。",
          lessons: [
            { title: "DFS / BFS", description: "树遍历、图遍历、Fiber 工作循环和视图检测。", meta: "O(V+E)", complexity: "O(V+E)", ctaHref: "/topics/react-fiber-work-loop" },
            { title: "动态规划", description: "LIS、memo、状态转移和优化。", meta: "O(n log n)+", complexity: "视题目而定", ctaHref: "/topics/longest-increasing-subsequence" },
            { title: "拓扑排序", description: "响应式图和编译器依赖的执行顺序。", meta: "O(V+E)", complexity: "O(V+E)", ctaHref: "/topics/svelte-compiler-reactivity" }
          ]
        }
      ]
    },
    problems: {
      slug: "problems",
      eyebrow: "problem bank",
      title: "题目库",
      summary: "用 LeetCode 题目作为练习层，再回到框架源码专题。",
      modules: [
        {
          title: "当前已映射题目",
          description: "每道题都指向使用同类模式的源码专题。",
          lessons: [
            { title: "LeetCode 300", description: "最长递增子序列，对应 Vue 3 减少 DOM 移动。", meta: "Vue Diff", complexity: "O(n log n)", ctaHref: "/topics/longest-increasing-subsequence" },
            { title: "LeetCode 144", description: "前序遍历，对应 Fiber 和 Angular 视图遍历。", meta: "树", complexity: "O(n)", ctaHref: "/topics/react-fiber-work-loop" },
            { title: "LeetCode 207", description: "课程表，对应 Solid 依赖图失效传播。", meta: "图", complexity: "O(V+E)", ctaHref: "/topics/solid-fine-grained-reactivity" },
            { title: "LeetCode 210", description: "课程表 II，对应 Svelte 编译期依赖顺序。", meta: "拓扑排序", complexity: "O(V+E)", ctaHref: "/topics/svelte-compiler-reactivity" }
          ]
        }
      ]
    }
  }
};

export function getCatalogSections(locale: Locale = "en"): CatalogSection[] {
  return catalog[locale];
}

export function getCatalogPage(slug: CatalogPageSlug, locale: Locale = "en"): CatalogPage {
  return catalogPages[locale][slug];
}
