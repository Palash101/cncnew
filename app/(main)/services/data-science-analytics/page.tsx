import type { Metadata } from "next";
import DataScienceAnalyticsPage from "@/components/services/data-science-analytics";

export const metadata: Metadata = {
  title: "Data Science and Analytics Services",
  description:
    "Data pipelines, a single source of truth, real-time dashboards and forecasts. Craft and Code designs data foundations your teams can rely on, without new dependencies.",
  alternates: { canonical: "/services/data-science-analytics" },
};

export default function Page() {
  return (
    <main>
      <DataScienceAnalyticsPage />
    </main>
  );
}
