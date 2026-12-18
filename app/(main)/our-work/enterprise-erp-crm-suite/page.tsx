import type { Metadata } from "next";
import EnterpriseErpCrmSuitePage from "@/components/our-work/enterprise-erp-crm-suite";

export const metadata: Metadata = {
  title: "Enterprise ERP & CRM Suite",
  description:
    "A custom Odoo 18 implementation with automated accounting, multi-warehouse inventory tracking and real-time sales reporting, delivering a 45% operational efficiency boost.",
  alternates: { canonical: "/our-work/enterprise-erp-crm-suite" },
};

export default function Page() {
  return (
    <main>
      <EnterpriseErpCrmSuitePage />
    </main>
  );
}
