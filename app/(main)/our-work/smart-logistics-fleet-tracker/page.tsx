import type { Metadata } from "next";
import SmartLogisticsFleetTrackerPage from "@/components/our-work/smart-logistics-fleet-tracker";

export const metadata: Metadata = {
  title: "Smart Logistics & Fleet Tracker",
  description:
    "A cross-platform Flutter app for real-time GPS fleet tracking, driver dispatch and automated proof of delivery, used by 50k+ active mobile drivers.",
  alternates: { canonical: "/our-work/smart-logistics-fleet-tracker" },
};

export default function Page() {
  return (
    <main>
      <SmartLogisticsFleetTrackerPage />
    </main>
  );
}
