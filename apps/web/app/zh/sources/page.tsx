import type { Metadata } from "next";
import { SourcesContent } from "../../sources/page";

export const metadata: Metadata = {
  title: "源码版本",
  description: "React, Vue, Solid, Angular, and Svelte source version anchors."
};

export default function ChineseSourcesPage() {
  return <SourcesContent locale="zh" />;
}
