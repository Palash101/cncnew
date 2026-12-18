import type { Metadata } from "next";
import FintechTradingPlatformPage from "@/components/our-work/fintech-trading-platform";

export const metadata: Metadata = {
  title: "Next-Gen Fintech Trading Platform",
  description:
    "A high-frequency web trading dashboard with real-time WebSocket market updates, interactive charts and secure wallet management, handling 1M+ daily transactions.",
  alternates: { canonical: "/our-work/fintech-trading-platform" },
};

export default function Page() {
  return (
    <main>
      <FintechTradingPlatformPage />
    </main>
  );
}
