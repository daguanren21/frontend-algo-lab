import { getCatalogPage } from "@frontend-algo-lab/content";
import { CatalogLearningPage } from "../components/catalog-page";

export default function AlgorithmsPage() {
  return <CatalogLearningPage locale="en" page={getCatalogPage("algorithms", "en")} />;
}
