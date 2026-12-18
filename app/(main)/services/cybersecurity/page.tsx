import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import CybersecurityPage from "@/components/services/cybersecurity";

const PAGE = {
  title: "Cybersecurity Services",
  description:
    "Security from the first architectural decision: audits, access control, secure cloud infrastructure, regular updates and 24/7 monitoring for apps, data and AI.",
  path: "/services/cybersecurity",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <CybersecurityPage />
    </main>
  );
}
