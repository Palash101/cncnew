import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import DataScienceAnalyticsPage from "@/components/services/data-science-analytics";

const PAGE = {
  title: "Data Science and Analytics Services",
  description:
    "Data pipelines, a single source of truth, real-time dashboards and forecasts. Craft and Code builds data foundations your teams can rely on.",
  path: "/services/data-science-analytics",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <DataScienceAnalyticsPage />
    </main>
  );
}
