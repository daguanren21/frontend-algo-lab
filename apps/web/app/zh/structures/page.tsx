import { getCatalogPage } from "@frontend-algo-lab/content";
import { CatalogLearningPage } from "../../components/catalog-page";

export default function ChineseStructuresPage() {
  return <CatalogLearningPage locale="zh" page={getCatalogPage("structures", "zh")} />;
}
