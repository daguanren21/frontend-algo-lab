import { getCatalogPage } from "@frontend-algo-lab/content";
import { CatalogLearningPage } from "../components/catalog-page";

export default function ProblemsPage() {
  return <CatalogLearningPage locale="en" page={getCatalogPage("problems", "en")} />;
}
