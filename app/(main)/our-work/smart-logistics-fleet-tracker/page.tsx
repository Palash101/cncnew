import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import SmartLogisticsFleetTrackerPage from "@/components/our-work/smart-logistics-fleet-tracker";

const PAGE = {
  title: "Smart Logistics & Fleet Tracker",
  description:
    "A cross-platform Flutter app for real-time GPS fleet tracking, driver dispatch and automated proof of delivery, used by 50k+ active mobile drivers.",
  path: "/our-work/smart-logistics-fleet-tracker",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <SmartLogisticsFleetTrackerPage />
    </main>
  );
}
