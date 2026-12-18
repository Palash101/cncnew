import type { Metadata } from "next";
import SupplyChainOrderManagementPage from "@/components/our-work/supply-chain-order-management";

export const metadata: Metadata = {
  title: "Supply Chain & Order Management",
  description:
    "A custom Odoo module that connects global suppliers with local logistics centers, automating purchase orders and stock alerts across 30k+ orders managed daily.",
  alternates: { canonical: "/our-work/supply-chain-order-management" },
};

export default function Page() {
  return (
    <main>
      <SupplyChainOrderManagementPage />
    </main>
  );
}
