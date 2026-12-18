import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import SupplyChainOrderManagementPage from "@/components/our-work/supply-chain-order-management";

const PAGE = {
  title: "Supply Chain & Order Management",
  description:
    "A custom Odoo module that connects global suppliers with local logistics centers, automating purchase orders and stock alerts across 30k+ orders managed daily.",
  path: "/our-work/supply-chain-order-management",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <SupplyChainOrderManagementPage />
    </main>
  );
}
