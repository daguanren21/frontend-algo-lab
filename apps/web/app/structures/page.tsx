import { getCatalogPage } from "@frontend-algo-lab/content";
import { CatalogLearningPage } from "../components/catalog-page";

export default function StructuresPage() {
  return <CatalogLearningPage locale="en" page={getCatalogPage("structures", "en")} />;
}
