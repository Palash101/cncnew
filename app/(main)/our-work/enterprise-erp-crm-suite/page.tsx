import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import EnterpriseErpCrmSuitePage from "@/components/our-work/enterprise-erp-crm-suite";

const PAGE = {
  title: "Enterprise ERP & CRM Suite",
  description:
    "A custom Odoo 18 build with automated accounting, multi-warehouse inventory and real-time sales reporting, delivering a 45% operational efficiency boost.",
  path: "/our-work/enterprise-erp-crm-suite",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <EnterpriseErpCrmSuitePage />
    </main>
  );
}
