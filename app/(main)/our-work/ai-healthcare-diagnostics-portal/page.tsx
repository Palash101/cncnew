import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import AiHealthcareDiagnosticsPortalPage from "@/components/our-work/ai-healthcare-diagnostics-portal";

const PAGE = {
  title: "AI Healthcare Diagnostics Portal",
  description:
    "A HIPAA-compliant AI diagnostic platform that analyzes patient scans, manages medical records and schedules telehealth visits, at 99.9% uptime on AWS.",
  path: "/our-work/ai-healthcare-diagnostics-portal",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <AiHealthcareDiagnosticsPortalPage />
    </main>
  );
}
