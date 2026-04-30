import { getCatalogPage } from "@frontend-algo-lab/content";
import { CatalogLearningPage } from "../../components/catalog-page";

export default function ChineseAlgorithmsPage() {
  return <CatalogLearningPage locale="zh" page={getCatalogPage("algorithms", "zh")} />;
}
