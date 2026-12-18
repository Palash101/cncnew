import type { Metadata } from "next";
import AiHealthcareDiagnosticsPortalPage from "@/components/our-work/ai-healthcare-diagnostics-portal";

export const metadata: Metadata = {
  title: "AI Healthcare Diagnostics Portal",
  description:
    "A HIPAA-compliant AI diagnostic web platform that analyzes patient scans, manages medical records and schedules telehealth visits, running at 99.9% system uptime on AWS.",
  alternates: { canonical: "/our-work/ai-healthcare-diagnostics-portal" },
};

export default function Page() {
  return (
    <main>
      <AiHealthcareDiagnosticsPortalPage />
    </main>
  );
}
