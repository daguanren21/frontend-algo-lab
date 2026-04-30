import { getCatalogPage } from "@frontend-algo-lab/content";
import { CatalogLearningPage } from "../../components/catalog-page";

export default function ChineseProblemsPage() {
  return <CatalogLearningPage locale="zh" page={getCatalogPage("problems", "zh")} />;
}
