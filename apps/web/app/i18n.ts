import type { Locale } from "@frontend-algo-lab/content";

export const traceLabels = {
  en: {
    insert: "insert",
    move: "move",
    remove: "remove",
    stable: "stable",
    begin: "begin",
    complete: "complete",
    yield: "yield",
    commit: "commit",
    source: "source",
    effect: "effect",
    views: "views",
    bindings: "bindings",
    skipped: "skipped",
    refreshed: "refreshed",
    compile: "compile",
    patch: "patch",
    previous: "Previous step",
    next: "Next step"
  },
  zh: {
    insert: "新增",
    move: "移动",
    remove: "删除",
    stable: "稳定",
    begin: "开始",
    complete: "完成",
    yield: "让出",
    commit: "提交",
    source: "源",
    effect: "effect",
    views: "视图",
    bindings: "绑定",
    skipped: "跳过",
    refreshed: "刷新",
    compile: "编译",
    patch: "补丁",
    previous: "上一步",
    next: "下一步"
  }
} as const satisfies Record<Locale, Record<string, string>>;

export const topicPageCopy = {
  en: {
    backHome: "Back to learning path",
    sectionsTitle: "Content structure",
    sourcesTitle: "Source basis",
    time: "Time",
    space: "Space"
  },
  zh: {
    backHome: "返回学习路径",
    sectionsTitle: "内容结构",
    sourcesTitle: "源码依据",
    time: "时间",
    space: "空间"
  }
} as const satisfies Record<Locale, Record<string, string>>;

export const sourcesPageCopy = {
  en: {
    eyebrow: "source verification",
    title: "Source version trust panel",
    summary:
      "Every framework algorithm topic is tied to an official repository, version tag, commit, and source file; generated brand assets are recorded with the image model.",
    tagPending: "tag pending",
    commitPending: "commit pending"
  },
  zh: {
    eyebrow: "source verification",
    title: "源码版本可信度面板",
    summary: "所有框架算法专题都绑定官方仓库、版本 tag、commit 和源码文件；品牌资产生成模型也会被记录。",
    tagPending: "tag pending",
    commitPending: "commit pending"
  }
} as const satisfies Record<Locale, Record<string, string>>;

export function withLocale(path: string, locale: Locale) {
  if (locale !== "zh") {
    return path;
  }

  if (path === "/") {
    return "/zh";
  }

  return path.startsWith("/zh/") || path === "/zh" ? path : `/zh${path}`;
}

export function switchLocalePath(pathname: string, locale: Locale) {
  if (locale === "zh") {
    return withLocale(stripTrailingSlash(pathname), "zh");
  }

  if (pathname === "/zh") {
    return "/";
  }

  return pathname.startsWith("/zh/") ? pathname.slice(3) : pathname;
}

function stripTrailingSlash(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname;
}
