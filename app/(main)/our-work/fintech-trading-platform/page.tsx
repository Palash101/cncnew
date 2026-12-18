import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import FintechTradingPlatformPage from "@/components/our-work/fintech-trading-platform";

const PAGE = {
  title: "Next-Gen Fintech Trading Platform",
  description:
    "A high-frequency trading dashboard with real-time WebSocket market updates, interactive charts and secure wallet management, handling 1M+ daily transactions.",
  path: "/our-work/fintech-trading-platform",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <FintechTradingPlatformPage />
    </main>
  );
}
