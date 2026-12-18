import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import AgenticAiPage from "@/components/services/agentic-ai";

const PAGE = {
  title: "Agentic AI Services",
  description:
    "AI agents that take action across your business processes, with every step transparent, supervised and accountable, built on your own systems and data.",
  path: "/services/agentic-ai",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <AgenticAiPage />
    </main>
  );
}
