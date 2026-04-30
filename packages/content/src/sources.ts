import type { SourceRecord } from "./types";

const verifiedAt = "2026-04-28";

export const sourceRecords: SourceRecord[] = [
  {
    id: "vue-2.7.16-vdom-patch",
    framework: "vue",
    version: "2.7.16",
    packageVersion: "2.7.16",
    repo: "vuejs/vue",
    tag: "v2.7.16",
    commit: "13f4e7dc03e2caed900ac70ff8b8fe58dda45663",
    files: ["src/core/vdom/patch.ts"],
    verifiedAt,
    status: "final-eol",
    notes: "Vue 2 final line for the legacy double-ended updateChildren diff."
  },
  {
    id: "vue-3.5.33-runtime-renderer",
    framework: "vue",
    version: "3.5.33",
    packageVersion: "3.5.33",
    repo: "vuejs/core",
    tag: "v3.5.33",
    commit: "3310eea4ececff0379ea657e633e3c18b0f647eb",
    files: ["packages/runtime-core/src/renderer.ts"],
    verifiedAt,
    status: "stable",
    notes: "Vue 3 active runtime renderer keyed diff and LIS-backed move minimization."
  },
  {
    id: "react-19.2.5-fiber-work-loop",
    framework: "react",
    version: "19.2.5",
    packageVersion: "19.2.5",
    repo: "facebook/react",
    tag: "v19.2.5",
    commit: "5adbede4f9afdedb850143d50a2efbccaab0e8f5",
    files: ["packages/react-reconciler/src/ReactFiberWorkLoop.js"],
    verifiedAt,
    status: "stable",
    notes: "React stable Fiber work loop source anchor for scheduling and incremental rendering lessons."
  },
  {
    id: "solid-1.9.12-reactive-system",
    framework: "solid",
    version: "1.9.12",
    packageVersion: "1.9.12",
    repo: "solidjs/solid",
    tag: null,
    commit: null,
    files: ["packages/solid/src/reactive/signal.ts"],
    verifiedAt,
    status: "npm-latest-tag-missing",
    notes: "npm latest is 1.9.12, but no matching GitHub tag was found during setup; requires manual source review."
  },
  {
    id: "angular-21.2.10-change-detection",
    framework: "angular",
    version: "21.2.10",
    packageVersion: "21.2.10",
    repo: "angular/angular",
    tag: "v21.2.10",
    commit: "90cc755a563bce031c1cb86bd77d6cf27b075704",
    files: ["packages/core/src/render3/instructions/change_detection.ts"],
    verifiedAt,
    status: "stable",
    notes: "Angular stable source anchor for change detection and signal-era comparisons."
  },
  {
    id: "svelte-5.55.5-reactivity",
    framework: "svelte",
    version: "5.55.5",
    packageVersion: "5.55.5",
    repo: "sveltejs/svelte",
    tag: "svelte@5.55.5",
    commit: "1ca72236ba8e8295bc22c824e44fc1685f05150d",
    files: [
      "packages/svelte/src/compiler/phases/2-analyze/index.js",
      "packages/svelte/src/internal/client/reactivity/effects.js"
    ],
    verifiedAt,
    status: "stable",
    notes: "Svelte 5 latest source anchors for compiler dependency analysis and runtime effect updates."
  }
];
